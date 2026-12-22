import { NativeTabs } from 'expo-router/unstable-native-tabs';
import { useTranslation } from 'react-i18next';

import { useChatUnreadCount } from '@/api';
import { useMessagesTab, useSearchShortcut } from '@/features/search/preference';
import { useSearchTutorialHighlight } from '@/features/tutorial/TutorialHint';
import { fonts, useTheme } from '@/theme';

/**
 * три базовые вкладки (Главная · Крипто · Карты); профиль открывается с аватара в шапке (`app/account.tsx`).
 * в настройках или туторе можно дополнительно вынести в нижнюю панель «Чаты» и кнопку «Поиск».
 * системный таб-бар: на iOS 26 это настоящий Liquid Glass `UITabBar`,
 * на Android — Material 3. для web используется `_layout.web.tsx` со своим `WebMobileDock`.
 */
export const unstable_settings = { initialRouteName: 'home' };

export default function TabsLayout() {
  const { t } = useTranslation();
  const search = useSearchShortcut();
  const messagesTab = useMessagesTab();
  const unread = useChatUnreadCount();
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
      <NativeTabs.Trigger name="messages" hidden={!messagesTab}>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'bubble.left.and.bubble.right', selected: 'bubble.left.and.bubble.right.fill' }}
          md="chat"
        />
        <NativeTabs.Trigger.Badge hidden={unread <= 0}>
          {unread > 99 ? '99+' : String(unread)}
        </NativeTabs.Trigger.Badge>
        <NativeTabs.Trigger.Label>{t('tabs.messages')}</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="find" role="search" hidden={!search}>
        <NativeTabs.Trigger.Icon sf={highlight ? 'magnifyingglass.circle.fill' : 'magnifyingglass'} md="search" />
        <NativeTabs.Trigger.Badge hidden={!highlight} />
        <NativeTabs.Trigger.Label>{t('search.title')}</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
