import { router } from 'expo-router';
import { useSyncExternalStore } from 'react';
import { useTranslation } from 'react-i18next';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View, type ViewStyle } from 'react-native';

import { FlexWordmark } from './icons/FlexLogo';
import { Icon } from './icons/Icon';

const DISPLAY_MODE_QUERIES = [
  '(display-mode: standalone)',
  '(display-mode: fullscreen)',
  '(display-mode: minimal-ui)',
];

function checkStandalonePwa(): boolean {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return false;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  if (nav.standalone === true) return true;
  if (typeof window.matchMedia === 'function') {
    return DISPLAY_MODE_QUERIES.some((q) => window.matchMedia(q).matches);
  }
  return false;
}

function subscribeStandalonePwa(onChange: () => void) {
  if (Platform.OS !== 'web' || typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return () => {};
  }
  const mqls = DISPLAY_MODE_QUERIES.map((q) => window.matchMedia(q));
  mqls.forEach((mql) => mql.addEventListener('change', onChange));
  return () => mqls.forEach((mql) => mql.removeEventListener('change', onChange));
}

/**
 * Определяет, запущен ли веб-клиент как установленное веб-приложение (PWA с экрана «Домой»).
 * В обычной вкладке мобильного браузера возвращает `false`.
 */
export function useIsStandalonePwa(): boolean {
  return useSyncExternalStore(subscribeStandalonePwa, checkStandalonePwa, () => false);
}

function detectMobileOs(): 'ios' | 'android' | 'other' {
  if (typeof navigator === 'undefined') return 'other';
  const ua = navigator.userAgent || '';
  if (/iPhone|iPad|iPod/i.test(ua)) return 'ios';
  if (/Android/i.test(ua)) return 'android';
  return 'other';
}

/**
 * Экран-заглушка в стиле Obsidian Fluid для обычного мобильного браузера (< 960px, не PWA).
 * По идеологии Flex мобильный банкинг работает в нативном приложении или установленном PWA,
 * а интернет-банк в браузере открыт на ПК.
 */
