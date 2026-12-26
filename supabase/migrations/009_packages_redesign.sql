-- =============================================================================
-- 009_packages_redesign.sql — package delivery times, shared add-ons and the
-- redesigned package catalogue.
--
-- Safe to run twice. Existing rows are updated, not deleted. "Business Plus"
-- and any booking/appointment package are unpublished, never deleted. Care
-- plans are not touched.
-- =============================================================================

-- ---------------------------------------------------------------------------
-- service_packages: delivery time
-- ---------------------------------------------------------------------------
do $$ begin
  alter table public.service_packages add column delivery text not null default '';
exception when duplicate_column then null; end $$;

-- ---------------------------------------------------------------------------
-- service_addons: shared add-ons shown once below the package cards
-- ---------------------------------------------------------------------------
create table if not exists public.service_addons (
  id           uuid primary key default gen_random_uuid(),
  name         text not null,
  price        text not null default '',
  group_key    text not null default 'general'
                 check (group_key in ('general', 'ecommerce', 'custom')),
  sort_order   integer not null default 0,
  is_published boolean not null default true,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

drop trigger if exists service_addons_set_updated_at on public.service_addons;
create trigger service_addons_set_updated_at
  before update on public.service_addons
  for each row execute function public.set_updated_at();

alter table public.service_addons enable row level security;

drop policy if exists "service_addons_public_read" on public.service_addons;
create policy "service_addons_public_read" on public.service_addons
  for select to anon, authenticated
  using (is_published or public.is_admin());

drop policy if exists "service_addons_admin_write" on public.service_addons;
create policy "service_addons_admin_write" on public.service_addons
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- Seed the shared add-ons once. Re-running this migration never duplicates them.
insert into public.service_addons (name, price, group_key, sort_order, is_published)
select v.name, v.price, v.group_key, v.sort_order, true
from (values
  ('Extra page', '₦15,000', 'general', 1),
  ('Extra revision round', '₦15,000', 'general', 2),
  ('Extra section (Landing Page)', '₦10,000', 'general', 3),
  ('Blog or news section', '₦50,000', 'general', 4),
  ('Online booking system', 'from ₦150,000', 'general', 5),
  ('Extra enquiry form', '₦15,000', 'general', 6),
  ('Basic SEO setup', '₦20,000', 'general', 7),
  ('Fuller SEO setup', '₦30,000', 'general', 8),
  ('Google Business Profile setup', '₦15,000', 'general', 9),
  ('Copywriting', 'from ₦20,000 per page', 'general', 10),
  ('Logo design', 'from ₦30,000', 'general', 11),
  ('Domain and hosting setup', '₦10,000', 'general', 12),
  ('Extra products', '₦10,000 per 20', 'ecommerce', 13),
  ('Discount codes', '₦30,000', 'ecommerce', 14),
  ('Product descriptions', 'from ₦1,500 each', 'ecommerce', 15),
  ('Training session', '₦30,000', 'custom', 16),
  ('Extra features and integrations', 'quoted separately', 'custom', 17)
) as v(name, price, group_key, sort_order)
where not exists (select 1 from public.service_addons);

-- ---------------------------------------------------------------------------
-- Packages: 6 published packages in order.
-- Features hold the 3 card highlights. Limits hold the 4 short "More details"
-- lines. Shared exclusions now live once under "Applies to all packages", so
-- repeated exclusion lists are cleared from each package.
-- ---------------------------------------------------------------------------
insert into public.service_packages
  (slug, name, price_ngn, price_usd, delivery, is_from, is_custom, description,
   features, receives, limits, excludes, service_slug, is_highlighted,
   sort_order, is_published)
values
  ('landing-page', 'Landing Page', '₦90,000', '$150', '5–7 days', false, false,
   'One focused page built to present an offer and collect enquiries.',
   array['One page, up to 6 sections', 'WhatsApp or contact button', 'Mobile-friendly custom design']::text[],
   '{}'::text[],
   array['One revision round', 'Basic search title and description', 'Live on your domain', 'Enquiries sent to your email or WhatsApp']::text[],
   '{}'::text[],
   'landing-pages', false, 1, true),

  ('starter-website', 'Starter Website', '₦150,000', '$250', '7–10 days', false, false,
   'A clean starting point for a new business that needs a professional presence online.',
   array['Up to 3 pages', 'Custom mobile-friendly design', 'Contact form']::text[],
   '{}'::text[],
   array['One revision round', 'Basic search titles and description', 'Launch support', 'Handover note']::text[],
   '{}'::text[],
   'business-website-design', false, 2, true),

  ('business-website', 'Business Website', '₦300,000', '$500', '2–3 weeks', false, false,
   'A complete website for a growing business that needs to explain its services clearly.',
   array['Up to 6 pages', 'Custom design and layout', 'Enquiry forms']::text[],
   '{}'::text[],
   array['Two revision rounds', 'Basic search setup and sitemap', 'Basic training after launch', 'Online store is not included. Online booking is available as an add-on.']::text[],
   '{}'::text[],
   'multi-page-websites', true, 3, true),

  ('ecommerce-website', 'E-commerce Website', '₦600,000', '$1,000', '4–6 weeks', true, false,
   'An online store with product pages, cart and checkout.',
   array['Up to 20 products', 'Cart and Paystack checkout', 'Admin dashboard to manage products']::text[],
   '{}'::text[],
   array['Product and category pages', 'Two revision rounds', 'Product management walkthrough', 'Payment, delivery and tax rules confirmed before the build. Payment gateway fees are not included.']::text[],
   '{}'::text[],
   'ecommerce-websites', false, 4, true),

  ('website-redesign', 'Website Redesign', '₦200,000', '$350', '2–3 weeks', true, false,
   'A fresh design for an existing website, keeping the content that still works.',
   array['Review of the current site', 'New structure and navigation', 'Fresh responsive design']::text[],
   '{}'::text[],
   array['Content moved over where it fits', 'Redirects for key old pages', 'Two revision rounds', 'New content is not written for you']::text[],
   '{}'::text[],
   'website-redesign', false, 5, true),

  ('custom-web-applications', 'Custom Web Application', '₦800,000', '$1,500', 'Set in quote', true, false,
   'Dashboards, portals and custom tools priced after a discovery session.',
   array['Discovery session', 'Written scope and feature list', 'Clear timeline and quote']::text[],
   '{}'::text[],
   array['Design, build, testing and handover', 'Admin area', 'Features limited to the written scope', 'Changes outside scope are quoted separately']::text[],
   '{}'::text[],
   'custom-web-applications', false, 6, true)
on conflict (slug) do update set
  name = excluded.name,
  price_ngn = excluded.price_ngn,
  price_usd = excluded.price_usd,
  delivery = excluded.delivery,
  is_from = excluded.is_from,
  is_custom = excluded.is_custom,
  description = excluded.description,
  features = excluded.features,
  receives = excluded.receives,
  limits = excluded.limits,
  excludes = excluded.excludes,
  service_slug = excluded.service_slug,
  is_highlighted = excluded.is_highlighted,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

-- Unpublish retired packages. Rows stay in the database for the admin.
update public.service_packages
set is_published = false
where slug = 'business-plus'
   or lower(slug) like '%booking%'
   or lower(name) like '%booking%'
   or lower(name) like '%appointment%';
