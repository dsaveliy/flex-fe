import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { Platform, Pressable, View, type ViewStyle } from 'react-native';

import { useTheme } from '@/theme';
import { FlexLogo, FlexWordmark, GlassCard, Screen, Text, Touchable, useWebViewport } from '@/ui';

type AuthScreenProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
  /** низ экрана: ссылка «Нет аккаунта? …» */
  footer?: ReactNode;
};

/**
 * Общая раскладка экранов входа:
 * - На iOS/Android: классическая мобильная колонка;
 * - На Web: объёмный Obsidian Fluid layout со ссылкой возврата на сайт Flex
 *   и чистой двухколоночной композицией на десктопе.
 */
export function AuthScreen({ title, subtitle, children, footer }: AuthScreenProps) {
  const theme = useTheme();
  const { isDesktop } = useWebViewport();

  if (Platform.OS === 'web') {
    const dark = theme.isDark;
    const formCard = (
      <View
        style={
          {
            width: '100%',
            maxWidth: 460,
            borderRadius: 28,
            padding: isDesktop ? 32 : 24,
            gap: theme.spacing.xl,
            backgroundColor: dark ? '#10211C' : '#FFFFFF',
            backgroundImage: dark
              ? 'linear-gradient(160deg, #142923 0%, #0C1A16 100%)'
              : 'linear-gradient(160deg, #FFFFFF 0%, #F2F9F6 100%)',
            borderWidth: 1,
            borderColor: dark ? 'rgba(140, 209, 173, 0.18)' : 'rgba(36, 140, 102, 0.14)',
            boxShadow: dark
              ? '0 26px 56px -18px rgba(0, 0, 0, 0.78), inset 0 1px 0 rgba(255, 255, 255, 0.10)'
              : '0 22px 46px -16px rgba(13, 38, 31, 0.15), inset 0 1px 0 #FFFFFF',
          } as ViewStyle
        }
      >
        <View style={{ gap: 6 }}>
          <Text variant="title">{title}</Text>
          {subtitle ? (
            <Text variant="body" color="textMuted">
              {subtitle}
            </Text>
          ) : null}
        </View>
        {children}
        {footer ? (
          <View style={{ alignItems: 'center', paddingTop: theme.spacing.sm }}>{footer}</View>
        ) : null}
      </View>
    );

    return (
      <Screen
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
        contentBottomInset={32}
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'center',
          alignItems: 'center',
          paddingHorizontal: isDesktop ? 32 : 16,
          paddingVertical: isDesktop ? 40 : 24,
        }}
      >
        {isDesktop ? (
          <View
            style={{
              width: '100%',
              maxWidth: 960,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 48,
            }}
          >
            {/* Чистая левая брендовая колонка без лишнего текста и виджета карты */}
            <View style={{ flex: 1, gap: 22, paddingRight: 12 }}>
              <Pressable
                onPress={() => router.push('/')}
                {...({ dataSet: { flex: 'vol-btn' } } as object)}
                style={{
                  alignSelf: 'flex-start',
                  paddingHorizontal: 14,
                  paddingVertical: 8,
                  borderRadius: 999,
                  backgroundColor: 'rgba(63, 212, 159, 0.10)',
                  borderWidth: 1,
                  borderColor: 'rgba(63, 212, 159, 0.26)',
                }}
              >
                <Text variant="caption" style={{ color: '#7EE7C2', fontFamily: 'Inter_600SemiBold' }}>
                  ← Вернуться на сайт flexbank.online
                </Text>
              </Pressable>

              <FlexWordmark size={42} color={theme.colors.textPrimary} />

              <Text variant="largeTitle" style={{ lineHeight: 42 }}>
                Единый кабинет для счетов, карт, крипто и чата
              </Text>
            </View>

            <View style={{ flex: 1, alignItems: 'flex-end' }}>{formCard}</View>
          </View>
        ) : (
          <View style={{ width: '100%', maxWidth: 460, gap: 20 }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <FlexWordmark size={28} color={theme.colors.textPrimary} />
              <Pressable onPress={() => router.push('/')}>
                <Text variant="bodyStrong" color="accent">
                  ← На сайт Flex
                </Text>
              </Pressable>
            </View>
            {formCard}
          </View>
        )}
      </Screen>
    );
  }

  return (
    <Screen
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
      contentContainerStyle={{ flexGrow: 1 }}
    >
      <View
        style={{
          flex: 1,
          paddingHorizontal: theme.spacing.xl,
          paddingTop: theme.spacing.huge,
          gap: theme.spacing.xxl,
        }}
      >
        <View style={{ gap: theme.spacing.sm }}>
          <FlexLogo size={44} />
          <Text variant="largeTitle">{title}</Text>
          {subtitle ? (
            <Text variant="body" color="textMuted">
              {subtitle}
            </Text>
          ) : null}
        </View>
        {children}
        {footer ? (
          <View style={{ marginTop: 'auto', alignItems: 'center', paddingTop: theme.spacing.xl }}>
            {footer}
          </View>
        ) : null}
      </View>
    </Screen>
  );
}

/** строка-ссылка «Вопрос? Действие» */
export function AuthLink({
  question,
  action,
  onPress,
}: {
  question: string;
  action: string;
  onPress: () => void;
}) {
  const theme = useTheme();
  return (
    <Touchable accessibilityRole="link" onPress={onPress} hitSlop={theme.spacing.sm}>
      <Text variant="body" color="textMuted">
        {question}{' '}
        <Text variant="bodyStrong" color="accent">
          {action}
        </Text>
      </Text>
    </Touchable>
  );
}

/** плашка-уведомление над формой (причина выхода, «аккаунт создан») */
export function AuthNotice({ text, tone = 'info' }: { text: string; tone?: 'info' | 'warning' }) {
  const theme = useTheme();
  return (
    <GlassCard contentStyle={{ padding: theme.spacing.lg }}>
      <Text variant="bodyStrong" color={tone === 'warning' ? 'negative' : 'accent'}>
        {text}
      </Text>
    </GlassCard>
  );
}
