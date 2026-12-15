
create schema academy_private;
revoke all on schema academy_private from public, anon, authenticated;
grant usage on schema academy_private to service_role;

create table academy_private.questions (
 id text primary key,
 topic text not null,
 context text not null,
 prompt text not null,
 options text[] not null check (cardinality(options)=4),
 correct smallint not null check (correct between 1 and 4),
 active boolean not null default true
);
create table academy_private.attempts (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 course_version text not null default 'foundations-v1' check(course_version='foundations-v1'),
 snapshot jsonb not null check(jsonb_typeof(snapshot)='array' and jsonb_array_length(snapshot)=20),
 started_at timestamptz not null default now(),
 expires_at timestamptz not null default now()+interval '45 minutes',
 submitted_at timestamptz,
 score smallint check(score between 0 and 100),
 check((submitted_at is null)=(score is null))
);
create index academy_attempt_owner_idx on academy_private.attempts(user_id,started_at desc);
create table academy_private.certificates (
 code uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 attempt_id uuid not null unique references academy_private.attempts(id) on delete cascade,
 course_version text not null check(course_version='foundations-v1'),
 display_name text not null check(char_length(display_name) between 2 and 80),
 public_name boolean not null default false,
 issued_at timestamptz not null default now(),
 score smallint not null check(score between 80 and 100),
 revoked_at timestamptz,
 unique(user_id,course_version)
);
alter table academy_private.questions enable row level security;
alter table academy_private.attempts enable row level security;
alter table academy_private.certificates enable row level security;
revoke all on all tables in schema academy_private from public,anon,authenticated;
grant select on academy_private.questions to service_role;
grant select,insert,update on academy_private.attempts to service_role;
grant select,insert on academy_private.certificates to service_role;
grant select on public.academy_progress to service_role;

create function academy_private.grade_snapshot(p_snapshot jsonb,p_answers jsonb)
returns integer language plpgsql security invoker set search_path='' as $$
declare q jsonb; n integer:=0;
begin
 if jsonb_typeof(p_snapshot) is distinct from 'array' or jsonb_array_length(p_snapshot)<>20
 or jsonb_typeof(p_answers) is distinct from 'object' then return null; end if;
 if (select count(*) from jsonb_object_keys(p_answers))<>20 then return null; end if;
 for q in select value from jsonb_array_elements(p_snapshot) loop
  if jsonb_typeof(p_answers->(q->>'id')) is distinct from 'number'
  or coalesce(p_answers->>(q->>'id'),'') !~ '^[0-3]$' then return null; end if;
  if (p_answers->>(q->>'id'))::integer=(q->>'correct')::integer then n:=n+1; end if;
 end loop;
 return n*5;
end; $$;

create function academy_private.certificate_record(c academy_private.certificates)
returns jsonb language sql stable security invoker set search_path='' as $$
 select jsonb_build_object('code',c.code,'display_name',c.display_name,'public_name',c.public_name,'issued_at',c.issued_at,'score',c.score,'course','UI/UX Foundations','course_version',c.course_version,'revoked',c.revoked_at is not null)
$$;

create function public.retouch_assessment_start(p_user_id uuid)
returns jsonb language plpgsql security invoker set search_path='' as $$
declare a academy_private.attempts%rowtype; c academy_private.certificates%rowtype; s jsonb;
begin
 if p_user_id is null then return jsonb_build_object('status','unauthorized'); end if;
 perform pg_advisory_xact_lock(hashtextextended(p_user_id::text,20261215));
 select * into c from academy_private.certificates where user_id=p_user_id and course_version='foundations-v1';
 if found then return jsonb_build_object('status','certificate_exists','certificate',academy_private.certificate_record(c)); end if;
 select * into a from academy_private.attempts where user_id=p_user_id and submitted_at is null and expires_at>now() order by started_at desc limit 1;
 if not found then
  if (select count(*) from public.academy_progress where user_id=p_user_id and course_version='foundations-v1')<70 then
   return jsonb_build_object('status','practice_required');
  end if;
  if (select count(*) from academy_private.attempts where user_id=p_user_id and started_at>now()-interval '24 hours')>=3 then
   return jsonb_build_object('status','rate_limited');
  end if;
  select jsonb_agg(jsonb_build_object('id',q.id,'context',q.context,'prompt',q.prompt,'options',sh.opts,'correct',array_position(sh.idx,q.correct::integer)-1))
   into s from (select * from academy_private.questions where active order by random() limit 20) q
   cross join lateral (
    select array_agg(q.options[i] order by r) opts,array_agg(i order by r) idx
    from (select i,random() r from generate_series(1,4) i where q.id is not null) j
   ) sh;
  if s is null or jsonb_array_length(s)<>20 then return jsonb_build_object('status','unavailable'); end if;
  insert into academy_private.attempts(user_id,snapshot) values(p_user_id,s) returning * into a;
 end if;
 return jsonb_build_object('status','active','attempt_id',a.id,'expires_at',a.expires_at,'questions',
   (select jsonb_agg(value-'correct' order by ordinality) from jsonb_array_elements(a.snapshot) with ordinality));
