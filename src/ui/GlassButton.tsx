import { Platform, StyleSheet, View, type ViewStyle } from 'react-native';

import { type TypographyToken, useTheme } from '@/theme';

import { Glass, isNativeGlassAvailable } from './Glass';
import { useAccessibilityFlags } from './hooks/useAccessibilityFlags';
import { Icon, type IconName } from './icons/Icon';
import { Touchable } from './Pressable';
import { Text } from './Text';

export type GlassButtonProps = {
  label?: string;
  icon?: IconName;
  onPress?: () => void;
  /**
   * `pill`  — горизонтальная капсула с иконкой и подписью (действия на экране Cards);
   * `circle` — круглая кнопка действия (быстрые действия Home, кнопки в шапке).
   */
  shape?: 'pill' | 'circle';
  /** сплошная акцентная заливка вместо стекла (зелёная кнопка "+") */
  accent?: boolean;
  /** включённое состояние переключателя: мятный оттенок стекла и акцентная иконка */
  selected?: boolean;
  /** диаметр круга; у капсулы — её высота */
  size?: number;
  /** типографика подписи капсулы; по умолчанию `bodyStrong` */
  labelVariant?: TypographyToken;
  accessibilityLabel?: string;
  style?: ViewStyle;
  testID?: string;
};

/** интерактивная стеклянная кнопка; на iOS 26+ использует нативную реакцию Liquid Glass на касание */
export function GlassButton({
  label,
  icon,
  onPress,
  shape = 'pill',
  accent = false,
  selected = false,
  size,
  labelVariant = 'bodyStrong',
  accessibilityLabel,
  style,
  testID,
}: GlassButtonProps) {
  const theme = useTheme();
  const { reduceTransparency } = useAccessibilityFlags();
  // нативное стекло само пружинит и подсвечивается под пальцем;
  // дополнительное JS-сжатие поверх него даёт «дёрганье»
  const nativeGlass = isNativeGlassAvailable && !reduceTransparency;
  const diameter = size ?? theme.sizes.actionCircle;
  const iconColor = accent
    ? theme.colors.textInverse
    : selected
      ? theme.colors.accent
      : theme.colors.textPrimary;

  const content = (
    <Glass
      variant="regular"
      interactive
      tint={accent ? theme.colors.accent : selected ? theme.colors.accentMuted : undefined}
      radius={theme.radii.pill}
      style={
        shape === 'circle'
          ? { width: diameter, height: diameter }
          : { minHeight: size ?? theme.sizes.touchTarget }
      }
    >
      <View
        style={[
          styles.content,
          shape === 'circle'
            ? styles.circleContent
            : { paddingHorizontal: theme.spacing.xl, gap: theme.spacing.sm },
        ]}
      >
        {icon ? <Icon name={icon} size={shape === 'circle' ? 22 : 18} color={iconColor} /> : null}
        {label && shape === 'pill' ? (
          <Text
            variant={labelVariant}
            color={accent ? 'textInverse' : selected ? 'accent' : 'textPrimary'}
          >
            {label}
          </Text>
        ) : null}
      </View>
    </Glass>
  );

  // Внутри ActionMenu на web обёртка уже является <button>; без onPress не рендерим вложенный <button>
  if (Platform.OS === 'web' && !onPress) {
    return (
      <View testID={testID} style={style}>
        {content}
      </View>
    );
  }

  return (
    <Touchable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      onPress={onPress}
      pressedScale={nativeGlass ? 1 : undefined}
      testID={testID}
      style={style}
    >
      {content}
    </Touchable>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleContent: {
    width: '100%',
    height: '100%',
  },
});
