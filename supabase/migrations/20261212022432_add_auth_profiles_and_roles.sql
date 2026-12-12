-- Account profiles for Supabase Auth users. Passwords and login identities
-- remain exclusively in auth.users; no client can set or change their role.

create type public.app_role as enum ('customer', 'employee', 'admin');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  role public.app_role not null default 'customer',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_full_name_length check (char_length(full_name) <= 160)
);

create index profiles_role_idx on public.profiles(role);

alter table public.profiles enable row level security;

-- Authenticated users may read their own profile and edit only their name.
-- There is deliberately no client-side INSERT/DELETE policy, and role cannot
-- be changed by updating the profile table as a customer.
grant select on public.profiles to authenticated;
grant update (full_name) on public.profiles to authenticated;
grant all on public.profiles to service_role;

create policy "Users can read their own profile"
on public.profiles
for select
to authenticated
using ((select auth.uid()) = id);

create policy "Users can update their own profile name"
on public.profiles
for update
to authenticated
using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);

revoke insert, delete on public.profiles from anon, authenticated;
revoke all on public.profiles from anon;

create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, role)
  values (
    new.id,
    coalesce(left(btrim(new.raw_user_meta_data ->> 'full_name'), 160), ''),
    'customer'
  );
  return new;
end;
$$;

revoke all on function public.handle_new_auth_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_auth_user();

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();
