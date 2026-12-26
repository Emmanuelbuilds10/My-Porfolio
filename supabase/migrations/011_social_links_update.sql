-- =============================================================================
-- 011_social_links_update.sql — Update footer social profile links
--
-- Replaces the old Dribbble and LinkedIn handles with the current ones.
-- Safe to run more than once.
-- =============================================================================

update public.site_settings
set
  behance_url = 'https://dribbble.com/emmanuelbuilds',
  linkedin_url = 'https://www.linkedin.com/in/emmanuelbuilds'
where id = 1;
