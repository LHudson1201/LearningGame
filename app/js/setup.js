// The device's "set up" flag (ADR 0007). The grown-ups account page writes it after sign-in and
// removes it on sign-out. The kids' area only checks that it exists: it holds the account id
// and the time it was linked, never an email address or a token.
export const SETUP_KEY = 'cosmo-star-academy.setup';

export function readSetup(storage = globalThis.localStorage) {
  try {
    const v = JSON.parse(storage.getItem(SETUP_KEY) || 'null');
    return v && typeof v.accountId === 'string' && v.accountId ? v : null;
  } catch {
    return null;
  }
}

export const isSetUp = (storage) => !!readSetup(storage);

export function writeSetup(accountId, storage = globalThis.localStorage) {
  const prev = readSetup(storage);
  const v = { linkedAt: prev && prev.accountId === accountId ? prev.linkedAt : new Date().toISOString(), accountId: String(accountId) };
  try { storage.setItem(SETUP_KEY, JSON.stringify(v)); } catch { /* storage blocked */ }
  return v;
}

export function clearSetup(storage = globalThis.localStorage) {
  try { storage.removeItem(SETUP_KEY); } catch { /* ignore */ }
}
