// Reference example of the token + role check every Netlify Function runs (docs/decisions/0003).
// NOT app code; do not copy into netlify/functions/ until docs/build-plan.md Phase 3 is approved.
// Not yet run against a live project. Check status: see README.md in this folder.
//
// Env vars (Netlify site settings): SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY. No secret key.
import { createRemoteJWKSet, jwtVerify } from 'jose';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_PUBLISHABLE_KEY = process.env.SUPABASE_PUBLISHABLE_KEY;
const ISSUER = `${SUPABASE_URL}/auth/v1`;
// Confirm this path on the real project (some pages show /auth/v1/jwks).
const JWKS = createRemoteJWKSet(new URL(`${ISSUER}/.well-known/jwks.json`));
const BEARER = /^Bearer ([A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+)$/;

function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}

// Returns { user, supabase } or { response } with a 401/403 to send back.
export async function requireRole(req, allowedRoles) {
  const match = BEARER.exec(req.headers.get('authorization') ?? '');
  if (!match) return { response: json(401, { error: 'unauthorized' }) };
  const token = match[1];

  let claims;
  try {
    ({ payload: claims } = await jwtVerify(token, JWKS, {
      issuer: ISSUER,
      audience: 'authenticated',
      algorithms: ['ES256', 'RS256'],
    }));
  } catch {
    return { response: json(401, { error: 'unauthorized' }) };
  }

  // Act as the caller: RLS lets them read only their own profile row.
  const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  const { data, error } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', claims.sub)
    .single();
  if (error || !data) return { response: json(403, { error: 'forbidden' }) };
  if (!allowedRoles.includes(data.role)) return { response: json(403, { error: 'forbidden' }) };

  return { user: { id: claims.sub, role: data.role }, supabase, token };
}

// Every exported handler goes through this wrapper. Deny by default.
export function withRole(allowedRoles, handler, { methods = ['POST'] } = {}) {
  return async (req, context) => {
    if (!methods.includes(req.method)) return json(405, { error: 'method not allowed' });
    const auth = await requireRole(req, allowedRoles);
    if (auth.response) return auth.response;
    return handler(req, context, auth);
  };
}

// Example admin endpoint. High-risk actions also re-check the user with the Auth server.
export default withRole(['super_admin'], async (req, context, { supabase, token }) => {
  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data?.user) return json(401, { error: 'unauthorized' });
  return json(200, { ok: true });
});
