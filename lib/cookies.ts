export const CONSENT_KEY = 'virello_cookie_consent';

export type ConsentState = {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
};

export const defaultConsent: ConsentState = {
  necessary: true,
  analytics: false,
  marketing: false,
};

export function loadConsent(): ConsentState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ConsentState;
    return { ...defaultConsent, ...parsed };
  } catch {
    return null;
  }
}

export function saveConsent(state: ConsentState): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(CONSENT_KEY, JSON.stringify(state));
  document.cookie = `virello_consent=${encodeURIComponent(JSON.stringify(state))};path=/;max-age=31536000;SameSite=Lax`;
}
