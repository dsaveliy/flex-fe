import { useId } from 'react';
import { Platform, Text, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import Svg, { Defs, LinearGradient, Path, RadialGradient, Stop } from 'react-native-svg';

export type FlexLogoProps = {
  size?: number;
};

/** фирменный знак Flex (Unified Base): два округлых открытых лепестка из единой точки роста */
export function FlexLogo({ size = 28 }: FlexLogoProps) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const gradLeft = `flex-leaf-l-${uid}`;
  const gradShadow = `flex-leaf-sh-${uid}`;
  const gradRight = `flex-leaf-r-${uid}`;
  const a11yProps = Platform.OS === 'web' ? { 'aria-hidden': true } : { accessibilityElementsHidden: true };
  const leftPath =
    'M17.8 26.6C10.6 26.8 5.0 21.2 5.6 12.8C6.0 7.6 9.2 4.8 12.6 5.6C16.2 6.4 18.4 11.8 18.8 21.0C18.9 24.0 18.8 26.5 17.8 26.6Z';

  return (
    <Svg width={size} height={size} viewBox="0 0 32 32" fill="none" {...a11yProps}>
      <Defs>
        <LinearGradient id={gradLeft} x1="6.4" y1="5.2" x2="19.4" y2="27.2" gradientUnits="userSpaceOnUse">
          <Stop offset="0" stopColor="#2EB685" />
          <Stop offset="1" stopColor="#196D4F" />
        </LinearGradient>
        <RadialGradient id={gradShadow} cx="18.0" cy="21.2" r="8.2" gradientUnits="userSpaceOnUse">
          <Stop offset="0" stopColor="#051610" stopOpacity="0.40" />
          <Stop offset="1" stopColor="#051610" stopOpacity="0" />
        </RadialGradient>
        <LinearGradient id={gradRight} x1="14" y1="26.2" x2="29" y2="10.2" gradientUnits="userSpaceOnUse">
          <Stop offset="0" stopColor="#60DFAF" />
          <Stop offset="1" stopColor="#A8F7D9" />
        </LinearGradient>
      </Defs>
      <Path d={leftPath} fill={`url(#${gradLeft})`} />
      <Path d={leftPath} fill={`url(#${gradShadow})`} />
      <Path
        d="M16.0 26.6C15.0 26.6 14.4 26.0 14.6 24.6C15.6 17.8 19.6 12.0 25.0 11.0C28.0 10.4 29.8 13.0 29.0 16.8C27.6 22.8 22.4 26.6 16.0 26.6Z"
        fill={`url(#${gradRight})`}
      />
    </Svg>
  );
}

export type FlexWordmarkProps = {
  /** размер иконки ростка в px */
  size?: number;
  /** цвет надписи `flex` */
  color?: string;
  /** опциональный суффикс в стиле v2 (например, `crypto`, `mint`, `graphite`, `obsidian`) */
  suffix?: string;
  /** цвет суффикса (по умолчанию фирменный мятный `#7EE7C2`) */
  suffixColor?: string;
  /** прозрачность суффикса (удобно на картах, где цвет наследуется от ink) */
  suffixOpacity?: number;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
};

/** оптически выровненная пара: новый росток + плотная строчная надпись `flex` (+ опциональный суффикс в стиле v2) */
export function FlexWordmark({
  size = 28,
  color = '#EEF8F4',
  suffix,
  suffixColor = '#7EE7C2',
  suffixOpacity = 1,
  style,
  textStyle,
}: FlexWordmarkProps) {
  const fontSize = Math.round(size * 0.8);
  // пропорция суффикса как в v2: 19px к 21px (~0.9) с medium-начертанием и плотным трекингом
  const suffixSize = Math.round(fontSize * 0.9);
  const gap = Math.max(5, Math.round(size * 0.24));
  // лёгкий сдвиг вверх относительно центра строки для точного визуального баланса с ростком
  const opticalOffsetY = Number((1 * (size / 28)).toFixed(2));

  return (
    <View style={[{ flexDirection: 'row', alignItems: 'center', gap }, style]}>
      <FlexLogo size={size} />
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'baseline',
          transform: [{ translateY: opticalOffsetY }],
        }}
      >
        <Text
          style={[
            {
              color,
              fontSize,
              lineHeight: fontSize,
              fontFamily: 'Inter_700Bold',
              letterSpacing: -fontSize * 0.052,
            },
            textStyle,
          ]}
        >
          flex
        </Text>
        {suffix ? (
          <Text
            style={[
              {
                color: suffixColor,
                opacity: suffixOpacity,
                fontSize: suffixSize,
                lineHeight: fontSize,
                fontFamily: 'Inter_500Medium',
                letterSpacing: -suffixSize * 0.032,
                marginLeft: Math.max(3, Math.round(size * 0.14)),
              },
              textStyle,
            ]}
          >
            {suffix}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

export type FlexCardBrandProps = {
  /** название продукта карты, например `Flex Mint`, `Flex Graphite`, `Flex Obsidian` */
  productName: string;
  size?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
};

/** фирменный бренд-лок для банковских карт и тарифов в типографике логотипа `flex` */
export function FlexCardBrand({
  productName,
  size = 22,
  color = '#EEF8F4',
  style,
  textStyle,
}: FlexCardBrandProps) {
  const trimmed = productName.trim();
  const match = /^flex(?:\s+(.+))?$/i.exec(trimmed);
  if (match) {
    const tier = match[1]?.trim().toLowerCase();
    return (
      <FlexWordmark
        size={size}
        color={color}
        suffix={tier}
        suffixColor={color}
        suffixOpacity={0.82}
        style={style}
        textStyle={textStyle}
      />
    );
  }

  const fontSize = Math.round(size * 0.78);
  const gap = Math.max(5, Math.round(size * 0.24));
  const opticalOffsetY = Number((1 * (size / 28)).toFixed(2));

  return (
    <View style={[{ flexDirection: 'row', alignItems: 'center', gap }, style]}>
      <FlexLogo size={size} />
      <Text
        style={[
          {
            color,
            fontSize,
            lineHeight: fontSize,
            fontFamily: 'Inter_700Bold',
            letterSpacing: -fontSize * 0.048,
            transform: [{ translateY: opticalOffsetY }],
          },
          textStyle,
        ]}
      >
        {trimmed.toLowerCase()}
      </Text>
    </View>
  );
}

