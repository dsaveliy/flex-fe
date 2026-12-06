import * as Localization from 'expo-localization';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { Platform } from 'react-native';

import { API_BASE_URL, USE_MOCK_API } from '@/api/config';
import { secureStorage } from '@/auth/secureStorage';
import be from './locales/be.json';
import en from './locales/en.json';
import ru from './locales/ru.json';

export const SUPPORTED_LANGUAGES = ['ru', 'be', 'en'] as const;
export type AppLanguage = (typeof SUPPORTED_LANGUAGES)[number];
export const FALLBACK_LANGUAGE: AppLanguage = 'en';
export const resources = { ru: { translation: ru }, be: { translation: be }, en: { translation: en } };
const intlLocales = { ru: 'ru-RU', be: 'be-BY', en: 'en-US' };
const storageKey = 'flex.language';
const useCookie = Platform.OS === 'web' && !USE_MOCK_API;

function isSupported(code: unknown): code is AppLanguage {
  return SUPPORTED_LANGUAGES.some(language => language === code);
}

const deviceLanguage = Localization.getLocales().map(locale => locale.languageCode).find(isSupported);
if (!i18n.isInitialized) {
  void i18n.use(initReactI18next).init({
    resources, lng: deviceLanguage ?? FALLBACK_LANGUAGE, fallbackLng: FALLBACK_LANGUAGE,
    supportedLngs: [...SUPPORTED_LANGUAGES], defaultNS: 'translation', returnNull: false,
    interpolation: { escapeValue: false },
  });
}

export function getCurrentLanguage(): AppLanguage {
  const code = i18n.resolvedLanguage;
  return isSupported(code) ? code : FALLBACK_LANGUAGE;
}

export function getIntlLocale(): string {
  return intlLocales[getCurrentLanguage()];
}

async function browserPreference(language?: AppLanguage): Promise<unknown> {
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), 2500);
  try {
    const res = await fetch(`${API_BASE_URL.replace(/\/$/, '')}/preferences/language`, {
      credentials: 'include', signal: abort.signal,
      ...(language ? { method: 'PUT', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ language }) } : {}),
    });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function applyLanguage(language: AppLanguage) {
  if (typeof document !== 'undefined') document.documentElement.lang = language;
  return i18n.changeLanguage(language);
}

let cookieWrites = Promise.resolve();
let localWrites = Promise.resolve();

async function restoreLanguage() {
  const local = await secureStorage.get(storageKey).catch(() => null);
  if (isSupported(local)) {
    await applyLanguage(local);
    // Повторяем запись в cookie, если предыдущая смена произошла без сети.
    if (useCookie) cookieWrites = browserPreference(local).then(() => {});
  } else {
    const saved = useCookie ? await browserPreference() : null;
    await applyLanguage(isSupported(saved) ? saved : getCurrentLanguage());
    if (isSupported(saved)) await secureStorage.set(storageKey, saved).catch(() => {});
  }
}

let ready: Promise<void> | undefined;
export function restoreLanguageOnce() {
  return ready ??= restoreLanguage();
}

export async function changeLanguage(language: AppLanguage): Promise<void> {
  // Записи идут в порядке нажатий, даже если сеть отвечает медленно.
  const applied = applyLanguage(language);
  localWrites = localWrites.then(async () => {
    await secureStorage.set(storageKey, language).catch(() => {});
  });
  if (useCookie) {
    cookieWrites = cookieWrites.then(async () => { await browserPreference(language); });
  }
  await applied;
}
