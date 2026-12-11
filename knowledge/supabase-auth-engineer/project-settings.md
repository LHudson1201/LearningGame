# Project settings (LearningGame)

Public values only. Never put the secret key, the service_role key, database passwords or OAuth client secrets in this folder or anywhere in the repo (ADR 0004).

| Setting | Value | Given |
|---|---|---|
| Supabase project URL | `https://theaohgwehultqzpbvmg.supabase.co` | Owner, 2026-12-11 |
| Project ref | `theaohgwehultqzpbvmg` | From the URL |
| Google OAuth redirect URI (for Google Cloud) | `https://theaohgwehultqzpbvmg.supabase.co/auth/v1/callback` | Derived from the URL |
| CSP `connect-src` addition for `/account/*` and `/admin/*` | `https://theaohgwehultqzpbvmg.supabase.co` | ADR 0005 |
| Publishable key (`sb_publishable_…`) | not given yet | |
| Region, plan | not given yet | |
| Production domain (for Site URL and redirect allow list) | not given yet | |

The project URL is public by design (it appears in every browser request), so it is safe to commit. It has not been contacted from here: this session's network blocks Supabase hosts.
