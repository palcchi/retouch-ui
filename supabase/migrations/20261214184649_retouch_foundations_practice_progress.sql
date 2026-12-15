create table public.academy_progress (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  course_version text not null check (course_version = 'foundations-v1'),
  case_id text not null check (case_id ~ '^(fundamentals|hierarchy|layout|components|motion|accessibility|flows)-([1-9]|10)$'),
  completed_at timestamptz not null default now(),
  primary key (user_id, course_version, case_id)
);
alter table public.academy_progress enable row level security;
revoke all on public.academy_progress from public, anon, authenticated;
grant select, insert (user_id, course_version, case_id) on public.academy_progress to authenticated;
create policy academy_read_own on public.academy_progress for select to authenticated using ((select auth.uid()) = user_id);
create policy academy_insert_own on public.academy_progress for insert to authenticated with check ((select auth.uid()) = user_id);
comment on table public.academy_progress is 'Self-reported practice progress only; never use these rows as verified assessment or certificate evidence.';
