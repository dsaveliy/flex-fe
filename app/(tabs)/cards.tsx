import { useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Platform, View } from 'react-native';

import { useTutorialHint } from '@/features/tutorial/progress';
import { TutorialHint } from '@/features/tutorial/TutorialHint';
import { SearchEntry } from '@/features/search/SearchPage';
import { router, useLocalSearchParams } from 'expo-router';

import { type CardStyle, useCards, useIssueCard, useLinkedCards, useSetCardFrozen } from '@/api';
import { CardActions } from '@/features/cards/CardActions';
import { MAX_CARDS_PER_USER } from '@/features/cards/cardLimits';
import { CardPager } from '@/features/cards/CardPager';
import { CardTransactions } from '@/features/cards/CardTransactions';
import { playFreezeHaptics } from '@/features/cards/frost';
import { MINI_CARD_WIDTH } from '@/features/cards/MiniCard';
import { useTheme } from '@/theme';
import {
  ActionMenu,
  ErrorState,
  GlassButton,
  Screen,
  ScreenHeader,
  Skeleton,
  useAppDimensions,
  useWebViewport,
} from '@/ui';

/**
 * экран карт в стиле Home: крупный заголовок, карусель пластиков на всю
 * ширину и лента мини-карт, круглые действия («Ещё» раскрывает ещё два
 * ряда) и операции по выбранной карте. тап по карте переворачивает её
 * реквизитами вверх.
 */
const CARD_STYLES: CardStyle[] = ['mint', 'dark', 'grey', 'purple'];

