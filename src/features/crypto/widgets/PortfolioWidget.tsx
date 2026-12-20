import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { usePortfolio } from '@/api';
import { useTheme } from '@/theme';
import { AreaChart, DeltaBadge, PrivateAmount, Text } from '@/ui';
import { formatMoney } from '@/utils/money';

import { AllocationBar } from '../AllocationBar';
import type { WidgetRenderProps } from './types';
import { WidgetCard } from './WidgetCard';

/** стоимость криптопортфеля и изменение за день; large показывает ещё доли активов */
export function PortfolioWidget({ size, width, height }: WidgetRenderProps) {
  const { t } = useTranslation();
  const theme = useTheme();
  const portfolio = usePortfolio();
  const inner = width - theme.spacing.lg * 2;
  const data = portfolio.data;

  return (
    <WidgetCard
      width={width}
      height={height}
      icon="pie"
      title={t('crypto.widgets.portfolio.name')}
      state={data ? 'ready' : portfolio.isError ? 'error' : 'loading'}
      onRetry={() => portfolio.refetch()}
    >
      {data ? (
        size === 'medium' ? (
          <View style={[styles.row, styles.fill, { gap: theme.spacing.md, alignItems: 'center' }]}>
            <View style={{ flex: 1, minWidth: 0, justifyContent: 'center', gap: 4 }}>
              <PrivateAmount maskVariant="title">
                <Text
                  variant="title"
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  style={width < 390 ? { fontSize: 21, lineHeight: 26 } : undefined}
                >
                  {formatMoney(data.value)}
                </Text>
              </PrivateAmount>
              <DeltaBadge value={data.dayChangePercent} caption={t('crypto.today')} variant="caption" />
            </View>
            <AreaChart
              data={data.series}
              width={width < 390 ? Math.max(96, inner * 0.36) : Math.max(110, inner * 0.48)}
              height={Math.max(68, Math.min(112, height - 74))}
            />
          </View>
        ) : (
          <View style={[styles.fill, { justifyContent: 'space-between', gap: theme.spacing.md }]}>
            <View>
              <PrivateAmount maskVariant="title">
                <Text variant="title" numberOfLines={1} adjustsFontSizeToFit>
                  {formatMoney(data.value)}
                </Text>
              </PrivateAmount>
              <DeltaBadge value={data.dayChangePercent} caption={t('crypto.today')} variant="caption" />
            </View>
            <AreaChart
              data={data.series}
              width={inner}
              height={Math.max(90, Math.min(160, height - 185))}
            />
            <AllocationBar holdings={data.holdings} compact />
          </View>
        )
      ) : null}
    </WidgetCard>
  );
}

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  bottom: {
    justifyContent: 'flex-end',
  },
});
