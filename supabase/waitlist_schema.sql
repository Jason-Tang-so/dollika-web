create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  submitted_at timestamptz,

  name text not null,
  email text not null,
  phone text,

  experience_level text,
  budget_range text,
  preferred_colour text,
  has_children text,
  message text,

  source text default 'website'
);

alter table public.waitlist
  enable row level security;

create policy "Allow inserts from service role"
  on public.waitlist
  for insert
  using (auth.role() = 'service_role');

