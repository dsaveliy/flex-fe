import { type Href, router, usePathname } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useChatUnreadCount } from '@/api';
import { useTheme } from '@/theme';

import { useBrowserBarInset } from './hooks/useBrowserBarInset';
import { Icon, type IconName } from './icons/Icon';

type DockItem = {
  href: Href;
  matches: string[];
  label: string;
  icon: IconName;
  badge?: number;
};

/**
 * Компактный объёмный нижний док интернет-банкинга для мобильного и планшетного браузера (< 960px).
 * Объединяет все 5 ключевых разделов без дублирования «Профиля» и верхнего аватара:
 * Главная · Карты · Крипто · Чаты · Настройки.
 */
export function WebMobileDock() {
  const { t } = useTranslation();
  const pathname = usePathname();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const browserBar = useBrowserBarInset();
  const unread = useChatUnreadCount();
  const dark = theme.isDark;

  const items: DockItem[] = [
    { href: '/home', matches: ['/home', '/(tabs)/home'], label: t('tabs.home'), icon: 'home' },
    { href: '/cards', matches: ['/cards', '/(tabs)/cards'], label: t('tabs.cards'), icon: 'cards' },
    { href: '/crypto', matches: ['/crypto', '/(tabs)/crypto'], label: t('tabs.crypto'), icon: 'crypto' },
    {
      href: '/messages',
      matches: ['/messages'],
      label: t('tabs.messages'),
      icon: 'chat',
      badge: unread > 0 ? unread : undefined,
    },
    {
      href: '/account',
      matches: ['/account', '/profile'],
      label: t('tabs.settings'),
      icon: 'sliders',
    },
  ];

  const dockContainerStyle = {
    height: 66,
    borderRadius: 24,
    paddingHorizontal: 6,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: dark ? 'rgba(13, 28, 23, 0.94)' : 'rgba(255, 255, 255, 0.96)',
    backgroundImage: dark
      ? 'linear-gradient(165deg, rgba(22, 46, 38, 0.96) 0%, rgba(10, 22, 18, 0.98) 100%)'
      : 'linear-gradient(165deg, rgba(255, 255, 255, 0.98) 0%, rgba(241, 248, 245, 0.96) 100%)',
    borderWidth: 1,
    borderColor: dark ? 'rgba(140, 209, 173, 0.22)' : 'rgba(36, 140, 102, 0.16)',
    boxShadow: dark
      ? '0 22px 48px -12px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.14)'
      : '0 18px 40px -12px rgba(13, 38, 31, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
  } as ViewStyle;

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.wrapper,
        {
          paddingHorizontal: 14,
          paddingBottom: Math.max(insets.bottom, 12) + browserBar,
        },
      ]}
    >
      <View style={[dockContainerStyle, { width: '100%', maxWidth: 520, alignSelf: 'center' }]}>
        {items.map((item) => {
          const active = item.matches.some((prefix) =>
            prefix === '/home' || prefix === '/(tabs)/home'
              ? pathname === prefix
              : pathname.startsWith(prefix)
          );

          return (
            <Pressable
              key={item.matches[0]}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              accessibilityLabel={item.label}
              onPress={() => {
                if (!active) router.navigate(item.href);
              }}
              style={
                {
                  flex: 1,
                  height: '100%',
                  borderRadius: 18,
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 3,
                  backgroundColor: active
                    ? dark
                      ? 'rgba(63, 212, 159, 0.16)'
                      : 'rgba(36, 140, 102, 0.13)'
                    : 'transparent',
                  borderWidth: active ? 1 : 0,
                  borderColor: active
                    ? dark
                      ? 'rgba(63, 212, 159, 0.30)'
                      : 'rgba(36, 140, 102, 0.24)'
                    : 'transparent',
                } as ViewStyle
              }
            >
              <View style={{ position: 'relative' }}>
                <Icon
                  name={item.icon}
                  size={20}
                  color={
                    active
                      ? dark
                        ? '#7EE7C2'
                        : '#1B6E50'
                      : dark
                        ? '#89A39A'
                        : '#5A736B'
                  }
                />
                {item.badge ? (
                  <View
                    style={{
                      position: 'absolute',
                      top: -3,
                      right: -6,
                      minWidth: 14,
                      height: 14,
                      paddingHorizontal: 3,
                      borderRadius: 7,
                      backgroundColor: '#3FD49F',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Text
                      style={{
                        color: '#061510',
                        fontSize: 9,
                        fontFamily: 'Inter_700Bold',
                        lineHeight: 11,
                      }}
                    >
                      {item.badge > 9 ? '9+' : item.badge}
                    </Text>
                  </View>
                ) : null}
              </View>
              <Text
                numberOfLines={1}
                style={{
                  fontSize: 10.5,
                  fontFamily: active ? 'Inter_600SemiBold' : 'Inter_500Medium',
                  color: active
                    ? dark
                      ? '#7EE7C2'
                      : '#1B6E50'
                    : dark
                      ? '#89A39A'
                      : '#5A736B',
                }}
              >
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 40,
  },
});
