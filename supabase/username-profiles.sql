create table if not exists public.account_profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null check (username ~ '^[a-z0-9_]{3,20}$'),
  first_name text not null default '',
  last_name text not null default '',
  role text not null default 'Tüketici',
  farm text not null default '',
  created_at timestamptz not null default now()
);

create unique index if not exists account_profiles_username_unique
  on public.account_profiles (username);

alter table public.account_profiles enable row level security;

create or replace function public.username_available(p_username text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(p_username ~ '^[a-z0-9_]{3,20}$', false)
    and not exists (
      select 1
      from auth.users as u
      where lower(coalesce(u.raw_user_meta_data ->> 'username', '')) = p_username
    )
    and not exists (
      select 1
      from public.account_profiles as p
      where p.username = p_username
    );
$$;

revoke all on function public.username_available(text) from public;
grant execute on function public.username_available(text) to anon, authenticated;

create or replace function public.normalize_auth_username()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_username text := lower(coalesce(new.raw_user_meta_data ->> 'username', ''));
begin
  if v_username !~ '^[a-z0-9_]{3,20}$' then
    raise exception 'Geçersiz kullanıcı adı.';
  end if;

  if exists (
    select 1
    from auth.users as u
    where u.id <> new.id
      and lower(coalesce(u.raw_user_meta_data ->> 'username', '')) = v_username
  ) then
    raise exception 'Bu kullanıcı adı zaten kullanımda.';
  end if;

  new.raw_user_meta_data := jsonb_set(
    coalesce(new.raw_user_meta_data, '{}'::jsonb),
    '{username}',
    to_jsonb(v_username),
    true
  );
  return new;
end;
$$;

create or replace function public.sync_auth_user_profile()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.account_profiles (id, username, first_name, last_name, role, farm)
  values (
    new.id,
    new.raw_user_meta_data ->> 'username',
    coalesce(new.raw_user_meta_data ->> 'first_name', ''),
    coalesce(new.raw_user_meta_data ->> 'last_name', ''),
    coalesce(new.raw_user_meta_data ->> 'role', 'Tüketici'),
    coalesce(new.raw_user_meta_data ->> 'farm', '')
  )
  on conflict (id) do update set
    username = excluded.username,
    first_name = excluded.first_name,
    last_name = excluded.last_name,
    role = excluded.role,
    farm = excluded.farm;

  return new;
end;
$$;

drop trigger if exists on_auth_user_username_insert on auth.users;
create trigger on_auth_user_username_insert
  before insert on auth.users
  for each row execute function public.normalize_auth_username();

drop trigger if exists on_auth_user_username_update on auth.users;
create trigger on_auth_user_username_update
  before update of raw_user_meta_data on auth.users
  for each row execute function public.normalize_auth_username();

drop trigger if exists on_auth_user_profile_insert on auth.users;
create trigger on_auth_user_profile_insert
  after insert on auth.users
  for each row execute function public.sync_auth_user_profile();

drop trigger if exists on_auth_user_profile_update on auth.users;
create trigger on_auth_user_profile_update
  after update of raw_user_meta_data on auth.users
  for each row execute function public.sync_auth_user_profile();
