# Project settings (LearningGame)

Public values only. Never put the secret key, the service_role key, database passwords or OAuth client secrets in this folder or anywhere in the repo (ADR 0004).

| Setting | Value | Given |
|---|---|---|
| Supabase project URL | `https://theaohgwehultqzpbvmg.supabase.co` | Owner, 2026-12-11 |
| Project ref | `theaohgwehultqzpbvmg` | From the URL |
| Google OAuth redirect URI (for Google Cloud) | `https://theaohgwehultqzpbvmg.supabase.co/auth/v1/callback` | Derived from the URL |
| CSP `connect-src` addition for `/account/*` and `/admin/*` | `https://theaohgwehultqzpbvmg.supabase.co` | ADR 0005 |
| Publishable key | `sb_publishable_zt7Jri6XrP7ESt3slRqFOg_elCxODqH` | Owner, 2026-12-11 |
| Region, plan | not given yet | |
| Production domain (for Site URL and redirect allow list) | not given yet | |

The project URL and the publishable key are public by design: they ship to every browser, and RLS (ADR 0002) is what protects the data. So they are safe to commit. If the key is ever rotated, update this file. It has not been contacted from here: this session's network blocks Supabase hosts.
