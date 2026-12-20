import { type Href, router, usePathname } from 'expo-router';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Platform, Pressable, Text, View, type ViewStyle } from 'react-native';

import { useChatUnreadCount, useUser } from '@/api';
import { useLogout, useSession } from '@/auth';
import { useTheme } from '@/theme';

import { FlexWordmark } from './icons/FlexLogo';
import { Icon, type IconName } from './icons/Icon';
import { ProfileAvatar } from './ProfileAvatar';

type SidebarNavItem = {
  href: Href;
  matches: string[];
  label: string;
  icon: IconName;
  badge?: number;
};

/**
 * Десктопный левый сайдбар интернет-банка Flex в стиле Obsidian Fluid.
 * Всегда закреплён слева на экранах >= 960px во всех разделах банкинга.
 */
export function WebBankingSidebar() {
  const { t } = useTranslation();
  const pathname = usePathname();
  const theme = useTheme();
  const user = useUser();
  const session = useSession();
  const unread = useChatUnreadCount();
  const logout = useLogout();

  const dark = theme.isDark;
  const isPro = session.claims?.role === 'pro';

  // Глобальный шорткат Cmd+K / Ctrl+K для быстрого поиска по банку
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof window === 'undefined') return;
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        router.push('/search');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navItems: SidebarNavItem[] = [
    { href: '/home', matches: ['/home', '/(tabs)/home'], label: t('tabs.home'), icon: 'home' },
    { href: '/cards', matches: ['/cards', '/(tabs)/cards', '/linked-cards'], label: t('tabs.cards'), icon: 'cards' },
    { href: '/crypto', matches: ['/crypto', '/(tabs)/crypto'], label: t('tabs.crypto'), icon: 'crypto' },
    {
      href: '/messages',
      matches: ['/messages'],
      label: t('chat.title'),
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

  const firstName = user.data?.firstName ?? '';
  const lastName = user.data?.lastName ?? '';
  const displayName = firstName ? `${firstName}${lastName ? ` ${lastName[0]}.` : ''}` : 'Flex';

  const sidebarStyle = {
    width: 262,
    flexShrink: 0,
    padding: 18,
    justifyContent: 'space-between',
    backgroundColor: dark ? '#08130F' : '#F3FAF7',
    backgroundImage: dark
      ? 'linear-gradient(180deg, #0D1D18 0%, #07110D 100%)'
      : 'linear-gradient(180deg, #FFFFFF 0%, #ECF6F2 100%)',
    borderRightWidth: 1,
    borderRightColor: dark ? 'rgba(140, 209, 173, 0.12)' : 'rgba(36, 140, 102, 0.12)',
  } as ViewStyle;

  const isSearchActive = pathname.startsWith('/search') || pathname.startsWith('/find');

  return (
    <View style={sidebarStyle}>
      <View style={{ gap: 18 }}>
        {/* Brand */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingHorizontal: 6,
            paddingTop: 4,
          }}
        >
          <Pressable
            onPress={() => router.navigate('/home')}
            style={{ flexDirection: 'row', alignItems: 'center' }}
          >
            <FlexWordmark size={28} color={dark ? '#EEF8F4' : '#11211C'} />
          </Pressable>

          <View
            style={{
              paddingHorizontal: 8,
              paddingVertical: 3,
              borderRadius: 999,
              backgroundColor: isPro
                ? 'rgba(176, 160, 240, 0.18)'
                : 'rgba(63, 212, 159, 0.15)',
              borderWidth: 1,
              borderColor: isPro
                ? 'rgba(176, 160, 240, 0.30)'
                : 'rgba(63, 212, 159, 0.28)',
            }}
          >
            <Text
              style={{
                color: isPro ? (dark ? '#C7B8F0' : '#6351A8') : dark ? '#7EE7C2' : '#1B6E50',
                fontSize: 10,
                fontFamily: 'Inter_700Bold',
                letterSpacing: 0.4,
              }}
            >
              {isPro ? 'PRO' : 'BASIC'}
            </Text>
          </View>
        </View>

        {/* Global Search Trigger */}
        <Pressable
          onPress={() => router.navigate('/search')}
          {...({ dataSet: { flex: 'vol-btn' } } as object)}
          style={{
            paddingHorizontal: 13,
            paddingVertical: 10,
            borderRadius: 14,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: isSearchActive
              ? dark
                ? 'rgba(63, 212, 159, 0.14)'
                : 'rgba(36, 140, 102, 0.12)'
              : dark
                ? 'rgba(4, 10, 8, 0.60)'
                : 'rgba(36, 140, 102, 0.06)',
            borderWidth: 1,
            borderColor: isSearchActive
              ? 'rgba(63, 212, 159, 0.42)'
              : dark
                ? 'rgba(140, 209, 173, 0.14)'
                : 'rgba(36, 140, 102, 0.14)',
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 }}>
            <Icon
              name="search"
              size={15}
              color={isSearchActive ? (dark ? '#7EE7C2' : '#1B6E50') : dark ? '#8CA69D' : '#506962'}
            />
            <Text
              numberOfLines={1}
              style={{
                color: isSearchActive
                  ? dark
                    ? '#EEF8F4'
                    : '#11211C'
                  : dark
                    ? '#8CA69D'
                    : '#506962',
                fontSize: 12.5,
                fontFamily: 'Inter_400Regular',
                flex: 1,
              }}
            >
              {t('webBanking.searchPlaceholder')}
            </Text>
          </View>
          <View
            style={{
              paddingHorizontal: 6,
              paddingVertical: 2,
              borderRadius: 6,
              backgroundColor: dark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(36, 140, 102, 0.10)',
            }}
          >
            <Text style={{ color: dark ? '#8CA69D' : '#506962', fontSize: 10, fontFamily: 'Inter_600SemiBold' }}>
              ⌘K
            </Text>
          </View>
        </Pressable>

        {/* Main Navigation */}
        <View style={{ gap: 5 }}>
          {navItems.map((item) => {
            const active = item.matches.some((prefix) =>
              prefix === '/home' || prefix === '/(tabs)/home'
                ? pathname === prefix
                : pathname.startsWith(prefix)
            );
            return (
              <Pressable
                key={item.matches[0]}
                onPress={() => router.navigate(item.href)}
                {...({ dataSet: { flex: 'vol-btn' } } as object)}
                style={
                  {
                    paddingHorizontal: 14,
                    paddingVertical: 11,
                    borderRadius: 15,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundColor: active ? '#248C66' : 'transparent',
                    backgroundImage: active
                      ? 'linear-gradient(135deg, #34B888 0%, #248C66 100%)'
                      : undefined,
                    boxShadow: active
                      ? '0 12px 24px -10px rgba(36, 140, 102, 0.82), inset 0 1px 0 rgba(255, 255, 255, 0.28)'
                      : undefined,
                  } as ViewStyle
                }
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 11 }}>
                  <Icon
                    name={item.icon}
                    size={18}
                    color={active ? '#FFFFFF' : dark ? '#96B0A7' : '#506962'}
                  />
                  <Text
                    style={{
                      color: active ? '#FFFFFF' : dark ? '#A5BFB6' : '#304942',
                      fontSize: 13.5,
                      fontFamily: active ? 'Inter_600SemiBold' : 'Inter_500Medium',
                    }}
                  >
                    {item.label}
                  </Text>
                </View>

                {item.badge ? (
                  <View
                    style={{
                      minWidth: 20,
                      paddingHorizontal: 6,
                      paddingVertical: 2,
                      borderRadius: 999,
                      alignItems: 'center',
                      backgroundColor: active
                        ? 'rgba(255, 255, 255, 0.24)'
                        : 'rgba(63, 212, 159, 0.18)',
                    }}
                  >
                    <Text
                      style={{
                        color: active ? '#FFFFFF' : dark ? '#7EE7C2' : '#1B6E50',
                        fontSize: 10.5,
                        fontFamily: 'Inter_700Bold',
                      }}
                    >
                      {item.badge}
                    </Text>
                  </View>
                ) : null}
              </Pressable>
            );
          })}
        </View>

        {/* Quick Operations */}
        <View style={{ gap: 8, paddingTop: 4 }}>
          <Pressable
            onPress={() => router.push('/transfer')}
            {...({ dataSet: { flex: 'vol-btn' } } as object)}
            style={
              {
                paddingVertical: 11,
                borderRadius: 14,
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'row',
                gap: 7,
                backgroundColor: dark ? 'rgba(63, 212, 159, 0.11)' : 'rgba(36, 140, 102, 0.10)',
                borderWidth: 1,
                borderColor: dark ? 'rgba(63, 212, 159, 0.28)' : 'rgba(36, 140, 102, 0.26)',
              } as ViewStyle
            }
          >
            <Icon name="transfer" size={15} color={dark ? '#7EE7C2' : '#1B6E50'} />
            <Text
              style={{
                color: dark ? '#7EE7C2' : '#1B6E50',
                fontSize: 12.5,
                fontFamily: 'Inter_600SemiBold',
              }}
            >
              {t('webBanking.newTransfer')}
            </Text>
          </Pressable>

          <View style={{ flexDirection: 'row', gap: 8 }}>
            <Pressable
              onPress={() => router.push('/top-up')}
              {...({ dataSet: { flex: 'vol-btn' } } as object)}
              style={{
                flex: 1,
                paddingVertical: 8,
                paddingHorizontal: 8,
                borderRadius: 12,
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'row',
                gap: 5,
                backgroundColor: dark ? 'rgba(255, 255, 255, 0.035)' : 'rgba(36, 140, 102, 0.05)',
                borderWidth: 1,
                borderColor: dark ? 'rgba(140, 209, 173, 0.11)' : 'rgba(36, 140, 102, 0.12)',
              }}
            >
              <Icon name="plus" size={13} color={dark ? '#A5BFB6' : '#304942'} />
              <Text
                numberOfLines={1}
                style={{
                  color: dark ? '#A5BFB6' : '#304942',
                  fontSize: 11.5,
                  fontFamily: 'Inter_500Medium',
                }}
              >
                {t('home.actions.topUp')}
              </Text>
            </Pressable>

            <Pressable
              onPress={() => router.push('/exchange')}
              {...({ dataSet: { flex: 'vol-btn' } } as object)}
              style={{
                flex: 1,
                paddingVertical: 8,
                paddingHorizontal: 8,
                borderRadius: 12,
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'row',
                gap: 5,
                backgroundColor: dark ? 'rgba(255, 255, 255, 0.035)' : 'rgba(36, 140, 102, 0.05)',
                borderWidth: 1,
                borderColor: dark ? 'rgba(140, 209, 173, 0.11)' : 'rgba(36, 140, 102, 0.12)',
              }}
            >
              <Icon name="swap" size={13} color={dark ? '#A5BFB6' : '#304942'} />
              <Text
                numberOfLines={1}
                style={{
                  color: dark ? '#A5BFB6' : '#304942',
                  fontSize: 11.5,
                  fontFamily: 'Inter_500Medium',
                }}
              >
                {t('home.actions.exchange')}
              </Text>
            </Pressable>
          </View>
        </View>
      </View>

      {/* Bottom User & Site Link */}
      <View style={{ gap: 12 }}>
        <View
          style={{
            padding: 10,
            borderRadius: 16,
            backgroundColor: dark ? 'rgba(255, 255, 255, 0.035)' : 'rgba(36, 140, 102, 0.06)',
            borderWidth: 1,
            borderColor: dark ? 'rgba(140, 209, 173, 0.10)' : 'rgba(36, 140, 102, 0.12)',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
          }}
        >
          <Pressable
            onPress={() => router.navigate('/account')}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1, minWidth: 0 }}
          >
            <ProfileAvatar user={user.data} size={36} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text
                numberOfLines={1}
                style={{
                  color: dark ? '#EEF8F4' : '#11211C',
                  fontSize: 12.5,
                  fontFamily: 'Inter_700Bold',
                }}
              >
                {displayName}
              </Text>
              <Text
                numberOfLines={1}
                style={{
                  color: dark ? '#8CA69D' : '#506962',
                  fontSize: 10.5,
                  fontFamily: 'Inter_400Regular',
                }}
              >
                {user.data?.email ?? t('tabs.settings')}
              </Text>
            </View>
          </Pressable>

          <Pressable
            onPress={() => logout.mutate()}
            accessibilityLabel={t('account.rows.logOut')}
            {...({ dataSet: { flex: 'vol-btn' } } as object)}
            style={{
              width: 32,
              height: 32,
              borderRadius: 10,
              backgroundColor: dark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(36, 140, 102, 0.10)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon name="logout" size={15} color={dark ? '#96B0A7' : '#304942'} />
          </Pressable>
        </View>

        <Pressable
          onPress={() => router.push('/')}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            paddingVertical: 4,
          }}
        >
          <Text
            style={{
              color: dark ? '#7E9990' : '#506962',
              fontSize: 11.5,
              fontFamily: 'Inter_500Medium',
            }}
          >
            {`← ${t('webBanking.backToSite')}`}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