export function MobileWebBankingGate() {
  const { t } = useTranslation();
  const os = detectMobileOs();

  const pwaInstruction =
    os === 'ios'
      ? t('webBanking.mobileGate.iosStep')
      : os === 'android'
        ? t('webBanking.mobileGate.androidStep')
        : t('webBanking.mobileGate.genericStep');

  return (
    <View style={{ flex: 1, backgroundColor: '#07100D', position: 'relative', overflow: 'hidden' }}>
      {/* Ambient Obsidian Fluid blobs */}
      <View pointerEvents="none" style={[StyleSheet.absoluteFill, { overflow: 'hidden' }]}>
        <View
          {...({ dataSet: { flex: 'blob-a' } } as object)}
          style={
            {
              position: 'absolute',
              top: -120,
              left: -100,
              width: 360,
              height: 360,
              borderRadius: 999,
              backgroundColor: 'rgba(70, 207, 160, 0.20)',
              filter: 'blur(90px)',
            } as ViewStyle
          }
        />
        <View
          {...({ dataSet: { flex: 'blob-b' } } as object)}
          style={
            {
              position: 'absolute',
              bottom: -100,
              right: -100,
              width: 340,
              height: 340,
              borderRadius: 999,
              backgroundColor: 'rgba(111, 168, 240, 0.16)',
              filter: 'blur(92px)',
            } as ViewStyle
          }
        />
      </View>

      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'center',
          alignItems: 'center',
          paddingHorizontal: 20,
          paddingVertical: 32,
        }}
      >
        <View
          style={
            {
              width: '100%',
              maxWidth: 440,
              borderRadius: 28,
              padding: 26,
              gap: 20,
              backgroundColor: '#0F1F1A',
              backgroundImage: 'linear-gradient(160deg, #162E26 0%, #0A1713 100%)',
              borderWidth: 1,
              borderColor: 'rgba(140, 209, 173, 0.22)',
              boxShadow:
                '0 28px 60px -16px rgba(0, 0, 0, 0.78), inset 0 1px 0 rgba(255, 255, 255, 0.12)',
            } as ViewStyle
          }
        >
          {/* Logo + Badge */}
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <FlexWordmark size={30} color="#EEF8F4" />
            <View
              style={{
                paddingHorizontal: 11,
                paddingVertical: 5,
                borderRadius: 999,
                backgroundColor: 'rgba(63, 212, 159, 0.14)',
                borderWidth: 1,
                borderColor: 'rgba(63, 212, 159, 0.28)',
              }}
            >
              <Text style={{ color: '#7EE7C2', fontSize: 11, fontFamily: 'Inter_600SemiBold' }}>
                {t('webBanking.mobileGate.badge')}
              </Text>
            </View>
          </View>

          {/* Headline & Copy */}
          <View style={{ gap: 10 }}>
            <Text
              style={{
                color: '#EEF8F4',
                fontSize: 28,
                lineHeight: 33,
                letterSpacing: -1.1,
                fontFamily: 'Inter_700Bold',
              }}
            >
              {t('webBanking.mobileGate.titleLead')}
              <Text style={{ color: '#46CFA0' }}>{t('webBanking.mobileGate.titleAccent')}</Text>
            </Text>
            <Text
              style={{
                color: '#9AB4AC',
                fontSize: 14,
                lineHeight: 21,
                fontFamily: 'Inter_400Regular',
              }}
            >
              {t('webBanking.mobileGate.desc')}
            </Text>
          </View>

          {/* Quick PWA Tip */}
          <View
            style={{
              borderRadius: 16,
              padding: 14,
              gap: 6,
              backgroundColor: 'rgba(4, 10, 8, 0.56)',
              borderWidth: 1,
              borderColor: 'rgba(140, 209, 173, 0.14)',
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Icon name="shield" size={16} color="#46CFA0" />
              <Text style={{ color: '#EEF8F4', fontSize: 12.5, fontFamily: 'Inter_600SemiBold' }}>
                {t('webBanking.mobileGate.pwaTitle')}
              </Text>
            </View>
            <Text
              style={{
                color: '#B5C9C2',
                fontSize: 12.5,
                lineHeight: 18,
                fontFamily: 'Inter_400Regular',
              }}
            >
              {pwaInstruction}
            </Text>
          </View>

          {/* Actions */}
          <View style={{ gap: 10, paddingTop: 2 }}>
            <Pressable
              onPress={() => router.replace('/download')}
              {...({ dataSet: { flex: 'vol-btn' } } as object)}
              style={
                {
                  paddingVertical: 14,
                  paddingHorizontal: 20,
                  borderRadius: 16,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#248C66',
                  backgroundImage: 'linear-gradient(135deg, #39C693 0%, #248C66 100%)',
                  boxShadow:
                    '0 16px 32px -10px rgba(36, 140, 102, 0.75), inset 0 1px 0 rgba(255, 255, 255, 0.30)',
                } as ViewStyle
              }
            >
              <Text style={{ color: '#FFFFFF', fontSize: 14.5, fontFamily: 'Inter_600SemiBold' }}>
                {t('webBanking.mobileGate.ctaInstall')}
              </Text>
            </Pressable>

            <Pressable
              onPress={() => router.replace('/')}
              {...({ dataSet: { flex: 'vol-btn' } } as object)}
              style={{
                paddingVertical: 12,
                paddingHorizontal: 20,
                borderRadius: 16,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'rgba(255, 255, 255, 0.04)',
                borderWidth: 1,
                borderColor: 'rgba(140, 209, 173, 0.16)',
              }}
            >
              <Text style={{ color: '#CFE3DC', fontSize: 13.5, fontFamily: 'Inter_500Medium' }}>
                {t('webBanking.mobileGate.ctaHome')}
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
