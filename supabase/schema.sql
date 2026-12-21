-- Nookspace Portfolio Database & Storage Setup (Supabase PostgreSQL + RLS)
-- Hardened least-privilege schema, admin-claim RLS policies, multi-tab placements, tags, and multi-asset galleries.

-- 1. Projects metadata table with integrity constraints
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  index_number text not null check (char_length(trim(index_number)) between 1 and 16),
  title text not null check (char_length(trim(title)) between 1 and 160),
  category text not null check (char_length(trim(category)) between 1 and 80),
  work_tab text not null default 'brand' check (work_tab in ('brand', 'social', 'poster')),
  niche_label text not null default '' check (char_length(niche_label) <= 60),
  tags text[] not null default '{}'::text[] check (coalesce(array_length(tags, 1), 0) <= 12),
  status text not null default 'Completed' check (status in ('Completed', 'In development')),
  description text not null default '' check (char_length(description) <= 5000),
  image_url text not null check (
    image_url ~ '^https://[a-z0-9-]+\.supabase\.co/storage/v1/object/public/portfolio-images/projects/[a-z0-9][a-z0-9._-]*\.(webp|mp4)$'
  ),
  storage_path text not null unique check (
    storage_path ~ '^projects/[a-z0-9][a-z0-9._-]*\.(webp|mp4)$'
  ),
  image_width integer not null default 1920 check (image_width between 1 and 8000),
  image_height integer not null default 1440 check (image_height between 1 and 8000),
  featured boolean not null default true,
  show_in_work boolean not null default true,
  show_in_social_showcase boolean not null default false,
  poster_sub_category text not null default 'promo' check (poster_sub_category in ('promo', 'cinematic')),
  gallery_items jsonb not null default '[]'::jsonb check (
    jsonb_typeof(gallery_items) = 'array' and jsonb_array_length(gallery_items) <= 24
  ),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists projects_index_created_idx
  on public.projects (index_number asc, created_at desc);

-- 2. Least-privilege table grants + Row Level Security
revoke all on table public.projects from PUBLIC, anon, authenticated;
grant select on table public.projects to anon;
grant select, insert, update, delete on table public.projects to authenticated;

alter table public.projects enable row level security;

drop policy if exists "Public can read published projects" on public.projects;
create policy "Public can read published projects"
  on public.projects
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Authenticated admin can insert projects" on public.projects;
create policy "Authenticated admin can insert projects"
  on public.projects
  for insert
  to authenticated
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Authenticated admin can update projects" on public.projects;
create policy "Authenticated admin can update projects"
  on public.projects
  for update
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Authenticated admin can delete projects" on public.projects;
create policy "Authenticated admin can delete projects"
  on public.projects
  for delete
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

-- 3. Public Storage bucket for WebP project images and optional MP4 motion clips
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-images',
  'portfolio-images',
  true,
  26214400,
  array['image/webp', 'video/mp4']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- 4. Hardened Storage object policies (admin-only write/delete, projects/*.webp or projects/*.mp4 only)
drop policy if exists "Public can view portfolio images" on storage.objects;
create policy "Public can view portfolio images"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'portfolio-images');

drop policy if exists "Authenticated admin can upload portfolio images" on storage.objects;
create policy "Authenticated admin can upload portfolio images"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'portfolio-images'
    and (storage.foldername(name))[1] = 'projects'
    and lower(storage.extension(name)) in ('webp', 'mp4')
    and ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );

drop policy if exists "Authenticated admin can update portfolio images" on storage.objects;

drop policy if exists "Authenticated admin can delete portfolio images" on storage.objects;
create policy "Authenticated admin can delete portfolio images"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'portfolio-images'
    and (storage.foldername(name))[1] = 'projects'
    and lower(storage.extension(name)) in ('webp', 'mp4')
    and ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );
