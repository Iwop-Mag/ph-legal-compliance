// Consent gate: nothing non-essential runs until the visitor says yes.
// You may use this file in any project without keeping the MIT licence notice.
//
// 1. Show your banner when readConsent() returns null.
// 2. Accept button:  saveConsent({ analytics: true })
//    Reject button:  rejectAll()
// 3. Start each tracker through the gate, never with a plain <script> tag:
//      whenAllowed('analytics', () => import('./analytics.js'));
// 4. Put a "Cookie settings" button on every page that shows the banner again.

const KEY = 'site-consent';
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

// Raise this number when you add a tracker or a purpose. Everyone is asked again.
export const CONSENT_VERSION = 1;

/** Returns the saved choice, or null if the visitor must be asked. */
export function readConsent() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    const age = Date.now() - Date.parse(saved.date);
    if (saved.version !== CONSENT_VERSION || !(age >= 0 && age < MAX_AGE_MS)) return null;
    return { analytics: saved.analytics === true, marketing: saved.marketing === true };
  } catch {
    return null; // Nothing saved, broken data, or storage is blocked: treat as "not asked".
  }
}

/** Saves the choice with a date and version. Anything not set to true counts as no. */
export function saveConsent({ analytics = false, marketing = false } = {}) {
  const choice = {
    version: CONSENT_VERSION,
    date: new Date().toISOString(),
    analytics: analytics === true,
    marketing: marketing === true,
  };
  try {
    localStorage.setItem(KEY, JSON.stringify(choice));
  } catch {
    // Storage is blocked. The choice is lost and nothing will load, which is the safe result.
  }
  dispatchEvent(new CustomEvent('consentchange'));
}

/** True only after a clear yes. Marketing also stays off if the browser sends Global Privacy Control. */
export function isAllowed(purpose) {
  if (purpose === 'marketing' && navigator.globalPrivacyControl === true) return false;
  return readConsent()?.[purpose] === true;
}

/** Runs start() once: now if allowed, or later when the visitor agrees. */
export function whenAllowed(purpose, start) {
  const attempt = () => {
    if (!isAllowed(purpose)) return;
    removeEventListener('consentchange', attempt);
    start();
  };
  addEventListener('consentchange', attempt);
  attempt();
}

/** Saves a no. If something was running, also removes its cookies and reloads so that it stops. */
export function rejectAll(cookiePrefixes = ['_ga', '_gid', '_gat', '_fbp', '_fbc', '_clck', '_clsk', '_hj']) {
  const before = readConsent();
  saveConsent();
  if (!before?.analytics && !before?.marketing) return;

  const parts = location.hostname.split('.');
  const domains = ['', ...parts.slice(0, -1).map((_, i) => `; domain=.${parts.slice(i).join('.')}`)];
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim();
    if (!cookiePrefixes.some((prefix) => name.startsWith(prefix))) continue;
    for (const domain of domains) document.cookie = `${name}=; max-age=0; path=/${domain}`;
  }
  location.reload();
}
