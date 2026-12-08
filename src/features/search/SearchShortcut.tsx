import { router } from 'expo-router';
import { type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSearchTutorialHighlight } from '@/features/tutorial/TutorialHint';
import { useTheme } from '@/theme';
import { GlassButton, useTabBarShown } from '@/ui';
import { useSearchShortcut } from './preference';

// Native tab bars disappear when a screen is pushed above the tabs.
export function SearchShortcut({ routeName, children }: { routeName: string; children: ReactNode }) {
  const enabled = useSearchShortcut();
  const tabBar = useTabBarShown();
  const { t } = useTranslation();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const highlight = useSearchTutorialHighlight(enabled && routeName === '(tabs)' && !tabBar);
  const showButton = enabled && routeName !== 'search' && routeName !== 'tutorial' && (routeName !== '(tabs)' || !tabBar);
  return <View style={{ flex: 1 }}>
    <View style={{ flex: 1 }}>{children}</View>
    {showButton && <View style={{ alignItems: 'flex-end', paddingHorizontal: theme.spacing.lg,
      paddingBottom: Math.max(insets.bottom, theme.spacing.sm), backgroundColor: theme.colors.backgroundBottom }}>
      <GlassButton shape="circle" icon="search" selected={highlight} accessibilityLabel={t('search.title')}
        onPress={() => router.push('/search')} />
    </View>}
  </View>;
}
