import { useQuery } from '@tanstack/react-query';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Platform, Pressable, StyleSheet, View, type ViewStyle } from 'react-native';

import { api, API_BASE_URL, USE_MOCK_API } from '@/api';
import { runWithAuth } from '@/api/authInterceptor';
import { createHttpTransport } from '@/api/client';
import { useTheme } from '@/theme';
import { FlexWordmark, Icon, Skeleton, Text, Touchable } from '@/ui';

type AiLang = 'ru' | 'en' | 'be';

type OverviewBadge = {
  label: string;
  tone: 'positive' | 'negative' | 'neutral';
};

type OverviewCategory = {
  code: string;
  label: string;
  sharePct: number;
  amountLabel: string;
};

type HomeInsightResponse = {
  headline: string;
  insight: string;
  badges: OverviewBadge[];
  categories: OverviewCategory[];
  source: 'llm' | 'fallback';
};

const transport = createHttpTransport(API_BASE_URL);
const COLLAPSED_STORAGE_KEY = 'flex.home.ai.collapsed.v1';
const CAT_COLORS = ['#3FD49F', '#5CE1E6', '#A78BFA'];

const CAT_LABELS: Record<string, Record<AiLang, string>> = {
  shopping: { ru: 'Покупки', en: 'Shopping', be: 'Пакупкі' },
  cafe: { ru: 'Кафе и кофе', en: 'Cafes', be: 'Кавярні' },
  transport: { ru: 'Транспорт', en: 'Transport', be: 'Транспарт' },
  subscription: { ru: 'Подписки', en: 'Subscriptions', be: 'Падпіскі' },
  transfer: { ru: 'Переводы', en: 'Transfers', be: 'Пераводы' },
  other: { ru: 'Прочее', en: 'Other', be: 'Іншае' },
};

function normalizeLang(raw: string | undefined): AiLang {
  const code = (raw ?? 'ru').slice(0, 2).toLowerCase();
  if (code === 'en' || code === 'be') return code;
  return 'ru';
}

function loadCollapsed(): boolean {
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    try {
      return window.localStorage.getItem(COLLAPSED_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  }
  return false;
}

function saveCollapsed(value: boolean) {
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(COLLAPSED_STORAGE_KEY, value ? '1' : '0');
    } catch {
      // ignore
    }
  }
}

