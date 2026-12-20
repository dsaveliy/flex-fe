import { useSyncExternalStore } from 'react';

import { WEB_DESKTOP_BREAKPOINT } from './useAppDimensions.web';

/** На мобильном и планшетном вебе (< 960px) показывается нижний объёмный док; на десктопе — левый сайдбар */
const MOBILE_DOCK_QUERY = `(max-width: ${WEB_DESKTOP_BREAKPOINT - 1}px)`;

function subscribe(onChange: () => void) {
  const query = window.matchMedia(MOBILE_DOCK_QUERY);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

function isShown() {
  return window.matchMedia(MOBILE_DOCK_QUERY).matches;
}

/**
 * На вебе до 960px отображается компактный нижний объёмный таб-бар,
 * а от 960px и шире навигация переходит в левый сайдбар.
 */
export function useTabBarShown(): boolean {
  return useSyncExternalStore(subscribe, isShown, () => false);
}
