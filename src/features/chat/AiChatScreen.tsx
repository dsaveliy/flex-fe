import { Stack, useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { API_BASE_URL, USE_MOCK_API } from '@/api';
import { runWithAuth } from '@/api/authInterceptor';
import { createHttpTransport } from '@/api/client';
import { useTheme } from '@/theme';
import {
  FlexLogo,
  FlexWordmark,
  GlassButton,
  Icon,
  Screen,
  Text,
  Touchable,
  useBrowserBarInset,
  useKeyboardInset,
  useWebViewport,
} from '@/ui';
import { formatTime } from '@/utils/format';

export type AiChatMsg = {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  createdAt: string;
};

type AiLang = 'ru' | 'en' | 'be';

const STORAGE_KEY = 'flex.ai.chat.history.v1';
const transport = createHttpTransport(API_BASE_URL);
let memoryHistory: AiChatMsg[] = [];

function normalizeLang(raw: string | undefined): AiLang {
  const code = (raw ?? 'ru').slice(0, 2).toLowerCase();
  if (code === 'en' || code === 'be') return code;
  return 'ru';
}

export function loadAiChatHistory(): AiChatMsg[] {
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          memoryHistory = parsed.slice(-40);
          return memoryHistory;
        }
      }
    } catch {
      // ignore storage errors
    }
  }
  return memoryHistory;
}

function saveAiChatHistory(messages: AiChatMsg[]) {
  memoryHistory = messages.slice(-40);
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(memoryHistory));
    } catch {
      // ignore storage errors
    }
  }
}

export function getAiChatLastMessage(): AiChatMsg | null {
  const list = loadAiChatHistory();
  return list.length > 0 ? list[list.length - 1] : null;
}

async function sendToFlexAi(
  message: string,
  history: AiChatMsg[],
  lang: AiLang,
): Promise<string> {
  const payload = {
    message,
    lang,
    signed_in: true,
    history: history.slice(-8).map((m) => ({ role: m.role, text: m.text })),
  };

  if (USE_MOCK_API || !API_BASE_URL) {
    return lang === 'en'
      ? 'I am running in offline demo mode right now. Connect to Flex API to get live Groq insights on your spending and rates.'
      : lang === 'be'
        ? 'Зараз я працую ў дэма-рэжыме без сервера. Падключыце API Flex для жывых адказаў і аналітыкі.'
        : 'Сейчас я работаю в локальном демо-режиме. На сервере Flex AI подключён к Groq и разбирает ваши траты и курсы в реальном времени.';
  }

  try {
    const res = await runWithAuth('access', () =>
      transport.post<{ reply: string }>('/ai/assistant-chat', payload, { auth: 'access' }),
    );
    if (res?.reply) return res.reply;
  } catch {
    // Если новый эндпоинт ещё не раскатан на бэке — бесшовно используем публичный /ai/chat
  }

  const fallback = await transport.post<{ reply: string }>('/ai/chat', payload);
  return fallback.reply;
}

/**
 * Закреплённый персональный чат с Flex AI (read-only).
 * Работает на всех платформах; на мобильном вебе использует фиксированный 100dvh и safe-area-inset-top,
 * чтобы шапка с кнопкой «Назад» всегда оставалась в зоне досягаемости.
 */
