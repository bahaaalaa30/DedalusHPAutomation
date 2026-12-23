const DEFAULT_API_BASE_URL = 'http://10.24.13.10';

export function apiBaseUrl(): string {
  const value = process.env.API_BASE_URL ?? DEFAULT_API_BASE_URL;
  return value.replace(/\/$/, '');
}

export function apiHeaders(): Record<string, string> {
  const base = apiBaseUrl();
  const appToken = process.env.HP_APP_TOKEN;
  if (!appToken) {
    throw new Error('HP_APP_TOKEN is required. Configure it in the local .env file or Jenkins credentials.');
  }

  return {
    Accept: 'application/json, text/plain, */*',
    'Content-Type': 'application/json',
    'Accept-Language': 'en-US,en;q=0.9,ar-AE;q=0.8,ar;q=0.7',
    Authorization: process.env.API_AUTHORIZATION ?? 'Bearer null',
    Origin: base,
    Referer: `${base}/healthplug/`,
    'hpApp-Token': appToken,
  };
}
