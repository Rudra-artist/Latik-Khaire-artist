create table artists (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  instagram_handle text,
  whatsapp_number text not null,
  created_at timestamptz not null default now()
);

create table artworks (
  id uuid primary key default gen_random_uuid(),
  artist_id uuid not null references artists(id),
  title text not null,
  description text,
  size text not null,
  medium text not null,
  price_inr integer not null,
  availability text not null check (availability in ('available', 'reserved', 'sold')),
  image_urls text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table print_products (
  id uuid primary key default gen_random_uuid(),
  artwork_id uuid references artworks(id),
  title text not null,
  slug text unique not null,
  category text not null check (category in ('canvas', 'framed', 'poster', 'limited_edition')),
  description text not null,
  base_price_inr integer not null,
  image_urls text[] not null default '{}',
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references print_products(id) on delete cascade,
  size text not null,
  frame text not null,
  price_delta_inr integer not null default 0,
  stock_quantity integer,
  unique(product_id, size, frame)
);

create table orders (
  id uuid primary key default gen_random_uuid(),
  order_number text unique not null,
  customer_name text not null,
  phone text not null,
  email text,
  shipping_address text not null,
  order_type text not null check (order_type in ('original', 'print')),
  status text not null default 'pending' check (status in ('pending', 'verified', 'confirmed', 'cancelled', 'fulfilled')),
  phone_verified boolean not null default false,
  genuine_confirmation boolean not null default false,
  notes text,
  total_inr integer not null default 0,
  created_at timestamptz not null default now()
);

create table order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  artwork_id uuid references artworks(id),
  product_id uuid references print_products(id),
  variant_id uuid references product_variants(id),
  title text not null,
  quantity integer not null default 1,
  unit_price_inr integer not null
);

create table otp_verifications (
  id uuid primary key default gen_random_uuid(),
  phone text not null,
  otp_hash text not null,
  expires_at timestamptz not null,
  verified_at timestamptz,
  created_at timestamptz not null default now()
);
