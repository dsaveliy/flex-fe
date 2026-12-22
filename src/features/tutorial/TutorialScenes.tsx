import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AccessibilityInfo, Platform, StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  clamp, interpolate, LinearTransition, useAnimatedStyle, useSharedValue, withSpring, withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import type { BankCard } from '@/api';
import { BankCardView } from '@/features/cards/BankCardView';
import { useTheme } from '@/theme';
import { FlexLogo, Glass, GlassButton, GlassCard, GlassGroup, Icon, SearchField, Sparkline, Text, Toggle, Touchable, useAccessibilityFlags } from '@/ui';
import { formatMoney } from '@/utils/money';

const demoCards = ([
  { id: 'demo-mint', accountId: 'demo-mint', last4: '4821', balance: { amountMinor: 124590, currency: 'BYN' }, style: 'mint' },
  { id: 'demo-purple', accountId: 'demo-purple', last4: '1058', balance: { amountMinor: 72612, currency: 'BYN' }, style: 'purple' },
] satisfies Pick<BankCard, 'id' | 'accountId' | 'last4' | 'balance' | 'style'>[])
.map((card): BankCard => ({
  ...card, productName: 'Flex', brand: 'visa', kind: 'debit', status: 'active', contactless: true,
}));

export function CardsScene({ showCard, width }: { showCard: boolean; width: number }) {
  const { t } = useTranslation();
  const theme = useTheme();
  const { reduceMotion } = useAccessibilityFlags();
  const [index, setIndex] = useState(0);
  const position = useSharedValue(showCard ? 1 : 0);
  const offset = useSharedValue(0);
  const lightX = useSharedValue(0);
  const lightY = useSharedValue(0);
  const height = width / theme.sizes.cardAspectRatio;

  useEffect(() => {
    position.value = reduceMotion ? Number(showCard) : withTiming(Number(showCard), { duration: 440 });
  }, [position, reduceMotion, showCard]);

  const nextCard = () => {
    const next = 1 - index;
    setIndex(next);
    if (Platform.OS === 'ios') void Haptics.selectionAsync().catch(() => {});
    AccessibilityInfo.announceForAccessibility?.(t('tutorial.cardSelected', { digits: demoCards[next].last4 }));
  };
  const drag = Gesture.Pan().activeOffsetX([-12, 12]).failOffsetY([-15, 15])
    .onUpdate(event => { if (!reduceMotion) offset.value = clamp(event.translationX, -width, width); })
    .onEnd(event => { if (Math.abs(event.translationX) >= 36) scheduleOnRN(nextCard); })
    .onFinalize(() => { offset.value = reduceMotion ? 0 : withSpring(0); });

  const lensStyle = useAnimatedStyle(() => ({
    width: interpolate(position.value, [0, 1], [144, width]),
    height: interpolate(position.value, [0, 1], [153, height]),
    borderRadius: interpolate(position.value, [0, 1], [72, theme.radii.bankCard]),
    transform: [{ rotate: interpolate(position.value, [0, 1], [-15, 0]) + 'deg' }],
  }));
  const logoStyle = useAnimatedStyle(() => ({ opacity: 1 - position.value }));
  const rearStyle = useAnimatedStyle(() => ({ opacity: position.value }));
  const plasticStyle = useAnimatedStyle(() => ({
    opacity: position.value,
    transform: [{ translateX: offset.value }, { rotate: offset.value / 30 + 'deg' }],
  }));
  const amount = formatMoney({ amountMinor: index ? -2400 : -890, currency: 'BYN' });

  return (
    <View style={{ minHeight: height + 65, justifyContent: 'center', alignItems: 'center', gap: 12 }}>
      <View style={{ width, height: Math.max(height, 153), alignItems: 'center', justifyContent: 'center' }}>
        {!showCard && <View pointerEvents="none" style={{
          position: 'absolute', width: width + 28, height: 66, borderRadius: 100,
          transform: [{ rotate: '-22deg' }], borderWidth: 1, borderColor: '#ffffffa0',
        }} />}
        <Animated.View pointerEvents="none" style={[styles.center, lensStyle]}>
          <Glass radius={showCard ? theme.radii.bankCard : 76} variant="clear" style={[StyleSheet.absoluteFill, {
            borderTopLeftRadius: showCard ? theme.radii.bankCard : 83,
            borderBottomRightRadius: showCard ? theme.radii.bankCard : 59,
          }]} />
          <Animated.View style={[logoStyle, { transform: [{ rotate: '15deg' }] }]}>
            <FlexLogo size={107} />
          </Animated.View>
        </Animated.View>
        {showCard && <View style={[StyleSheet.absoluteFill, styles.center]}>
          <Animated.View pointerEvents="none" style={[rearStyle, { transform: [{ rotate: '7deg' }, { translateX: 12 }, { translateY: -9 }] }]}>
            <BankCardView card={demoCards[1 - index]} width={width} light={{ x: lightX, y: lightY }} active={false} />
          </Animated.View>
          <GestureDetector gesture={drag} touchAction="pan-y">
            <Animated.View style={[styles.front, plasticStyle]}>
              <Touchable accessibilityRole="button" accessibilityLabel={t('tutorial.nextCard')}
                accessibilityHint={t('tutorial.cardSelected', { digits: demoCards[index].last4 })} onPress={nextCard} pressedScale={1} haptic={false}>
                <BankCardView card={demoCards[index]} width={width} light={{ x: lightX, y: lightY }} active />
              </Touchable>
            </Animated.View>
          </GestureDetector>
        </View>}
      </View>
      {showCard && <GlassCard padding={10} radius={14} contentStyle={styles.receipt}>
        <Text variant="caption" accessibilityLiveRegion="polite">{index ? t('tutorial.demoStore') : 'Coffee Lab'}</Text>
        <Text variant="bodyStrong">{amount}</Text>
      </GlassCard>}
    </View>
  );
}

