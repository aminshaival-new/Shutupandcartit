-- ============================================
-- ShutUpAndCartIt - Supabase Database Schema
-- ============================================

-- Enable extensions
create extension if not exists "uuid-ossp";
create extension if not exists "vector";

-- ============================================
-- CATEGORIES
-- ============================================
create table if not exists categories (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text unique not null,
  icon text,
  description text,
  color text default '#FF6B35',
  product_count integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ============================================
-- TAGS
-- ============================================
create table if not exists tags (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text unique not null,
  created_at timestamptz default now()
);

-- ============================================
-- PRODUCTS
-- ============================================
create table if not exists products (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text unique not null,
  category_id uuid references categories(id) on delete set null,
  description text,
  short_description text,
  price numeric(10,2) not null default 0,
  original_price numeric(10,2) not null default 0,
  discount integer default 0,
  affiliate_url text,
  image text,
  gallery jsonb default '[]',
  pros jsonb default '[]',
  cons jsonb default '[]',
  rating numeric(3,2) default 0,
  review_count integer default 0,
  featured boolean default false,
  trending boolean default false,
  published boolean default false,
  seo_title text,
  seo_description text,
  seo_keywords text,
  embedding vector(1536), -- for semantic search
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ============================================
-- PRODUCT TAGS (junction)
-- ============================================
create table if not exists product_tags (
  product_id uuid references products(id) on delete cascade,
  tag_id uuid references tags(id) on delete cascade,
  primary key (product_id, tag_id)
);

-- ============================================
-- PRODUCT IMAGES
-- ============================================
create table if not exists product_images (
  id uuid primary key default uuid_generate_v4(),
  product_id uuid references products(id) on delete cascade,
  url text not null,
  alt text,
  sort_order integer default 0,
  created_at timestamptz default now()
);

-- ============================================
-- AUTHORS
-- ============================================
create table if not exists authors (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text unique not null,
  avatar text,
  bio text,
  role text,
  twitter text,
  created_at timestamptz default now()
);

-- ============================================
-- BLOG POSTS
-- ============================================
create table if not exists blog_posts (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  slug text unique not null,
  excerpt text,
  content text,
  cover_image text,
  author_id uuid references authors(id) on delete set null,
  category text,
  tags jsonb default '[]',
  read_time integer default 5,
  published boolean default false,
  featured boolean default false,
  seo_title text,
  seo_description text,
  views integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ============================================
-- REVIEWS
-- ============================================
create table if not exists reviews (
  id uuid primary key default uuid_generate_v4(),
  product_id uuid references products(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  user_name text,
  user_avatar text,
  rating integer check (rating >= 1 and rating <= 5),
  title text,
  body text,
  verified boolean default false,
  helpful_count integer default 0,
  created_at timestamptz default now()
);

-- ============================================
-- NEWSLETTER SUBSCRIBERS
-- ============================================
create table if not exists newsletter_subscribers (
  id uuid primary key default uuid_generate_v4(),
  email text unique not null,
  name text,
  subscribed_at timestamptz default now(),
  active boolean default true,
  source text,
  referrer text
);

-- ============================================
-- AFFILIATE CLICKS
-- ============================================
create table if not exists affiliate_clicks (
  id uuid primary key default uuid_generate_v4(),
  product_id uuid references products(id) on delete set null,
  product_name text,
  affiliate_url text,
  country text,
  device text,
  browser text,
  referrer text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  session_id text,
  user_id uuid references auth.users(id) on delete set null,
  clicked_at timestamptz default now()
);

-- ============================================
-- SAVED PRODUCTS
-- ============================================
create table if not exists saved_products (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade,
  product_id uuid references products(id) on delete cascade,
  saved_at timestamptz default now(),
  unique(user_id, product_id)
);

-- ============================================
-- DEAL ALERTS
-- ============================================
create table if not exists deal_alerts (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade,
  product_id uuid references products(id) on delete cascade,
  target_price numeric(10,2),
  active boolean default true,
  created_at timestamptz default now()
);

-- ============================================
-- DEALS
-- ============================================
create table if not exists deals (
  id uuid primary key default uuid_generate_v4(),
  product_id uuid references products(id) on delete cascade,
  deal_type text check (deal_type in ('flash', 'today', 'limited', 'trending')),
  expires_at timestamptz,
  extra_discount integer default 0,
  badge_text text,
  active boolean default true,
  created_at timestamptz default now()
);

-- ============================================
-- SEARCH QUERIES (analytics)
-- ============================================
create table if not exists search_queries (
  id uuid primary key default uuid_generate_v4(),
  query text not null,
  results_count integer default 0,
  user_id uuid references auth.users(id) on delete set null,
  created_at timestamptz default now()
);

-- ============================================
-- SITE SETTINGS
-- ============================================
create table if not exists settings (
  id uuid primary key default uuid_generate_v4(),
  key text unique not null,
  value jsonb,
  updated_at timestamptz default now()
);

-- ============================================
-- ANALYTICS (aggregated)
-- ============================================
create table if not exists analytics (
  id uuid primary key default uuid_generate_v4(),
  date date not null,
  page_views integer default 0,
  unique_visitors integer default 0,
  affiliate_clicks integer default 0,
  newsletter_signups integer default 0,
  revenue_estimate numeric(10,2) default 0,
  unique(date)
);

-- ============================================
-- INDEXES
-- ============================================
create index if not exists idx_products_slug on products(slug);
create index if not exists idx_products_category on products(category_id);
create index if not exists idx_products_featured on products(featured) where featured = true;
create index if not exists idx_products_trending on products(trending) where trending = true;
create index if not exists idx_products_published on products(published) where published = true;
create index if not exists idx_blog_posts_slug on blog_posts(slug);
create index if not exists idx_affiliate_clicks_product on affiliate_clicks(product_id);
create index if not exists idx_affiliate_clicks_date on affiliate_clicks(clicked_at);
create index if not exists idx_newsletter_email on newsletter_subscribers(email);

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================
alter table products enable row level security;
alter table blog_posts enable row level security;
alter table reviews enable row level security;
alter table newsletter_subscribers enable row level security;
alter table saved_products enable row level security;
alter table deal_alerts enable row level security;

-- Public read access to published products
create policy "Public can read published products"
  on products for select
  using (published = true);

-- Admin full access (via service role)
-- Public read for blog posts
create policy "Public can read published blog posts"
  on blog_posts for select
  using (published = true);

-- Users can manage their own saved products
create policy "Users can manage own saved products"
  on saved_products for all
  using (auth.uid() = user_id);

-- Users can manage their own deal alerts
create policy "Users can manage own deal alerts"
  on deal_alerts for all
  using (auth.uid() = user_id);

-- ============================================
-- FUNCTIONS
-- ============================================

-- Update product category count
create or replace function update_category_count()
returns trigger as $$
begin
  update categories
  set product_count = (
    select count(*) from products
    where category_id = coalesce(new.category_id, old.category_id)
    and published = true
  )
  where id = coalesce(new.category_id, old.category_id);
  return coalesce(new, old);
end;
$$ language plpgsql;

create or replace trigger trigger_update_category_count
after insert or update or delete on products
for each row execute function update_category_count();

-- Auto-update timestamps
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create or replace trigger trigger_products_updated_at
before update on products
for each row execute function update_updated_at();

create or replace trigger trigger_blog_posts_updated_at
before update on blog_posts
for each row execute function update_updated_at();
