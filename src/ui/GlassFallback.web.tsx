import { type ColorValue, View, type ViewStyle } from 'react-native';

import { useTheme } from '@/theme';

import type { GlassProps } from './Glass.types';
import { useAccessibilityFlags } from './hooks/useAccessibilityFlags';

/**
 * Веб-поверхности дизайн-системы Obsidian Fluid.
 *
 * В отличие от iOS (где `Glass.ios.tsx` рендерит нативный Liquid Glass),
 * в браузере мы намеренно уходим от имитации стекла в сторону объёмных
 * сатиновых поверхностей с направленным верхним светом, мягкой глубиной
 * и плавным hover-откликом.
 */
export function GlassFallback({
  variant = 'regular',
  tint,
  radius,
  interactive = false,
  elevated = true,
  blur = false,
  style,
  children,
  testID,
  ...viewProps
}: GlassProps) {
  const theme = useTheme();
  const { reduceTransparency } = useAccessibilityFlags();

  const cornerRadius = radius ?? theme.radii.card;
  const isClear = variant === 'clear';
  const isAccent = tint === theme.colors.accent;
  const isSelected = tint === theme.colors.accentMuted;

  const dark = theme.isDark;

  // Объёмная сатиновая заливка для Obsidian Fluid (dark) и Sculpted Mint (light)
  let backgroundColor: ColorValue;
  let backgroundImage: string | undefined;
  let borderColor: string;
  let boxShadow: string;

  if (isAccent) {
    backgroundColor = '#248C66';
    backgroundImage = 'linear-gradient(135deg, #39C693 0%, #248C66 100%)';
    borderColor = 'rgba(140, 209, 173, 0.42)';
    boxShadow = elevated
      ? '0 14px 30px -10px rgba(36, 140, 102, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.32)'
      : 'inset 0 1px 0 rgba(255, 255, 255, 0.28)';
  } else if (isSelected) {
    backgroundColor = dark ? 'rgba(63, 212, 159, 0.16)' : 'rgba(36, 140, 102, 0.14)';
    backgroundImage = dark
      ? 'linear-gradient(145deg, rgba(63, 212, 159, 0.22) 0%, rgba(36, 140, 102, 0.12) 100%)'
      : 'linear-gradient(145deg, rgba(36, 140, 102, 0.18) 0%, rgba(36, 140, 102, 0.10) 100%)';
    borderColor = dark ? 'rgba(70, 207, 160, 0.42)' : 'rgba(36, 140, 102, 0.34)';
    boxShadow = dark
      ? '0 10px 24px -10px rgba(36, 140, 102, 0.38), inset 0 1px 0 rgba(140, 209, 173, 0.25)'
      : '0 8px 18px -10px rgba(36, 140, 102, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.8)';
  } else if (tint) {
    backgroundColor = tint;
    backgroundImage = undefined;
    borderColor = dark ? 'rgba(140, 209, 173, 0.22)' : 'rgba(36, 140, 102, 0.18)';
    boxShadow = elevated
      ? dark
        ? '0 16px 34px -14px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.12)'
        : '0 14px 30px -14px rgba(13, 38, 31, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.9)'
      : 'none';
  } else if (isClear) {
    // Поля ввода и лёгкие капсулы: тактильная «вдавленная» поверхность
    backgroundColor = dark ? '#08130F' : '#F4FAF7';
    backgroundImage = dark
      ? 'linear-gradient(180deg, rgba(6, 15, 12, 0.92) 0%, rgba(12, 26, 22, 0.88) 100%)'
      : 'linear-gradient(180deg, #F0F7F4 0%, #FFFFFF 100%)';
    borderColor = dark ? 'rgba(140, 209, 173, 0.18)' : 'rgba(36, 140, 102, 0.16)';
    boxShadow = dark
      ? 'inset 0 2px 6px rgba(0, 0, 0, 0.48), 0 1px 0 rgba(255, 255, 255, 0.06)'
      : 'inset 0 2px 5px rgba(13, 38, 31, 0.06), 0 1px 0 rgba(255, 255, 255, 0.9)';
  } else if (blur) {
    // Всплывающие меню, док-панели и плавающие оверлеи
    backgroundColor = dark ? '#0F211B' : '#FFFFFF';
    backgroundImage = dark
      ? 'linear-gradient(165deg, rgba(22, 46, 38, 0.96) 0%, rgba(11, 24, 20, 0.97) 100%)'
      : 'linear-gradient(165deg, rgba(255, 255, 255, 0.97) 0%, rgba(242, 249, 246, 0.96) 100%)';
    borderColor = dark ? 'rgba(140, 209, 173, 0.24)' : 'rgba(36, 140, 102, 0.16)';
    boxShadow = dark
      ? '0 26px 56px -14px rgba(0, 0, 0, 0.78), inset 0 1px 0 rgba(255, 255, 255, 0.14)'
      : '0 22px 46px -14px rgba(13, 38, 31, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.95)';
  } else {
    // Основные объёмные карточки и кнопки Obsidian Fluid
    backgroundColor = dark ? '#11221C' : '#FFFFFF';
    backgroundImage = reduceTransparency
      ? undefined
      : dark
        ? 'linear-gradient(160deg, #152B24 0%, #0C1A16 100%)'
        : 'linear-gradient(155deg, #FFFFFF 0%, #F1F8F5 100%)';
    borderColor = dark ? 'rgba(140, 209, 173, 0.15)' : 'rgba(36, 140, 102, 0.13)';
    boxShadow = elevated
      ? dark
        ? '0 20px 42px -18px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.09), inset 0 -1px 0 rgba(0, 0, 0, 0.42)'
        : '0 16px 36px -16px rgba(13, 38, 31, 0.13), 0 4px 10px -2px rgba(13, 38, 31, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.95)'
      : dark
        ? 'inset 0 1px 0 rgba(255, 255, 255, 0.08)'
        : 'inset 0 1px 0 rgba(255, 255, 255, 0.9)';
  }

  const surface = {
    borderRadius: cornerRadius,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor,
    backgroundColor,
    backgroundImage,
    boxShadow,
  } as ViewStyle;

  const webFlexTag = interactive && !isClear ? 'vol-interactive' : 'vol-surface';

  return (
    <View
      {...viewProps}
      // react-native-web прокидывает dataSet в DOM как data-flex="..."
      {...({ dataSet: { flex: webFlexTag } } as object)}
      testID={testID}
      style={[surface, style]}
    >
      {children}
    </View>
  );
}
