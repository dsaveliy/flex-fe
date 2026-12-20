import { type Href } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View, type ViewStyle } from 'react-native';

import { API_BASE_URL, USE_MOCK_API } from '@/api/config';
import { useSession } from '@/auth';
import { FlexWordmark, useWebViewport } from '@/ui';

import { type SiteCopy, useSiteCopy } from './siteI18n';
import { SiteLink } from './SiteLink';
import { getBankEntryUrl } from './webOrigin';

const ALLOWED_ACTION_HREFS = new Set<string>([
  '/tariffs',
  '/download',
  '/tech',
  '/login',
  '/home',
  '/status',
]);

type BotMessage = {
  id: string;
  role: 'bot' | 'user';
  text: string;
  action?: { label: string; href: Href };
};

function buildReply(
  query: string,
  signedIn: boolean,
  aiCopy: SiteCopy['ai'],
): Omit<BotMessage, 'id' | 'role'> {
  const low = query.toLowerCase();
  if (
    low.includes('тариф') ||
    low.includes('тарыф') ||
    low.includes('plan') ||
    low.includes('mint') ||
    low.includes('graphite') ||
    low.includes('obsidian') ||
    low.includes('карт') ||
    low.includes('card')
  ) {
    return {
      text: aiCopy.replies.tariffs.text,
      action: { label: aiCopy.replies.tariffs.action, href: '/tariffs' },
    };
  }
  if (
    low.includes('pro') ||
    low.includes('kyc') ||
    low.includes('крипт') ||
    low.includes('крыпт') ||
    low.includes('crypto')
  ) {
    return {
      text: aiCopy.replies.pro.text,
      action: { label: aiCopy.replies.pro.action, href: '/tech' },
    };
  }
  if (
    low.includes('iphone') ||
    low.includes('ios') ||
    low.includes('android') ||
    low.includes('скач') ||
    low.includes('спамп') ||
    low.includes('установ') ||
    low.includes('download') ||
    low.includes('install')
  ) {
    return {
      text: aiCopy.replies.download.text,
      action: { label: aiCopy.replies.download.action, href: '/download' },
    };
  }
  if (
    low.includes('защищ') ||
    low.includes('абарон') ||
    low.includes('безопас') ||
    low.includes('бяспек') ||
    low.includes('secur') ||
    low.includes('токен') ||
    low.includes('token') ||
    low.includes('деньг') ||
    low.includes('грош')
  ) {
    return {
      text: aiCopy.replies.security.text,
      action: { label: aiCopy.replies.security.action, href: '/tech' },
    };
  }
  if (
    low.includes('демо') ||
    low.includes('дэма') ||
    low.includes('demo') ||
    low.includes('тест') ||
    low.includes('вход') ||
    low.includes('login') ||
    low.includes('парол')
  ) {
    return {
      text: aiCopy.replies.demo.text,
      action: { label: aiCopy.replies.demo.action, href: signedIn ? '/home' : '/login' },
    };
  }
  if (
    low.includes('команд') ||
    low.includes('каманд') ||
    low.includes('team') ||
    low.includes('кто') ||
    low.includes('who')
  ) {
    return {
      text: aiCopy.replies.team.text,
      action: { label: aiCopy.replies.team.action, href: '/tech' },
    };
  }
  return {
    text: aiCopy.replies.fallback.text,
    action: { label: aiCopy.replies.fallback.action, href: '/tech' },
  };
}

