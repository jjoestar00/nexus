begin;

-- Internal functions live outside the public API
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

-- 1. Profiles: one row per user
create table public.profiles (
  id         uuid primary key references auth.users (id) on delete cascade,
  full_name  text check (char_length(full_name) <= 100),
  company    text check (char_length(company) <= 100),
  phone      text check (char_length(phone) <= 30),
  bio        text check (char_length(bio) <= 500),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Contact messages
create table public.contact_messages (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid default auth.uid() references auth.users (id) on delete set null,
  name         text not null check (char_length(btrim(name, E' \t\r\n')) >= 1
                 and char_length(name) <= 100),
  email        text not null check (char_length(email) <= 254
                 and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  project_type text not null check (project_type in
                 ('web_development','ui_ux_design','ai_solutions','full_stack','other')),
  message      text not null check (char_length(btrim(message, E' \t\r\n')) >= 10
                 and char_length(message) <= 5000),
  created_at   timestamptz not null default now()
);
create index contact_messages_created_idx on public.contact_messages (created_at desc);
create index contact_messages_email_idx on public.contact_messages (lower(email), created_at desc);
create index contact_messages_user_idx on public.contact_messages (user_id);

-- 3. Row Level Security
alter table public.profiles enable row level security;
alter table public.contact_messages enable row level security;

-- Least privilege: remove default grants, then allow only what is needed
revoke all on public.profiles, public.contact_messages from anon, authenticated;
grant select on public.profiles to authenticated;
grant update (full_name, company, phone, bio) on public.profiles to authenticated;
grant insert (name, email, project_type, message)
  on public.contact_messages to anon, authenticated;

create policy "Users read own profile" on public.profiles
  for select to authenticated
  using ((select auth.uid()) = id);

create policy "Users update own profile" on public.profiles
  for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

create policy "Visitors send messages" on public.contact_messages
  for insert to anon
  with check (user_id is null);

create policy "Users send messages" on public.contact_messages
  for insert to authenticated
  with check (user_id = (select auth.uid()));

-- No select/update/delete policy on contact_messages:
-- website users can never read, change or delete messages.

-- 4. Keep updated_at current
create function private.set_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;

create trigger profiles_set_updated_at before update on public.profiles
  for each row execute function private.set_updated_at();

-- 5. Create a profile when someone registers
create function private.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id) values (new.id) on conflict (id) do nothing;
  return new;
end $$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function private.handle_new_user();

insert into public.profiles (id) select id from auth.users on conflict (id) do nothing;

-- 6. Spam limit: 3 per email and 50 in total per hour, safe under concurrency
create function private.limit_contact_messages() returns trigger
language plpgsql volatile security definer set search_path = '' as $$
begin
  -- The count below must see rows committed by requests that ran just before
  if current_setting('transaction_isolation') <> 'read committed' then
    raise exception 'unsupported_isolation_level';
  end if;

  -- One submission at a time; the lock is released at commit or rollback
  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended('public.contact_messages.rate_limit', 0));

  new.created_at := clock_timestamp();
  if (select count(*) from public.contact_messages
        where lower(email) = lower(new.email)
          and created_at > new.created_at - interval '1 hour') >= 3
     or (select count(*) from public.contact_messages
        where created_at > new.created_at - interval '1 hour') >= 50 then
    raise exception 'rate_limit_exceeded';
  end if;
  return new;
end $$;

create trigger contact_messages_rate_limit before insert on public.contact_messages
  for each row execute function private.limit_contact_messages();

revoke all on all functions in schema private from public, anon, authenticated;

commit;