async function computeMockHomeInsight(lang: AiLang): Promise<HomeInsightResponse> {
  const txs = await api.getTransactions({ limit: 10000 });
  const now = Date.now();
  const ms30 = 30 * 86_400_000;
  const curr = txs.filter((tx) => now - Date.parse(tx.occurredAt) <= ms30);
  const prev = txs.filter((tx) => {
    const age = now - Date.parse(tx.occurredAt);
    return age > ms30 && age <= ms30 * 2;
  });

  const headline =
    lang === 'en' ? '30-day overview' : lang === 'be' ? 'Зводка за 30 дзён' : 'Сводка за 30 дней';

  const outCurr = curr.filter((tx) => tx.direction === 'outgoing');
  const inCurr = curr.filter((tx) => tx.direction === 'incoming');
  if (outCurr.length === 0 && inCurr.length === 0) {
    return {
      headline,
      insight:
        lang === 'en'
          ? 'No spending recorded over the past month yet. Once purchases appear, Flex AI will summarize your trends.'
          : lang === 'be'
            ? 'За апошні месяц расходаў пакуль не было. Як толькі з’явяцца пакупкі, Flex AI збярэ аналітыку.'
            : 'За последний месяц расходов пока не было. Как только появятся покупки, Flex AI соберёт сводку.',
      badges: [],
      categories: [],
      source: 'fallback',
    };
  }

  const currency = (outCurr[0] ?? inCurr[0]).amount.currency;
  const spentMinor = outCurr.reduce((acc, tx) => acc + Math.abs(tx.amount.amountMinor), 0);
  const incomeMinor = inCurr.reduce((acc, tx) => acc + Math.abs(tx.amount.amountMinor), 0);
  const prevSpentMinor = prev
    .filter((tx) => tx.direction === 'outgoing')
    .reduce((acc, tx) => acc + Math.abs(tx.amount.amountMinor), 0);

  const fmt = (m: number) => `${(m / 100).toFixed(2)} ${currency}`;
  const catMap = new Map<string, number>();
  for (const tx of outCurr) {
    const key = tx.category || 'other';
    catMap.set(key, (catMap.get(key) ?? 0) + Math.abs(tx.amount.amountMinor));
  }
  const categories: OverviewCategory[] = Array.from(catMap.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([code, minor]) => ({
      code,
      label: (CAT_LABELS[code] ?? CAT_LABELS.other)[lang],
      sharePct: spentMinor > 0 ? Math.max(1, Math.round((minor / spentMinor) * 100)) : 0,
      amountLabel: fmt(minor),
    }));

  const delta =
    spentMinor > 0 && prevSpentMinor > 0
      ? Math.round(((spentMinor - prevSpentMinor) / prevSpentMinor) * 100)
      : null;

  const badges: OverviewBadge[] = [];
  if (spentMinor > 0) {
    badges.push({
      label: `${lang === 'en' ? 'Spent' : 'Траты'}: ${fmt(spentMinor)}`,
      tone: 'neutral',
    });
  }
  if (delta !== null) {
    badges.push({
      label: `${delta < 0 ? '↓' : '↑'} ${Math.abs(delta)}% ${lang === 'en' ? 'vs prev' : lang === 'be' ? 'да мінулага' : 'к прошл. мес.'}`,
      tone: delta < 0 ? 'positive' : 'negative',
    });
  }
  if (incomeMinor > 0) {
    badges.push({
      label: `+${fmt(incomeMinor)}`,
      tone: incomeMinor >= spentMinor ? 'positive' : 'neutral',
    });
  }

  const top = categories[0];
  const insight =
    lang === 'en'
      ? `You spent ${fmt(spentMinor)} across ${outCurr.length} purchases over the last 30 days.${top ? ` Top category: ${top.label} (${top.sharePct}%).` : ''}`
      : lang === 'be'
        ? `За апошнія 30 дзён патрачана ${fmt(spentMinor)} (${outCurr.length} аперацый).${top ? ` Галоўная катэгорыя — ${top.label} (${top.sharePct}%).` : ''}`
        : `За последние 30 дней потрачено ${fmt(spentMinor)} (${outCurr.length} операций).${top ? ` Главная категория расходов — ${top.label} (${top.sharePct}%).` : ''}`;

  return { headline, insight, badges, categories, source: 'fallback' };
}

/**
 * Футуристичный виджет Flex AI на главном экране:
 * - Сворачивается в ультра-компактную однострочную пилюлю (состояние сохраняется).
 * - В раскрытом виде показывает динамику, топ-3 категории и кнопку «Перейти в чат».
 */
