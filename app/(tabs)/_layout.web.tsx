import { Tabs } from 'expo-router';
import { useTranslation } from 'react-i18next';

export const unstable_settings = { initialRouteName: 'home' };

/**
 * На вебе навигационную оболочку (левый сайдбар на ПК и нижний объёмный док
 * на мобильном браузере) целиком держит персистентный `WebBankingShell` в `app/_layout.tsx`,
 * поэтому здесь таб-бар не дублируется.
 */
export default function TabsLayout() {
  const { t } = useTranslation();

  return (
    <Tabs tabBar={() => null} screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="home" options={{ title: t('tabs.home') }} />
      <Tabs.Screen name="crypto" options={{ title: t('tabs.crypto') }} />
      <Tabs.Screen name="cards" options={{ title: t('tabs.cards') }} />
      <Tabs.Screen name="messages" options={{ title: t('tabs.messages') }} />
      <Tabs.Screen name="find" options={{ title: t('search.title') }} />
    </Tabs>
  );
}
