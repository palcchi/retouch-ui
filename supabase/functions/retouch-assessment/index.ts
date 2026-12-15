import {createHandler} from '../_shared/handler.mjs';
const pick=(dictionary,legacy)=>{try{return JSON.parse(Deno.env.get(dictionary)||'{}').default||Deno.env.get(legacy)||'';}catch{return Deno.env.get(legacy)||'';}};
Deno.serve(createHandler({kind:'assessment',issuanceEnabled:Deno.env.get('RETOUCH_CERTIFICATE_ISSUANCE')==='enabled',baseURL:Deno.env.get('SUPABASE_URL')||'',publishableKey:pick('SUPABASE_PUBLISHABLE_KEYS','SUPABASE_ANON_KEY'),serverKey:pick('SUPABASE_SECRET_KEYS','SUPABASE_SERVICE_ROLE_KEY')}));
