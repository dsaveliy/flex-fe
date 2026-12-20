import { NativeTabs } from 'expo-router/unstable-native-tabs';
import { useTranslation } from 'react-i18next';

import { useSearchShortcut } from '@/features/search/preference';
import { useSearchTutorialHighlight } from '@/features/tutorial/TutorialHint';
import { fonts, useTheme } from '@/theme';

/**
 * три вкладки; профиль открывается с аватара в шапке (`app/account.tsx`).
 * системный таб-бар: на iOS 26 это настоящий Liquid Glass `UITabBar`
 * (зажатие и перетаскивание выделения, линза, сворачивание при скролле),
 * на Android — Material 3. для web используется `_layout.web.tsx` со
 * своим `GlassTabBar`.
 */
export const unstable_settings = { initialRouteName: 'home' };

export default function TabsLayout() {
  const { t } = useTranslation();
  const search = useSearchShortcut();
  const highlight = useSearchTutorialHighlight(search);
  const theme = useTheme();

  return (
    <NativeTabs
      tintColor={theme.colors.accent}
      badgeBackgroundColor={theme.colors.accent}
      minimizeBehavior={search ? "never" : "onScrollDown"}
      labelStyle={{ fontFamily: fonts.medium }}
    >
      <NativeTabs.Trigger name="home">
        <NativeTabs.Trigger.Icon sf={{ default: 'house', selected: 'house.fill' }} md="home" />
        <NativeTabs.Trigger.Label>{t('tabs.home')}</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="crypto">
        <NativeTabs.Trigger.Icon
          sf={{ default: 'bitcoinsign.circle', selected: 'bitcoinsign.circle.fill' }}
          md="currency_bitcoin"
        />
        <NativeTabs.Trigger.Label>{t('tabs.crypto')}</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="cards">
        <NativeTabs.Trigger.Icon
          sf={{ default: 'creditcard', selected: 'creditcard.fill' }}
          md="credit_card"
        />
        <NativeTabs.Trigger.Label>{t('tabs.cards')}</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="find" role="search" hidden={!search}>
        <NativeTabs.Trigger.Icon sf={highlight ? 'magnifyingglass.circle.fill' : 'magnifyingglass'} md="search" />
        <NativeTabs.Trigger.Badge hidden={!highlight} />
        <NativeTabs.Trigger.Label>{t('search.title')}</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
