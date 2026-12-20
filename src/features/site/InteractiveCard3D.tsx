import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, Text, View, type ViewStyle } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { CardBrandMark } from '@/features/cards/CardBrandMark';
import { EmvChip } from '@/features/cards/CardLighting';
import { palette } from '@/theme';
import { FlexCardBrand, Icon, useWebViewport } from '@/ui';

import { useSiteCopy } from './siteI18n';
import { SiteLink } from './SiteLink';

export type HeroCardSkinId = 'mint' | 'dark' | 'emerald';

export type HeroCardSkinOption = {
  id: HeroCardSkinId;
  label: string;
  tierLabel: string;
  productName: string;
  brand: 'mastercard' | 'visa';
  last4: string;
  balanceWhole: string;
  balanceCents: string;
  currency: string;
  gradient: string;
  swatch: string;
  ink: string;
  onDark: boolean;
  borderColor: string;
  glowColor: string;
};

export const HERO_CARD_VARIANTS: HeroCardSkinOption[] = [
  {
    id: 'mint',
    label: 'Mint',
    tierLabel: 'Basic · 0 BYN',
    productName: 'Flex Mint',
    brand: 'mastercard',
    last4: '7421',
    balanceWhole: '14 820',
    balanceCents: '.50',
    currency: 'BYN',
    gradient: `linear-gradient(135deg, ${palette.cardMintA} 0%, ${palette.cardMintB} 100%)`,
    swatch: palette.cardMintA,
    ink: palette.textPrimary,
    onDark: false,
    borderColor: 'rgba(255, 255, 255, 0.55)',
    glowColor: 'rgba(159, 224, 196, 0.34)',
  },
  {
    id: 'dark',
    label: 'Graphite',
    tierLabel: 'Pro · Crypto',
    productName: 'Flex Graphite',
    brand: 'visa',
    last4: '3094',
    balanceWhole: '4 250',
    balanceCents: '.00',
    currency: 'USD',
    gradient: `linear-gradient(135deg, ${palette.cardDarkA} 0%, ${palette.cardDarkB} 100%)`,
    swatch: palette.cardDarkA,
    ink: palette.white,
    onDark: true,
    borderColor: 'rgba(255, 255, 255, 0.22)',
    glowColor: 'rgba(140, 209, 173, 0.20)',
  },
  {
    id: 'emerald',
    label: 'Obsidian',
    tierLabel: 'Pro + Earn',
    productName: 'Flex Obsidian',
    brand: 'mastercard',
    last4: '9042',
    balanceWhole: '24 680',
    balanceCents: '.40',
    currency: 'BYN',
    gradient: 'linear-gradient(135deg, #27433B 0%, #14241F 48%, #1C3550 100%)',
    swatch: '#248C66',
    ink: palette.white,
    onDark: true,
    borderColor: 'rgba(140, 209, 173, 0.36)',
    glowColor: 'rgba(63, 212, 159, 0.32)',
  },
];

const CARD_W = 372;
const CARD_H = Math.round(CARD_W / 1.586);