export function HomeAiOverviewWidget() {
  const { i18n } = useTranslation();
  const theme = useTheme();
  const router = useRouter();
  const dark = theme.isDark;
  const isWeb = Platform.OS === 'web';
  const lang = normalizeLang(i18n.resolvedLanguage || i18n.language);
  const [collapsed, setCollapsed] = useState<boolean>(() => loadCollapsed());

  const toggleCollapsed = () => {
    setCollapsed((prev) => {
      const next = !prev;
      saveCollapsed(next);
      return next;
    });
  };

  const overview = useQuery({
    queryKey: ['home-ai-overview', lang],
    staleTime: 5 * 60_000,
    retry: false,
    queryFn: async () => {
      if (USE_MOCK_API || !API_BASE_URL) {
        return computeMockHomeInsight(lang);
      }
      return runWithAuth('access', () =>
        transport.post<HomeInsightResponse>(
          '/ai/home-insight',
          { lang, days: 30 },
          { auth: 'access' },
        ),
      );
    },
  });

  if (overview.isError) return null;

  const data = overview.data;

  const labels = {
    openChat:
      lang === 'en'
        ? 'Open Flex AI chat'
        : lang === 'be'
          ? 'Перайсці ў чат з Flex AI'
          : 'Перейти в чат с Flex AI',
    collapse: lang === 'en' ? 'Collapse' : lang === 'be' ? 'Згарнуць' : 'Свернуть',
    expand: lang === 'en' ? 'Expand' : lang === 'be' ? 'Разгарнуць' : 'Развернуть',
    ready: lang === 'en' ? '30d summary ready' : lang === 'be' ? 'Зводка за 30 дзён' : 'Сводка за 30 дней',
  };

  const badgeToneColors = (tone: OverviewBadge['tone']) => {
    if (tone === 'positive') {
      return {
        bg: dark ? 'rgba(63, 212, 159, 0.16)' : 'rgba(28, 138, 96, 0.12)',
        border: dark ? 'rgba(63, 212, 159, 0.38)' : 'rgba(28, 138, 96, 0.28)',
        fg: dark ? '#7EE7C2' : '#166B4B',
      };
    }
    if (tone === 'negative') {
      return {
        bg: dark ? 'rgba(255, 118, 118, 0.15)' : 'rgba(216, 67, 67, 0.10)',
        border: dark ? 'rgba(255, 118, 118, 0.34)' : 'rgba(216, 67, 67, 0.24)',
        fg: dark ? '#FF9A9A' : '#B53030',
      };
    }
    return {
      bg: dark ? 'rgba(92, 225, 230, 0.10)' : 'rgba(18, 34, 29, 0.06)',
      border: dark ? 'rgba(92, 225, 230, 0.24)' : 'rgba(18, 34, 29, 0.12)',
      fg: dark ? '#D6F2EE' : '#233D36',
    };
  };

  const compactSummary =
    data?.badges && data.badges.length > 0
      ? data.badges
          .slice(0, 2)
          .map((b) => b.label)
          .join(' · ')
      : data?.headline ?? labels.ready;

  const shellWebGlow = isWeb
    ? ({
        boxShadow: dark
          ? '0 18px 44px -16px rgba(0, 0, 0, 0.75), 0 0 28px -8px rgba(63, 212, 159, 0.22), inset 0 1px 0 rgba(126, 231, 194, 0.18)'
          : '0 14px 34px -14px rgba(17, 74, 54, 0.18), 0 0 22px -10px rgba(63, 212, 159, 0.20), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
      } as ViewStyle)
    : undefined;

  // Свёрнутая ультра-компактная версия в одну строчку
  if (collapsed) {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${labels.expand} Flex AI`}
        onPress={toggleCollapsed}
        style={[
          styles.shell,
          {
            borderRadius: 999,
            borderColor: dark ? 'rgba(63, 212, 159, 0.34)' : 'rgba(36, 140, 102, 0.26)',
          },
          shellWebGlow,
        ]}
      >
        <LinearGradient
          colors={
            dark
              ? ['rgba(15, 42, 35, 0.94)', 'rgba(11, 27, 29, 0.96)', 'rgba(18, 33, 46, 0.94)']
              : ['rgba(241, 252, 247, 0.96)', 'rgba(235, 249, 246, 0.96)', 'rgba(240, 245, 255, 0.96)']
          }
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
            paddingHorizontal: 15,
            paddingVertical: 10,
          }}
        >
          <View
            style={{
              width: 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: '#3FD49F',
              ...(isWeb ? ({ boxShadow: '0 0 10px #3FD49F' } as ViewStyle) : null),
            }}
          />
          <FlexWordmark
            size={16}
            color={dark ? '#EEF8F4' : '#12221D'}
            suffix="ai"
            suffixColor={dark ? '#7EE7C2' : '#1E7958'}
          />
          <View
            style={{
              width: 1,
              height: 14,
              backgroundColor: dark ? 'rgba(126, 231, 194, 0.24)' : 'rgba(36, 140, 102, 0.22)',
            }}
          />
          <Text
            numberOfLines={1}
            style={{
              flex: 1,
              color: dark ? '#B8D4CB' : '#35534A',
              fontSize: 12.5,
              fontFamily: 'Inter_500Medium',
            }}
          >
            {compactSummary}
          </Text>
          <Icon name="chevronDown" size={16} color={dark ? '#7EE7C2' : '#1B6E50'} />
        </View>
      </Pressable>
    );
  }

  return (
    <View
      style={[
        styles.shell,
        {
          borderRadius: 24,
          borderColor: dark ? 'rgba(63, 212, 159, 0.34)' : 'rgba(36, 140, 102, 0.24)',
        },
        shellWebGlow,
      ]}
    >
      {/* Футуристичный градиентный фон + мягкое свечение */}
      <LinearGradient
        colors={
          dark
            ? ['rgba(15, 42, 35, 0.94)', 'rgba(10, 24, 24, 0.97)', 'rgba(17, 30, 44, 0.95)']
            : ['rgba(243, 253, 249, 0.98)', 'rgba(235, 249, 247, 0.97)', 'rgba(241, 245, 255, 0.96)']
        }
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      {/* Неоновая верхняя световая кромка */}
      <LinearGradient
        colors={['rgba(63, 212, 159, 0.0)', '#3FD49F', '#5CE1E6', '#A78BFA', 'rgba(167, 139, 250, 0.0)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{ height: 2, width: '100%', opacity: dark ? 0.85 : 0.7 }}
      />

      {/* Мягкий угловой неоновый блик */}
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          top: -36,
          right: -28,
          width: 130,
          height: 130,
          borderRadius: 65,
          backgroundColor: dark ? 'rgba(63, 212, 159, 0.14)' : 'rgba(63, 212, 159, 0.12)',
        }}
      />

      <View style={{ padding: 18, gap: 13 }}>
        {/* Верхняя строка: лого + статус + кнопка свернуть */}
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flexShrink: 1 }}>
            <View
              style={{
                width: 8,
                height: 8,
                borderRadius: 4,
                backgroundColor: '#3FD49F',
                ...(isWeb ? ({ boxShadow: '0 0 10px #3FD49F' } as ViewStyle) : null),
              }}
            />
            <FlexWordmark
              size={18}
              color={dark ? '#EEF8F4' : '#12221D'}
              suffix="ai"
              suffixColor={dark ? '#7EE7C2' : '#1E7958'}
            />
            <View
              style={{
                paddingHorizontal: 8,
                paddingVertical: 2.5,
                borderRadius: 999,
                backgroundColor: dark ? 'rgba(92, 225, 230, 0.14)' : 'rgba(36, 140, 102, 0.12)',
                borderWidth: 1,
                borderColor: dark ? 'rgba(92, 225, 230, 0.28)' : 'rgba(36, 140, 102, 0.22)',
              }}
            >
              <Text
                style={{
                  color: dark ? '#8CEEF0' : '#166B4B',
                  fontSize: 10.5,
                  fontFamily: 'Inter_600SemiBold',
                }}
              >
                {data?.headline ?? labels.ready}
              </Text>
            </View>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel={labels.collapse}
            onPress={toggleCollapsed}
            hitSlop={8}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 4,
              paddingHorizontal: 9,
              paddingVertical: 4,
              borderRadius: 999,
              backgroundColor: dark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(18, 34, 29, 0.06)',
              borderWidth: 1,
              borderColor: dark ? 'rgba(255, 255, 255, 0.10)' : 'rgba(18, 34, 29, 0.10)',
            }}
          >
            <Text
              style={{
                color: dark ? '#A4C0B7' : '#426056',
                fontSize: 11,
                fontFamily: 'Inter_500Medium',
              }}
            >
              {labels.collapse}
            </Text>
            <Icon name="chevronUp" size={14} color={dark ? '#A4C0B7' : '#426056'} />
          </Pressable>
        </View>

        {overview.isPending || !data ? (
          <View style={{ gap: 10 }}>
            <Skeleton height={16} width="92%" />
            <Skeleton height={14} width="68%" />
          </View>
        ) : (
          <>
            {/* Метрики */}
            {data.badges.length > 0 ? (
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
                {data.badges.map((b) => {
                  const colors = badgeToneColors(b.tone);
                  return (
                    <View
                      key={b.label}
                      style={{
                        paddingHorizontal: 10,
                        paddingVertical: 3.5,
                        borderRadius: 999,
                        backgroundColor: colors.bg,
                        borderWidth: 1,
                        borderColor: colors.border,
                      }}
                    >
                      <Text
                        style={{
                          color: colors.fg,
                          fontSize: 11.5,
                          fontFamily: 'Inter_600SemiBold',
                        }}
                      >
                        {b.label}
                      </Text>
                    </View>
                  );
                })}
              </View>
            ) : null}

            {/* Инсайт от Flex AI */}
            <Text
              style={{
                color: dark ? '#DFEFEA' : '#182F28',
                fontSize: 13.5,
                lineHeight: 20.5,
                fontFamily: 'Inter_400Regular',
              }}
            >
              {data.insight}
            </Text>

            {/* Неоновая полоса топ-3 категорий */}
            {data.categories.length > 0 ? (
              <View style={{ gap: 8, marginTop: 2 }}>
                <View
                  style={{
                    flexDirection: 'row',
                    height: 6,
                    borderRadius: 3,
                    overflow: 'hidden',
                    gap: 3,
                    backgroundColor: dark ? 'rgba(255,255,255,0.06)' : 'rgba(18,34,29,0.08)',
                  }}
                >
                  {data.categories.map((cat, idx) => (
                    <View
                      key={cat.code}
                      style={{
                        flex: Math.max(cat.sharePct, 4),
                        backgroundColor: CAT_COLORS[idx % CAT_COLORS.length],
                        borderRadius: 3,
                      }}
                    />
                  ))}
                </View>

                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
                  {data.categories.map((cat, idx) => (
                    <View
                      key={cat.code}
                      style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}
                    >
                      <View
                        style={{
                          width: 7,
                          height: 7,
                          borderRadius: 3.5,
                          backgroundColor: CAT_COLORS[idx % CAT_COLORS.length],
                        }}
                      />
                      <Text
                        style={{
                          color: dark ? '#B8D4CB' : '#35534A',
                          fontSize: 11.5,
                          fontFamily: 'Inter_500Medium',
                        }}
                      >
                        {cat.label}
                      </Text>
                      <Text
                        style={{
                          color: dark ? '#7FA096' : '#5F7C73',
                          fontSize: 11,
                          fontFamily: 'Inter_600SemiBold',
                        }}
                      >
                        {cat.sharePct}%
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            ) : null}

            {/* Кнопка перехода в закреплённый чат с Flex AI */}
            <Touchable
              accessibilityRole="button"
              accessibilityLabel={labels.openChat}
              onPress={() => router.push('/messages/ai')}
              pressedScale={0.985}
              style={{
                marginTop: 2,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingHorizontal: 14,
                paddingVertical: 10,
                borderRadius: 14,
                backgroundColor: dark ? 'rgba(63, 212, 159, 0.13)' : 'rgba(36, 140, 102, 0.10)',
                borderWidth: 1,
                borderColor: dark ? 'rgba(63, 212, 159, 0.30)' : 'rgba(36, 140, 102, 0.22)',
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Icon name="chat" size={16} color={dark ? '#7EE7C2' : '#1B6E50'} />
                <Text
                  style={{
                    color: dark ? '#7EE7C2' : '#1B6E50',
                    fontSize: 13,
                    fontFamily: 'Inter_600SemiBold',
                  }}
                >
                  {labels.openChat}
                </Text>
              </View>
              <Icon name="chevronRight" size={16} color={dark ? '#7EE7C2' : '#1B6E50'} />
            </Touchable>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    overflow: 'hidden',
    borderWidth: 1,
    position: 'relative',
  },
});
