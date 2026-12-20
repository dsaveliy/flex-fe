import { Platform } from 'react-native';

const BANK_SUBDOMAIN_PREFIX = 'app.';

/** true, если приложение открыто на поддомене интернет-банкинга (например, app.flexbank.online) */
export function isBankSubdomain(): boolean {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return false;
  return window.location.hostname.toLowerCase().startsWith(BANK_SUBDOMAIN_PREFIX);
}

/**
 * URL входа в интернет-банкинг для открытия в отдельной вкладке с публичного сайта:
 * - На боевом домене (flexbank.online) ведёт на выделенный поддомен `https://app.flexbank.online/...`
 * - На localhost / IP остаётся на том же хосте для локальной разработки без DNS
 */
export function getBankEntryUrl(signedIn: boolean): string {
  const path = signedIn ? '/home' : '/login';
  if (Platform.OS !== 'web' || typeof window === 'undefined') return path;

  const configured = (process.env.EXPO_PUBLIC_BANK_ORIGIN ?? '').trim().replace(/\/$/, '');
  if (configured) return `${configured}${path}`;

  const { protocol, hostname, port } = window.location;
  const lower = hostname.toLowerCase();
  if (
    lower === 'localhost' ||
    lower === '127.0.0.1' ||
    /^\d{1,3}(\.\d{1,3}){3}$/.test(lower) ||
    lower.startsWith(BANK_SUBDOMAIN_PREFIX)
  ) {
    return path;
  }

  const rootHost = lower.startsWith('www.') ? lower.slice(4) : lower;
  const portPart = port ? `:${port}` : '';
  return `${protocol}//${BANK_SUBDOMAIN_PREFIX}${rootHost}${portPart}${path}`;
}

/** URL публичного сайта для возврата с экрана авторизации (на app.* возвращает на корневой домен) */
export function getPublicSiteUrl(): string {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return '/';
  const { protocol, hostname, port } = window.location;
  const lower = hostname.toLowerCase();
  if (lower.startsWith(BANK_SUBDOMAIN_PREFIX)) {
    const rootHost = lower.slice(BANK_SUBDOMAIN_PREFIX.length);
    const portPart = port ? `:${port}` : '';
    return `${protocol}//${rootHost}${portPart}/`;
  }
  return '/';
}
