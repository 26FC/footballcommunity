-- Kedah Football Community: database for the website version.
-- Run once in Supabase: SQL Editor > New query > paste all of this > Run.

-- 1. Documents (same layout the app uses inside Claude)
create table if not exists public.kc_docs (
  path       text primary key,
  coll       text not null,
  docid      text not null default '',
  depth      int  not null,
  owner      uuid default auth.uid(),
  data       jsonb not null,
  updated_at timestamptz not null default now(),
  constraint kc_docs_size check (octet_length(data::text) < 2000000)
);
create index if not exists kc_docs_coll on public.kc_docs (coll, depth);

-- 2. Club admins (add yourself after you sign up, see step 6)
create table if not exists public.kc_admins (
  user_id uuid primary key references auth.users on delete cascade
);

alter table public.kc_docs   enable row level security;
alter table public.kc_admins enable row level security;

-- 3. Helpers
create or replace function public.kc_is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from kc_admins where user_id = auth.uid())
$$;

create or replace function public.kc_is_top() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((
    select exists (
      select 1 from jsonb_array_elements(coalesce(d.data->'list','[]'::jsonb)) e
      where e->>'id' = auth.uid()::text and e->>'tier' = 'top'
        and (coalesce(e->>'until','') = '' or e->>'until' >= to_char(now() at time zone 'utc','YYYY-MM-DD'))
    ) from kc_docs d where d.path = 'tiers/main'
  ), false)
$$;

create or replace function public.kc_can_write(p text, c text, d text, dep int) returns boolean
language sql stable security definer set search_path = public as $$
  select kc_is_admin() or (auth.uid() is not null and (
       (c in ('members','picks','payreq','community') and dep = 2 and d = auth.uid()::text)
    or (c in ('entries','votes') and dep = 2 and d = auth.uid()::text and kc_is_top())
    or (c = 'data' and p like 'data/users/' || auth.uid()::text || '/%')
  ))
$$;

-- Display names for the admin Members page
create or replace function public.kc_names(ids uuid[]) returns table (id uuid, name text)
language sql stable security definer set search_path = public, auth as $$
  select u.id, coalesce(u.raw_user_meta_data->>'name', split_part(u.email,'@',1))
  from auth.users u where u.id = any(ids) and public.kc_is_admin()
$$;

-- 4. Who can read and write what
drop policy if exists kc_admins_self on public.kc_admins;
create policy kc_admins_self on public.kc_admins for select using (user_id = auth.uid());

drop policy if exists kc_read on public.kc_docs;
create policy kc_read on public.kc_docs for select using (
     kc_is_admin()
  or (coll in ('club','tiers','picks','entries','votes','community') and depth = 2)
  or (coll in ('members','payreq') and depth = 2 and docid = auth.uid()::text)
  or (coll = 'data' and path like 'data/users/' || auth.uid()::text || '/%')
);
drop policy if exists kc_insert on public.kc_docs;
create policy kc_insert on public.kc_docs for insert with check (kc_can_write(path, coll, docid, depth));
drop policy if exists kc_update on public.kc_docs;
create policy kc_update on public.kc_docs for update using (kc_can_write(path, coll, docid, depth)) with check (kc_can_write(path, coll, docid, depth));
drop policy if exists kc_delete on public.kc_docs;
create policy kc_delete on public.kc_docs for delete using (kc_can_write(path, coll, docid, depth));

-- 5. Live updates
do $$ begin
  alter publication supabase_realtime add table public.kc_docs;
exception when duplicate_object then null; end $$;

-- 6. AFTER you create your account on the website, make yourself club admin:
--    insert into public.kc_admins (user_id) select id from auth.users where email = 'YOUR@EMAIL';
