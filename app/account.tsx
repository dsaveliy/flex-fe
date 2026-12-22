import { Stack, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Platform, View } from 'react-native';

import { USE_MOCK_API, useChatUnreadCount, useUser } from '@/api';
import { useLogout } from '@/auth';
import { WebSettingsScreen } from '@/features/account/WebSettingsScreen';
import { AuthDebugCard } from '@/features/auth/AuthDebugCard';
import { CryptoSecurityCard } from '@/features/auth/CryptoSecurityCard';
import { UnreadBadge } from '@/features/chat/ChatListRow';
import { setMessagesTab, setSearchShortcut, useMessagesTab, useSearchShortcut } from '@/features/search/preference';
import { LanguagePicker } from '@/i18n/LanguagePicker';
import { useBalancePrivacy } from '@/providers/BalancePrivacyProvider';
import { useTheme, useThemeContext } from '@/theme';
import {
  Chip,
  CurrencyMenu,
  GlassCard,
  GlassGroup,
  Icon,
  ListRow,
  ProfileAvatar,
  Screen,
  Skeleton,
  Text,
  Toggle,
} from '@/ui';

/**
 * профиль открывается с аватара в шапке любой вкладки (push поверх табов).
 * системный прозрачный хедер даёт стеклянную кнопку «назад» и свайп от края.
 */
export default function AccountScreen() {
  if (Platform.OS === 'web') {
    return <WebSettingsScreen />;
  }
  return <NativeAccountScreen />;
}

function NativeAccountScreen() {
  const { t } = useTranslation();
  const searchShortcut = useSearchShortcut();
  const messagesTab = useMessagesTab();
  const theme = useTheme();
  const { themeName, setThemeName } = useThemeContext();
  const { hidden, setHidden } = useBalancePrivacy();
  const user = useUser();
  const router = useRouter();
  const unread = useChatUnreadCount();
  const logout = useLogout();
  const rowPadding = { paddingHorizontal: theme.spacing.lg, paddingVertical: theme.spacing.xs };
  const avatarSize = 88;

  return (
    <Screen>
      <Stack.Screen options={{ title: t('account.title') }} />

      <View style={{ paddingHorizontal: theme.spacing.xl, gap: theme.spacing.xl }}>
        <View style={{ alignItems: 'center', gap: theme.spacing.md }}>
          <ProfileAvatar user={user.data} size={avatarSize} />
          {user.isPending ? (
            <Skeleton height={24} width={160} />
          ) : (
            <Text variant="title">
              {user.data ? `${user.data.firstName} ${user.data.lastName}` : ''}
            </Text>
          )}
          <Text variant="caption" color="textMuted">
            {t('common.tagline')}
          </Text>
        </View>

        <GlassCard contentStyle={rowPadding}>
          <ListRow
            title={t('account.rows.messages')}
            subtitle={t('account.messagesHint')}
            left={<Icon name="chat" color={theme.colors.accent} />}
            right={
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm }}>
                {unread > 0 ? <UnreadBadge count={unread} /> : null}
                <Icon name="chevronRight" size={16} color={theme.colors.textMuted} />
              </View>
            }
            onPress={() => router.push('/messages')}
          />
        </GlassCard>

        <GlassCard contentStyle={rowPadding}>
          <ListRow
            title={t('account.rows.profile')}
            left={<Icon name="user" color={theme.colors.accent} />}
            right={<Icon name="chevronRight" size={16} color={theme.colors.textMuted} />}
            onPress={() => router.push('/profile')}
            showDivider
          />
          <ListRow
            title={t('account.rows.security')}
            left={<Icon name="shield" color={theme.colors.accent} />}
            right={<Icon name="chevronRight" size={16} color={theme.colors.textMuted} />}
            onPress={() => {}}
          />
        </GlassCard>

        <CryptoSecurityCard />

        <GlassCard contentStyle={rowPadding}>
          <ListRow
            title={t('account.rows.hideBalance')}
            subtitle={t('account.hideBalanceHint')}
            left={<Icon name="eyeOff" color={theme.colors.accent} />}
            right={<Toggle value={hidden} onValueChange={setHidden} />}
            showDivider
          />
          <ListRow
            title={t('account.rows.displayCurrency')}
            subtitle={t('account.displayCurrencyHint')}
            left={<Icon name="transfer" color={theme.colors.accent} />}
            right={<CurrencyMenu variant="bodyStrong" color="accent" />}
            showDivider
          />
          <ListRow title={t('search.setting')} subtitle={t('search.hint')}
            left={<Icon name="search" color={theme.colors.accent} />}
            right={<Toggle accessibilityLabel={t('search.setting')} value={searchShortcut} onValueChange={setSearchShortcut} />} showDivider />
          <ListRow title={t('chat.tabSetting')} subtitle={t('chat.tabHint')}
            left={<Icon name="chat" color={theme.colors.accent} />}
            right={<Toggle accessibilityLabel={t('chat.tabSetting')} value={messagesTab} onValueChange={setMessagesTab} />} showDivider />
          <LanguagePicker />
          <ListRow title={t('tutorial.replay')} left={<Icon name="star" color={theme.colors.accent} />}
            onPress={() => router.push('/tutorial')} showDivider />
          <ListRow
            title={t('account.rows.theme')}
            left={<Icon name="moon" color={theme.colors.accent} />}
            right={
              <GlassGroup
                spacing={theme.spacing.sm}
                style={{ flexDirection: 'row', gap: theme.spacing.sm }}
              >
                <Chip
                  label={t('account.themeLight')}
                  selected={themeName === 'light'}
                  onPress={() => setThemeName('light')}
                />
                <Chip
                  label={t('account.themeDark')}
                  selected={themeName === 'dark'}
                  onPress={() => setThemeName('dark')}
                />
              </GlassGroup>
            }
          />
        </GlassCard>

        <GlassCard contentStyle={rowPadding}>
          <ListRow
            title={t('account.rows.logOut')}
            left={<Icon name="logout" color={theme.colors.negative} />}
            onPress={logout.isPending ? undefined : () => logout.mutate()}
          />
        </GlassCard>

        {__DEV__ && USE_MOCK_API ? <AuthDebugCard /> : null}
      </View>
    </Screen>
  );
}
