create table profiles (id uuid primary key references auth.users on delete cascade, role text not null default 'user');
create function is_admin() returns boolean language sql security definer stable set search_path = public
as $$ select exists (select 1 from profiles where id = auth.uid() and role = 'admin') $$;
create function handle_new_user() returns trigger language plpgsql security definer set search_path = public
as $$ begin insert into profiles (id) values (new.id); return new; end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function handle_new_user();

create table projects (
  id uuid primary key default gen_random_uuid(),
  title text not null, slug text unique not null, summary text, description text,
  cover_url text, tags text[] default '{}', client text, live_url text,
  featured boolean default false, published boolean default true,
  created_at timestamptz default now());
create table leads (
  id uuid primary key default gen_random_uuid(),
  name text, email text, message text, status text default 'new',
  created_at timestamptz default now());

alter table profiles enable row level security;
alter table projects enable row level security;
alter table leads enable row level security;
create policy "own profile" on profiles for select using (auth.uid() = id);
create policy "read published" on projects for select using (published or is_admin());
create policy "admin writes projects" on projects for all using (is_admin()) with check (is_admin());
create policy "anyone sends lead" on leads for insert with check (true);
create policy "admin reads leads" on leads for select using (is_admin());

insert into storage.buckets (id, name, public) values ('project-images', 'project-images', true) on conflict do nothing;
create policy "admin manages images" on storage.objects for all to authenticated
  using (bucket_id = 'project-images' and is_admin()) with check (bucket_id = 'project-images' and is_admin());
