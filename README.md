# Origami Software Solutions (Phase 1)
1. Create a Supabase project, open SQL Editor, run `supabase/schema.sql`.
2. Authentication > Users > Add user (email + password). Turn off public sign-ups in Auth settings.
3. Make yourself admin: `update profiles set role='admin' where id=(select id from auth.users where email='YOU@EMAIL');`
4. `cp .env.example .env.local` and paste your project URL + anon key (Project Settings > API).
5. `npm install` then `npm run dev`. Admin: http://localhost:3000/admin/login
