// fitzoneApi.js — Minimal client API wrapper for FitZone endpoints
const FALLBACK_TIP = {
  category: 'Consistency',
  tip: 'Stay hydrated and focus on clean form during every set.',
  source: 'Offline Fallback',
};

/**
 * Fetch a daily (or random) fitness tip from the /api/tip endpoint.
 * Falls back gracefully if served statically without the Vite API middleware.
 */
export async function fetchDailyTip(random = false) {
  const endpoint = random ? '/api/tip?random=1' : '/api/tip';
  try {
    const response = await fetch(endpoint);
    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }
    return await response.json();
  } catch {
    return FALLBACK_TIP;
  }
}
