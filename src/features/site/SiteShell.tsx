import { type Href, usePathname } from 'expo-router';
import { type ReactNode, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, type ViewStyle } from 'react-native';

import { useSession } from '@/auth';
import { type AppLanguage, changeLanguage } from '@/i18n';
import { FlexWordmark, useWebViewport } from '@/ui';

import { FlexAiWidget } from './FlexAiWidget';
import { MagneticButton } from './MagneticButton';
import { useSiteCopy } from './siteI18n';
import { SiteLink } from './SiteLink';
import { getBankEntryUrl } from './webOrigin';

const LANG_ORDER: AppLanguage[] = ['ru', 'en', 'be'];

export type SiteShellProps = {
  children: ReactNode;
  aiOpen?: boolean;
  onAiOpenChange?: (open: boolean) => void;
};

/**
 * Общая оболочка публичного motion-сайта Flex в стиле Obsidian Fluid:
 * - Верхняя липкая шапка: логотип + вкладки в цельном левом кластере, справа чистая кнопка входа;
 * - Нижний технический футер: без зазора снизу + кликабельный переключатель языков RU / EN / BE.
 */
export function SiteShell({ children, aiOpen, onAiOpenChange }: SiteShellProps) {
  const pathname = usePathname();
  const { status } = useSession();
  const signedIn = status === 'signedIn';
  const { isDesktop, isMobile } = useWebViewport();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { copy, lang } = useSiteCopy();

  const navLinks: Array<{ href: Href; match: string[]; label: string }> = [
    { href: '/', match: ['/'], label: copy.chrome.nav.home },
    { href: '/tariffs', match: ['/tariffs'], label: copy.chrome.nav.tariffs },
    { href: '/tech', match: ['/tech'], label: copy.chrome.nav.tech },
    { href: '/download', match: ['/download'], label: copy.chrome.nav.download },
  ];

  const bankEntryUrl = getBankEntryUrl(signedIn);

  return (
    <View style={{ flex: 1, backgroundColor: '#07100D', position: 'relative', overflow: 'hidden' }}>
      {/* Fluid Organic Blobs */}
      <View pointerEvents="none" style={[StyleSheet.absoluteFill, { overflow: 'hidden' }]}>
        <View
          {...({ dataSet: { flex: 'blob-a' } } as object)}
          style={
            {
              position: 'absolute',
              top: -120,
              left: -100,
              width: 440,
              height: 440,
              borderRadius: 999,
              backgroundColor: 'rgba(70, 207, 160, 0.20)',
              filter: 'blur(96px)',
            } as ViewStyle
          }
        />
        <View
          {...({ dataSet: { flex: 'blob-b' } } as object)}
          style={
            {
              position: 'absolute',
              top: 200,
              right: -120,
              width: 460,
              height: 460,
              borderRadius: 999,
              backgroundColor: 'rgba(111, 168, 240, 0.16)',
              filter: 'blur(100px)',
            } as ViewStyle
          }
        />
        <View
          {...({ dataSet: { flex: 'blob-a' } } as object)}
          style={
            {
              position: 'absolute',
              bottom: -100,
              left: '30%',
              width: 420,
              height: 420,
              borderRadius: 999,
              backgroundColor: 'rgba(176, 160, 240, 0.14)',
              filter: 'blur(96px)',
            } as ViewStyle
          }
        />
      </View>

      {/* Sticky Site Navbar */}
      <View
        style={
          {
            zIndex: 30,
            flexShrink: 0,
            backgroundColor: 'rgba(8, 18, 15, 0.88)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            borderBottomWidth: 1,
            borderBottomColor: 'rgba(140, 209, 173, 0.14)',
            paddingTop: 'env(safe-area-inset-top, 0px)',
          } as unknown as ViewStyle
        }
      >
        <View
          style={{
            width: '100%',
            maxWidth: 1180,
            alignSelf: 'center',
            paddingHorizontal: isMobile ? 16 : 32,
            paddingVertical: 14,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          {/* Левый цельный кластер: на мобиле кнопка меню + логотип, на ПК логотип + разделитель + вкладки */}
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: isMobile ? 10 : 24 }}>
            {isMobile ? (
              <Pressable
                onPress={() => setMobileMenuOpen((prev) => !prev)}
                accessibilityRole="button"
                accessibilityLabel="Menu"
                style={{
                  width: 36,
                  height: 36,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 12,
                  backgroundColor: 'rgba(255, 255, 255, 0.06)',
                  borderWidth: 1,
                  borderColor: 'rgba(140, 209, 173, 0.18)',
                }}
              >
                <Text style={{ color: '#EEF8F4', fontSize: 13, fontFamily: 'Inter_600SemiBold' }}>
                  {mobileMenuOpen ? '✕' : '☰'}
                </Text>
              </Pressable>
            ) : null}

            <SiteLink href="/">
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <FlexWordmark size={28} />
              </View>
            </SiteLink>

            {!isMobile ? (
              <>
                <View
                  style={{
                    width: 1,
                    height: 20,
                    backgroundColor: 'rgba(140, 209, 173, 0.18)',
                  }}
                />
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  {navLinks.map((item) => {
                    const active = item.match.some((m) =>
                      m === '/' ? pathname === '/' : pathname.startsWith(m),
                    );
                    return (
                      <SiteLink key={item.href.toString()} href={item.href.toString()}>
                        <View
                          style={{
                            paddingHorizontal: 13,
                            paddingVertical: 7,
                            borderRadius: 999,
                            backgroundColor: active ? 'rgba(63, 212, 159, 0.16)' : 'transparent',
                          }}
                        >
                          <Text
                            style={{
                              color: active ? '#7EE7C2' : '#96B0A7',
                              fontSize: 13,
                              fontFamily: active ? 'Inter_600SemiBold' : 'Inter_500Medium',
                            }}
                          >
                            {item.label}
                          </Text>
                        </View>
                      </SiteLink>
                    );
                  })}
                </View>
              </>
            ) : null}
          </View>

          {/* Правая сторона шапки: на ПК — вход в интернет-банк в новой вкладке, на мобиле — установка */}
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <MagneticButton
              label={isDesktop ? copy.chrome.ctaDesktop : copy.chrome.ctaMobile}
              href={isDesktop ? bankEntryUrl : '/download'}
              newTab={isDesktop}
              variant="accent"
              size="md"
            />
          </View>
        </View>

        {/* Mobile dropdown links */}
        {isMobile && mobileMenuOpen ? (
          <View
            style={{
              paddingHorizontal: 16,
              paddingBottom: 14,
              gap: 6,
              borderTopWidth: 1,
              borderTopColor: 'rgba(255, 255, 255, 0.06)',
              paddingTop: 10,
            }}
          >
            {navLinks.map((item) => {
              const active = item.match.some((m) =>
                m === '/' ? pathname === '/' : pathname.startsWith(m),
              );
              return (
                <SiteLink
                  key={item.href.toString()}
                  href={item.href.toString()}
                  fullWidth
                  onPressAfter={() => setMobileMenuOpen(false)}
                >
                  <View
                    style={{
                      width: '100%',
                      paddingHorizontal: 14,
                      paddingVertical: 10,
                      borderRadius: 14,
                      backgroundColor: active ? 'rgba(63, 212, 159, 0.14)' : 'rgba(255,255,255,0.03)',
                    }}
                  >
                    <Text
                      style={{
                        color: active ? '#7EE7C2' : '#DCECE6',
                        fontSize: 14,
                        fontFamily: 'Inter_600SemiBold',
                      }}
                    >
                      {item.label}
                    </Text>
                  </View>
                </SiteLink>
              );
            })}
          </View>
        ) : null}
      </View>

      {/* Main Scrollable Body (футер плотно прижат к нижнему краю) */}
      <ScrollView style={{ flex: 1, zIndex: 10 }} contentContainerStyle={{ flexGrow: 1 }}>
        <View style={{ flex: 1 }}>{children}</View>

        {/* Technical & Legal Bank Footer с кликабельным переключателем RU / EN / BE */}
        <View
          style={{
            marginTop: 64,
            borderTopWidth: 1,
            borderTopColor: 'rgba(140, 209, 173, 0.12)',
            backgroundColor: 'rgba(4, 10, 8, 0.62)',
          }}
        >
          <View
            style={{
              width: '100%',
              maxWidth: 1180,
              alignSelf: 'center',
              paddingHorizontal: isMobile ? 16 : 32,
              paddingTop: 28,
              paddingBottom: isMobile ? 84 : 36,
              gap: 18,
            }}
          >
            <View
              style={{
                flexDirection: isMobile ? 'column' : 'row',
                flexWrap: isMobile ? 'nowrap' : 'wrap',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: 20,
              }}
            >
              <View
                style={{
                  gap: 6,
                  maxWidth: isMobile ? '100%' : 480,
                  width: isMobile ? '100%' : undefined,
                  flexShrink: 1,
                  minWidth: 0,
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <FlexWordmark size={20} />
                  <Text style={{ color: '#6E8980', fontSize: 12, fontFamily: 'Inter_400Regular', marginTop: 1 }}>
                    · flexbank.online
                  </Text>
                </View>
                <Text
                  style={{
                    color: '#7E9990',
                    fontSize: 12,
                    lineHeight: 18,
                    fontFamily: 'Inter_400Regular',
                    flexShrink: 1,
                  }}
                >
                  {copy.chrome.disclaimer}
                </Text>
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  columnGap: isMobile ? 14 : 18,
                  rowGap: 10,
                  maxWidth: '100%',
                }}
              >
                <SiteLink href="/status">
                  <Text style={{ color: '#9AB4AC', fontSize: 12.5, fontFamily: 'Inter_500Medium' }}>
                    {copy.chrome.apiStatus}
                  </Text>
                </SiteLink>
                <SiteLink href="https://flexbank.online/api/v1/docs" newTab>
                  <Text style={{ color: '#9AB4AC', fontSize: 12.5, fontFamily: 'Inter_500Medium' }}>
                    OpenAPI Docs
                  </Text>
                </SiteLink>
                <SiteLink href="https://github.com/dsaveliy/flex-fe" newTab>
                  <Text style={{ color: '#9AB4AC', fontSize: 12.5, fontFamily: 'Inter_500Medium' }}>
                    GitHub · Frontend
                  </Text>
                </SiteLink>
                <SiteLink href="https://github.com/dsaveliy/flex-be" newTab>
                  <Text style={{ color: '#9AB4AC', fontSize: 12.5, fontFamily: 'Inter_500Medium' }}>
                    GitHub · Backend
                  </Text>
                </SiteLink>
              </View>
            </View>

            <View
              style={{
                paddingTop: 14,
                borderTopWidth: 1,
                borderTopColor: 'rgba(255, 255, 255, 0.06)',
                flexDirection: isMobile ? 'column' : 'row',
                flexWrap: isMobile ? 'nowrap' : 'wrap',
                alignItems: isMobile ? 'flex-start' : 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <Text
                style={{
                  color: '#617B73',
                  fontSize: 11.5,
                  lineHeight: 17,
                  fontFamily: 'Inter_400Regular',
                  flexShrink: 1,
                  maxWidth: '100%',
                }}
              >
                {copy.chrome.footerMeta}
              </Text>

              {/* Минималистичный текстовый переключатель языков в подвале */}
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                {LANG_ORDER.map((code, idx) => {
                  const active = lang === code;
                  return (
                    <View
                      key={code}
                      style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}
                    >
                      <Pressable onPress={() => void changeLanguage(code)}>
                        <Text
                          style={{
                            color: active ? '#7EE7C2' : '#617B73',
                            fontSize: 11.5,
                            fontFamily: active ? 'Inter_700Bold' : 'Inter_500Medium',
                          }}
                        >
                          {code.toUpperCase()}
                        </Text>
                      </Pressable>
                      {idx < LANG_ORDER.length - 1 ? (
                        <Text style={{ color: '#455C55', fontSize: 11.5 }}>·</Text>
                      ) : null}
                    </View>
                  );
                })}
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Floating Flex AI Support Widget */}
      <FlexAiWidget openExternal={aiOpen} onToggleExternal={onAiOpenChange} />
    </View>
  );
}

/** Единый объёмный контейнер карточки Obsidian Fluid для страниц сайта */
export function SiteCard({
  children,
  interactive = false,
  style,
}: {
  children: ReactNode;
  interactive?: boolean;
  style?: ViewStyle;
}) {
  return (
    <View
      {...({ dataSet: { flex: interactive ? 'vol-interactive' : 'vol-surface' } } as object)}
      style={[
        {
          borderRadius: 24,
          padding: 24,
          backgroundColor: '#10211C',
          backgroundImage: 'linear-gradient(160deg, #132620 0%, #0C1A16 100%)',
          borderWidth: 1,
          borderColor: 'rgba(140, 209, 173, 0.15)',
          boxShadow:
            '0 22px 46px -18px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.10), inset 0 -1px 0 rgba(0, 0, 0, 0.45)',
        } as ViewStyle,
        style,
      ]}
    >
      {children}
    </View>
  );
}
