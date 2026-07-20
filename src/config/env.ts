import 'dotenv/config';

const defaultBaseUrl = 'https://github.com/GustaPaes/playwright-ai-starter';

function parseUrl(value: string): string {
  let url: URL;

  try {
    url = new URL(value);
  } catch {
    throw new Error(`BASE_URL must be a valid absolute URL. Received: ${value}`);
  }

  if (!['http:', 'https:'].includes(url.protocol)) {
    throw new Error(`BASE_URL must use HTTP or HTTPS. Received protocol: ${url.protocol}`);
  }

  return url.toString().replace(/\/$/, '');
}

function parseBoolean(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined || value.trim() === '') {
    return fallback;
  }

  if (value === 'true') {
    return true;
  }

  if (value === 'false') {
    return false;
  }

  throw new Error(`Boolean environment value must be "true" or "false". Received: ${value}`);
}

export const env = {
  baseUrl: parseUrl(process.env.BASE_URL ?? defaultBaseUrl),
  ignoreHttpsErrors: parseBoolean(process.env.IGNORE_HTTPS_ERRORS, false),
} as const;
