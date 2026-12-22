import { router, Stack, usePathname } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import { restoreLanguageOnce } from '@/i18n';
import { Platform, View } from 'react-native';

import { useSession } from '@/auth';
import { isBankSubdomain } from '@/features/site/webOrigin';
import { showsTutorialAutomatically, useTutorialProgress } from '@/features/tutorial/progress';
import { SearchShortcut } from '@/features/search/SearchShortcut';
import { AppProviders } from '@/providers/AppProviders';
import { darkTheme, palette } from '@/theme';
import { useAppFonts } from '@/theme/useAppFonts';
import { WebBankingShell } from '@/ui/WebBankingShell';

// Глобальные веб-стили (SASS/SCSS). Expo Router требует импортировать
// глобальный CSS именно в корневом layout; на native-платформах этот
// импорт автоматически игнорируется бандлером.
import '@/styles/global.scss';

export default function RootLayout() {
  const [fontsLoaded, fontError] = useAppFonts();

  const [languageReady, setLanguageReady] = useState(false);
  useEffect(() => {
    void restoreLanguageOnce().then(() => setLanguageReady(true));
  }, []);

  if (!languageReady || (!fontsLoaded && !fontError)) {
    return <View style={{ flex: 1, backgroundColor: darkTheme.colors.backgroundTop }} />;
  }

  return (
    <AppProviders>
      {/* «auto» следует за темой, выставленной через Appearance в ThemeProvider */}
      <StatusBar style="auto" />
      <RootStack />
    </AppProviders>
  );
}

/** экраны поверх табов: на iOS/Android прозрачная системная шапка, на web — собственный хедер в стиле Obsidian Fluid */
const PUSH_SCREEN_OPTIONS =
  Platform.OS === 'web'
    ? { headerShown: false }
    : {
        headerShown: true,
        headerTransparent: true,
        headerBackButtonDisplayMode: 'minimal' as const,
        headerTintColor: palette.accent,
      };

const OPERATION_SHEETS = [
  'transfer',
  'top-up',
  'link-card',
  'withdraw',
  'pay',
  'exchange',
  'earn-subscribe',
] as const;

const OPERATION_SHEET_OPTIONS = {
  presentation: 'formSheet' as const,
  // во всю высоту: внизу формы кнопка, а над ней поднимается клавиатура
  sheetAllowedDetents: [1],
  sheetGrabberVisible: true,
};

/** При изменении сессии Stack.Protected выбирает вкладки или вход. /status доступен напрямую. */
function RootStack() {
  const { status } = useSession();
  const { id, progress } = useTutorialProgress();
  const pathname = usePathname();
  const needsGuide = showsTutorialAutomatically && !!id && !progress?.seen;
  const isWaitingForState =
    status === 'loading' || (showsTutorialAutomatically && !!id && !progress);

  // Отслеживаем переход signedOut -> signedIn через реф, чтобы пережить промежуточный
  // кадр загрузки progress и гарантированно отправить пользователя в /home (а не на `/`)
  const prevStatusRef = useRef(status);
  const pendingPostLoginRef = useRef(false);

  if (prevStatusRef.current === 'signedOut' && status === 'signedIn') {
    pendingPostLoginRef.current = true;
  }
  prevStatusRef.current = status;

  useEffect(() => {
    if (Platform.OS !== 'web' || isWaitingForState) return;
    if (status === 'signedIn' && pendingPostLoginRef.current) {
      pendingPostLoginRef.current = false;
      const target = needsGuide ? '/tutorial' : '/home';
      const timer = setTimeout(() => {
        router.replace(target);
      }, 0);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [status, isWaitingForState, needsGuide, pathname]);

  // пока refresh из Keychain обменивается на новую пару — пустой фон, как при загрузке шрифтов
  if (isWaitingForState) {
    return <View style={{ flex: 1, backgroundColor: darkTheme.colors.backgroundTop }} />;
  }

  const signedIn = status === 'signedIn';
  const showMarketingPages = Platform.OS === 'web' && !isBankSubdomain();

  return (
    <WebBankingShell signedIn={signedIn} needsGuide={needsGuide}>
      <Stack screenLayout={({ route, children }) => <SearchShortcut routeName={route.name}>{children}</SearchShortcut>} screenOptions={{ headerShown: false, contentStyle: { backgroundColor: 'transparent' } }}>
      <Stack.Protected guard={signedIn && !needsGuide}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="account" options={PUSH_SCREEN_OPTIONS} />
        <Stack.Screen name="profile" options={PUSH_SCREEN_OPTIONS} />
        <Stack.Screen name="linked-cards" options={PUSH_SCREEN_OPTIONS} />
        {/* сообщения: список из профиля и экран чата (docs/chat.md) */}
        <Stack.Screen name="messages/index" options={PUSH_SCREEN_OPTIONS} />
        <Stack.Screen name="messages/ai" options={PUSH_SCREEN_OPTIONS} />
        <Stack.Screen name="messages/[roomId]" options={PUSH_SCREEN_OPTIONS} />
        <Stack.Screen name="messages/new" options={OPERATION_SHEET_OPTIONS} />
        <Stack.Screen name="messages/money" options={OPERATION_SHEET_OPTIONS} />
        {/* шторки денежных операций: перевод, пополнение, обмен, оплата, Earn */}
        {OPERATION_SHEETS.map((name) => (
          <Stack.Screen key={name} name={name} options={OPERATION_SHEET_OPTIONS} />
        ))}
        {/* галерея виджетов Crypto: на iOS 26 шторка получает системный фон Liquid Glass */}
        <Stack.Screen
          name="widget-gallery"
          options={{
            presentation: 'formSheet',
            sheetAllowedDetents: [0.8, 1],
            sheetGrabberVisible: true,
          }}
        />
      </Stack.Protected>
      <Stack.Protected guard={signedIn}>
        <Stack.Screen name="tutorial" options={{ gestureEnabled: false }} />
      </Stack.Protected>
      <Stack.Protected guard={!signedIn}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
      {/* На основном домене `/` показывает публичный сайт; на поддомене app.* `/` редиректит в кабинет */}
      <Stack.Protected guard={Platform.OS === 'web'}>
        <Stack.Screen name="index" />
      </Stack.Protected>
      <Stack.Protected guard={showMarketingPages}>
        <Stack.Screen name="tariffs" />
        <Stack.Screen name="tech" />
        <Stack.Screen name="download" />
      </Stack.Protected>
      {/* Публичная диагностика идёт после экранов, которые открываются при смене сессии. */}
      <Stack.Screen name="status" />
      <Stack.Screen name="search" options={PUSH_SCREEN_OPTIONS} />
    </Stack>
    </WebBankingShell>
  );
}
