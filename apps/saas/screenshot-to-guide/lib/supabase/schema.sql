-- guides table
create table guides (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  title text not null,
  steps jsonb not null default '[]',
  thumbnail_url text,
  is_public boolean default true,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- user usage tracking
create table user_usage (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users unique not null,
  month text not null,
  count integer default 0,
  created_at timestamp with time zone default now()
);

-- subscriptions
create table subscriptions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users unique not null,
  stripe_customer_id text,
  stripe_subscription_id text,
  plan text not null default 'free',
  status text not null default 'active',
  current_period_end timestamp with time zone,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- RLS policies
alter table guides enable row level security;

create policy "Users can view their own guides"
  on guides for select
  using (auth.uid() = user_id);

create policy "Users can create their own guides"
  on guides for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own guides"
  on guides for update
  using (auth.uid() = user_id);

create policy "Users can delete their own guides"
  on guides for delete
  using (auth.uid() = user_id);

create policy "Public guides are viewable by everyone"
  on guides for select
  using (is_public = true);
