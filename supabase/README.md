# Supabase setup (owner-run)

The app does not change the database. The project owner runs these scripts by hand in the Supabase dashboard (**SQL Editor**), in order:

| Script | What it does | ADR |
|---|---|---|
| `sql/001_profiles.sql` | `public.profiles` (id, role, created_at), row level security (each user reads only their own row), a new-user trigger, and a guard so no one can change a role through the API | 0002 |

Afterwards, run the denial tests in `knowledge/supabase-auth-engineer/examples/profiles-rls.sql.md` and record the results in `docs/security.md` §8.

Dashboard settings (Authentication): set the Site URL to `https://cosmosstaracademy.netlify.app/account/`; add the redirect URLs `https://cosmosstaracademy.netlify.app/account/` and `http://localhost:8080/account/`; turn on email confirmation; turn on the Google provider. The Google client secret is stored only in the Supabase dashboard. See `knowledge/supabase-auth-engineer/project-settings.md`.
