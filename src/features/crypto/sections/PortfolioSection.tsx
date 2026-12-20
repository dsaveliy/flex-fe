import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Platform, View } from 'react-native';

import { usePortfolio } from '@/api';
import { useTheme } from '@/theme';
import { AreaChart, DeltaBadge, GlassCard, PrivateAmount, Text, useWebViewport } from '@/ui';
import { formatMoney } from '@/utils/money';

import { AllocationBar } from '../AllocationBar';
import { SectionState } from './SectionState';

/** портфель: стоимость, изменение за день, график и доли активов */
export function PortfolioSection() {
  const { t } = useTranslation();
  const theme = useTheme();
  const { isDesktop } = useWebViewport();
  const isWebDesktop = Platform.OS === 'web' && isDesktop;
  const [chartWidth, setChartWidth] = useState(0);
  const portfolio = usePortfolio();
  const data = portfolio.data;

  if (!data) return <SectionState error={portfolio.isError} onRetry={() => portfolio.refetch()} />;

  const chartCard = (
    <GlassCard style={isWebDesktop ? { flex: 7 } : undefined}>
      <Text variant="label" color="textMuted">
        {t('crypto.portfolio').toUpperCase()}
      </Text>
      <PrivateAmount maskVariant="display" style={{ marginTop: theme.spacing.xs }}>
        <Text variant="display" numberOfLines={1} adjustsFontSizeToFit>
          {formatMoney(data.value)}
        </Text>
      </PrivateAmount>
      <DeltaBadge value={data.dayChangePercent} caption={t('crypto.today')} />
      <View
        style={{ marginTop: theme.spacing.lg }}
        onLayout={(event) => setChartWidth(event.nativeEvent.layout.width)}
      >
        {chartWidth > 0 ? (
          <AreaChart data={data.series} width={chartWidth} height={isWebDesktop ? 180 : 140} />
        ) : null}
      </View>
    </GlassCard>
  );

  const allocationCard = (
    <GlassCard
      title={t('crypto.portfolioSection.allocation')}
      style={isWebDesktop ? { flex: 5 } : undefined}
    >
      <AllocationBar holdings={data.holdings} />
    </GlassCard>
  );

  return isWebDesktop ? (
    <View style={{ flexDirection: 'row', alignItems: 'stretch', gap: 20 }}>
      {chartCard}
      {allocationCard}
    </View>
  ) : (
    <View style={{ gap: theme.spacing.lg }}>
      {chartCard}
      {allocationCard}
    </View>
  );
}
