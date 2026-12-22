import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  launchImageLibraryAsync,
  UIImagePickerPreferredAssetRepresentationMode,
} from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { api, queryKeys, USE_MOCK_API, useChatUnreadCount, useUser } from '@/api';
import { useLogout, useSession } from '@/auth';
import { isValidEmail, normalizeEmail } from '@/auth/validation';
import { AuthDebugCard } from '@/features/auth/AuthDebugCard';
import { authErrorMessage } from '@/features/auth/authErrors';
import { CryptoSecurityCard } from '@/features/auth/CryptoSecurityCard';
import { UnreadBadge } from '@/features/chat/ChatListRow';
import { setMessagesTab, setSearchShortcut, useMessagesTab, useSearchShortcut } from '@/features/search/preference';
import { LanguagePicker } from '@/i18n/LanguagePicker';
import { useBalancePrivacy } from '@/providers/BalancePrivacyProvider';
import { useTheme, useThemeContext } from '@/theme';
import {
  Chip,
  CurrencyMenu,
  GlassButton,
  GlassCard,
  GlassGroup,
  Icon,
  ListRow,
  ProfileAvatar,
  Screen,
  ScreenHeader,
  Skeleton,
  Text,
  TextField,
  Toggle,
  useWebViewport,
} from '@/ui';

const MAX_AVATAR_BYTES = 5 * 1024 * 1024;

/**
 * Веб-экран «Настройки» в стиле Obsidian Fluid (ПК + мобильный браузер).
 * Объединяет управление профилем (аватар, email), безопасностью, картами и настройками интерфейса
 * без дублирования «Сообщений» и без лишней вкладки «Профиль».
 */