end; $$;

create function public.retouch_assessment_submit(p_user_id uuid,p_attempt_id uuid,p_answers jsonb,p_display_name text,p_public_name boolean)
returns jsonb language plpgsql security invoker set search_path='' as $$
declare a academy_private.attempts%rowtype; c academy_private.certificates%rowtype; n integer; display text;
begin
 if p_user_id is null or p_attempt_id is null then return jsonb_build_object('status','not_found'); end if;
 perform pg_advisory_xact_lock(hashtextextended(p_user_id::text,20261215));
 select * into a from academy_private.attempts where id=p_attempt_id and user_id=p_user_id for update;
 if not found then return jsonb_build_object('status','not_found'); end if;
 if a.submitted_at is not null then
  select * into c from academy_private.certificates where user_id=p_user_id and course_version=a.course_version;
  return jsonb_build_object('status',case when a.score>=80 then 'passed' else 'not_passed' end,'score',a.score,'certificate',case when c.code is null then null else academy_private.certificate_record(c) end);
 end if;
 if a.expires_at<=now() then return jsonb_build_object('status','expired'); end if;
 n:=academy_private.grade_snapshot(a.snapshot,p_answers);
 if n is null then return jsonb_build_object('status','invalid_answers'); end if;
 display:=btrim(coalesce(p_display_name,''));
 if char_length(display)<2 or char_length(display)>80 or display~'[[:cntrl:]]' then return jsonb_build_object('status','invalid_name'); end if;
 update academy_private.attempts set submitted_at=now(),score=n where id=a.id;
 if n>=80 then
  insert into academy_private.certificates(user_id,attempt_id,course_version,display_name,public_name,score)
   values(p_user_id,a.id,a.course_version,display,coalesce(p_public_name,false),n)
   on conflict(user_id,course_version) do nothing;
  select * into c from academy_private.certificates where user_id=p_user_id and course_version=a.course_version;
 end if;
 return jsonb_build_object('status',case when n>=80 then 'passed' else 'not_passed' end,'score',n,'certificate',case when c.code is null then null else academy_private.certificate_record(c) end);
end; $$;

create function public.retouch_certificates(p_user_id uuid)
returns jsonb language sql stable security invoker set search_path='' as $$
 select coalesce(jsonb_agg(academy_private.certificate_record(c) order by c.issued_at desc),'[]'::jsonb)
 from academy_private.certificates c where c.user_id=p_user_id
$$;
create function public.retouch_certificate_verify(p_code uuid)
returns jsonb language sql stable security invoker set search_path='' as $$
 select coalesce((select jsonb_build_object('valid',true,'code',c.code,'display_name',case when c.public_name then c.display_name else null end,'course','UI/UX Foundations','course_version',c.course_version,'issued_at',c.issued_at)
 from academy_private.certificates c where c.code=p_code and c.revoked_at is null),jsonb_build_object('valid',false))
$$;

revoke execute on all functions in schema academy_private from public,anon,authenticated;
grant execute on all functions in schema academy_private to service_role;
revoke execute on function public.retouch_assessment_start(uuid),public.retouch_assessment_submit(uuid,uuid,jsonb,text,boolean),public.retouch_certificates(uuid),public.retouch_certificate_verify(uuid) from public,anon,authenticated;
grant execute on function public.retouch_assessment_start(uuid),public.retouch_assessment_submit(uuid,uuid,jsonb,text,boolean),public.retouch_certificates(uuid),public.retouch_certificate_verify(uuid) to service_role;
comment on schema academy_private is 'Server-only assessment bank and completion certificates. Never expose this schema in Data API settings.';
comment on table academy_private.certificates is 'One server-graded course completion per account and course version; not professional accreditation.';