export function AiChatScreen() {
  const { t, i18n } = useTranslation();
  const theme = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const browserBar = useBrowserBarInset();
  const webKeyboard = useKeyboardInset();
  const { isDesktop } = useWebViewport();
  const isWeb = Platform.OS === 'web';
  const isWebDesktop = isWeb && isDesktop;
  const dark = theme.isDark;
  const lang = normalizeLang(i18n.resolvedLanguage || i18n.language);

  const [messages, setMessages] = useState<AiChatMsg[]>(() => loadAiChatHistory());
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 60);
    return () => clearTimeout(timer);
  }, [messages.length, sending]);

  const handleSend = async (rawText?: string) => {
    const text = (rawText ?? input).trim();
    if (!text || sending) return;

    const userMsg: AiChatMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      text,
      createdAt: new Date().toISOString(),
    };
    const next = [...messages, userMsg];
    setMessages(next);
    saveAiChatHistory(next);
    setInput('');
    setSending(true);

    try {
      const replyText = await sendToFlexAi(text, messages, lang);
      const botMsg: AiChatMsg = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: replyText,
        createdAt: new Date().toISOString(),
      };
      const updated = [...next, botMsg];
      setMessages(updated);
      saveAiChatHistory(updated);
    } catch {
      const errMsg: AiChatMsg = {
        id: `e-${Date.now()}`,
        role: 'assistant',
        text: t('common.errorSubtitle'),
        createdAt: new Date().toISOString(),
      };
      const updated = [...next, errMsg];
      setMessages(updated);
      saveAiChatHistory(updated);
    } finally {
      setSending(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
    saveAiChatHistory([]);
  };

  const quickPrompts = [
    t('chat.ai.quick1'),
    t('chat.ai.quick2'),
    t('chat.ai.quick3'),
    t('chat.ai.quick4'),
  ];

  const headerTopPadding = isWeb
    ? isWebDesktop
      ? 12
      : Math.max(insets.top, 12)
    : 0;

  const webHeader = isWeb ? (
    <View
      style={
        {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          paddingHorizontal: isWebDesktop ? 24 : theme.spacing.lg,
          paddingTop: headerTopPadding,
          paddingBottom: 12,
          flexShrink: 0,
          zIndex: 20,
          backgroundColor: dark ? 'rgba(9, 21, 18, 0.88)' : 'rgba(244, 250, 247, 0.90)',
          borderBottomWidth: 1,
          borderBottomColor: dark ? 'rgba(63, 212, 159, 0.22)' : 'rgba(36, 140, 102, 0.16)',
          ...(Platform.OS === 'web'
            ? ({
                paddingTop: isWebDesktop
                  ? '12px'
                  : 'max(env(safe-area-inset-top, 0px), 12px)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
              } as unknown as ViewStyle)
            : null),
        } as ViewStyle
      }
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1, minWidth: 0 }}>
        <GlassButton
          shape="circle"
          icon="undo"
          size={38}
          accessibilityLabel={t('webBanking.allChats')}
          onPress={() => {
            if (router.canGoBack()) router.back();
            else router.navigate('/messages');
          }}
        />
        <View
          style={{
            width: 38,
            height: 38,
            borderRadius: 19,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: dark ? 'rgba(63, 212, 159, 0.18)' : 'rgba(36, 140, 102, 0.14)',
            borderWidth: 1,
            borderColor: dark ? 'rgba(63, 212, 159, 0.42)' : 'rgba(36, 140, 102, 0.30)',
          }}
        >
          <FlexLogo size={22} />
        </View>
        <View style={{ flex: 1, minWidth: 0 }}>
          <FlexWordmark
            size={18}
            color={dark ? '#EEF8F4' : '#12221D'}
            suffix="ai"
            suffixColor={dark ? '#7EE7C2' : '#1E7958'}
          />
          <Text variant="caption" color="accent" numberOfLines={1}>
            {t('chat.ai.subtitle')}
          </Text>
        </View>
      </View>

      {messages.length > 0 ? (
        <GlassButton
          shape="circle"
          icon="refresh"
          size={38}
          accessibilityLabel={t('chat.ai.clear')}
          onPress={clearChat}
        />
      ) : null}
    </View>
  ) : null;

  return (
    <Screen
      scrollable={false}
      contentBottomInset={0}
      style={
        isWeb
          ? ({
              height: '100dvh',
              maxHeight: '100dvh',
              overflow: 'hidden',
            } as unknown as ViewStyle)
          : undefined
      }
      contentContainerStyle={{
        paddingTop: isWeb ? 0 : insets.top + 56,
        flex: 1,
        minHeight: 0,
        ...(isWebDesktop ? { width: '100%', maxWidth: 960, alignSelf: 'center' as const } : null),
      }}
    >
      <Stack.Screen
        options={{
          title: t('chat.ai.title'),
          headerRight: () =>
            messages.length > 0 ? (
              <Touchable
                onPress={clearChat}
                accessibilityRole="button"
                accessibilityLabel={t('chat.ai.clear')}
                style={styles.headerBtn}
              >
                <Icon name="refresh" color={theme.colors.accent} />
              </Touchable>
            ) : null,
        }}
      />

      {webHeader}

      <KeyboardAvoidingView
        style={{ flex: 1, minHeight: 0 }}
        behavior={Platform.OS === 'ios' ? 'padding' : Platform.OS === 'android' ? 'height' : undefined}
      >
        <ScrollView
          ref={scrollRef}
          style={{ flex: 1, minHeight: 0 }}
          contentContainerStyle={{
            paddingHorizontal: isWebDesktop ? 24 : theme.spacing.lg,
            paddingVertical: theme.spacing.lg,
            gap: 12,
          }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Приветственное сообщение Flex AI */}
          <View
            style={
              {
                alignSelf: 'flex-start',
                maxWidth: '88%',
                borderRadius: 20,
                borderTopLeftRadius: 6,
                paddingHorizontal: 15,
                paddingVertical: 12,
                backgroundColor: dark ? 'rgba(17, 41, 34, 0.86)' : 'rgba(36, 140, 102, 0.09)',
                borderWidth: 1,
                borderColor: dark ? 'rgba(63, 212, 159, 0.28)' : 'rgba(36, 140, 102, 0.22)',
                gap: 6,
              } as ViewStyle
            }
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <View
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: 3.5,
                  backgroundColor: '#3FD49F',
                }}
              />
              <Text variant="micro" color="accent" style={{ fontFamily: 'Inter_700Bold' }}>
                FLEX AI · READ-ONLY
              </Text>
            </View>
            <Text variant="body" style={{ lineHeight: 21 }}>
              {t('chat.ai.welcome')}
            </Text>
          </View>

          {messages.length === 0 ? (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 4 }}>
              {quickPrompts.map((prompt) => (
                <Pressable
                  key={prompt}
                  onPress={() => void handleSend(prompt)}
                  style={
                    {
                      paddingHorizontal: 13,
                      paddingVertical: 8,
                      borderRadius: 999,
                      backgroundColor: dark ? 'rgba(63, 212, 159, 0.12)' : 'rgba(36, 140, 102, 0.10)',
                      borderWidth: 1,
                      borderColor: dark ? 'rgba(63, 212, 159, 0.30)' : 'rgba(36, 140, 102, 0.24)',
                    } as ViewStyle
                  }
                >
                  <Text variant="caption" color="accent" style={{ fontFamily: 'Inter_600SemiBold' }}>
                    {prompt}
                  </Text>
                </Pressable>
              ))}
            </View>
          ) : null}

          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <View
                key={msg.id}
                style={{
                  alignSelf: isUser ? 'flex-end' : 'flex-start',
                  maxWidth: '86%',
                  borderRadius: 20,
                  borderBottomRightRadius: isUser ? 6 : 20,
                  borderBottomLeftRadius: isUser ? 20 : 6,
                  paddingHorizontal: 15,
                  paddingVertical: 11,
                  backgroundColor: isUser
                    ? theme.colors.accent
                    : dark
                      ? 'rgba(19, 38, 32, 0.90)'
                      : 'rgba(255, 255, 255, 0.92)',
                  borderWidth: isUser ? 0 : 1,
                  borderColor: dark ? 'rgba(140, 209, 173, 0.20)' : 'rgba(18, 34, 29, 0.10)',
                  gap: 4,
                }}
              >
                <Text
                  variant="body"
                  color={isUser ? 'textInverse' : 'textPrimary'}
                  style={{ lineHeight: 21 }}
                >
                  {msg.text}
                </Text>
                <Text
                  variant="micro"
                  style={{
                    alignSelf: 'flex-end',
                    color: isUser
                      ? 'rgba(6, 21, 16, 0.65)'
                      : theme.colors.textMuted,
                  }}
                >
                  {formatTime(msg.createdAt)}
                </Text>
              </View>
            );
          })}

          {sending ? (
            <View
              style={{
                alignSelf: 'flex-start',
                borderRadius: 18,
                paddingHorizontal: 14,
                paddingVertical: 10,
                backgroundColor: dark ? 'rgba(19, 38, 32, 0.85)' : 'rgba(255, 255, 255, 0.9)',
                borderWidth: 1,
                borderColor: dark ? 'rgba(63, 212, 159, 0.24)' : 'rgba(36, 140, 102, 0.18)',
              }}
            >
              <Text variant="caption" color="accent">
                Flex AI…
              </Text>
            </View>
          ) : null}
        </ScrollView>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'flex-end',
            gap: 10,
            paddingHorizontal: isWebDesktop ? 24 : theme.spacing.lg,
            paddingTop: 10,
            paddingBottom: webKeyboard
              ? webKeyboard + theme.spacing.sm
              : Math.max(insets.bottom, 12) + browserBar,
            borderTopWidth: 1,
            borderTopColor: theme.colors.divider,
            flexShrink: 0,
          }}
        >
          <View
            style={{
              flex: 1,
              minHeight: 44,
              maxHeight: 120,
              borderRadius: 22,
              paddingHorizontal: 16,
              paddingVertical: Platform.OS === 'ios' ? 10 : 8,
              backgroundColor: dark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(18, 34, 29, 0.05)',
              borderWidth: 1,
              borderColor: dark ? 'rgba(140, 209, 173, 0.22)' : 'rgba(18, 34, 29, 0.12)',
              justifyContent: 'center',
            }}
          >
            <TextInput
              value={input}
              onChangeText={setInput}
              placeholder={t('chat.ai.placeholder')}
              placeholderTextColor={theme.colors.textMuted}
              multiline
              maxLength={600}
              onKeyPress={
                Platform.OS === 'web'
                  ? (e) => {
                      const native = e.nativeEvent as unknown as { key?: string; shiftKey?: boolean };
                      if (native.key === 'Enter' && !native.shiftKey) {
                        e.preventDefault();
                        void handleSend();
                      }
                    }
                  : undefined
              }
              style={{
                color: theme.colors.textPrimary,
                fontSize: 15,
                fontFamily: 'Inter_400Regular',
                maxHeight: 96,
                ...(Platform.OS === 'web' ? ({ outlineStyle: 'none' } as object) : null),
              }}
            />
          </View>

          <GlassButton
            shape="circle"
            icon="arrowUp"
            accent
            size={44}
            accessibilityLabel={t('chat.send')}
            onPress={sending || !input.trim() ? undefined : () => void handleSend()}
          />
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  headerBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 36,
    height: 36,
  },
});
