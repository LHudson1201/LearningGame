// Public Supabase settings for the grown-ups account page. Both values are meant to be public:
// the publishable key only lets a browser talk to Supabase Auth, and row level security protects
// the data. NEVER put a Supabase secret key or service-role key here or anywhere in
// app/ (ADR 0004). tests/app.test.js fails the build if one appears.
export const SUPABASE_URL = 'https://theaohgwehultqzpbvmg.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_zt7Jri6XrP7ESt3slRqFOg_elCxODqH';
