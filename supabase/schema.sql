create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = (select auth.uid())
  );
$$;

create table if not exists public.tour_categories (
  id text primary key,
  eyebrow text not null default '',
  title text not null,
  subtitle text not null default '',
  description text not null default '',
  cta text not null default 'Explore tours',
  bg text not null default '',
  accent text not null default 'mountains',
  published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.tours (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  days text not null,
  level text not null default '',
  image text not null default '',
  price numeric(12, 2) not null default 0 check (price >= 0),
  category_id text not null references public.tour_categories (id) on update cascade on delete restrict,
  description text not null default '',
  highlights jsonb not null default '[]'::jsonb,
  included jsonb not null default '[]'::jsonb,
  excluded jsonb not null default '[]'::jsonb,
  route_stops jsonb not null default '[]'::jsonb,
  gallery jsonb not null default '[]'::jsonb,
  published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.tours
  add column if not exists description text not null default '',
  add column if not exists highlights jsonb not null default '[]'::jsonb,
  add column if not exists included jsonb not null default '[]'::jsonb,
  add column if not exists excluded jsonb not null default '[]'::jsonb,
  add column if not exists route_stops jsonb not null default '[]'::jsonb,
  add column if not exists gallery jsonb not null default '[]'::jsonb;

do $$
begin
  if exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'tour_categories'
      and column_name = 'highlights'
  ) and exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'tour_categories' and column_name = 'included'
  ) and exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'tour_categories' and column_name = 'excluded'
  ) and exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'tour_categories' and column_name = 'route_stops'
  ) then
    execute $migration$
      update public.tours as t
      set description = case
            when t.description = '' then c.description
            else t.description
          end,
          highlights = case
            when coalesce(t.highlights, '[]'::jsonb) = '[]'::jsonb then c.highlights
            else t.highlights
          end,
          included = case
            when coalesce(t.included, '[]'::jsonb) = '[]'::jsonb then c.included
            else t.included
          end,
          excluded = case
            when coalesce(t.excluded, '[]'::jsonb) = '[]'::jsonb then c.excluded
            else t.excluded
          end,
          route_stops = case
            when coalesce(t.route_stops, '[]'::jsonb) = '[]'::jsonb then c.route_stops
            else t.route_stops
          end
      from public.tour_categories as c
      where t.category_id = c.id
    $migration$;
  end if;
end
$$;

update public.tours
set route_stops = '[]'::jsonb
where route_stops is null;

alter table public.tours
  alter column route_stops set default '[]'::jsonb,
  alter column route_stops set not null;

alter table public.tour_categories
  drop column if exists highlights,
  drop column if exists included,
  drop column if exists excluded,
  drop column if exists route_stops;

create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  eyebrow text not null default '',
  description text not null default '',
  image text not null default '',
  image_alt text not null default '',
  published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.site_content (
  key text primary key,
  value text not null default '',
  group_name text not null default 'General',
  updated_at timestamptz not null default now()
);

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 320),
  message text not null check (char_length(message) between 1 and 5000),
  phone text,
  tour_title text,
  departure date,
  travelers integer check (travelers is null or travelers between 1 and 100),
  status text not null default 'new' check (status in ('new', 'in_progress', 'closed')),
  created_at timestamptz not null default now()
);

create index if not exists tours_category_order_idx
  on public.tours (category_id, sort_order);
create index if not exists inquiries_created_at_idx
  on public.inquiries (created_at desc);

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

drop trigger if exists tour_categories_set_updated_at on public.tour_categories;
create trigger tour_categories_set_updated_at
before update on public.tour_categories
for each row execute function public.set_updated_at();

drop trigger if exists tours_set_updated_at on public.tours;
create trigger tours_set_updated_at
before update on public.tours
for each row execute function public.set_updated_at();

drop trigger if exists experiences_set_updated_at on public.experiences;
create trigger experiences_set_updated_at
before update on public.experiences
for each row execute function public.set_updated_at();

drop trigger if exists site_content_set_updated_at on public.site_content;
create trigger site_content_set_updated_at
before update on public.site_content
for each row execute function public.set_updated_at();

alter table public.admin_users enable row level security;
alter table public.tour_categories enable row level security;
alter table public.tours enable row level security;
alter table public.experiences enable row level security;
alter table public.site_content enable row level security;
alter table public.inquiries enable row level security;

drop policy if exists "Admins can view their own admin record" on public.admin_users;
create policy "Admins can view their own admin record"
on public.admin_users for select to authenticated
using (user_id = (select auth.uid()));

drop policy if exists "Public can read published tour categories" on public.tour_categories;
create policy "Public can read published tour categories"
on public.tour_categories for select to anon, authenticated
using (published or (select public.is_admin()));

drop policy if exists "Admins manage tour categories" on public.tour_categories;
create policy "Admins manage tour categories"
on public.tour_categories for all to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

drop policy if exists "Public can read published tours" on public.tours;
create policy "Public can read published tours"
on public.tours for select to anon, authenticated
using (
  published
  and exists (
    select 1 from public.tour_categories c
    where c.id = category_id and c.published
  )
  or (select public.is_admin())
);