/** Мемоизированное содержимое карты — не перерисовывается при движении курсора */
const CardInnerContent = memo(function CardInnerContent({
  skin,
  guillochePaths,
}: {
  skin: HeroCardSkinOption;
  guillochePaths: string[];
}) {
  const embossStyle = {
    textShadowColor: skin.onDark ? 'rgba(0,0,0,0.45)' : 'rgba(255,255,255,0.68)',
    textShadowOffset: { width: 0, height: skin.onDark ? 1 : -0.5 },
    textShadowRadius: 0.8,
  };

  return (
    <>
      {/* Виньетка глубины пластика */}
      <View
        pointerEvents="none"
        style={
          {
            position: 'absolute',
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            opacity: skin.onDark ? 0.34 : 0.12,
            backgroundImage: 'linear-gradient(135deg, rgba(0,0,0,0) 35%, rgba(0,0,0,1) 100%)',
          } as unknown as ViewStyle
        }
      />

      {/* Защитные волны гильоша */}
      <View
        pointerEvents="none"
        style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 }}
      >
        <Svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${CARD_W} ${CARD_H}`}
          preserveAspectRatio="none"
          {...({ 'aria-hidden': true } as object)}
        >
          {guillochePaths.map((d, index) => (
            <Path
              key={index}
              d={d}
              stroke={skin.ink}
              strokeOpacity={skin.onDark ? 0.09 : 0.08}
              strokeWidth={0.75}
              fill="none"
            />
          ))}
        </Svg>
      </View>

      {/* Контент фирменной карты Flex */}
      <View style={{ flex: 1, padding: 22, justifyContent: 'space-between', zIndex: 2 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <FlexCardBrand
            productName={skin.productName}
            size={25}
            color={skin.ink}
            textStyle={embossStyle}
          />
          <CardBrandMark brand={skin.brand} ink={skin.ink} unit={1.08} />
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <EmvChip unit={1.08} id={`hero-${skin.id}`} />
          <View style={{ opacity: 0.6 }}>
            <Icon name="contactless" size={23} color={skin.ink} />
          </View>
        </View>

        <View>
          <Text
            style={[
              {
                color: skin.ink,
                opacity: 0.74,
                fontSize: 13.5,
                letterSpacing: 1.4,
                fontFamily: 'Inter_600SemiBold',
              },
              embossStyle,
            ]}
          >
            {`••••  ${skin.last4}`}
          </Text>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              marginTop: 4,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 5 }}>
              <Text
                style={[
                  {
                    color: skin.ink,
                    fontSize: 25,
                    letterSpacing: -1.1,
                    fontFamily: 'Inter_700Bold',
                  },
                  embossStyle,
                ]}
              >
                {skin.balanceWhole}
                <Text style={{ fontSize: 16, opacity: 0.78, fontFamily: 'Inter_600SemiBold' }}>
                  {skin.balanceCents}
                </Text>
              </Text>
              <Text
                style={[
                  {
                    color: skin.ink,
                    opacity: 0.72,
                    fontSize: 13,
                    fontFamily: 'Inter_600SemiBold',
                  },
                  embossStyle,
                ]}
              >
                {skin.currency}
              </Text>
            </View>

            <View
              style={{
                paddingHorizontal: 9,
                paddingVertical: 3,
                borderRadius: 999,
                backgroundColor: skin.onDark
                  ? 'rgba(255, 255, 255, 0.14)'
                  : 'rgba(20, 31, 41, 0.10)',
              }}
            >
              <Text
                style={{
                  color: skin.ink,
                  fontSize: 10,
                  letterSpacing: 0.7,
                  fontFamily: 'Inter_600SemiBold',
                }}
              >
                {skin.tierLabel.toUpperCase()}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </>
  );
});

/**
 * Фирменная 3D-карта Flex (Mint / Graphite / Obsidian):
 * 3D-наклон и бегущие блики обновляются напрямую через DOM refs + requestAnimationFrame
 * без перерендера React/SVG на каждом кадре — идеально плавно, без артефактов контура.
 */
export function InteractiveCard3D({
  selectedSkin,
  onSelectSkin,
}: {
  selectedSkin?: HeroCardSkinId;
  onSelectSkin?: (skin: HeroCardSkinId) => void;
}) {
  const [internalSkin, setInternalSkin] = useState<HeroCardSkinId>('mint');
  const skinId = selectedSkin ?? internalSkin;
  const setSkinId = (next: HeroCardSkinId) => {
    setInternalSkin(next);
    onSelectSkin?.(next);
  };

  const { isMobile } = useWebViewport();
  const { copy } = useSiteCopy();
  const skin = HERO_CARD_VARIANTS.find((v) => v.id === skinId) ?? HERO_CARD_VARIANTS[0];

  const cardRef = useRef<HTMLDivElement | null>(null);
  const holoRef = useRef<HTMLDivElement | null>(null);
  const glareRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const canHoverTilt =
    !isMobile &&
    (typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function' ||
      window.matchMedia('(hover: hover) and (pointer: fine)').matches);

  useEffect(() => {
    if (!canHoverTilt) {
      if (cardRef.current) {
        cardRef.current.style.transform =
          'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      }
      if (holoRef.current) {
        holoRef.current.style.transform = 'translate3d(0px, 0, 0)';
        holoRef.current.style.opacity = skin.onDark ? '0.12' : '0.18';
      }
      if (glareRef.current) {
        glareRef.current.style.backgroundImage =
          'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.20) 0%, rgba(255,255,255,0.08) 30%, transparent 64%)';
      }
    }
    return () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, [canHoverTilt, skin.onDark]);

  const guillochePaths = useMemo(() => {
    const lines: string[] = [];
    const count = 11;
    const steps = 44;
    for (let k = 0; k < count; k++) {
      const base = CARD_H * (0.08 + (k / (count - 1)) * 0.84);
      const amplitude = CARD_H * (0.035 + 0.02 * Math.sin(k));
      const phase = k * 0.55;
      const pts: string[] = [];
      for (let i = 0; i <= steps; i++) {
        const x = (i / steps) * CARD_W;
        const y = base + Math.sin((i / steps) * Math.PI * 3.2 + phase) * amplitude;
        pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`);
      }
      lines.push(pts.join(' '));
    }
    return lines;
  }, []);

  const applyTilt = (rx: number, ry: number, mx: number, my: number, active: boolean) => {
    if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const cardEl = cardRef.current;
      const holoEl = holoRef.current;
      const glareEl = glareRef.current;
      if (cardEl) {
        cardEl.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(${active ? '1.02, 1.02, 1' : '1, 1, 1'})`;
      }
      if (holoEl) {
        const shift = (mx - 50) * 1.3;
        holoEl.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)`;
        holoEl.style.opacity = active ? (skin.onDark ? '0.26' : '0.36') : skin.onDark ? '0.12' : '0.18';
      }
      if (glareEl) {
        glareEl.style.backgroundImage = `radial-gradient(circle at ${mx}% ${my}%, rgba(255,255,255,${active ? '0.46' : '0.20'}) 0%, rgba(255,255,255,0.10) 30%, transparent 64%)`;
      }
    });
  };

  const handleMouseMove = (event: {
    currentTarget: { getBoundingClientRect?: () => DOMRect };
    clientX?: number;
    clientY?: number;
  }) => {
    if (!canHoverTilt) return;
    const rect = event.currentTarget?.getBoundingClientRect?.();
    if (!rect || event.clientX == null || event.clientY == null) return;
    const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    applyTilt((0.5 - y) * 15, (x - 0.5) * 17, Math.round(x * 100), Math.round(y * 100), true);
  };

  const handleMouseLeave = () => {
    if (!canHoverTilt) return;
    applyTilt(0, 0, 50, 50, false);
  };

  return (
    <View style={{ width: '100%', maxWidth: 392, alignSelf: 'center', alignItems: 'center' }}>
      {/* Стабильная зона наведения — активна только на ПК с мышкой, на мобиле карта статична */}
      <View
        {...(canHoverTilt
          ? ({
              onMouseMove: handleMouseMove,
              onMouseLeave: handleMouseLeave,
            } as object)
          : {})}
        style={{ width: '100%', padding: 6 }}
      >
        <View
          ref={(node) => {
            cardRef.current = node as unknown as HTMLDivElement | null;
          }}
          style={
            {
              width: '100%',
              aspectRatio: 1.586,
              borderRadius: 20,
              overflow: 'hidden',
              position: 'relative',
              backgroundImage: skin.gradient,
              borderWidth: 1,
              borderColor: skin.borderColor,
              boxShadow: `0 28px 60px -18px rgba(0, 0, 0, 0.74), 0 12px 34px -14px ${skin.glowColor}, inset 0 1px 1px rgba(255, 255, 255, 0.45)`,
              transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
              transition:
                'transform 160ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 300ms ease',
              willChange: 'transform',
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              isolation: 'isolate',
              cursor: canHoverTilt ? 'pointer' : 'default',
            } as unknown as ViewStyle
          }
        >
          {/* Радужное голографическое переливание (без mixBlendMode, чтобы Chrome не ломал скругление) */}
          <View
            ref={(node) => {
              holoRef.current = node as unknown as HTMLDivElement | null;
            }}
            pointerEvents="none"
            style={
              {
                position: 'absolute',
                top: -20,
                bottom: -20,
                left: -90,
                right: -90,
                opacity: skin.onDark ? 0.12 : 0.18,
                transform: 'translate3d(0px, 0, 0)',
                transition: 'opacity 220ms ease, transform 120ms ease-out',
                willChange: 'transform, opacity',
                backgroundImage: `linear-gradient(125deg, transparent 24%, ${palette.holoPink} 37%, ${palette.holoYellow} 46%, ${palette.holoCyan} 55%, ${palette.holoViolet} 64%, transparent 76%)`,
              } as unknown as ViewStyle
            }
          />

          {/* Точечный глянцевый блик */}
          <View
            ref={(node) => {
              glareRef.current = node as unknown as HTMLDivElement | null;
            }}
            pointerEvents="none"
            style={
              {
                position: 'absolute',
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
                backgroundImage:
                  'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.20) 0%, rgba(255,255,255,0.08) 30%, transparent 64%)',
              } as unknown as ViewStyle
            }
          />

          <CardInnerContent skin={skin} guillochePaths={guillochePaths} />
        </View>
      </View>

      {/* Переключатель 3 фирменных карт-тарифов Flex */}
      <View
        style={{
          marginTop: 12,
          flexDirection: 'row',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
        }}
      >
        {HERO_CARD_VARIANTS.map((variant) => {
          const selected = variant.id === skinId;
          return (
            <Pressable
              key={variant.id}
              onPress={() => setSkinId(variant.id)}
              {...({ dataSet: { flex: 'vol-btn' } } as object)}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 7,
                paddingHorizontal: 13,
                paddingVertical: 7,
                borderRadius: 999,
                backgroundColor: selected
                  ? 'rgba(63, 212, 159, 0.16)'
                  : 'rgba(255, 255, 255, 0.045)',
                borderWidth: 1,
                borderColor: selected
                  ? 'rgba(70, 207, 160, 0.52)'
                  : 'rgba(140, 209, 173, 0.14)',
              }}
            >
              <View
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: 6,
                  backgroundColor: variant.swatch,
                  borderWidth: 1,
                  borderColor: 'rgba(255,255,255,0.45)',
                }}
              />
              <Text
                style={{
                  color: selected ? '#EEF8F4' : '#8FA9A0',
                  fontSize: 12,
                  fontFamily: selected ? 'Inter_600SemiBold' : 'Inter_500Medium',
                }}
              >
                {variant.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <SiteLink href="/tariffs">
        <View
          {...({ dataSet: { flex: 'vol-btn' } } as object)}
          style={{ marginTop: 10, paddingHorizontal: 10, paddingVertical: 4 }}
        >
          <Text style={{ color: '#7EE7C2', fontSize: 12.5, fontFamily: 'Inter_600SemiBold' }}>
            {copy.card3d.moreAboutTariffs}
          </Text>
        </View>
      </SiteLink>
    </View>
  );
}
