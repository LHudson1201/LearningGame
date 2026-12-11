// Reference example for the planned grown-ups area. NOT app code; do not copy into app/ until
// docs/build-plan.md Phase 2 is approved. Not yet run against a live project.
// Check status: see README.md in this folder.
//
// Uses only the project URL and the PUBLISHABLE key (safe to ship). Never a secret key.
// The import path is a placeholder for a pinned, self-hosted ESM build (docs/decisions/0006).
import { createClient } from './vendor/supabase-js.esm.js';

const SUPABASE_URL = 'https://YOUR-PROJECT-REF.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_REPLACE_ME';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    flowType: 'pkce',
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

const ACCOUNT_URL = `${window.location.origin}/account/`;
const RESET_URL = `${window.location.origin}/account/reset-password.html`;
const RESET_MESSAGE = 'If an account exists for that email, we sent a link. Open it on this device.';

export async function signUp(email, password) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { emailRedirectTo: ACCOUNT_URL },
  });
  if (error) throw error;
  return data;
}

export async function logIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

export async function continueWithGoogle() {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: ACCOUNT_URL },
  });
  if (error) throw error;
}

export async function logOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

// Same message whether or not the email has an account (no user enumeration).
export async function sendPasswordReset(email) {
  await supabase.auth.resetPasswordForEmail(email, { redirectTo: RESET_URL });
  return RESET_MESSAGE;
}

// Called on reset-password.html after supabase-js has exchanged the ?code= for a session.
export async function setNewPassword(newPassword) {
  const { error } = await supabase.auth.updateUser({ password: newPassword });
  if (error) throw error;
}

// Calls a same-origin Netlify Function with the access token. The server verifies the
// token and reads the role itself; the browser never sends a role.
export async function callFunction(name, body) {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (!token) throw new Error('Not signed in');
  const res = await fetch(`/.netlify/functions/${encodeURIComponent(name)}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body ?? {}),
  });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json();
}