drop policy if exists "Admins manage tours" on public.tours;
create policy "Admins manage tours"
on public.tours for all to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

drop policy if exists "Public can read published experiences" on public.experiences;
create policy "Public can read published experiences"
on public.experiences for select to anon, authenticated
using (published or (select public.is_admin()));

drop policy if exists "Admins manage experiences" on public.experiences;
create policy "Admins manage experiences"
on public.experiences for all to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

drop policy if exists "Public can read site content" on public.site_content;
create policy "Public can read site content"
on public.site_content for select to anon, authenticated
using (true);

drop policy if exists "Admins manage site content" on public.site_content;
create policy "Admins manage site content"
on public.site_content for all to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

drop policy if exists "Visitors can submit inquiries" on public.inquiries;
create policy "Visitors can submit inquiries"
on public.inquiries for insert to anon, authenticated
with check (
  char_length(trim(name)) between 1 and 120
  and char_length(trim(email)) between 3 and 320
  and char_length(trim(message)) between 1 and 5000
);

drop policy if exists "Admins manage inquiries" on public.inquiries;
create policy "Admins manage inquiries"
on public.inquiries for all to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

grant select on public.tour_categories, public.tours, public.experiences, public.site_content to anon, authenticated;
revoke insert on public.inquiries from anon;
grant insert (name, email, message, phone, tour_title, departure, travelers)
  on public.inquiries to anon;
grant select, insert, update, delete on public.admin_users, public.tour_categories, public.tours, public.experiences, public.site_content, public.inquiries to authenticated;

insert into public.site_content (key, value, group_name)
values
  ('home.hero.eyebrow', 'DISCOVER MONGOLIA', 'Home'),
  ('home.hero.title', 'Extraordinary Journeys Through Timeless Lands', 'Home'),
  ('home.hero.description', 'From vast steppes to ancient traditions, Mongolia offers unforgettable experiences for every traveler.', 'Home'),
  ('home.hero.image', '/images/2.jpg', 'Home'),
  ('home.hero.primary.label', 'Explore Our Tours', 'Home'),
  ('home.hero.primary.href', '/tours', 'Home'),
  ('home.hero.secondary.label', 'Discover Mongolia', 'Home'),
  ('home.hero.secondary.href', '#adventure', 'Home'),
  ('home.contact.title', 'Start Your Mongolia Journey', 'Home'),
  ('home.contact.description', 'Tell us what you have in mind, and start planning an unforgettable adventure across Mongolia.', 'Home'),
  ('brand.name', 'Mongolia Travel Highlights', 'Brand'),
  ('brand.tagline', 'WILD • REAL • TIMELESS', 'Brand'),
  ('brand.logo', '', 'Brand'),
  ('brand.description', 'Discover Mongolia''s vast landscapes and living traditions with us.', 'Brand'),
  ('brand.phone', '+976 0000 0000', 'Brand'),
  ('brand.email', 'info@mongoliatravelhighlights.com', 'Brand'),
  ('brand.location', 'Ulaanbaatar, Mongolia', 'Brand'),
  ('seo.title', 'Mongolia Tours & Travel | Mongolia Travel Highlights', 'SEO'),
  ('seo.description', 'Explore Mongolia with private and small-group Gobi, nomadic, adventure and luxury tours.', 'SEO'),
  ('seo.keywords', 'Mongolia tours, Mongolia travel, Gobi Desert tours, nomadic tours Mongolia', 'SEO'),
  ('about.hero.title', 'Mongolia is more than a destination', 'About'),
  ('about.hero.description', 'It is a feeling of space, a welcome at the ger door and a connection to a land that stays with you long after the journey ends.', 'About'),
  ('about.story.title', 'Made for the curious, guided by local roots', 'About'),
  ('about.story.description', 'We bring travelers closer to Mongolia''s extraordinary landscapes and living culture through carefully designed journeys. From the first step on the open steppe to sharing stories with local families, we want every moment to feel genuine, considered and personal.', 'About'),
  ('about.hero.image', '/images/nomadic-life4.jpg', 'About'),
  ('about.story.image', '/images/1-slide-mongolia-traditional-clothing-musicians-yurts-pano.jpg', 'About'),
  ('experiences.hero.title', 'Do more than just see Mongolia', 'Experiences'),
  ('experiences.hero.description', 'Ride across the steppe, meet nomadic families and discover the traditions that make a journey here unforgettable.', 'Experiences'),
  ('experiences.hero.image', '/images/hero-detail.jpg', 'Experiences'),
  ('experiences.section.title', 'Unforgettable things to do', 'Experiences'),
  ('experiences.section.description', 'From a ride through open country to a night in a family ger, make space for the moments that bring Mongolia to life.', 'Experiences'),
  ('tours.hero.image', '/images/hero-bg.jpg', 'Tours')
on conflict (key) do nothing;

-- Create the first admin account in Supabase Auth, then run:
-- insert into public.admin_users (user_id)
-- select id from auth.users where email = 'admin@example.com';
