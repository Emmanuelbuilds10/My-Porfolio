-- 010_care_plan_features.sql — keep four short bullets on each care plan

update public.care_plans
set features = array[
  'Monthly updates',
  'Broken-link checks',
  '1 hour of changes',
  'Email support'
]::text[]
where slug = 'basic-care';

update public.care_plans
set features = array[
  'Updates and backups',
  '3 hours of changes',
  'Email and WhatsApp support',
  'Monthly summary'
]::text[]
where slug = 'standard-care';

update public.care_plans
set features = array[
  'Updates and backups',
  '6 hours of changes',
  'Priority support',
  'Monthly report and review call'
]::text[]
where slug = 'premium-care';
