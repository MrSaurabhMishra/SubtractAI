-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Profiles (extends auth.users)
create table public.profiles (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade not null unique,
  full_name text,
  avatar_url text,
  locale text not null default 'en',
  currency text not null default 'USD',
  country text not null default 'US',
  email text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Subscriptions
create table public.subscriptions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade not null,
  service_name text not null,
  category text not null default 'Other',
  cost decimal(10,2) not null,
  currency text not null default 'USD',
  renewal_date date not null,
  shared_members text[] not null default '{}',
  status text not null default 'active' check (status in ('active', 'paused')),
  logo_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Usage logs (one row per day per subscription when user marks "used")
create table public.usage_logs (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade not null,
  subscription_id uuid references public.subscriptions(id) on delete cascade not null,
  used_at date not null,
  created_at timestamptz not null default now(),
  unique(user_id, subscription_id, used_at)
);

-- User settings (notifications, etc.)
create table public.settings (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade not null unique,
  email_renewal_7d boolean not null default true,
  email_renewal_3d boolean not null default true,
  email_renewal_1d boolean not null default true,
  email_usage_alerts boolean not null default true,
  email_weekly_summary boolean not null default true,
  push_renewal_7d boolean not null default false,
  push_renewal_3d boolean not null default false,
  push_renewal_1d boolean not null default false,
  push_usage_alerts boolean not null default false,
  push_weekly_summary boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- RLS
alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.usage_logs enable row level security;
alter table public.settings enable row level security;

create policy "Users can read own profile" on public.profiles for select using (auth.uid() = user_id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = user_id);
create policy "Users can insert own profile" on public.profiles for insert with check (auth.uid() = user_id);

create policy "Users can crud own subscriptions" on public.subscriptions for all using (auth.uid() = user_id);

create policy "Users can crud own usage_logs" on public.usage_logs for all using (auth.uid() = user_id);

create policy "Users can crud own settings" on public.settings for all using (auth.uid() = user_id);

-- Trigger to create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (user_id, full_name, email, locale, currency, country)
  values (
    new.id,
    new.raw_user_meta_data->>'full_name',
    new.email,
    coalesce(new.raw_user_meta_data->>'locale', 'en'),
    case when (new.raw_user_meta_data->>'country') = 'IN' then 'INR' else 'USD' end,
    coalesce(new.raw_user_meta_data->>'country', 'US')
  );
  insert into public.settings (user_id) values (new.id);
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Updated_at trigger
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger profiles_updated_at before update on public.profiles for each row execute procedure public.set_updated_at();
create trigger subscriptions_updated_at before update on public.subscriptions for each row execute procedure public.set_updated_at();
create trigger settings_updated_at before update on public.settings for each row execute procedure public.set_updated_at();
