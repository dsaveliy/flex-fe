import { router, usePathname } from 'expo-router';
import { type ReactNode, useEffect } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { useWebViewport } from './hooks/useAppDimensions';
import { MobileWebBankingGate, useIsStandalonePwa } from './MobileWebBankingGate';
import { WebBankingSidebar } from './WebBankingSidebar';
import { WebMobileDock } from './WebMobileDock';

const PUBLIC_SITE_PATHS = new Set([
  '/',
  '/tariffs',
  '/tech',
  '/download',
  '/status',
]);

const AUTH_OR_ONBOARDING_PATHS = new Set([
  '/login',
  '/register',
  '/verify',
  '/tutorial',
]);

const MOBILE_DOCK_PATHS = new Set([
  '/home',
  '/(tabs)/home',
  '/cards',
  '/(tabs)/cards',
  '/crypto',
  '/(tabs)/crypto',
  '/messages',
  '/account',
]);

export type WebBankingShellProps = {
  /** Пользователь авторизован */
  signedIn: boolean;
  /** Показывается онбординг */
  needsGuide: boolean;
  children: ReactNode;
};

/**
 * Персистентная веб-оболочка интернет-банкинга Flex:
 * - На iOS/Android прозрачно возвращает `children` без изменений.
 * - В обычном мобильном браузере (< 960px, не PWA) закрывает доступ к интернет-банкингу
 *   оверлеем установки приложения / PWA (`MobileWebBankingGate`), не размонтируя `<Stack>`.
 * - В установленном PWA на телефоне (`display-mode: standalone`) открывает полноценный
 *   мобильный банкинг с 5-вкладочным объёмным доком (и автоматически переводит с `/` в банк).
 * - В десктопном браузере (>= 960px) держит левый сайдбар постоянно во всех разделах банкинга.
 */
export function WebBankingShell({ signedIn, needsGuide, children }: WebBankingShellProps) {
  const pathname = usePathname();
  const { isDesktop } = useWebViewport();
  const isStandalonePwa = useIsStandalonePwa();

  const normalized = pathname.endsWith('/') && pathname.length > 1 ? pathname.slice(0, -1) : pathname;
  const isPublicSite = PUBLIC_SITE_PATHS.has(normalized);
  const isAuthOrGuide = AUTH_OR_ONBOARDING_PATHS.has(normalized) || normalized.startsWith('/(auth)');

  // Если приложение запущено с экрана «Домой» (PWA) и открылось на `/`, сразу уводим в банк
  useEffect(() => {
    if (Platform.OS === 'web' && isStandalonePwa && normalized === '/') {
      router.replace(signedIn ? '/home' : '/login');
    }
  }, [isStandalonePwa, normalized, signedIn]);

  if (Platform.OS !== 'web') {
    return <>{children}</>;
  }

  const showMobileGate = !isPublicSite && !isDesktop && !isStandalonePwa;
  const inBankingChrome = !isPublicSite && !showMobileGate && signedIn && !needsGuide && !isAuthOrGuide;
  const showDesktopSidebar = inBankingChrome && isDesktop;
  const showMobileDock = inBankingChrome && !isDesktop && isStandalonePwa && MOBILE_DOCK_PATHS.has(normalized);

  return (
    <View style={{ flex: 1, flexDirection: showDesktopSidebar ? 'row' : 'column', position: 'relative' }}>
      {showDesktopSidebar ? <WebBankingSidebar /> : null}
      <View
        pointerEvents={showMobileGate ? 'none' : 'auto'}
        style={{ flex: 1, minWidth: 0, position: 'relative' }}
      >
        {children}
        {showMobileDock ? <WebMobileDock /> : null}
      </View>
      {showMobileGate ? (
        <View style={[StyleSheet.absoluteFill, { zIndex: 100 }]}>
          <MobileWebBankingGate />
        </View>
      ) : null}
    </View>
  );
}
