-- =============================================================================
-- 007_enquiry_fields.sql — project enquiry details on the messages inbox
--
-- Adds structured columns for the project enquiry form. Existing contact-form
-- rows keep working (the new columns are null for them). RLS stays the same:
-- the public may INSERT only, and only the admin may read, update or delete.
-- Guarded; safe to run twice.
-- =============================================================================

do $$ begin
  alter table public.messages add column business_name text;
exception when duplicate_column then null; end $$;

do $$ begin
  alter table public.messages add column service text;
exception when duplicate_column then null; end $$;

do $$ begin
  alter table public.messages add column budget text;
exception when duplicate_column then null; end $$;

do $$ begin
  alter table public.messages add column timeline text;
exception when duplicate_column then null; end $$;

-- Public submissions may not mark themselves as read. The admin still manages
-- read state through the admin-only update policy below.
drop policy if exists "messages_public_insert" on public.messages;
create policy "messages_public_insert" on public.messages
  for insert to anon, authenticated with check (is_read = false);

-- Keep the admin-only read/update/delete policies explicitly in place.
-- (005 already creates these; repeating them here keeps the intent clear and
-- safe if this migration is applied to an older database.)
drop policy if exists "messages_admin_select" on public.messages;
create policy "messages_admin_select" on public.messages
  for select to authenticated using (public.is_admin());

drop policy if exists "messages_admin_update" on public.messages;
create policy "messages_admin_update" on public.messages
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "messages_admin_delete" on public.messages;
create policy "messages_admin_delete" on public.messages
  for delete to authenticated using (public.is_admin());