export function FlexAiWidget({
  openExternal,
  onToggleExternal,
}: {
  openExternal?: boolean;
  onToggleExternal?: (open: boolean) => void;
}) {
  const { status } = useSession();
  const signedIn = status === 'signedIn';
  const { isMobile } = useWebViewport();
  const { copy, lang } = useSiteCopy();
  const ai = copy.ai;

  const [internalOpen, setInternalOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const open = openExternal ?? internalOpen;
  const setOpen = (next: boolean) => {
    if (next) setMinimized(false);
    setInternalOpen(next);
    onToggleExternal?.(next);
  };

  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<BotMessage[]>([
    { id: 'welcome', role: 'bot', text: ai.welcome },
  ]);

  // При смене языка обновляем приветственное сообщение, если пользователь ещё не писал
  useEffect(() => {
    setMessages((prev) =>
      prev.length === 1 && prev[0]?.id === 'welcome'
        ? [{ id: 'welcome', role: 'bot', text: ai.welcome }]
        : prev,
    );
  }, [lang, ai.welcome]);

  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 40);
    }
  }, [messages, typing, open]);

  const sendQuestion = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed || typing) return;
    const historyPayload = messages
      .filter((m) => m.id !== 'welcome')
      .slice(-8)
      .map((m) => ({
        role: m.role === 'user' ? ('user' as const) : ('assistant' as const),
        text: m.text.slice(0, 600),
      }));

    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: 'user', text: trimmed }]);
    setInput('');
    setTyping(true);

    const deliverFallback = () => {
      const reply = buildReply(trimmed, signedIn, ai);
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: `b-${Date.now()}`, role: 'bot', text: reply.text, action: reply.action },
      ]);
    };

    if (USE_MOCK_API || !API_BASE_URL) {
      setTimeout(deliverFallback, 380);
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    const endpoint = `${API_BASE_URL.replace(/\/$/, '')}/ai/chat`;

    void fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: trimmed.slice(0, 600),
        history: historyPayload,
        lang,
        signedIn,
      }),
      signal: controller.signal,
    })
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as {
          reply?: string;
          action?: { label?: string; href?: string } | null;
        };
        const text = typeof data.reply === 'string' ? data.reply.trim() : '';
        if (!text) throw new Error('Empty AI reply');
        const safeAction =
          data.action &&
          typeof data.action.label === 'string' &&
          typeof data.action.href === 'string' &&
          ALLOWED_ACTION_HREFS.has(data.action.href)
            ? { label: data.action.label, href: data.action.href as Href }
            : undefined;
        setTyping(false);
        setMessages((prev) => [
          ...prev,
          { id: `b-${Date.now()}`, role: 'bot', text, action: safeAction },
        ]);
      })
      .catch(() => {
        deliverFallback();
      })
      .finally(() => {
        clearTimeout(timer);
      });
  };

  const containerStyle = {
    position: 'fixed',
    right: isMobile ? (minimized && !open ? 6 : 14) : 24,
    bottom: isMobile ? (minimized && !open ? 6 : 14) : 24,
    left: isMobile && open ? 14 : undefined,
    zIndex: 60,
  } as unknown as ViewStyle;

  if (!open) {
    if (isMobile && minimized) {
      return (
        <View style={containerStyle}>
          <Pressable
            onPress={() => setOpen(true)}
            accessibilityRole="button"
            accessibilityLabel={ai.fabLabel}
            style={{
              width: 36,
              height: 36,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <View
              {...({ dataSet: { flex: 'pulse-ring' } } as object)}
              style={{
                position: 'absolute',
                width: 14,
                height: 14,
                borderRadius: 7,
                backgroundColor: 'rgba(126, 231, 194, 0.55)',
              }}
            />
            <View
              style={
                {
                  width: 14,
                  height: 14,
                  borderRadius: 7,
                  backgroundImage: 'linear-gradient(135deg, #46CFA0 0%, #1F805E 100%)',
                  borderWidth: 1.5,
                  borderColor: 'rgba(205, 255, 236, 0.80)',
                  boxShadow: '0 4px 14px rgba(63, 212, 159, 0.75)',
                } as ViewStyle
              }
            />
          </Pressable>
        </View>
      );
    }

    if (isMobile) {
      return (
        <View style={containerStyle}>
          <View
            {...({ dataSet: { flex: 'vol-btn' } } as object)}
            style={
              {
                flexDirection: 'row',
                alignItems: 'center',
                borderRadius: 999,
                overflow: 'hidden',
                backgroundImage: 'linear-gradient(135deg, #2FA97E 0%, #1C6E52 100%)',
                borderWidth: 1,
                borderColor: 'rgba(140, 209, 173, 0.40)',
                boxShadow:
                  '0 18px 36px -10px rgba(36, 140, 102, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.32)',
              } as ViewStyle
            }
          >
            <Pressable
              onPress={() => setOpen(true)}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 9,
                paddingLeft: 14,
                paddingRight: 11,
                paddingVertical: 10,
              }}
            >
              <View style={{ width: 10, height: 10, alignItems: 'center', justifyContent: 'center' }}>
                <View
                  {...({ dataSet: { flex: 'pulse-ring' } } as object)}
                  style={{
                    position: 'absolute',
                    width: 10,
                    height: 10,
                    borderRadius: 5,
                    backgroundColor: '#A6F5D7',
                  }}
                />
                <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: '#7EE7C2' }} />
              </View>
              <Text style={{ color: '#FFFFFF', fontSize: 13, fontFamily: 'Inter_600SemiBold' }}>
                {ai.fabLabel}
              </Text>
            </Pressable>

            <View style={{ width: 1, height: 16, backgroundColor: 'rgba(255, 255, 255, 0.24)' }} />

            <Pressable
              onPress={() => setMinimized(true)}
              accessibilityRole="button"
              accessibilityLabel="Minimize"
              style={{
                paddingHorizontal: 11,
                paddingVertical: 10,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ color: 'rgba(255, 255, 255, 0.86)', fontSize: 11, fontFamily: 'Inter_700Bold' }}>
                ✕
              </Text>
            </Pressable>
          </View>
        </View>
      );
    }

    return (
      <View style={containerStyle}>
        <Pressable
          onPress={() => setOpen(true)}
          {...({ dataSet: { flex: 'vol-btn' } } as object)}
          style={
            {
              flexDirection: 'row',
              alignItems: 'center',
              gap: 10,
              paddingLeft: 14,
              paddingRight: 18,
              paddingVertical: 11,
              borderRadius: 999,
              backgroundImage: 'linear-gradient(135deg, #2FA97E 0%, #1C6E52 100%)',
              borderWidth: 1,
              borderColor: 'rgba(140, 209, 173, 0.40)',
              boxShadow:
                '0 18px 36px -10px rgba(36, 140, 102, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.32)',
            } as ViewStyle
          }
        >
          <View style={{ width: 10, height: 10, alignItems: 'center', justifyContent: 'center' }}>
            <View
              {...({ dataSet: { flex: 'pulse-ring' } } as object)}
              style={{
                position: 'absolute',
                width: 10,
                height: 10,
                borderRadius: 5,
                backgroundColor: '#A6F5D7',
              }}
            />
            <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: '#7EE7C2' }} />
          </View>
          <Text style={{ color: '#FFFFFF', fontSize: 13, fontFamily: 'Inter_600SemiBold' }}>
            {ai.fabLabel}
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={containerStyle}>
      <View
        {...({ dataSet: { flex: 'pop-in' } } as object)}
        style={
          {
            width: isMobile ? '100%' : 372,
            borderRadius: 24,
            overflow: 'hidden',
            backgroundColor: '#0D1E19',
            backgroundImage: 'linear-gradient(165deg, #132822 0%, #0A1713 100%)',
            borderWidth: 1,
            borderColor: 'rgba(70, 207, 160, 0.36)',
            boxShadow:
              '0 28px 64px -12px rgba(0, 0, 0, 0.84), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
          } as ViewStyle
        }
      >
        {/* Header */}
        <View
          style={{
            paddingHorizontal: 16,
            paddingVertical: 12,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: 'rgba(63, 212, 159, 0.08)',
            borderBottomWidth: 1,
            borderBottomColor: 'rgba(255, 255, 255, 0.08)',
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <View
              style={
                {
                  width: 34,
                  height: 34,
                  borderRadius: 12,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundImage: 'linear-gradient(135deg, #39C693 0%, #248C66 100%)',
                } as ViewStyle
              }
            >
              <Text style={{ color: '#FFFFFF', fontSize: 15, fontFamily: 'Inter_700Bold' }}>✦</Text>
            </View>
            <View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
                <FlexWordmark size={18} color="#EEF8F4" suffix="ai" suffixColor="#7EE7C2" />
                <View
                  style={{
                    paddingHorizontal: 6,
                    paddingVertical: 2,
                    borderRadius: 6,
                    backgroundColor: 'rgba(63, 212, 159, 0.18)',
                  }}
                >
                  <Text style={{ color: '#7EE7C2', fontSize: 10, fontFamily: 'Inter_600SemiBold' }}>
                    {ai.botBadge}
                  </Text>
                </View>
              </View>
              <Text style={{ color: '#8FA9A0', fontSize: 11, fontFamily: 'Inter_400Regular' }}>
                {ai.onlineLabel}
              </Text>
            </View>
          </View>

          <Pressable
            onPress={() => setOpen(false)}
            style={{
              width: 28,
              height: 28,
              borderRadius: 14,
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ color: '#CFE3DC', fontSize: 12 }}>✕</Text>
          </Pressable>
        </View>

        {/* Messages */}
        <ScrollView
          ref={scrollRef}
          style={{ maxHeight: 270 }}
          contentContainerStyle={{ padding: 14, gap: 10 }}
        >
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <View key={msg.id} style={{ alignItems: isUser ? 'flex-end' : 'flex-start' }}>
                <View
                  style={
                    {
                      maxWidth: '88%',
                      borderRadius: 16,
                      borderBottomRightRadius: isUser ? 5 : 16,
                      borderBottomLeftRadius: isUser ? 16 : 5,
                      paddingHorizontal: 13,
                      paddingVertical: 9,
                      backgroundColor: isUser ? '#248C66' : 'rgba(255, 255, 255, 0.06)',
                      backgroundImage: isUser
                        ? 'linear-gradient(135deg, #2FA97E 0%, #248C66 100%)'
                        : undefined,
                      borderWidth: isUser ? 0 : 1,
                      borderColor: 'rgba(140, 209, 173, 0.15)',
                    } as ViewStyle
                  }
                >
                  <Text
                    style={{
                      color: isUser ? '#FFFFFF' : '#DCECE6',
                      fontSize: 12.5,
                      lineHeight: 18,
                      fontFamily: 'Inter_400Regular',
                    }}
                  >
                    {msg.text}
                  </Text>
                  {msg.action ? (
                    (() => {
                      const rawHref = String(msg.action.href);
                      const isBankRoute = rawHref === '/login' || rawHref === '/home';
                      const finalHref = isBankRoute ? getBankEntryUrl(signedIn) : rawHref;
                      return (
                        <View style={{ marginTop: 8, alignSelf: 'flex-start' }}>
                          <SiteLink
                            href={finalHref}
                            newTab={isBankRoute}
                            onPressAfter={() => setOpen(false)}
                          >
                            <View
                              style={{
                                paddingHorizontal: 10,
                                paddingVertical: 5,
                                borderRadius: 8,
                                backgroundColor: 'rgba(63, 212, 159, 0.18)',
                              }}
                            >
                              <Text style={{ color: '#7EE7C2', fontSize: 11, fontFamily: 'Inter_600SemiBold' }}>
                                {`${msg.action.label} →`}
                              </Text>
                            </View>
                          </SiteLink>
                        </View>
                      );
                    })()
                  ) : null}
                </View>
              </View>
            );
          })}

          {typing ? (
            <View
              style={{
                alignSelf: 'flex-start',
                flexDirection: 'row',
                alignItems: 'center',
                gap: 5,
                paddingHorizontal: 14,
                paddingVertical: 11,
                borderRadius: 16,
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                borderWidth: 1,
                borderColor: 'rgba(255, 255, 255, 0.08)',
              }}
            >
              <View
                {...({ dataSet: { flex: 'typing-1' } } as object)}
                style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: '#7EE7C2' }}
              />
              <View
                {...({ dataSet: { flex: 'typing-2' } } as object)}
                style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: '#7EE7C2' }}
              />
              <View
                {...({ dataSet: { flex: 'typing-3' } } as object)}
                style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: '#7EE7C2' }}
              />
            </View>
          ) : null}
        </ScrollView>

        {/* Quick prompts */}
        <View style={{ paddingHorizontal: 14, paddingBottom: 10, flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
          {ai.quickPrompts.map((q) => (
            <Pressable
              key={q}
              onPress={() => sendQuestion(q)}
              style={{
                paddingHorizontal: 10,
                paddingVertical: 5,
                borderRadius: 999,
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderWidth: 1,
                borderColor: 'rgba(140, 209, 173, 0.18)',
              }}
            >
              <Text style={{ color: '#A9C4BA', fontSize: 11, fontFamily: 'Inter_500Medium' }}>{q}</Text>
            </Pressable>
          ))}
        </View>

        {/* Input */}
        <View
          style={{
            padding: 10,
            borderTopWidth: 1,
            borderTopColor: 'rgba(255, 255, 255, 0.08)',
            backgroundColor: 'rgba(0, 0, 0, 0.22)',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder={ai.placeholder}
            placeholderTextColor="#738F85"
            onSubmitEditing={() => sendQuestion(input)}
            style={
              {
                flex: 1,
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                borderWidth: 1,
                borderColor: 'rgba(255, 255, 255, 0.10)',
                borderRadius: 12,
                paddingHorizontal: 12,
                paddingVertical: 8,
                color: '#EEF8F4',
                fontSize: 12.5,
                fontFamily: 'Inter_400Regular',
                outlineStyle: 'none',
              } as object
            }
          />
          <Pressable
            onPress={() => sendQuestion(input)}
            {...({ dataSet: { flex: 'vol-btn' } } as object)}
            style={
              {
                paddingHorizontal: 13,
                paddingVertical: 8,
                borderRadius: 12,
                backgroundImage: 'linear-gradient(135deg, #39C693 0%, #248C66 100%)',
              } as ViewStyle
            }
          >
            <Text style={{ color: '#FFFFFF', fontSize: 13, fontFamily: 'Inter_700Bold' }}>↗</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
