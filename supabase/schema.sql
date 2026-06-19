create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text not null,
  service text not null,
  message text not null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

create table if not exists public.career_applications (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  surname text not null,
  email text not null,
  phone text not null,
  phone_prefix text not null,
  phone_number text not null,
  role text not null,
  description text not null,
  cv_name text not null,
  cv_type text not null,
  cv_size integer not null,
  cv_path text not null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

create index if not exists contact_submissions_created_at_idx
  on public.contact_submissions (created_at desc);

create index if not exists career_applications_created_at_idx
  on public.career_applications (created_at desc);

alter table public.contact_submissions enable row level security;
alter table public.career_applications enable row level security;

revoke all on public.contact_submissions from anon, authenticated;
revoke all on public.career_applications from anon, authenticated;

insert into storage.buckets (id, name, public)
values ('career-cvs', 'career-cvs', false)
on conflict (id) do nothing;
