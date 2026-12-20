import { useIsFocused, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Platform, View } from 'react-native';

import { useBalance, useTransactions, useUser } from '@/api';
import { BalanceChartWidget } from '@/features/home/BalanceChartWidget';
import { GreetingIcon } from '@/features/home/GreetingIcon';
import { HomeAiOverviewWidget } from '@/features/home/HomeAiOverviewWidget';
import { QuickActions } from '@/features/home/QuickActions';
import { useTheme } from '@/theme';
import {
  ErrorState,
  GlassButton,
  GlassCard,
  Icon,
  Screen,
  ScreenHeader,
  Skeleton,
  Text,
  Touchable,
  TransactionRow,
  useTilt,
  useWebViewport,
} from '@/ui';
import { greetingSlotFor } from '@/utils/format';

/**
 * главный экран:
 * - На iOS/Android и мобильном вебе: минималистичный вертикальный поток с балансом, графиком и операциями.
 * - На десктопном вебе (>= 960px): 2-колоночный Bento-дашборд Obsidian Fluid —
 *   слева график баланса + промо, справа последние операции во всю высоту левых виджетов.
 */
export default function HomeScreen() {
  const { t } = useTranslation();
  const theme = useTheme();
  const router = useRouter();
  const { isDesktop } = useWebViewport();
  const isWebDesktop = Platform.OS === 'web' && isDesktop;

  const balance = useBalance();
  const user = useUser();
  const transactions = useTransactions({ limit: isWebDesktop ? 11 : 3 });
  const { parallaxStyle } = useTilt({ maxShift: 18, enabled: useIsFocused() });

  const greetingSlot = greetingSlotFor();

  const balanceBlock = balance.isPending ? (
    <View style={{ gap: theme.spacing.md }}>
      <Skeleton height={14} width={120} />
      <Skeleton height={60} width={260} />
      <Skeleton height={220} radius={theme.radii.cardLg} />
    </View>
  ) : balance.isError ? (
    <ErrorState onRetry={() => balance.refetch()} />
  ) : (
    <BalanceChartWidget balance={balance.data} decorStyle={parallaxStyle} />
  );

  const promoBlock = (
    <Touchable onPress={() => router.push('/crypto')} pressedScale={0.985}>
      <GlassCard radius={theme.radii.bannerSm}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.md }}>
          <Icon name="crypto" color={theme.colors.accent} />
          <View style={{ flex: 1 }}>
            <Text variant="bodyStrong">{t('home.promo.title')}</Text>
            <Text variant="caption" color="textMuted">
              {t('home.promo.subtitle')}
            </Text>
          </View>
          <Icon name="chevronRight" size={18} color={theme.colors.textMuted} />
        </View>
      </GlassCard>
    </Touchable>
  );

  const recentTransactionsBlock = (
    <GlassCard
      title={t('home.recent')}
      style={isWebDesktop ? { flex: 1 } : undefined}
      contentStyle={isWebDesktop ? { flex: 1 } : undefined}
      headerRight={
        <Touchable accessibilityRole="link" hitSlop={8} onPress={() => router.push('/cards')}>
          <Text variant="bodyStrong" color="accent">
            {`${t('common.seeAll')} ›`}
          </Text>
        </Touchable>
      }
    >
      {transactions.isPending ? (
        <Skeleton height={60} />
      ) : transactions.isError ? (
        <ErrorState onRetry={() => transactions.refetch()} />
      ) : (
        transactions.data.map((tx, index) => (
          <TransactionRow
            key={tx.id}
            transaction={tx}
            showDivider={index < transactions.data.length - 1}
          />
        ))
      )}
    </GlassCard>
  );

  return (
    <Screen
      onRefresh={() => {
        void balance.refetch();
        void user.refetch();
        void transactions.refetch();
      }}
      refreshing={balance.isRefetching}
    >
      {isWebDesktop ? (
        <View
          style={{
            width: '100%',
            maxWidth: 1140,
            alignSelf: 'center',
            paddingHorizontal: 32,
            paddingTop: 12,
            gap: 24,
          }}
        >
          <ScreenHeader
            size="large"
            eyebrow={t(`greeting.${greetingSlot}`)}
            title={user.data?.firstName ?? ''}
            titleAccessory={user.data ? <GreetingIcon slot={greetingSlot} /> : null}
          />

          <View style={{ flexDirection: 'row', alignItems: 'stretch', gap: 24 }}>
            {/* Левая широкая колонка Bento */}
            <View style={{ flex: 7, minWidth: 0, gap: 20 }}>
              <GlassCard radius={26} padding={24} style={{ overflow: 'hidden' }}>
                <View style={{ gap: 20 }}>
                  {balanceBlock}
                  <QuickActions />
                </View>
              </GlassCard>
              <HomeAiOverviewWidget />
              {promoBlock}
            </View>

            {/* Правая колонка: операции во всю высоту левых виджетов */}
            <View style={{ flex: 5, minWidth: 0 }}>
              {recentTransactionsBlock}
            </View>
          </View>
        </View>
      ) : (
        <View style={{ paddingHorizontal: theme.spacing.xl, gap: theme.spacing.xxl }}>
          <ScreenHeader
            size="large"
            eyebrow={t(`greeting.${greetingSlot}`)}
            title={user.data?.firstName ?? ''}
            titleAccessory={user.data ? <GreetingIcon slot={greetingSlot} /> : null}
            actions={
              Platform.OS === 'web' ? (
                <GlassButton
                  shape="circle"
                  icon="search"
                  size={theme.sizes.avatarLarge}
                  accessibilityLabel={t('search.title')}
                  onPress={() => router.push('/search')}
                />
              ) : null
            }
          />

          <View style={{ marginTop: -theme.spacing.md }}>{balanceBlock}</View>

          <QuickActions />

          <HomeAiOverviewWidget />

          {promoBlock}

          {recentTransactionsBlock}
        </View>
      )}
    </Screen>
  );
}