export function WebSettingsScreen() {
  const { t } = useTranslation();
  const theme = useTheme();
  const { themeName, setThemeName } = useThemeContext();
  const { hidden, setHidden } = useBalancePrivacy();
  const { isDesktop } = useWebViewport();
  const user = useUser();
  const session = useSession();
  const router = useRouter();
  const logout = useLogout();
  const queryClient = useQueryClient();
  const unread = useChatUnreadCount();
  const searchShortcut = useSearchShortcut();
  const messagesTab = useMessagesTab();

  const [email, setEmail] = useState('');
  const [sentTo, setSentTo] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [avatarError, setAvatarError] = useState<string | null>(null);
  const [avatarSaved, setAvatarSaved] = useState(false);

  const isPro = session.claims?.role === 'pro';
  const dark = theme.isDark;

  const changeEmail = useMutation({
    mutationFn: api.requestEmailChange,
    onSuccess: (_, address) => {
      setSentTo(address);
      setEmail('');
    },
    onError: (error) => setEmailError(authErrorMessage(error, t)),
  });

  const upload = useMutation({
    mutationFn: api.uploadAvatar,
    onSuccess: async (updatedUser) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.user });
      queryClient.setQueryData(queryKeys.user, updatedUser);
      setAvatarSaved(true);
    },
    onError: (error) => setAvatarError(authErrorMessage(error, t)),
  });

  const chooseAvatar = async () => {
    setAvatarError(null);
    try {
      const result = await launchImageLibraryAsync({
        mediaTypes: ['images'],
        preferredAssetRepresentationMode: UIImagePickerPreferredAssetRepresentationMode.Compatible,
        quality: 0.85,
      });
      if (result.canceled) return;
      const [asset] = result.assets;
      setAvatarSaved(false);
      const sizeBytes = asset.fileSize ?? asset.file?.size ?? null;
      if (sizeBytes !== null && sizeBytes > MAX_AVATAR_BYTES) {
        setAvatarError(t('auth.errors.AVATAR_TOO_LARGE'));
        return;
      }
      upload.mutate({
        uri: asset.uri,
        name: asset.fileName ?? 'avatar.jpg',
        mimeType: asset.mimeType ?? 'image/jpeg',
        sizeBytes,
        file: asset.file,
      });
    } catch {
      setAvatarError(t('profile.avatarPickerError'));
    }
  };

  const sendLink = (address: string) => {
    const normalized = normalizeEmail(address);
    if (!isValidEmail(normalized)) {
      setEmailError(t('auth.errors.emailFormat'));
      return;
    }
    setEmailError(null);
    changeEmail.mutate(normalized);
  };

  const refreshEmail = async () => {
    setEmailError(null);
    const result = await user.refetch();
    if (result.isError) setEmailError(authErrorMessage(result.error, t));
    else if (result.data?.email !== sentTo) setEmailError(t('auth.verify.emailLinkPending'));
  };

  const rowPadding = { paddingHorizontal: theme.spacing.lg, paddingVertical: theme.spacing.xs };

  const accountCard = (
    <GlassCard title={t('webBanking.accountSection')}>
      {user.isPending ? (
        <View style={{ gap: theme.spacing.md }}>
          <Skeleton height={64} />
          <Skeleton height={44} />
        </View>
      ) : user.isError && !user.data ? (
        <GlassButton label={t('profile.retry')} onPress={() => void user.refetch()} />
      ) : user.data ? (
        <View style={{ gap: theme.spacing.lg }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: theme.spacing.md,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.md, flex: 1, minWidth: 200 }}>
              <ProfileAvatar user={user.data} size={64} />
              <View style={{ flex: 1, minWidth: 0, gap: 4 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <Text variant="headline" numberOfLines={1}>
                    {`${user.data.firstName} ${user.data.lastName}`.trim()}
                  </Text>
                  <View
                    style={{
                      paddingHorizontal: 8,
                      paddingVertical: 2,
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
                      variant="micro"
                      style={{
                        color: isPro
                          ? dark
                            ? '#C7B8F0'
                            : '#6351A8'
                          : dark
                            ? '#7EE7C2'
                            : '#1B6E50',
                        fontFamily: 'Inter_700Bold',
                      }}
                    >
                      {isPro ? 'PRO' : 'BASIC'}
                    </Text>
                  </View>
                </View>
                <Text variant="caption" color="textMuted" numberOfLines={1}>
                  {user.data.email}
                </Text>
              </View>
            </View>

            <GlassButton
              label={t(upload.isPending ? 'profile.uploadingAvatar' : 'profile.chooseAvatar')}
              onPress={upload.isPending ? undefined : chooseAvatar}
            />
          </View>

          {avatarError || avatarSaved ? (
            <Text variant="caption" color={avatarError ? 'negative' : 'accent'}>
              {avatarError ?? t('profile.avatarSaved')}
            </Text>
          ) : null}

          <View
            style={{
              height: 1,
              backgroundColor: theme.colors.divider,
              marginVertical: 2,
            }}
          />

          <View style={{ gap: theme.spacing.sm }}>
            <View
              style={
                isDesktop
                  ? { flexDirection: 'row', alignItems: 'flex-end', gap: theme.spacing.md }
                  : { gap: theme.spacing.md }
              }
            >
              <View style={isDesktop ? { flex: 1, minWidth: 0 } : undefined}>
                <TextField
                  label={t('profile.newEmail')}
                  value={email}
                  onChangeText={(value) => {
                    setEmail(value);
                    setEmailError(null);
                  }}
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="email"
                  keyboardType="email-address"
                  maxLength={254}
                  error={emailError ?? undefined}
                />
              </View>
              <GlassButton
                label={t(changeEmail.isPending ? 'profile.sendingLink' : 'profile.sendLink')}
                accent
                size={50}
                onPress={changeEmail.isPending ? undefined : () => sendLink(email)}
              />
            </View>
            {sentTo && user.data.email !== sentTo ? (
              <View style={{ gap: theme.spacing.sm, marginTop: theme.spacing.xs }}>
                <Text variant="caption" color="textMuted">
                  {t('profile.emailPending', { email: sentTo })}
                </Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm }}>
                  <GlassButton
                    label={t('profile.refreshEmail')}
                    onPress={user.isFetching ? undefined : refreshEmail}
                  />
                  <GlassButton
                    label={t('auth.verify.resendLink')}
                    onPress={changeEmail.isPending ? undefined : () => sendLink(sentTo)}
                  />
                </View>
              </View>
            ) : null}
            {sentTo && user.data.email === sentTo ? (
              <Text variant="caption" color="accent">
                {t('profile.emailUpdated')}
              </Text>
            ) : null}
          </View>
        </View>
      ) : null}
    </GlassCard>
  );

  const securityCard = (
    <View style={{ gap: 20 }}>
      <GlassCard
        title={t('webBanking.securitySection')}
        contentStyle={{
          paddingTop: theme.spacing.xl,
          paddingBottom: theme.spacing.sm,
        }}
      >
        <ListRow
          title={t('webBanking.jwsProtection')}
          subtitle={t('webBanking.jwsProtectionHint')}
          left={<Icon name="shield" color={theme.colors.accent} />}
          showDivider
        />
        <ListRow
          title={t('cards.linked.title')}
          left={<Icon name="cards" color={theme.colors.accent} />}
          right={<Icon name="chevronRight" size={16} color={theme.colors.textMuted} />}
          onPress={() => router.push('/linked-cards')}
        />
      </GlassCard>
      <CryptoSecurityCard />
    </View>
  );

  const preferencesCard = (
    <GlassCard
      title={t('webBanking.preferencesSection')}
      contentStyle={{
        paddingTop: theme.spacing.xl,
        paddingBottom: theme.spacing.sm,
      }}
    >
      <ListRow
        title={t('account.rows.displayCurrency')}
        subtitle={t('account.displayCurrencyHint')}
        left={<Icon name="transfer" color={theme.colors.accent} />}
        right={<CurrencyMenu variant="bodyStrong" color="accent" />}
        showDivider
      />
      <ListRow
        title={t('account.rows.hideBalance')}
        subtitle={t('account.hideBalanceHint')}
        left={<Icon name="eyeOff" color={theme.colors.accent} />}
        right={<Toggle value={hidden} onValueChange={setHidden} />}
        showDivider
      />
      {!isDesktop ? (
        <>
          <ListRow
            title={t('search.setting')}
            subtitle={t('search.hint')}
            left={<Icon name="search" color={theme.colors.accent} />}
            right={
              <Toggle
                accessibilityLabel={t('search.setting')}
                value={searchShortcut}
                onValueChange={setSearchShortcut}
              />
            }
            showDivider
          />
          <ListRow
            title={t('chat.tabSetting')}
            subtitle={t('chat.tabHint')}
            left={<Icon name="chat" color={theme.colors.accent} />}
            right={
              <Toggle
                accessibilityLabel={t('chat.tabSetting')}
                value={messagesTab}
                onValueChange={setMessagesTab}
              />
            }
            showDivider
          />
        </>
      ) : null}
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
        showDivider
      />
      <View style={{ paddingVertical: theme.spacing.xs }}>
        <LanguagePicker />
      </View>
      <View style={{ height: 1, backgroundColor: theme.colors.divider }} />
      <ListRow
        title={t('tutorial.replay')}
        left={<Icon name="star" color={theme.colors.accent} />}
        right={<Icon name="chevronRight" size={16} color={theme.colors.textMuted} />}
        onPress={() => router.push('/tutorial')}
      />
    </GlassCard>
  );

  const sessionCard = (
    <GlassCard contentStyle={rowPadding}>
      <ListRow
        title={t('account.rows.logOut')}
        left={<Icon name="logout" color={theme.colors.negative} />}
        onPress={logout.isPending ? undefined : () => logout.mutate()}
      />
    </GlassCard>
  );

  return (
    <Screen keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets>
      <View
        style={
          isDesktop
            ? {
                width: '100%',
                maxWidth: 1140,
                alignSelf: 'center',
                paddingHorizontal: 32,
                paddingTop: 12,
                gap: 24,
              }
            : {
                paddingHorizontal: theme.spacing.xl,
                gap: theme.spacing.xl,
              }
        }
      >
        {isDesktop ? (
          <ScreenHeader
            size="large"
            title={t('webBanking.settingsTitle')}
            subtitle={t('webBanking.settingsSubtitle')}
          />
        ) : (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <GlassButton
              shape="circle"
              icon="undo"
              size={38}
              accessibilityLabel={t('webBanking.back')}
              onPress={() => {
                if (router.canGoBack()) router.back();
                else router.navigate('/home');
              }}
            />
            <View style={{ flex: 1 }}>
              <ScreenHeader
                size="large"
                title={t('account.title')}
                subtitle={t('webBanking.settingsSubtitle')}
                hideAvatar
              />
            </View>
          </View>
        )}

        {isDesktop ? (
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 24 }}>
            <View style={{ flex: 6, minWidth: 0, gap: 20 }}>
              {accountCard}
              {securityCard}
              {sessionCard}
            </View>
            <View style={{ flex: 5, minWidth: 0, gap: 20 }}>
              {preferencesCard}
              {__DEV__ && USE_MOCK_API ? <AuthDebugCard collapsible /> : null}
            </View>
          </View>
        ) : (
          <View style={{ gap: theme.spacing.xl }}>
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
            {accountCard}
            {preferencesCard}
            {securityCard}
            {__DEV__ && USE_MOCK_API ? <AuthDebugCard collapsible /> : null}
            {sessionCard}
          </View>
        )}
      </View>
    </Screen>
  );
}
