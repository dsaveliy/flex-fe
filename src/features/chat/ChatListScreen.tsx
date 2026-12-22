import { Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Platform, StyleSheet, View, type ViewStyle } from 'react-native';

import { refreshChatRooms, useChatConnection, useChatMe, useChatRooms } from '@/api';
import { useMessagesTab } from '@/features/search/preference';
import { useTheme } from '@/theme';
import {
  ErrorState,
  FlexLogo,
  GlassButton,
  GlassCard,
  Icon,
  Screen,
  ScreenHeader,
  Skeleton,
  Text,
  Touchable,
  useWebViewport,
} from '@/ui';
import { formatTime } from '@/utils/format';

import { getAiChatLastMessage } from './AiChatScreen';
import { ChatListRow } from './ChatListRow';
import { ConnectionBanner } from './ConnectionBanner';

/** «Сообщения»: 3 закреплённых чата (Flex AI · Поддержка · Сообщество) и личные переписки */
export function ChatListScreen() {
  const { t } = useTranslation();
  const theme = useTheme();
  const router = useRouter();
  const rooms = useChatRooms();
  const me = useChatMe();
  const { status } = useChatConnection();
  const messagesTab = useMessagesTab();
  const [refreshing, setRefreshing] = useState(false);
  const [failed, setFailed] = useState(false);
  const { isDesktop } = useWebViewport();
  const isWeb = Platform.OS === 'web';
  const isWebDesktop = isWeb && isDesktop;
  const dark = theme.isDark;

  const refresh = async () => {
    setRefreshing(true);
    try {
      await refreshChatRooms();
      setFailed(false);
    } catch {
      setFailed(true);
    } finally {
      setRefreshing(false);
    }
  };

  const loading = rooms.length === 0 && !failed && status !== 'offline';
  const aiLast = getAiChatLastMessage();

  // 3 закреплённых чата: Flex AI (всегда сверху), Поддержка (клиентская), Сообщество (Lobby)
  const supportRoom = rooms.find((r) => r.kind === 'support' && r.peer === null);
  const lobbyRoom = rooms.find((r) => r.kind === 'lobby');
  const pinnedBackendRooms = [supportRoom, lobbyRoom].filter((r): r is NonNullable<typeof r> => Boolean(r));
  const pinnedIds = new Set(pinnedBackendRooms.map((r) => r.id));
  const otherRooms = rooms.filter((r) => !pinnedIds.has(r.id));

  const aiRow = (
    <Touchable
      onPress={() => router.push('/messages/ai')}
      accessibilityLabel={`${t('chat.ai.title')}, ${t('chat.ai.subtitle')}`}
      style={[
        styles.aiRow,
        {
          gap: theme.spacing.md,
          paddingVertical: theme.spacing.md,
          borderBottomWidth: pinnedBackendRooms.length > 0 ? StyleSheet.hairlineWidth : 0,
          borderBottomColor: theme.colors.divider,
        },
      ]}
    >
      <View
        style={
          {
            width: 48,
            height: 48,
            borderRadius: 24,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: dark ? 'rgba(63, 212, 159, 0.16)' : 'rgba(36, 140, 102, 0.12)',
            borderWidth: 1.5,
            borderColor: dark ? 'rgba(63, 212, 159, 0.45)' : 'rgba(36, 140, 102, 0.32)',
            ...(isWeb
              ? ({
                  boxShadow: dark
                    ? '0 0 18px rgba(63, 212, 159, 0.25)'
                    : '0 4px 12px rgba(36, 140, 102, 0.16)',
                } as ViewStyle)
              : null),
          } as ViewStyle
        }
      >
        <FlexLogo size={26} />
        <View
          style={{
            position: 'absolute',
            bottom: 0,
            right: 0,
            width: 12,
            height: 12,
            borderRadius: 6,
            backgroundColor: '#3FD49F',
            borderWidth: 2,
            borderColor: dark ? '#0D1F1A' : '#FFFFFF',
          }}
        />
      </View>

      <View style={{ flex: 1, gap: 2 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1, gap: 6 }}>
            <Text variant="headline" numberOfLines={1}>
              {t('chat.ai.title')}
            </Text>
            <View
              style={{
                paddingHorizontal: 7,
                paddingVertical: 1.5,
                borderRadius: 999,
                backgroundColor: dark ? 'rgba(63, 212, 159, 0.18)' : 'rgba(36, 140, 102, 0.14)',
                borderWidth: 1,
                borderColor: dark ? 'rgba(63, 212, 159, 0.36)' : 'rgba(36, 140, 102, 0.26)',
              }}
            >
              <Text
                variant="micro"
                style={{
                  color: dark ? '#7EE7C2' : '#1B6E50',
                  fontFamily: 'Inter_700Bold',
                }}
              >
                {t('chat.ai.badge')}
              </Text>
            </View>
          </View>
          {aiLast ? (
            <Text variant="caption" color="textMuted">
              {formatTime(aiLast.createdAt)}
            </Text>
          ) : null}
        </View>
        <Text variant="caption" color="accent" numberOfLines={1}>
          {t('chat.ai.subtitle')}
        </Text>
        <Text variant="body" color="textMuted" numberOfLines={2}>
          {aiLast ? aiLast.text : t('chat.ai.welcome')}
        </Text>
      </View>
    </Touchable>
  );

  return (
    <Screen onRefresh={() => void refresh()} refreshing={refreshing}>
      <Stack.Screen
        options={{
          title: t('chat.title'),
          headerRight: () => (
            <Touchable
              onPress={() => router.push('/messages/new')}
              accessibilityRole="button"
              accessibilityLabel={t('chat.newChat.open')}
              style={styles.headerButton}
            >
              <Icon name="plus" color={theme.colors.accent} />
            </Touchable>
          ),
        }}
      />
      <ConnectionBanner />

      <View
        style={
          isWebDesktop
            ? {
                width: '100%',
                maxWidth: 960,
                alignSelf: 'center',
                paddingHorizontal: 32,
                paddingTop: 12,
                gap: 20,
              }
            : { paddingHorizontal: theme.spacing.xl, gap: theme.spacing.lg }
        }
      >
        {isWeb ? (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            {!isWebDesktop && !messagesTab ? (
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
            ) : null}
            <View style={{ flex: 1 }}>
              <ScreenHeader
                size="large"
                title={t('chat.title')}
                hideAvatar={!isWebDesktop && !messagesTab}
                actions={
                  <GlassButton
                    label={isWebDesktop ? t('webBanking.newChat') : undefined}
                    shape={isWebDesktop ? 'pill' : 'circle'}
                    icon="plus"
                    accent
                    size={isWebDesktop ? 42 : theme.sizes.avatarLarge}
                    accessibilityLabel={t('chat.newChat.open')}
                    onPress={() => router.push('/messages/new')}
                  />
                }
              />
            </View>
          </View>
        ) : null}

        {/* 3 закреплённых чата: Flex AI · Поддержка · Сообщество */}
        <GlassCard
          title={t('chat.pinnedSection')}
          contentStyle={{ paddingHorizontal: theme.spacing.lg, paddingVertical: theme.spacing.xs }}
        >
          {aiRow}
          {pinnedBackendRooms.map((room, index) => (
            <ChatListRow
              key={room.id}
              room={room}
              me={me}
              showDivider={index < pinnedBackendRooms.length - 1}
              onPress={() =>
                router.push({ pathname: '/messages/[roomId]', params: { roomId: room.id } })
              }
            />
          ))}
          {loading ? (
            <View style={{ paddingVertical: theme.spacing.md, gap: theme.spacing.md }}>
              {[0, 1].map((row) => (
                <View key={row} style={{ flexDirection: 'row', gap: theme.spacing.md, alignItems: 'center' }}>
                  <Skeleton width={48} height={48} radius={24} />
                  <View style={{ flex: 1, gap: theme.spacing.sm }}>
                    <Skeleton width="50%" height={16} />
                    <Skeleton width="85%" height={12} />
                  </View>
                </View>
              ))}
            </View>
          ) : null}
        </GlassCard>

        {otherRooms.length > 0 ? (
          <GlassCard
            title={t('chat.directSection')}
            contentStyle={{ paddingHorizontal: theme.spacing.lg, paddingVertical: theme.spacing.xs }}
          >
            {otherRooms.map((room, index) => (
              <ChatListRow
                key={room.id}
                room={room}
                me={me}
                showDivider={index < otherRooms.length - 1}
                onPress={() =>
                  router.push({ pathname: '/messages/[roomId]', params: { roomId: room.id } })
                }
              />
            ))}
          </GlassCard>
        ) : !loading && rooms.length === 0 ? (
          <ErrorState onRetry={() => void refresh()} />
        ) : null}

        {rooms.length > 0 ? (
          <Text variant="caption" color="textMuted" align="center">
            {rooms.some((room) => room.kind === 'direct')
              ? t('account.messagesHint')
              : t('chat.list.directHint')}
          </Text>
        ) : null}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  headerButton: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 36,
    height: 36,
  },
  aiRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
