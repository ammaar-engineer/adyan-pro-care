-- MVP booking -> work order -> completion schema.
-- Public booking PII is kept in bookings; guest customers do not need auth accounts.

create table public.customers (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint customers_full_name_not_blank check (length(btrim(full_name)) > 0),
  constraint customers_phone_not_blank check (length(btrim(phone)) > 0)
);

create table public.vehicles (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.customers(id) on delete restrict,
  plate_number text not null,
  make text,
  model text not null,
  year integer,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint vehicles_plate_number_not_blank check (length(btrim(plate_number)) > 0),
  constraint vehicles_model_not_blank check (length(btrim(model)) > 0),
  constraint vehicles_year_valid check (year is null or year between 1886 and 2200)
);

create table public.services (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  base_price numeric(12, 2),
  duration_minutes integer,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint services_name_not_blank check (length(btrim(name)) > 0),
  constraint services_base_price_nonnegative check (base_price is null or base_price >= 0),
  constraint services_duration_positive check (duration_minutes is null or duration_minutes > 0)
);

create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique default ('BK-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 16))),
  customer_id uuid references public.customers(id) on delete set null,
  vehicle_id uuid references public.vehicles(id) on delete set null,
  service_id uuid references public.services(id) on delete set null,
  customer_name text not null,
  customer_phone text not null,
  vehicle_plate text,
  vehicle_description text,
  service_name text not null,
  scheduled_at timestamptz not null,
  branch text not null,
  status text not null default 'pending',
  customer_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint bookings_customer_name_not_blank check (length(btrim(customer_name)) > 0),
  constraint bookings_customer_phone_not_blank check (length(btrim(customer_phone)) > 0),
  constraint bookings_service_name_not_blank check (length(btrim(service_name)) > 0),
  constraint bookings_branch_not_blank check (length(btrim(branch)) > 0),
  constraint bookings_status_valid check (status in ('pending', 'confirmed', 'cancelled', 'converted'))
);

create table public.work_orders (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null unique references public.bookings(id) on delete restrict,
  status text not null default 'queued',
  assigned_to uuid,
  started_at timestamptz,
  completed_at timestamptz,
  completion_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint work_orders_status_valid check (status in ('queued', 'in_progress', 'waiting_customer', 'completed', 'cancelled')),
  constraint work_orders_completed_at_valid check (status <> 'completed' or completed_at is not null)
);

create table public.work_order_status_history (
  id uuid primary key default gen_random_uuid(),
  work_order_id uuid not null references public.work_orders(id) on delete cascade,
  from_status text,
  to_status text not null,
  changed_by uuid,
  note text,
  created_at timestamptz not null default now(),
  constraint work_order_history_status_valid check (
    (from_status is null or from_status in ('queued', 'in_progress', 'waiting_customer', 'completed', 'cancelled'))
    and to_status in ('queued', 'in_progress', 'waiting_customer', 'completed', 'cancelled')
  )
);

create index vehicles_customer_id_idx on public.vehicles(customer_id);
create index bookings_customer_id_idx on public.bookings(customer_id) where customer_id is not null;
create index bookings_vehicle_id_idx on public.bookings(vehicle_id) where vehicle_id is not null;
create index bookings_service_id_idx on public.bookings(service_id) where service_id is not null;
create index bookings_status_scheduled_at_idx on public.bookings(status, scheduled_at);
create index bookings_phone_created_at_idx on public.bookings(customer_phone, created_at desc);
create index work_orders_status_created_at_idx on public.work_orders(status, created_at desc);
create index work_order_status_history_work_order_created_at_idx on public.work_order_status_history(work_order_id, created_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger customers_set_updated_at before update on public.customers
for each row execute function public.set_updated_at();
create trigger vehicles_set_updated_at before update on public.vehicles
for each row execute function public.set_updated_at();
create trigger services_set_updated_at before update on public.services
for each row execute function public.set_updated_at();
create trigger bookings_set_updated_at before update on public.bookings
for each row execute function public.set_updated_at();
create trigger work_orders_set_updated_at before update on public.work_orders
for each row execute function public.set_updated_at();

-- Tables in exposed schema require RLS. Access is intentionally server-only for MVP;
-- add explicit role-aware policies before enabling authenticated browser CRUD.
alter table public.customers enable row level security;
alter table public.vehicles enable row level security;
alter table public.services enable row level security;
alter table public.bookings enable row level security;
alter table public.work_orders enable row level security;
alter table public.work_order_status_history enable row level security;

revoke all on public.customers, public.vehicles, public.services, public.bookings,
  public.work_orders, public.work_order_status_history from anon, authenticated;
grant all on public.customers, public.vehicles, public.services, public.bookings,
  public.work_orders, public.work_order_status_history to service_role;
