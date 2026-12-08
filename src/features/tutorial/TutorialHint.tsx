import { useEffect, useState } from 'react';
import { usePathname } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import Animated, { FadeInLeft, FadeInUp } from 'react-native-reanimated';

import { useTheme } from '@/theme';
import { Glass, Icon, Text, Touchable, useAccessibilityFlags } from '@/ui';
import { updateTutorial, useTutorialProgress } from './progress';

export function TutorialHint({ label, dismiss, onPress }: { label: string; dismiss: () => void; onPress?: () => void }) {
  const { t } = useTranslation();
  const theme = useTheme();
  const { reduceMotion } = useAccessibilityFlags();
  return <Animated.View entering={reduceMotion ? undefined : (onPress ? FadeInLeft : FadeInUp).duration(240)}>
    <Glass variant="regular" radius={24} blur style={{ alignSelf: onPress ? 'flex-end' : 'flex-start' }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingLeft: 14, gap: 6 }}>
        {onPress ? <Touchable accessibilityRole="button" onPress={onPress} style={{ paddingVertical: 12 }}>
          <Text variant="bodyStrong" color="accent">{label}</Text>
        </Touchable> : <Text variant="caption">{label}</Text>}
        <Touchable accessibilityRole="button" accessibilityLabel={t('tutorial.dismissHint')}
          onPress={dismiss} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="close" size={16} color={theme.colors.textMuted} />
        </Touchable>
      </View>
    </Glass>
  </Animated.View>;
}

// NativeTabs owns the search icon on iOS, so the one-shot signal is a system badge.
export function useSearchTutorialHighlight(active: boolean) {
  const { id, progress } = useTutorialProgress();
  const pathname = usePathname();
  const { reduceMotion } = useAccessibilityFlags();
  const [highlight, setHighlight] = useState(false);
  const show = active && pathname === '/' && progress?.search === false;
  useEffect(() => {
    if (!show || !id) return;
    setHighlight(true);
    const timer = setTimeout(() => {
      setHighlight(false);
      void updateTutorial(id, { search: true });
    }, reduceMotion ? 850 : 1500);
    return () => {
      clearTimeout(timer);
      setHighlight(false);
    };
  }, [show, id, reduceMotion]);
  return show && highlight;
}
