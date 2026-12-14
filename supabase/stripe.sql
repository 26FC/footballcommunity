-- Kedah Football Community: Stripe payments turn membership on automatically.
-- Run once in Supabase → SQL Editor.

create table if not exists public.kc_stripe_events (
  id text primary key,
  user_id text not null,
  at timestamptz not null default now()
);
alter table public.kc_stripe_events enable row level security; -- no policies: only the server can use it

drop function if exists public.kc_stripe_paid(text, text);

create or replace function public.kc_stripe_paid(uid text, ref text, amount numeric default 0)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  d jsonb; lst jsonb; cur jsonb; days int; base date; newu date;
begin
  -- each Stripe payment is applied once, even if Stripe sends it twice
  insert into kc_stripe_events(id, user_id) values (ref, uid) on conflict do nothing;
  if not found then return; end if;

  -- a new member (not a renewal) takes one of the sample member spots, if sample members exist
  if to_regprocedure('public.kc_take_sample_spot(text)') is not null and not exists (
       select 1 from jsonb_array_elements(coalesce((select data->'list' from kc_docs where path = 'tiers/main'), '[]'::jsonb)) e
       where e->>'id' = uid and e->>'tier' = 'top' and (e->>'until')::date >= current_date) then
    perform public.kc_take_sample_spot(uid);
  end if;

  select data into d from kc_docs where path = 'tiers/main' for update;
  if d is null then d := '{}'::jsonb; end if;
  days := coalesce(nullif(d->'pay'->>'days','')::int, 30);
  -- the 12-month plan: paid at least 90% of the 12-month price
  if amount > 0 and amount >= 0.9 * coalesce(nullif(d->'pay'->>'priceY','')::numeric, 100) then
    days := coalesce(nullif(d->'pay'->>'daysY','')::int, 365);
  end if;
  lst  := coalesce(d->'list', '[]'::jsonb);
  select e into cur from jsonb_array_elements(lst) e where e->>'id' = uid limit 1;

  -- renewals add days after the current end date
  base := current_date;
  if cur is not null and cur->>'tier' = 'top' and (cur->>'until') is not null and (cur->>'until')::date > current_date then
    base := (cur->>'until')::date;
  end if;
  newu := base + days;

  lst := coalesce((select jsonb_agg(e) from jsonb_array_elements(lst) e where e->>'id' <> uid), '[]'::jsonb)
         || jsonb_build_array(jsonb_build_object('id', uid, 'tier', 'top', 'until', to_char(newu, 'YYYY-MM-DD')));
  d := jsonb_set(d, '{list}', lst, true);
  d := jsonb_set(d, '{decided}', coalesce(d->'decided', '{}'::jsonb) || jsonb_build_object(uid,
         jsonb_build_object('status', 'approved', 'ref', 'Stripe', 'at', to_char(now() at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"'))), true);

  insert into kc_docs(path, coll, docid, depth, data, owner)
  values ('tiers/main', 'tiers', 'main', 2, d, null)
  on conflict (path) do update set data = excluded.data, updated_at = now();
end $$;

revoke all on function public.kc_stripe_paid(text, text, numeric) from public, anon, authenticated;
