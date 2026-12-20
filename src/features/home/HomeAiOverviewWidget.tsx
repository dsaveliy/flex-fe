import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { Platform, View, type ViewStyle } from 'react-native';

import { api, API_BASE_URL, USE_MOCK_API } from '@/api';
import { runWithAuth } from '@/api/authInterceptor';
import { createHttpTransport } from '@/api/client';
import { useTheme } from '@/theme';
import { FlexWordmark, GlassCard, Skeleton, Text } from '@/ui';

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

const CAT_COLORS = ['#3FD49F', '#72B0F6', '#B7A7F5'];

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

export function HomeAiOverviewWidget() {
  const { i18n } = useTranslation();
  const theme = useTheme();
  const dark = theme.isDark;
  const lang = normalizeLang(i18n.resolvedLanguage || i18n.language);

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

  const badgeToneColors = (tone: OverviewBadge['tone']) => {
    if (tone === 'positive') {
      return {
        bg: dark ? 'rgba(63, 212, 159, 0.18)' : 'rgba(28, 138, 96, 0.13)',
        border: dark ? 'rgba(63, 212, 159, 0.36)' : 'rgba(28, 138, 96, 0.28)',
        fg: dark ? '#7EE7C2' : '#166B4B',
      };
    }
    if (tone === 'negative') {
      return {
        bg: dark ? 'rgba(255, 118, 118, 0.16)' : 'rgba(216, 67, 67, 0.11)',
        border: dark ? 'rgba(255, 118, 118, 0.34)' : 'rgba(216, 67, 67, 0.24)',
        fg: dark ? '#FF9A9A' : '#B53030',
      };
    }
    return {
      bg: dark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(18, 34, 29, 0.06)',
      border: dark ? 'rgba(140, 209, 173, 0.18)' : 'rgba(18, 34, 29, 0.12)',
      fg: dark ? '#CFE3DC' : '#2C443D',
    };
  };

  const data = overview.data;

  const content = overview.isPending || !data ? (
    <View style={{ gap: 10 }}>
      <FlexWordmark
        size={18}
        color={dark ? '#EEF8F4' : '#12221D'}
        suffix="ai"
        suffixColor={dark ? '#7EE7C2' : '#1E7958'}
      />
      <Skeleton height={16} width="92%" />
      <Skeleton height={14} width="68%" />
    </View>
  ) : (
    <View style={{ gap: 12 }}>
      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <FlexWordmark
            size={18}
            color={dark ? '#EEF8F4' : '#12221D'}
            suffix="ai"
            suffixColor={dark ? '#7EE7C2' : '#1E7958'}
          />
          <View
            style={{
              paddingHorizontal: 8,
              paddingVertical: 2,
              borderRadius: 999,
              backgroundColor: dark ? 'rgba(63, 212, 159, 0.16)' : 'rgba(36, 140, 102, 0.12)',
            }}
          >
            <Text
              style={{
                color: dark ? '#7EE7C2' : '#1B6E50',
                fontSize: 10.5,
                fontFamily: 'Inter_600SemiBold',
              }}
            >
              {data.headline}
            </Text>
          </View>
        </View>

        {data.badges.length > 0 ? (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
            {data.badges.map((b) => {
              const colors = badgeToneColors(b.tone);
              return (
                <View
                  key={b.label}
                  style={{
                    paddingHorizontal: 9,
                    paddingVertical: 3,
                    borderRadius: 999,
                    backgroundColor: colors.bg,
                    borderWidth: 1,
                    borderColor: colors.border,
                  }}
                >
                  <Text
                    style={{
                      color: colors.fg,
                      fontSize: 11,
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
      </View>

      <Text
        style={{
          color: dark ? '#DCECE6' : '#1A2E28',
          fontSize: 13.5,
          lineHeight: 20,
          fontFamily: 'Inter_400Regular',
        }}
      >
        {data.insight}
      </Text>

      {data.categories.length > 0 ? (
        <View style={{ gap: 7, paddingTop: 2 }}>
          <View
            style={{
              height: 6,
              borderRadius: 999,
              overflow: 'hidden',
              flexDirection: 'row',
              gap: 3,
              backgroundColor: dark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(18, 34, 29, 0.08)',
            }}
          >
            {data.categories.map((cat, idx) => (
              <View
                key={cat.code}
                style={{
                  flex: Math.max(cat.sharePct, 6),
                  borderRadius: 999,
                  backgroundColor: CAT_COLORS[idx % CAT_COLORS.length],
                }}
              />
            ))}
          </View>

          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
            {data.categories.map((cat, idx) => (
              <View key={cat.code} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <View
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: 4,
                    backgroundColor: CAT_COLORS[idx % CAT_COLORS.length],
                  }}
                />
                <Text
                  style={{
                    color: dark ? '#9AB4AC' : '#4C645D',
                    fontSize: 11.5,
                    fontFamily: 'Inter_500Medium',
                  }}
                >
                  {`${cat.label} · ${cat.sharePct}%`}
                </Text>
              </View>
            ))}
          </View>
        </View>
      ) : null}
    </View>
  );

  if (Platform.OS === 'web') {
    return (
      <View
        style={
          {
            borderRadius: 24,
            padding: 20,
            backgroundColor: dark ? '#10241E' : '#F3FBF7',
            backgroundImage: dark
              ? 'linear-gradient(150deg, rgba(36, 140, 102, 0.22) 0%, rgba(14, 30, 25, 0.94) 68%)'
              : 'linear-gradient(150deg, rgba(63, 212, 159, 0.14) 0%, #FFFFFF 75%)',
            borderWidth: 1,
            borderColor: dark ? 'rgba(70, 207, 160, 0.34)' : 'rgba(36, 140, 102, 0.24)',
            boxShadow: dark
              ? '0 18px 38px -16px rgba(36, 140, 102, 0.38), inset 0 1px 0 rgba(166, 245, 215, 0.14)'
              : '0 12px 26px -14px rgba(18, 52, 40, 0.14)',
          } as ViewStyle
        }
      >
        {content}
      </View>
    );
  }

  return <GlassCard contentStyle={{ padding: theme.spacing.lg }}>{content}</GlassCard>;
}
