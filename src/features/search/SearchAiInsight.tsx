import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Platform, View, type ViewStyle } from 'react-native';

import { api, API_BASE_URL, USE_MOCK_API } from '@/api';
import { runWithAuth } from '@/api/authInterceptor';
import { createHttpTransport } from '@/api/client';
import { useTheme } from '@/theme';
import { FlexWordmark, GlassCard, Text } from '@/ui';

import type { Kind, Scope } from './source';

type AiLang = 'ru' | 'en' | 'be';

type InsightBadge = {
  label: string;
  tone: 'positive' | 'negative' | 'neutral';
};

type SearchInsightResponse = {
  available: boolean;
  headline?: string | null;
  insight?: string | null;
  badges?: InsightBadge[];
  source?: 'llm' | 'fallback';
};

const transport = createHttpTransport(API_BASE_URL);

const MOCK_SYNONYMS: Record<string, string[]> = {
  кофе: ['cafe', 'coffee', 'café', 'кофе', 'кава', 'кафе'],
  кава: ['cafe', 'coffee', 'café', 'кофе', 'кава', 'кафе'],
  coffee: ['cafe', 'coffee', 'café', 'кофе'],
  кафе: ['cafe', 'coffee', 'café', 'кофе', 'кафе'],
  такси: ['transport', 'yandex', 'uber', 'такси', 'транспорт'],
  еда: ['shopping', 'cafe', 'mak', 'евроопт', 'еда'],
  подписк: ['subscription', 'spotify', 'apple', 'подписк'],
  зарплат: ['salary', 'зарплат'],
};

function expandTerms(query: string): string[] {
  const clean = query.trim().toLowerCase();
  const terms = new Set<string>([clean]);
  for (const w of clean.split(/\s+/)) {
    if (w.length >= 2) terms.add(w);
    for (const [k, list] of Object.entries(MOCK_SYNONYMS)) {
      if (w.startsWith(k) || (w.length >= 3 && k.startsWith(w))) {
        list.forEach((s) => terms.add(s));
      }
    }
  }
  return Array.from(terms);
}

async function computeMockInsight(
  q: string,
  lang: AiLang,
  scope: Scope,
  days: number,
): Promise<SearchInsightResponse> {
  const period = days === 7 ? 7 : 30;
  const terms = expandTerms(q);
  if (scope !== 'crypto') {
    const txs = await api.getTransactions({ limit: 10000 });
    const now = Date.now();
    const msPeriod = period * 86_400_000;
    const matched = txs.filter((tx) => {
      const hay = `${tx.merchant} ${tx.category}`.toLowerCase();
      return terms.some((term) => hay.includes(term));
    });
    const curr = matched.filter((tx) => now - Date.parse(tx.occurredAt) <= msPeriod);
    const prev = matched.filter((tx) => {
      const age = now - Date.parse(tx.occurredAt);
      return age > msPeriod && age <= msPeriod * 2;
    });
    if (curr.length > 0) {
      const outCurr = curr.filter((tx) => tx.direction === 'outgoing');
      const useList = outCurr.length > 0 ? outCurr : curr;
      const currency = useList[0].amount.currency;
      const currMinor = useList.reduce((acc, tx) => acc + Math.abs(tx.amount.amountMinor), 0);
      const prevMinor = prev
        .filter((tx) => tx.direction === 'outgoing')
        .reduce((acc, tx) => acc + Math.abs(tx.amount.amountMinor), 0);
      const avgMinor = Math.round(currMinor / useList.length);
      const fmt = (m: number) => `${(m / 100).toFixed(2)} ${currency}`;
      const delta = prevMinor > 0 ? Math.round(((currMinor - prevMinor) / prevMinor) * 100) : null;
      const badges: InsightBadge[] = [];
      if (delta !== null) {
        badges.push({
          label:
            delta < 0
              ? lang === 'en'
                ? `↓ ${Math.abs(delta)}% vs prev period`
                : lang === 'be'
                  ? `↓ ${Math.abs(delta)}% да папяр. перыяду`
                  : `↓ ${Math.abs(delta)}% к прошл. периоду`
              : lang === 'en'
                ? `↑ ${delta}% vs prev period`
                : lang === 'be'
                  ? `↑ ${delta}% да папяр. перыяду`
                  : `↑ ${delta}% к прошл. периоду`,
          tone: delta < 0 ? 'positive' : 'negative',
        });
      }
      badges.push({
        label: `${useList.length} ${lang === 'en' ? 'tx' : lang === 'be' ? 'ап.' : 'оп.'} · ${fmt(currMinor)}`,
        tone: 'neutral',
      });
      const top = useList[0]?.merchant;
      const insight =
        lang === 'en'
          ? `Over the last ${period} days you spent ${fmt(currMinor)} across ${useList.length} transactions (avg ${fmt(avgMinor)}).${top ? ` Most frequent: ${top}.` : ''}`
          : lang === 'be'
            ? `За апошнія ${period} дзён па «${q}» пайшло ${fmt(currMinor)} (${useList.length} ап., сярэдні чэк ${fmt(avgMinor)}).${top ? ` Часцей за ўсё — ${top}.` : ''}`
            : `За последние ${period} дн. по «${q}» потрачено ${fmt(currMinor)} (${useList.length} оп., средний чек ${fmt(avgMinor)}).${top ? ` Чаще всего — ${top}.` : ''}`;
      return {
        available: true,
        headline:
          lang === 'en'
            ? `Insights for “${q}”`
            : lang === 'be'
              ? `Аналітыка па «${q}»`
              : `Аналитика по «${q}»`,
        insight,
        badges,
        source: 'fallback',
      };
    }
  }
  return { available: false };
}

