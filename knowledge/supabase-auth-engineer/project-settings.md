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
| Production site (Netlify) | `https://cosmosstaracademy.netlify.app` | Owner, 2026-12-11 |
| Supabase Site URL | `https://cosmosstaracademy.netlify.app` | Set by owner in the dashboard |
| Supabase redirect allow list | `https://cosmosstaracademy.netlify.app/account/`, `http://localhost:8080/account/` | Set by owner in the dashboard |
| Google OAuth Client ID (public) | `346507679351-u56qsbpedfj60a6qltvh7o8q3ks4irv6.apps.googleusercontent.com` | Owner, 2026-12-11 |
| Google authorized JavaScript origins | `https://cosmosstaracademy.netlify.app`, `http://localhost:8080` | Set by owner in Google Cloud |
| Google client secret | stored only in the Supabase dashboard (Google provider); never in the repo or Netlify | |

The project URL and the publishable key are public by design: they ship to every browser, and RLS (ADR 0002) is what protects the data. So they are safe to commit. If the key is ever rotated, update this file. It has not been contacted from here: this session's network blocks Supabase hosts.
