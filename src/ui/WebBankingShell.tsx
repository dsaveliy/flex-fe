import { router, usePathname } from 'expo-router';
import { type ReactNode, useEffect } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { useMessagesTab, useSearchShortcut } from '@/features/search/preference';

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

const CORE_MOBILE_DOCK_PATHS = new Set([
  '/home',
  '/(tabs)/home',
  '/cards',
  '/(tabs)/cards',
  '/crypto',
  '/(tabs)/crypto',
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
 * - В установленном PWA на телефоне (`display-mode: standalone`) повторяет логику нативного
 *   мобильного приложения: 3 нижних вкладки (Главная · Крипто · Карты), профиль-настройки
 *   с аватара в шапке каждой страницы, плюс настраиваемые «Чаты» и «Поиск» в нижней панели.
 * - В десктопном браузере (>= 960px) держит левый сайдбар постоянно во всех разделах банкинга.
 */
export function WebBankingShell({ signedIn, needsGuide, children }: WebBankingShellProps) {
  const pathname = usePathname();
  const { isDesktop } = useWebViewport();
  const isStandalonePwa = useIsStandalonePwa();
  const messagesTab = useMessagesTab();
  const searchShortcut = useSearchShortcut();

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
  const onMessagesRoot = normalized === '/messages' || normalized === '/(tabs)/messages';
  const onFindRoot = normalized === '/find' || normalized === '/(tabs)/find';
  const isMobileDockRoute =
    CORE_MOBILE_DOCK_PATHS.has(normalized) ||
    (messagesTab && onMessagesRoot) ||
    (searchShortcut && onFindRoot);
  const showMobileDock = inBankingChrome && !isDesktop && isStandalonePwa && isMobileDockRoute;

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
