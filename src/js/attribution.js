/**
 * Attribution Preservation
 * Captures UTM parameters, GCLID, and ad click identifiers from URL query
 * and preserves them in sessionStorage across the user's browsing session.
 */

const STORAGE_KEY = 'repairup_attribution';
const TRACKED_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'gclid',
  'fbclid',
  'wbraid',
  'gbraid'
];

export function initAttribution() {
  let saved = {};
  try {
    saved = JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) || '{}') || {};
  } catch (e) {
    saved = {};
  }

  const params = new URLSearchParams(window.location.search);
  let changed = false;

  TRACKED_KEYS.forEach(key => {
    const val = params.get(key);
    if (val) {
      saved[key] = val.slice(0, 120);
      changed = true;
    }
  });

  if (changed) {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch (e) {
      // sessionStorage blocked
    }
  }

  return saved;
}

export function getAttribution() {
  try {
    return JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) || '{}') || {};
  } catch (e) {
    return {};
  }
}
