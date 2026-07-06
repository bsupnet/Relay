create extension if not exists "pgcrypto";

do $$ begin
  create type customer_status as enum ('Active', 'Prospect', 'Inactive');
exception
  when duplicate_object then null;
end $$;

do $$ begin
  create type ticket_status as enum ('New', 'In Progress', 'Waiting', 'Resolved');
exception
  when duplicate_object then null;
end $$;

do $$ begin
  create type ticket_priority as enum ('Low', 'Medium', 'High');
exception
  when duplicate_object then null;
end $$;

create table if not exists customers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  company text not null,
  email text not null,
  phone text,
  status customer_status not null default 'Prospect',
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists tickets (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  customer_id uuid not null references customers(id) on delete cascade,
  priority ticket_priority not null default 'Medium',
  status ticket_status not null default 'New',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  customer_id uuid references customers(id) on delete set null,
  due_date date not null,
  completed boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists activity_notes (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references customers(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

create index if not exists customers_search_idx on customers using gin (
  to_tsvector('english', coalesce(name, '') || ' ' || coalesce(company, '') || ' ' || coalesce(email, ''))
);
create index if not exists tickets_customer_id_idx on tickets(customer_id);
create index if not exists tasks_due_date_idx on tasks(due_date);
create index if not exists activity_notes_customer_id_idx on activity_notes(customer_id);