export function WidgetsScene({ width, onDragging }: { width: number; onDragging: (dragging: boolean) => void }) {
  const { t } = useTranslation();
  const theme = useTheme();
  const { reduceMotion } = useAccessibilityFlags();
  const [moved, setMoved] = useState(false);
  const [dragging, setDragging] = useState(false);
  const offset = useSharedValue(0);
  const lifted = useSharedValue(false);

  const move = () => {
    setMoved(!moved);
    if (Platform.OS === 'ios') void Haptics.selectionAsync().catch(() => {});
    AccessibilityInfo.announceForAccessibility?.(t(moved ? 'tutorial.widgetTop' : 'tutorial.widgetBottom'));
  };
  const setDragState = (active: boolean) => {
    setDragging(active);
    onDragging(active);
  };
  const drag = Gesture.Pan().activateAfterLongPress(220)
    .onStart(() => { lifted.value = true; scheduleOnRN(setDragState, true); })
    .onUpdate(event => { if (!reduceMotion) offset.value = clamp(event.translationY, -90, 90); })
    .onEnd(event => {
      if ((!moved && event.translationY > 26) || (moved && event.translationY < -26)) scheduleOnRN(move);
    })
    .onFinalize(() => {
      lifted.value = false;
      offset.value = reduceMotion ? 0 : withSpring(0);
      scheduleOnRN(setDragState, false);
    });
  const heldStyle = useAnimatedStyle(() => ({
    zIndex: lifted.value ? 2 : 1,
    transform: [{ translateY: offset.value }, { scale: lifted.value && !reduceMotion ? 1.035 : 1 }],
  }));
  const layout = reduceMotion ? undefined : LinearTransition.springify().damping(23);
  const bitcoin = (
    <Animated.View key="bitcoin" layout={layout} style={heldStyle}>
      <GestureDetector gesture={drag} touchAction="none">
        <Touchable accessibilityRole="button" accessibilityLabel={t('tutorial.moveWidget')} onPress={move} pressedScale={1} haptic={false}>
          <GlassCard variant="clear" padding={16} contentStyle={styles.row}>
            <View>
              <Text variant="caption" color="textMuted">₿ · Bitcoin</Text>
              <Text variant="title">{formatMoney({ amountMinor: 9924000, currency: 'USD' })}</Text>
            </View>
            <Sparkline data={[2, 4, 3, 8, 6, 8, 7, 11]} width={72} height={37} />
          </GlassCard>
        </Touchable>
      </GestureDetector>
    </Animated.View>
  );
  const smallWidgets = (
    <Animated.View key="widgets" layout={layout} style={{
      ...styles.row, gap: 8, borderRadius: theme.radii.widget, borderWidth: 1,
      borderColor: dragging ? theme.colors.accent : 'transparent',
    }}>
      <GlassCard padding={13} style={{ flex: 1 }}>
        <Text variant="caption" color="textMuted">{t('crypto.sections.portfolio')}</Text>
        <Text variant="bodyStrong">0.02 BTC</Text>
      </GlassCard>
      <GlassCard padding={13} style={{ flex: 1 }}>
        <Text variant="caption" color="textMuted">{t('crypto.sections.rates')}</Text>
        <Text variant="bodyStrong">ETH ↗</Text>
      </GlassCard>
    </Animated.View>
  );
  return <View style={{ width, gap: 8, minHeight: 184, justifyContent: 'center' }}>
    {moved ? [smallWidgets, bitcoin] : [bitcoin, smallWidgets]}
  </View>;
}