function normalizeLang(raw: string | undefined): AiLang {
  const code = (raw ?? 'ru').slice(0, 2).toLowerCase();
  if (code === 'en' || code === 'be') return code;
  return 'ru';
}

export function SearchAiInsight({
  query,
  scope,
  category,
  days,
  signedIn,
}: {
  query: string;
  scope: Scope;
  category?: Kind;
  days: number;
  signedIn: boolean;
}) {
  const { i18n } = useTranslation();
  const theme = useTheme();
  const lang = normalizeLang(i18n.resolvedLanguage || i18n.language);
  const dark = theme.isDark;

  // Лёгкий дополнительный debounce, чтобы не дёргать LLM на каждую букву при наборе
  const [debouncedQ, setDebouncedQ] = useState(query);
  useEffect(() => {
    const t = setTimeout(() => setDebouncedQ(query.trim()), 400);
    return () => clearTimeout(t);
  }, [query]);

  const enabled = signedIn && debouncedQ.length >= 2;

  const insightQuery = useQuery({
    queryKey: ['search-ai-insight', debouncedQ.toLowerCase(), scope, category ?? '', days, lang],
    enabled,
    staleTime: 60_000,
    retry: false,
    queryFn: async () => {
      if (USE_MOCK_API || !API_BASE_URL) {
        return computeMockInsight(debouncedQ, lang, scope, days);
      }
      try {
        return await runWithAuth('access', () =>
          transport.post<SearchInsightResponse>(
            '/ai/search-insight',
            { q: debouncedQ, lang, scope, category: category ?? null, days },
            { auth: 'access' },
          ),
        );
      } catch {
        return { available: false } as SearchInsightResponse;
      }
    },
  });

  if (!enabled) return null;

  const loadingLabel =
    lang === 'en'
      ? 'Flex AI is analyzing your transactions…'
      : lang === 'be'
        ? 'Flex AI аналізуе аперацыі…'
        : 'Flex AI анализирует ваши операции…';

  const tagLabel = lang === 'en' ? 'Insight' : lang === 'be' ? 'Аналітыка' : 'Аналитика';

  if (insightQuery.isPending) {
    return (
      <View
        style={
          {
            borderRadius: 20,
            paddingHorizontal: 16,
            paddingVertical: 12,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
            backgroundColor: dark ? 'rgba(18, 42, 34, 0.72)' : 'rgba(36, 140, 102, 0.07)',
            borderWidth: 1,
            borderColor: dark ? 'rgba(63, 212, 159, 0.24)' : 'rgba(36, 140, 102, 0.18)',
          } as ViewStyle
        }
      >
        <FlexWordmark
          size={17}
          color={dark ? '#EEF8F4' : '#12221D'}
          suffix="ai"
          suffixColor={dark ? '#7EE7C2' : '#1E7958'}
        />
        <Text variant="caption" color="textMuted" style={{ flex: 1 }}>
          {loadingLabel}
        </Text>
      </View>
    );
  }

  const data = insightQuery.data;
  if (!data?.available || !data.insight) return null;

  const badgeToneColors = (tone: InsightBadge['tone']) => {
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

  const inner = (
    <View style={{ gap: 10 }}>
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
              {tagLabel}
            </Text>
          </View>
        </View>

        {data.badges && data.badges.length > 0 ? (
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
    </View>
  );

  if (Platform.OS === 'web') {
    return (
      <View
        style={
          {
            borderRadius: 22,
            padding: 16,
            backgroundColor: dark ? '#10241E' : '#F3FBF7',
            backgroundImage: dark
              ? 'linear-gradient(150deg, rgba(36, 140, 102, 0.22) 0%, rgba(14, 30, 25, 0.92) 65%)'
              : 'linear-gradient(150deg, rgba(63, 212, 159, 0.14) 0%, #FFFFFF 75%)',
            borderWidth: 1,
            borderColor: dark ? 'rgba(70, 207, 160, 0.34)' : 'rgba(36, 140, 102, 0.24)',
            boxShadow: dark
              ? '0 16px 34px -16px rgba(36, 140, 102, 0.42), inset 0 1px 0 rgba(166, 245, 215, 0.16)'
              : '0 12px 26px -14px rgba(18, 52, 40, 0.14)',
          } as ViewStyle
        }
      >
        {inner}
      </View>
    );
  }

  return <GlassCard contentStyle={{ padding: theme.spacing.lg }}>{inner}</GlassCard>;
}
