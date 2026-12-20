import { useInfiniteQuery } from '@tanstack/react-query';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Platform, View } from 'react-native';
import { useCryptoSession, useSession } from '@/auth';
import { getIntlLocale } from '@/i18n';
import { useTheme } from '@/theme';
import {
  Chip,
  ErrorState,
  GlassButton,
  GlassCard,
  Icon,
  ListRow,
  Screen,
  ScreenHeader,
  SearchField,
  Text,
  Touchable,
  useWebViewport,
} from '@/ui';
import { CRYPTO_SECTIONS } from '@/features/crypto/cryptoSections';
import { SearchAiInsight } from './SearchAiInsight';
import { pageSize, searchData, type Hit, type Kind, type Scope, type Sort } from './source';

const groups: Record<Scope, Kind[]> = {
  crypto: ['asset', 'news', 'holding', 'earn'], cards: ['card', 'linked', 'operation'],
  all: ['asset', 'news', 'holding', 'earn', 'card', 'linked', 'operation', 'message', 'file'],
};

export function SearchEntry({ scope, disabled }: { scope: Scope; disabled?: boolean }) {
  const theme = useTheme();
  const { t } = useTranslation();
  const label = t('search.' + scope);
  return <Touchable accessibilityRole="button" accessibilityLabel={label} disabled={disabled}
    onPress={() => router.push({ pathname: '/search', params: { scope } })}>
    <View pointerEvents="none" importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
      <SearchField placeholder={label} editable={false} size="small" style={{ marginTop: theme.spacing.sm }} />
    </View>
  </Touchable>;
}

export function SearchPage() {
  const { scope: param } = useLocalSearchParams<{ scope?: string }>();
  const scope = param === 'crypto' || param === 'cards' ? param : 'all';
  return <SearchForm key={scope} scope={scope} />;
}

