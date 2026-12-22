import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Platform, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { setMessagesTab, setSearchShortcut, useMessagesTab, useSearchShortcut } from '@/features/search/preference';
import { LanguagePicker } from '@/i18n/LanguagePicker';
import { ThemeProvider, useTheme } from '@/theme';
import { FlexWordmark, GlassButton, ScreenBackdrop, Text, Touchable, useAccessibilityFlags } from '@/ui';

import { updateTutorial, useTutorialProgress } from './progress';
import { CardsScene, SearchScene, WidgetsScene } from './TutorialScenes';

const steps = ['welcome', 'cards', 'crypto', 'search'] as const;

export function Tutorial({ userId }: { userId: string }) {
  const [step, setStep] = useState(0);
  return (
    <ThemeProvider initialTheme="light" previewTheme={step === 2 ? 'dark' : 'light'}>
      <TourContent userId={userId} step={step} onAdvance={() => setStep(step + 1)} />
    </ThemeProvider>
  );
}

function TourContent({ userId, step, onAdvance }: { userId: string; step: number; onAdvance: () => void }) {
  const { t } = useTranslation();
  const theme = useTheme();
  const { reduceMotion } = useAccessibilityFlags();
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const enabled = useSearchShortcut();
  const messagesTab = useMessagesTab();
  const { progress } = useTutorialProgress();
  const [finishing, setFinishing] = useState(false);
  const [dragging, setDragging] = useState(false);
  const last = step === steps.length - 1;
  const scene = steps[step];
  const artWidth = Math.min(290, width - 70);

  const finish = async (skipped: boolean) => {
    if (finishing) return;
    setFinishing(true);
    await updateTutorial(userId, {
      seen: true,
      ...(last && !skipped && enabled && progress?.search === undefined ? { search: false } : {}),
    });
    router.replace('/home');
  };

  return <View style={{ flex: 1, backgroundColor: theme.colors.backgroundTop }}>
    {Platform.OS !== 'web' && <StatusBar style={theme.isDark ? 'light' : 'dark'} />}
    <LinearGradient
      colors={[theme.colors.backgroundTop, theme.colors.backgroundMid, theme.colors.backgroundBottom]}
      style={StyleSheet.absoluteFill}
    />
    <ScreenBackdrop />
    <ScrollView
      scrollEnabled={!dragging} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        minHeight: height, paddingTop: insets.top + 10, paddingBottom: Math.max(insets.bottom, 14),
        paddingHorizontal: 24, width: '100%', maxWidth: 460, alignSelf: 'center',
      }}
    >
      <View style={{ flexDirection: 'row', gap: 5, marginBottom: 8 }} accessible
        accessibilityLabel={t('tutorial.step', { current: step + 1, total: steps.length })}
        accessibilityLiveRegion="polite">
        {steps.map((key, index) => <View key={key} style={{
          height: 3, flex: 1, borderRadius: 2,
          backgroundColor: index <= step ? theme.colors.accent : theme.colors.divider,
        }} />)}
      </View>
      <View style={styles.header}>
        <FlexWordmark size={24} color={theme.colors.textPrimary} />
        <Touchable accessibilityRole="button" onPress={() => void finish(true)} style={styles.skip}>
          <Text variant="bodyStrong" color="textMuted">{t('tutorial.skip')}</Text>
        </Touchable>
      </View>

      <View style={styles.body}>
        <View style={styles.art}>
          {step <= 1 ? <CardsScene showCard={step === 1} width={artWidth} /> : (
            <Animated.View key={scene} entering={reduceMotion ? undefined : FadeIn.duration(260)}
              exiting={reduceMotion ? undefined : FadeOut.duration(110)}>
              {scene === 'crypto' ? <WidgetsScene width={artWidth} onDragging={setDragging} /> :
                <SearchScene
                  width={artWidth}
                  enabled={enabled}
                  onToggle={setSearchShortcut}
                  messagesEnabled={messagesTab}
                  onToggleMessages={setMessagesTab}
                />}
            </Animated.View>
          )}
        </View>
        <Animated.View key={scene} entering={reduceMotion ? undefined : FadeIn.duration(230)} style={{ gap: 9 }}>
          <Text accessibilityRole="header" variant="largeTitle">{t('tutorial.' + scene + 'Title')}</Text>
          <Text variant="body" color="textMuted">{t('tutorial.' + scene + 'Text')}</Text>
          {scene === 'welcome' && <LanguagePicker hideLabel />}
        </Animated.View>
      </View>

      <GlassButton accent label={t(finishing ? 'common.loading' : last ? 'tutorial.done' : step ? 'tutorial.next' : 'tutorial.start')}
        onPress={finishing ? undefined : last ? () => void finish(false) : onAdvance}
        style={{ marginTop: 16, minHeight: 52, borderRadius: 26, alignSelf: 'stretch' }}
      />
    </ScrollView>
  </View>;
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  skip: { minHeight: 44, justifyContent: 'center' },
  body: { flexGrow: 1, justifyContent: 'center', gap: 12, paddingVertical: 10 },
  art: { alignItems: 'center', justifyContent: 'center', minHeight: 202 },
});
