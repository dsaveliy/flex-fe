import { useWindowDimensions } from 'react-native';

/** Порог перехода веб-кабинета в широкоформатный десктопный режим с левым сайдбаром */
export const WEB_DESKTOP_BREAKPOINT = 960;
export const WEB_TABLET_BREAKPOINT = 640;

/**
 * Максимальная ширина одного мобильного виджета (карусель карт, спарклайн) на широком экране,
 * чтобы банковский пластик не растягивался на 1400px.
 */
export const APP_MAX_WIDTH = 480;

/**
 * Реальные размеры окна браузера и брейкпоинты для адаптивных веб-раскладок
 * (сайт Flex, левый сайдбар, двухколоночные дашборды).
 */
export function useWebViewport() {
  const window = useWindowDimensions();
  return {
    ...window,
    isDesktop: window.width >= WEB_DESKTOP_BREAKPOINT,
    isTablet: window.width >= WEB_TABLET_BREAKPOINT && window.width < WEB_DESKTOP_BREAKPOINT,
    isMobile: window.width < WEB_TABLET_BREAKPOINT,
  };
}

/**
 * Ширина контентной колонки для универсальных компонентов (карусель карт, графики).
 * На десктопе ограничивает ширину карты до комфортного размера (~460px).
 */
export function useAppDimensions() {
  const window = useWindowDimensions();
  const isDesktop = window.width >= WEB_DESKTOP_BREAKPOINT;
  const available = isDesktop ? Math.min(window.width - 280, APP_MAX_WIDTH) : Math.min(window.width, APP_MAX_WIDTH);
  return { ...window, width: Math.max(300, available) };
}