function SearchForm({ scope }: { scope: Scope }) {
  const { t } = useTranslation();
  const theme = useTheme();
  const { isDesktop } = useWebViewport();
  const isWeb = Platform.OS === 'web';
  const isWebDesktop = isWeb && isDesktop;
  const session = useSession();
  const signedIn = session.status === 'signedIn';
  const unlocked = Boolean(useCryptoSession().token);
  const [text, setText] = useState('');
  const [q, setQ] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [category, setCategory] = useState<Kind>();
  const [author, setAuthor] = useState('');
  const [days, setDays] = useState(0);
  const [sort, setSort] = useState<Sort>('relevance');
  const [since, setSince] = useState<string>();
  useEffect(() => {
    const timer = setTimeout(() => setQ(text.trim()), 250);
    return () => clearTimeout(timer);
  }, [text]);
  const allowed = (scope !== 'crypto' || unlocked) && (scope !== 'cards' || signedIn);
  const results = useInfiniteQuery({
    queryKey: ['search', session.claims?.sid ?? 'guest', unlocked, scope, q, category, author, since, sort],
    enabled: allowed && !!q, initialPageParam: 0, retry: false,
    queryFn: ({ pageParam }) => searchData({ q, scope, category, author: author.trim(), since, sort, offset: pageParam }, signedIn, unlocked),
    getNextPageParam: (last, pages) => last.length === pageSize ? pages.length * pageSize : undefined,
  });
  const date = (value: string) => new Date(value).toLocaleDateString(getIntlLocale());
  const open = (r: Hit) => {
    if (r.kind === 'linked') router.push('/linked-cards');
    else if (r.kind === 'card' || r.kind === 'operation') router.push({ pathname: '/cards', params: { cardId: r.target } });
    else if (r.kind === 'message' || r.kind === 'file') router.push({ pathname: '/messages/[roomId]', params: { roomId: r.target } });
    else router.push({ pathname: '/crypto', params: { section: r.kind === 'asset' ? 'rates' : r.kind === 'holding' ? 'portfolio' : r.kind } });
  };
  const reset = () => { setCategory(undefined); setAuthor(''); setSince(undefined); setDays(0); setSort('relevance'); };
  const wrap = { flexDirection: 'row' as const, flexWrap: 'wrap' as const, gap: theme.spacing.sm };
  const filtered = !!(category || author || days || sort !== 'relevance');
  const rows = results.data?.pages.flat() ?? [];
  const sections = scope !== 'cards' && signedIn && unlocked && q && !filtered
    ? CRYPTO_SECTIONS.filter(s => t('crypto.sections.' + s.id).toLowerCase().includes(q.toLowerCase())) : [];
  return <Screen keyboardShouldPersistTaps="handled">
    <View
      style={
        isWebDesktop
          ? {
              width: '100%',
              maxWidth: 960,
              alignSelf: 'center',
              paddingHorizontal: 32,
              paddingTop: 12,
              gap: theme.spacing.lg,
            }
          : { paddingHorizontal: theme.spacing.xl, gap: theme.spacing.lg }
      }
    >
      {isWeb ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          {!isWebDesktop ? (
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
            <ScreenHeader size="large" title={t('search.' + scope)} />
          </View>
        </View>
      ) : (
        <Text variant="title">{t('search.' + scope)}</Text>
      )}
      <SearchField placeholder={t('search.query')} value={text} onChangeText={setText} />
      <View style={wrap}><Chip label={t('search.filters')} selected={expanded || filtered} onPress={() => setExpanded(!expanded)} />
        {filtered && <Chip label={t('search.reset')} onPress={reset} />}</View>
      {expanded && <GlassCard contentStyle={{ gap: theme.spacing.md }}>
        <Text variant="bodyStrong">{t('search.category')}</Text>
        <View style={wrap}><Chip label={t('search.any')} selected={!category} onPress={() => setCategory(undefined)} />
          {groups[scope].filter(k => (k === 'earn' || k === 'holding') ? unlocked : signedIn || ['news','asset'].includes(k)).map(k =>
            <Chip key={k} label={t('search.' + k)} selected={category === k} onPress={() => setCategory(k)} />)}</View>
        <Text variant="bodyStrong">{t('search.period')}</Text>
        <View style={wrap}>{[0,7,30].map(d => <Chip key={d} label={t('search.days' + d)} selected={days === d}
          onPress={() => { setDays(d); setSince(d ? new Date(Date.now()-d*86400000).toISOString() : undefined); }} />)}</View>
        <SearchField placeholder={t('search.author')} value={author} onChangeText={setAuthor} />
        <Text variant="bodyStrong">{t('search.sort')}</Text>
        <View style={wrap}>{(['relevance','newest','oldest'] as const).map(s =>
          <Chip key={s} label={t('search.' + s)} selected={sort === s} onPress={() => setSort(s)} />)}</View>
      </GlassCard>}
      {allowed && q.length >= 2 ? (
        <SearchAiInsight
          query={q}
          scope={scope}
          category={category}
          days={days}
          signedIn={signedIn}
        />
      ) : null}
      {!allowed ? <Text>{t('search.locked')}</Text> : !text.trim() ? <Text color="textMuted">{t('search.prompt')}</Text>
        : q !== text.trim() || results.isPending ? <Text>{t('common.loading')}</Text>
        : results.isError ? <ErrorState onRetry={() => void results.refetch()} />
        : rows.length || sections.length ? <GlassCard>
          {sections.map(s => <ListRow key={s.id} title={t('crypto.sections.' + s.id)} subtitle={t('tabs.crypto')}
            onPress={() => router.push({ pathname: '/crypto', params: { section: s.id } })} />)}
          {rows.map(r => <ListRow key={r.kind + r.id} title={r.title || t('search.' + r.kind)}
            subtitle={[t('search.'+r.kind),r.extra,r.author,r.happened && date(r.happened)].filter(Boolean).join(' · ')}
            right={signedIn && <Icon name="chevronRight" size={15} color={theme.colors.textMuted} />}
            onPress={signedIn ? () => open(r) : undefined} showDivider />)}
          {results.hasNextPage && <Chip label={t('search.more')} onPress={() => void results.fetchNextPage()} />}
        </GlassCard> : <GlassCard><Text>{t('search.empty', { query: q })}</Text></GlassCard>}
    </View>
  </Screen>;
}