export default function CardsScreen() {
  const { t } = useTranslation();
  const theme = useTheme();
  const { width: screenWidth } = useAppDimensions();
  const { isDesktop } = useWebViewport();
  const isWebDesktop = Platform.OS === 'web' && isDesktop;
  const queryClient = useQueryClient();

  const { cardId } = useLocalSearchParams<{ cardId?: string }>();
  const cards = useCards();
  const linkedCards = useLinkedCards();
  const setFrozen = useSetCardFrozen();
  const issueCard = useIssueCard();
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [expanded, setExpanded] = useState(false);
  // при смене карты контент может стать короче (меньше операций, свернулось «Ещё»),
  // и прокрутка подпрыгнула бы вверх. держим прежнюю высоту, пока пользователь
  // сам не потянет экран
  const contentHeight = useRef(0);
  const [heldHeight, setHeldHeight] = useState(0);

  const list = cards.data ?? [];
  useEffect(() => {
    const pos = cards.data?.findIndex(c => c.id === cardId) ?? -1;
    if (pos >= 0) {
      setIndex(pos);
      setFlipped(false);
      setExpanded(false);
      router.setParams({ cardId: undefined });
    }
  }, [cardId, cards.data]);
  const { visible: showCardHint, dismiss: dismissCardHint } = useTutorialHint('cards');
  const active = list[Math.min(index, list.length - 1)];
  const atCardLimit = list.length + (linkedCards.data?.length ?? 0) >= MAX_CARDS_PER_USER;

  // статус в кэше меняется сразу (оптимистично), сервер подтверждает в фоне
  const toggleFreeze = () => {
    if (!active) return;
    const frozen = active.status !== 'frozen';
    playFreezeHaptics(frozen);
    setFrozen.mutate({ cardId: active.id, frozen });
  };

  // новая виртуальная карта — следующего цвета; появляется в конце ленты мини-карт
  const issueVirtual = () => {
    issueCard.mutate({ brand: 'visa', style: CARD_STYLES[list.length % CARD_STYLES.length] });
  };

  const unflip = useCallback(() => setFlipped(false), []);
  const toggleFlip = useCallback(() => setFlipped((value) => !value), []);
  // меню «Ещё» и реквизиты относятся к одной карте: при смене карты всё закрывается
  const changeIndex = useCallback((next: number) => {
    dismissCardHint();
    setHeldHeight(contentHeight.current);
    setIndex(next);
    setFlipped(false);
    setExpanded(false);
  }, [dismissCardHint]);
  // реквизиты открываются из «Ещё», поэтому при его сворачивании карта возвращается лицом
  const toggleExpanded = useCallback(() => {
    if (expanded) setFlipped(false);
    setExpanded(!expanded);
  }, [expanded]);

  const padded = { paddingHorizontal: theme.spacing.xl };

  return (
    <Screen
      onRefresh={() => {
        void cards.refetch();
        void linkedCards.refetch();
        void queryClient.invalidateQueries({ queryKey: ['transactions'] });
      }}
      refreshing={cards.isRefetching}
      onScrollBeginDrag={() => setHeldHeight(0)}
    >
      <View
        onLayout={(event) => {
          contentHeight.current = event.nativeEvent.layout.height;
        }}
        style={{ gap: theme.spacing.xxl, minHeight: heldHeight }}
      >
        <View
          style={
            isWebDesktop
              ? {
                  width: '100%',
                  maxWidth: 1140,
                  alignSelf: 'center',
                  paddingHorizontal: 32,
                  paddingTop: 12,
                  gap: theme.spacing.lg,
                }
              : padded
          }
        >
          <ScreenHeader
            size="large"
            title={t('cards.title')}
            actions={
              <ActionMenu
                title={t('cards.add.title')}
                cancelLabel={t('common.cancel')}
                accessibilityLabel={t('cards.addCard')}
                items={[
                  // на лимите вместо выпуска — объяснение, почему нельзя добавить ещё
                  ...(atCardLimit
                    ? [
                        {
                          id: 'limit',
                          label: t('cards.add.limit', { max: MAX_CARDS_PER_USER }),
                          systemImage: 'exclamationmark.circle' as const,
                          disabled: true,
                          onPress: () => {},
                        },
                      ]
                    : []),
                  {
                    id: 'virtual',
                    label: t('cards.add.virtual'),
                    systemImage: 'iphone',
                    disabled: atCardLimit,
                    onPress: issueVirtual,
                  },
                  // пластиковые карты банк пока не выпускает — только виртуальные
                  {
                    id: 'physical',
                    label: t('cards.add.physical'),
                    systemImage: 'lock',
                    disabled: true,
                    onPress: () => {},
                  },
                  {
                    id: 'link',
                    label: t('cards.add.link'),
                    systemImage: 'link',
                    disabled: atCardLimit,
                    onPress: () => router.push('/link-card'),
                  },
                  {
                    id: 'manage-linked',
                    label: t('cards.linked.title'),
                    systemImage: 'creditcard',
                    onPress: () => router.push('/linked-cards'),
                  },
                ]}
              >
                <GlassButton
                  shape="circle"
                  icon="plus"
                  accent
                  size={theme.sizes.avatarLarge}
                  accessibilityLabel={t('cards.addCard')}
                />
              </ActionMenu>
            }
          />
          <SearchEntry scope="cards" />
        </View>

        {isWebDesktop ? (
          <View
            style={{
              width: '100%',
              maxWidth: 1140,
              alignSelf: 'center',
              paddingHorizontal: 32,
              flexDirection: 'row',
              alignItems: 'stretch',
              gap: 28,
            }}
          >
            {/* Левая колонка: карусель карт + действия */}
            <View style={{ width: screenWidth, flexShrink: 0, gap: theme.spacing.xl }}>
              {cards.isPending ? (
                <View style={{ gap: theme.spacing.lg }}>
                  <Skeleton
                    height={(screenWidth - theme.spacing.xl * 2) / theme.sizes.cardAspectRatio}
                    radius={theme.radii.bankCard}
                  />
                  <View style={{ flexDirection: 'row', gap: theme.spacing.md }}>
                    {[0, 1, 2].map((key) => (
                      <Skeleton
                        key={key}
                        width={MINI_CARD_WIDTH}
                        height={MINI_CARD_WIDTH / theme.sizes.cardAspectRatio}
                        radius={theme.radii.md}
                      />
                    ))}
                  </View>
                </View>
              ) : cards.isError ? (
                <ErrorState onRetry={() => cards.refetch()} />
              ) : (
                <CardPager
                  cards={list}
                  index={index}
                  onIndexChange={changeIndex}
                  flipped={flipped}
                  onCardPress={toggleFlip}
                  onDragStart={unflip}
                />
              )}

              {showCardHint && list.length >= 2 && (
                <TutorialHint label={t('tutorial.cardsHint')} dismiss={dismissCardHint} />
              )}

              {active ? (
                <CardActions
                  card={active}
                  flipped={flipped}
                  expanded={expanded}
                  onToggleExpanded={toggleExpanded}
                  onToggleFlip={toggleFlip}
                  onToggleFreeze={toggleFreeze}
                />
              ) : null}
            </View>

            {/* Правая колонка: операции по выбранной карте на всю высоту */}
            {active ? (
              <View style={{ flex: 1, minWidth: 0 }}>
                <CardTransactions
                  cardId={active.id}
                  initialVisibleCount={9}
                  style={{ flex: 1 }}
                />
              </View>
            ) : null}
          </View>
        ) : (
          <>
            {cards.isPending ? (
              <View style={[padded, { gap: theme.spacing.lg }]}>
                <Skeleton
                  height={(screenWidth - theme.spacing.xl * 2) / theme.sizes.cardAspectRatio}
                  radius={theme.radii.bankCard}
                />
                <View style={{ flexDirection: 'row', gap: theme.spacing.md }}>
                  {[0, 1, 2].map((key) => (
                    <Skeleton
                      key={key}
                      width={MINI_CARD_WIDTH}
                      height={MINI_CARD_WIDTH / theme.sizes.cardAspectRatio}
                      radius={theme.radii.md}
                    />
                  ))}
                </View>
              </View>
            ) : cards.isError ? (
              <View style={padded}>
                <ErrorState onRetry={() => cards.refetch()} />
              </View>
            ) : (
              <CardPager
                cards={list}
                index={index}
                onIndexChange={changeIndex}
                flipped={flipped}
                onCardPress={toggleFlip}
                onDragStart={unflip}
              />
            )}

            {showCardHint && list.length >= 2 && (
              <View style={padded}>
                <TutorialHint label={t('tutorial.cardsHint')} dismiss={dismissCardHint} />
              </View>
            )}
            {active ? (
              <View style={[padded, { gap: theme.spacing.xxl }]}>
                <CardActions
                  card={active}
                  flipped={flipped}
                  expanded={expanded}
                  onToggleExpanded={toggleExpanded}
                  onToggleFlip={toggleFlip}
                  onToggleFreeze={toggleFreeze}
                />

                <CardTransactions cardId={active.id} />
              </View>
            ) : null}
          </>
        )}
      </View>
    </Screen>
  );
}
