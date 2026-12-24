-- =============================================================================
-- 008_admin_catalog.sql — admin-managed services, packages, care plans,
-- testimonials and contact settings
--
-- Everything is guarded; safe to run twice. Public visitors can read published
-- rows only. The authenticated admin (public.is_admin()) can read and write
-- every row. Existing tables and data are left untouched.
-- =============================================================================

-- ---------------------------------------------------------------------------
-- site_settings: admin-editable phone and WhatsApp number
-- ---------------------------------------------------------------------------
do $$ begin
  alter table public.site_settings add column phone text;
exception when duplicate_column then null; end $$;

do $$ begin
  alter table public.site_settings add column whatsapp_number text;
exception when duplicate_column then null; end $$;

-- ---------------------------------------------------------------------------
-- services
-- ---------------------------------------------------------------------------
create table if not exists public.services (
  id           uuid primary key default gen_random_uuid(),
  slug         text not null unique,
  title        text not null,
  short_title  text not null default '',
  tagline      text not null default '',
  icon         text not null default 'layout',
  what         text not null default '',
  who          text not null default '',
  included     text[] not null default '{}',
  receives     text[] not null default '{}',
  sort_order   integer not null default 0,
  is_published boolean not null default true,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

drop trigger if exists services_set_updated_at on public.services;
create trigger services_set_updated_at
  before update on public.services
  for each row execute function public.set_updated_at();

alter table public.services enable row level security;

drop policy if exists "services_public_read" on public.services;
create policy "services_public_read" on public.services
  for select to anon, authenticated
  using (is_published or public.is_admin());

drop policy if exists "services_admin_write" on public.services;
create policy "services_admin_write" on public.services
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- service_packages
-- ---------------------------------------------------------------------------
create table if not exists public.service_packages (
  id             uuid primary key default gen_random_uuid(),
  slug           text not null unique,
  name           text not null,
  price_ngn      text not null default '',
  price_usd      text not null default '',
  is_from        boolean not null default false,
  is_custom      boolean not null default false,
  description    text not null default '',
  features       text[] not null default '{}',
  receives       text[] not null default '{}',
  limits         text[] not null default '{}',
  excludes       text[] not null default '{}',
  service_slug   text,
  is_highlighted boolean not null default false,
  sort_order     integer not null default 0,
  is_published   boolean not null default true,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

drop trigger if exists service_packages_set_updated_at on public.service_packages;
create trigger service_packages_set_updated_at
  before update on public.service_packages
  for each row execute function public.set_updated_at();

alter table public.service_packages enable row level security;

drop policy if exists "service_packages_public_read" on public.service_packages;
create policy "service_packages_public_read" on public.service_packages
  for select to anon, authenticated
  using (is_published or public.is_admin());

drop policy if exists "service_packages_admin_write" on public.service_packages;
create policy "service_packages_admin_write" on public.service_packages
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- care_plans
-- ---------------------------------------------------------------------------
create table if not exists public.care_plans (
  id             uuid primary key default gen_random_uuid(),
  slug           text not null unique,
  name           text not null,
  price_ngn      text not null default '',
  price_usd      text not null default '',
  description    text not null default '',
  features       text[] not null default '{}',
  limits         text[] not null default '{}',
  excludes       text[] not null default '{}',
  is_highlighted boolean not null default false,
  sort_order     integer not null default 0,
  is_published   boolean not null default true,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

drop trigger if exists care_plans_set_updated_at on public.care_plans;
create trigger care_plans_set_updated_at
  before update on public.care_plans
  for each row execute function public.set_updated_at();

alter table public.care_plans enable row level security;

drop policy if exists "care_plans_public_read" on public.care_plans;
create policy "care_plans_public_read" on public.care_plans
  for select to anon, authenticated
  using (is_published or public.is_admin());

drop policy if exists "care_plans_admin_write" on public.care_plans;
create policy "care_plans_admin_write" on public.care_plans
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- testimonials (published ones appear on the homepage)
-- ---------------------------------------------------------------------------
create table if not exists public.testimonials (
  id           uuid primary key default gen_random_uuid(),
  quote        text not null,
  name         text not null,
  role         text not null default '',
  avatar_url   text,
  sort_order   integer not null default 0,
  is_published boolean not null default false,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

drop trigger if exists testimonials_set_updated_at on public.testimonials;
create trigger testimonials_set_updated_at
  before update on public.testimonials
  for each row execute function public.set_updated_at();

alter table public.testimonials enable row level security;

drop policy if exists "testimonials_public_read" on public.testimonials;
create policy "testimonials_public_read" on public.testimonials
  for select to anon, authenticated
  using (is_published or public.is_admin());

drop policy if exists "testimonials_admin_write" on public.testimonials;
create policy "testimonials_admin_write" on public.testimonials
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- Default catalogue rows (match src/lib/services.ts). Existing rows are kept.
-- ---------------------------------------------------------------------------

-- Services
insert into public.services (slug, title, short_title, tagline, icon, what, who, included, receives, sort_order, is_published) values ('business-website-design', 'Business Website Design and Development', 'Business Website', 'A professional website that explains what you do and turns visitors into enquiries.', 'layout', 'A custom website designed around your business, your services and the people you want to reach. I plan the pages, write the structure with you, then design and build a site that is clear, fast and easy to use.', 'Small and medium-sized businesses that need a strong online home, or businesses whose current website no longer reflects the quality of their work.', array['A short discovery call to understand your business and goals', 'Page plan and content structure before design starts', 'Custom design for your key pages', 'Responsive build for mobile, tablet and desktop', 'Basic on-page search setup: titles, descriptions and sitemap', 'Launch support and a walkthrough of how to use the site']::text[], array['A live website connected to your domain', 'A clear, editable page structure', 'Contact and enquiry forms that send messages to you', 'A short handover note with access details']::text[], 1, true) on conflict (slug) do nothing;
insert into public.services (slug, title, short_title, tagline, icon, what, who, included, receives, sort_order, is_published) values ('landing-pages', 'Landing Page Design and Development', 'Landing Page', 'One focused page built to present an offer and collect enquiries.', 'mouse-pointer-click', 'A single-page website built around one goal, such as promoting a service, launching a product or collecting bookings. Every section guides the visitor toward one clear action.', 'Businesses running ads, launching a new offer or testing an idea that needs a clear page to send visitors to.', array['A clear page plan with one main call to action', 'Custom design for the page sections', 'Responsive build with fast image loading', 'One enquiry or sign-up form', 'Basic search titles and description']::text[], array['A live landing page on your domain or a subdomain', 'A form that delivers leads to your email or inbox', 'A simple layout you can extend later']::text[], 2, true) on conflict (slug) do nothing;
insert into public.services (slug, title, short_title, tagline, icon, what, who, included, receives, sort_order, is_published) values ('multi-page-websites', 'Multi-page Websites', 'Multi-page Websites', 'A complete website with all the pages your business needs.', 'files', 'A full website with several pages, such as Home, About, Services, Portfolio, Blog and Contact. The pages share one navigation, one design system and a consistent structure.', 'Growing businesses that need more than one page to explain their services, show their work and answer common customer questions.', array['Site structure and navigation plan', 'Design for each page template', 'Responsive build with shared header and footer', 'Enquiry form and contact details', 'Basic search setup and sitemap']::text[], array['A complete website on your domain', 'Consistent pages that are easy for visitors to browse', 'A content structure you can grow with new pages']::text[], 3, true) on conflict (slug) do nothing;
insert into public.services (slug, title, short_title, tagline, icon, what, who, included, receives, sort_order, is_published) values ('website-redesign', 'Website Redesign', 'Website Redesign', 'A fresh, modern website built on your existing content and domain.', 'refresh-cw', 'I review your current website, keep the content that still works and rebuild the design and structure around your business today. The goal is a site that looks current, loads well and is easy to use on phones.', 'Businesses with an outdated or hard-to-use website that want a better online presence without starting from zero.', array['Review of your current pages and content', 'New page structure and navigation', 'Fresh responsive design', 'Content migration from the old site where it still fits', 'Redirects for important old links where possible', 'Basic search titles and descriptions']::text[], array['A redesigned live website on your domain', 'Improved mobile layout and clearer calls to action', 'A list of old URLs and where they now point']::text[], 4, true) on conflict (slug) do nothing;
insert into public.services (slug, title, short_title, tagline, icon, what, who, included, receives, sort_order, is_published) values ('ecommerce-websites', 'E-commerce Websites', 'E-commerce Websites', 'An online store that makes it simple to browse and buy your products.', 'shopping-bag', 'An online store with product pages, categories, a cart and checkout. I set up the store structure and design it around your products and the way your customers like to shop.', 'Businesses that want to sell products online and need a store that looks trustworthy and works well on mobile.', array['Product and category structure', 'Custom store design', 'Product pages with images, prices and options', 'Cart and checkout setup', 'Payment and delivery options confirmed before build']::text[], array['A live online store on your domain', 'A simple way to add and manage products', 'A checkout flow tested before launch']::text[], 5, true) on conflict (slug) do nothing;
insert into public.services (slug, title, short_title, tagline, icon, what, who, included, receives, sort_order, is_published) values ('booking-systems', 'Booking and Appointment Systems', 'Booking Systems', 'Let customers book your services or appointments online.', 'calendar-check', 'A booking page or system where customers choose a service, pick a time and send a request or pay a deposit. I confirm the exact booking rules with you before building.', 'Service businesses such as salons, clinics, consultants, tutors and studios that spend time arranging appointments by message or phone.', array['Booking rules and availability plan', 'Service and time selection flow', 'Enquiry or booking confirmation messages', 'Responsive design for the booking pages', 'Setup of the booking tool or custom flow agreed in the quote']::text[], array['A live booking page connected to your website', 'A clear way to see and manage bookings', 'A walkthrough of how the booking flow works']::text[], 6, true) on conflict (slug) do nothing;
insert into public.services (slug, title, short_title, tagline, icon, what, who, included, receives, sort_order, is_published) values ('website-maintenance', 'Website Maintenance and Updates', 'Website Maintenance', 'Ongoing care so your website stays fast, secure and up to date.', 'life-buoy', 'Regular updates, small content changes and checks on your website after launch. You get a reliable person to contact when something needs to change or stops working.', 'Business owners who want their website looked after but do not have the time or skills to do it themselves.', array['Software and plugin updates within the agreed plan', 'Small text, image and content changes', 'Routine checks for broken links and errors', 'Backups and basic security checks', 'Priority email or WhatsApp support during the plan']::text[], array['A monthly plan with a clear list of what is covered', 'A record of updates and changes', 'A friendly point of contact for website issues']::text[], 7, true) on conflict (slug) do nothing;
insert into public.services (slug, title, short_title, tagline, icon, what, who, included, receives, sort_order, is_published) values ('custom-web-applications', 'Custom Web Applications', 'Custom Web Applications', 'Practical web tools built around how your business actually works.', 'blocks', 'Custom web tools such as dashboards, portals, internal systems or client-facing apps. Every project starts with a discovery step so the features and scope are clear before any build work begins.', 'Businesses that have outgrown spreadsheets or manual processes and need a focused tool that fits their workflow.', array['Discovery session to define the real problem', 'Written scope with features, timeline and quote', 'Design and build of the agreed features', 'Testing and launch support', 'Training or handover documentation']::text[], array['A working web application built to the agreed scope', 'An admin area for the people who need to manage it', 'A clear handover with next steps and support options']::text[], 8, true) on conflict (slug) do nothing;

-- Service packages
insert into public.service_packages (slug, name, price_ngn, price_usd, is_from, is_custom, description, features, receives, limits, excludes, service_slug, is_highlighted, sort_order, is_published) values ('starter-website', 'Starter Website', '₦150,000', '$250', false, false, 'A clean starting point for a new business that needs a professional presence online.', array['Up to 3 pages', 'Custom mobile-friendly design', 'Contact form', 'Basic search titles and description', 'One revision round', 'Launch support']::text[], array['A live website connected to your domain', 'A contact form that sends enquiries to your email', 'A short handover note with your access details']::text[], array['Up to 3 pages in total', 'One round of revisions on the agreed pages', 'One contact form; extra forms are quoted separately', 'Basic search titles and description only; ongoing search work is not included']::text[], array['Hosting, domain name and paid third-party tools', 'Content writing, photography and logo design', 'Extra pages, extra forms or new features outside the agreed scope', 'A care plan after launch (available separately)']::text[], 'business-website-design', false, 1, true) on conflict (slug) do nothing;
insert into public.service_packages (slug, name, price_ngn, price_usd, is_from, is_custom, description, features, receives, limits, excludes, service_slug, is_highlighted, sort_order, is_published) values ('business-website', 'Business Website', '₦300,000', '$500', false, false, 'A complete website for a growing business that needs to explain its services clearly.', array['Up to 6 pages', 'Custom design and layout', 'Services, About and Contact pages', 'Enquiry forms', 'Basic search setup and sitemap', 'Two revision rounds', 'Basic training after launch']::text[], array['A live website connected to your domain', 'Working enquiry forms that send messages to you', 'Basic training after launch', 'A short handover note with your access details']::text[], array['Up to 6 pages in total', 'Two rounds of revisions on the agreed pages', 'One design direction; a full rebrand is not included', 'Basic search setup only; ongoing search work is not included']::text[], array['Hosting, domain name and paid third-party tools', 'Content writing, photography and logo design', 'Online store, booking system or custom web app features', 'Extra pages and new features outside the agreed scope', 'A care plan after launch (available separately)']::text[], 'multi-page-websites', true, 2, true) on conflict (slug) do nothing;
insert into public.service_packages (slug, name, price_ngn, price_usd, is_from, is_custom, description, features, receives, limits, excludes, service_slug, is_highlighted, sort_order, is_published) values ('business-plus', 'Business Plus', '₦450,000', '$750', false, false, 'A larger website with room for more content, portfolios and growth.', array['Up to 10 pages', 'Custom design system', 'Portfolio or project pages', 'Blog or news section', 'Multiple enquiry forms', 'Basic search setup and sitemap', 'Three revision rounds', 'Training and handover notes']::text[], array['A live website connected to your domain', 'Working enquiry forms and a blog or news section', 'Training and handover notes']::text[], array['Up to 10 pages in total', 'Three rounds of revisions on the agreed pages', 'One blog or news section; advanced editorial features are quoted separately', 'Basic search setup only; ongoing search work is not included']::text[], array['Hosting, domain name and paid third-party tools', 'Content writing, photography and logo design', 'Online store, booking system or custom web app features', 'Extra pages and new features outside the agreed scope', 'A care plan after launch (available separately)']::text[], 'multi-page-websites', false, 3, true) on conflict (slug) do nothing;
insert into public.service_packages (slug, name, price_ngn, price_usd, is_from, is_custom, description, features, receives, limits, excludes, service_slug, is_highlighted, sort_order, is_published) values ('ecommerce-website', 'E-commerce Website', '₦500,000', '$850', true, false, 'An online store with product pages, cart and checkout.', array['Product and category pages', 'Cart and checkout setup', 'Payment and delivery options confirmed in the quote', 'Mobile-friendly store design', 'Product management walkthrough']::text[], array['A live online store connected to your domain', 'A tested cart and checkout flow', 'A product management walkthrough', 'A short handover note with your access details']::text[], array['Product and category count is agreed in your quote', 'Two rounds of revisions on the agreed templates', 'Payment, delivery and tax rules confirmed before the build starts', 'Product entry is limited to the agreed set; bulk upload is quoted separately']::text[], array['Hosting, domain name and paid third-party tools', 'Payment gateway transaction fees and monthly subscription fees', 'Product photography, copywriting and data entry for a large catalogue', 'Custom integrations and features outside the agreed scope', 'A care plan after launch (available separately)']::text[], 'ecommerce-websites', false, 4, true) on conflict (slug) do nothing;
insert into public.service_packages (slug, name, price_ngn, price_usd, is_from, is_custom, description, features, receives, limits, excludes, service_slug, is_highlighted, sort_order, is_published) values ('website-redesign', 'Website Redesign', '₦200,000', '$350', true, false, 'A fresh design for an existing website, keeping the content that still works.', array['Review of the current site', 'New page structure and navigation', 'Fresh responsive design', 'Content migration where it fits', 'Redirects for key old pages where possible']::text[], array['A redesigned live website on your domain', 'A list of old URLs and where they now point', 'A short handover note with your access details']::text[], array['Page count, content migration and redirects are agreed in your quote', 'Two rounds of revisions on the agreed pages', 'Existing content is reused where it fits; new content is not written for you', 'Redirects are set up only for important old links where possible']::text[], array['Hosting, domain name and paid third-party tools', 'New features that were not on the old website, unless quoted', 'Content writing, photography and logo design', 'Online store, booking system or custom web app features unless quoted', 'A care plan after launch (available separately)']::text[], 'website-redesign', false, 5, true) on conflict (slug) do nothing;
insert into public.service_packages (slug, name, price_ngn, price_usd, is_from, is_custom, description, features, receives, limits, excludes, service_slug, is_highlighted, sort_order, is_published) values ('custom-web-applications', 'Custom Web Applications', 'Custom quote', 'Custom quote', false, true, 'Dashboards, portals and custom tools priced after a discovery session.', array['Discovery session', 'Written scope and feature list', 'Clear timeline and quote', 'Build, testing and handover']::text[], array['A working web application built to the agreed scope', 'An admin area for the people who need to manage it', 'Training or handover documentation', 'A clear list of next steps and support options']::text[], array['Features are limited to the written scope agreed after discovery', 'Changes outside the agreed scope are quoted separately', 'Timeline, milestones and revision rounds are set in the quote']::text[], array['Hosting, domain name and third-party service fees', 'Ongoing maintenance unless agreed separately in a care plan or quote', 'Features not listed in the written scope', 'Data entry or migration unless listed in the scope']::text[], 'custom-web-applications', false, 6, true) on conflict (slug) do nothing;

-- Website care plans
insert into public.care_plans (slug, name, price_ngn, price_usd, description, features, limits, excludes, is_highlighted, sort_order, is_published) values ('basic-care', 'Basic', '₦20,000', '$35', 'Simple peace of mind for a small website.', array['Monthly software updates', 'Routine broken-link check', 'Up to 1 hour of small content changes', 'Email support']::text[], array['Covers one website', 'Up to 1 hour of small content changes each month', 'Unused change hours do not roll over', 'Email support only']::text[], array['New pages, new features and design changes', 'Hosting, domain name and third-party subscription fees', 'Urgent or out-of-hours work', 'Extra work above the monthly hours, unless quoted first']::text[], false, 1, true) on conflict (slug) do nothing;
insert into public.care_plans (slug, name, price_ngn, price_usd, description, features, limits, excludes, is_highlighted, sort_order, is_published) values ('standard-care', 'Standard', '₦40,000', '$65', 'Regular care for a business website that changes often.', array['Monthly software updates', 'Routine checks and backups', 'Up to 3 hours of content changes', 'Email and WhatsApp support', 'Monthly update summary']::text[], array['Covers one website', 'Up to 3 hours of content changes each month', 'Unused change hours do not roll over', 'Email and WhatsApp support during working hours']::text[], array['New pages, new features and design changes beyond small fixes', 'Hosting, domain name and third-party subscription fees', 'Urgent or out-of-hours work', 'Extra work above the monthly hours, unless quoted first']::text[], true, 2, true) on conflict (slug) do nothing;
insert into public.care_plans (slug, name, price_ngn, price_usd, description, features, limits, excludes, is_highlighted, sort_order, is_published) values ('premium-care', 'Premium', '₦75,000', '$120', 'Priority support for a website your business depends on.', array['Updates, checks and backups', 'Up to 6 hours of content changes', 'Priority email and WhatsApp support', 'Small improvements and fixes', 'Monthly report and review call']::text[], array['Covers one website', 'Up to 6 hours of content changes each month', 'Unused change hours do not roll over', 'Priority email and WhatsApp support during working hours']::text[], array['New pages, new features and full redesigns', 'Hosting, domain name and third-party subscription fees', 'Out-of-hours work unless agreed in advance', 'Extra work above the monthly hours, unless quoted first']::text[], false, 3, true) on conflict (slug) do nothing;