const tabs = ['home', 'crypto', 'cards'] as const;

export function SearchScene({
  width,
  enabled,
  onToggle,
  messagesEnabled,
  onToggleMessages,
}: {
  width: number;
  enabled: boolean;
  onToggle: (value: boolean) => void;
  messagesEnabled: boolean;
  onToggleMessages: (value: boolean) => void;
}) {
  const { t } = useTranslation();
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const word = query.trim().toLowerCase();
  const change = (value: boolean) => {
    onToggle(value);
    if (!value) {
      setOpen(false);
      setQuery('');
    }
  };
  const previewTabs = messagesEnabled ? ([...tabs, 'chat'] as const) : tabs;

  return <View style={{ width, gap: 10 }}>
    <View style={[styles.center, { minHeight: 112 }]}>
      {open && enabled ? (
        <GlassCard style={{ width }} padding={12}>
          <SearchField placeholder={t('search.query')} value={query} onChangeText={setQuery} />
          <Text variant="caption" color="textMuted" style={{ marginTop: 10 }} accessibilityLiveRegion="polite">
            {!word ? t('tutorial.searchExample') : 'coffee lab'.includes(word) ? 'Coffee Lab · ' + formatMoney({ amountMinor: -890, currency: 'BYN' }) : t('search.empty', { query: query.trim() })}
          </Text>
        </GlassCard>
      ) : (
        <View accessible={false} style={{ transform: [{ rotate: '-13deg' }] }}>
          <Glass variant="clear" radius={46} style={[styles.center, { width: 92, height: 92 }]}>
            <LinearGradient colors={['#ffffff55', '#ffffff00']} style={[StyleSheet.absoluteFill, { borderRadius: 46 }]} />
            <Icon name={messagesEnabled && !enabled ? 'chat' : 'search'} size={52} color={theme.colors.accent} strokeWidth={2.2} />
          </Glass>
        </View>
      )}
    </View>
    <GlassGroup spacing={8} style={[styles.row, { justifyContent: 'center', gap: 8 }]}>
      <Glass variant="regular" radius={30} style={[styles.row, { gap: messagesEnabled ? 18 : 22, padding: 14 }]}>
        {previewTabs.map(name => (
          <Icon
            key={name}
            name={name}
            size={21}
            color={name === 'chat' ? theme.colors.accent : theme.colors.textMuted}
          />
        ))}
      </Glass>
      {enabled && <GlassButton shape="circle" icon="search" accessibilityLabel={t('search.title')} onPress={() => setOpen(value => !value)} />}
    </GlassGroup>
    <GlassCard padding={12} radius={18} contentStyle={{ gap: 10 }}>
      <View style={{ ...styles.row, gap: 12 }}>
        <Text variant="bodyStrong" style={{ flex: 1 }}>{t('search.setting')}</Text>
        <Toggle accessibilityLabel={t('search.setting')} value={enabled} onValueChange={change} />
      </View>
      <View style={{ height: StyleSheet.hairlineWidth, backgroundColor: theme.colors.divider }} />
      <View style={{ ...styles.row, gap: 12 }}>
        <Text variant="bodyStrong" style={{ flex: 1 }}>{t('chat.tabSetting')}</Text>
        <Toggle accessibilityLabel={t('chat.tabSetting')} value={messagesEnabled} onValueChange={onToggleMessages} />
      </View>
    </GlassCard>
  </View>;
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  front: { position: 'absolute' },
  receipt: { flexDirection: 'row', alignItems: 'center', gap: 10 },
});
