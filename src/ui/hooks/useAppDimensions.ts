import { useWindowDimensions } from 'react-native';

export const WEB_DESKTOP_BREAKPOINT = 960;
export const WEB_TABLET_BREAKPOINT = 640;

/** на native возвращает обычные размеры окна с флагами мобильного режима */
export function useWebViewport() {
  const window = useWindowDimensions();
  return {
    ...window,
    isDesktop: false,
    isTablet: false,
    isMobile: true,
  };
}

/** размеры области приложения: на телефоне это окно (на web — адаптивная колонка, useAppDimensions.web.ts) */
export function useAppDimensions() {
  return useWindowDimensions();
}
