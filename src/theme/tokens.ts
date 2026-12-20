import type { TextStyle, ViewStyle } from 'react-native';

import { palette } from './palette';

/** семейства шрифтов, зарегистрированные в `app/_layout.tsx` */
export const fonts = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
} as const;

/** шкала отступов с шагом 4pt */
export const spacing = {
  none: 0,
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 40,
} as const;

/** радиусы скругления — значения взяты из генератора Figma */
export const radii = {
  xs: 4,
  sm: 8,
  md: 12,
  card: 20,
  cardLg: 24,
  widget: 22,
  bannerSm: 18,
  /** пластик банковской карты в карусели */
  bankCard: 16,
  pill: 999,
} as const;

/** размеры повторяющихся круглых и фиксированных элементов */
export const sizes = {
  touchTarget: 44,
  avatar: 44,
  /** аватар в крупной шапке главного экрана */
  avatarLarge: 48,
  iconButton: 40,
  actionCircle: 56,
  coinBadge: 48,
  searchHeight: 44,
  /** компактное поле поиска (над картами) */
  searchHeightSmall: 36,
  /** большая «+» под виджетами стола Crypto в режиме редактирования */
  addWidgetHeight: 72,
  segmentHeight: 42,
  tabBarHeight: 64,
  tabBarInset: 16,
  /** соотношение сторон реальной банковской карты по ISO/IEC 7810 ID-1 */
  cardAspectRatio: 1.586,
} as const;

export const durations = {
  fast: 150,
  normal: 250,
  slow: 400,
} as const;

export const springs = {
  pill: { damping: 18, stiffness: 180, mass: 0.6 },
  press: { damping: 14, stiffness: 260, mass: 0.5 },
  /** перекатывание цифр баланса */
  roll: { damping: 20, stiffness: 140, mass: 0.8 },
  /** переворот карты реквизитами вверх */
  flip: { damping: 16, stiffness: 120, mass: 0.9 },
  /** мягкое следование за наклоном телефона */
  tilt: { damping: 22, stiffness: 90, mass: 1 },
} as const;

export type TypographyToken =
  | 'decor'
  | 'hero'
  | 'heroCents'
  | 'display'
  | 'balanceCents'
  | 'balanceCurrency'
  | 'largeTitle'
  | 'greeting'
  | 'title'
  | 'headline'
  | 'sectionTitle'
  | 'button'
  | 'bodyStrong'
  | 'message'
  | 'body'
  | 'caption'
  | 'label'
  | 'micro';

export type Typography = Record<TypographyToken, TextStyle>;

const typography: Typography = {
  /** декоративный фоновый знак (Σ за балансом) */
  decor: { fontFamily: fonts.bold, fontSize: 240, lineHeight: 260, letterSpacing: -10 },
  hero: { fontFamily: fonts.bold, fontSize: 52, lineHeight: 60, letterSpacing: -2.4 },
  heroCents: { fontFamily: fonts.bold, fontSize: 28, lineHeight: 34, letterSpacing: -1.1 },
  display: { fontFamily: fonts.bold, fontSize: 40, lineHeight: 46, letterSpacing: -1.8 },
  balanceCents: { fontFamily: fonts.bold, fontSize: 24, lineHeight: 28, letterSpacing: -0.9 },
  balanceCurrency: { fontFamily: fonts.medium, fontSize: 14, lineHeight: 18, letterSpacing: -0.2 },
  /** крупный заголовок iOS (имя в приветствии на Home) */
  largeTitle: { fontFamily: fonts.bold, fontSize: 34, lineHeight: 40, letterSpacing: -1.5 },
  greeting: { fontFamily: fonts.medium, fontSize: 17, lineHeight: 22, letterSpacing: -0.3 },
  title: { fontFamily: fonts.bold, fontSize: 26, lineHeight: 32, letterSpacing: -1.1 },
  /** заголовок строки и крупная подпись кнопки, как headline в iOS */
  headline: { fontFamily: fonts.semibold, fontSize: 17, lineHeight: 22, letterSpacing: -0.5 },
  sectionTitle: { fontFamily: fonts.bold, fontSize: 15, lineHeight: 20, letterSpacing: -0.55 },
  /** подпись крупной капсулы («Готово» в шапке) */
  button: { fontFamily: fonts.semibold, fontSize: 14, lineHeight: 18, letterSpacing: -0.25 },
  bodyStrong: { fontFamily: fonts.medium, fontSize: 13, lineHeight: 18, letterSpacing: -0.15 },
  /** текст сообщения в чате — крупнее основного, чтобы переписку было легко читать */
  message: { fontFamily: fonts.regular, fontSize: 15, lineHeight: 20 },
  body: { fontFamily: fonts.regular, fontSize: 13, lineHeight: 18 },
  caption: { fontFamily: fonts.regular, fontSize: 11, lineHeight: 15 },
  label: { fontFamily: fonts.medium, fontSize: 11, lineHeight: 14, letterSpacing: 1 },
  micro: { fontFamily: fonts.medium, fontSize: 10, lineHeight: 13 },
};

export type ShadowToken = 'soft' | 'card' | 'floating' | 'raised';
export type Shadows = Record<ShadowToken, ViewStyle>;

export type ThemeColors = {
  /** вертикальный градиент страницы */
  backgroundTop: string;
  backgroundMid: string;
  backgroundBottom: string;
  /** размытые декоративные пятна за контентом */
  blobMint: string;
  blobTeal: string;
  blobBlue: string;
  blobLavender: string;
  halo: string;

  textPrimary: string;
  textMuted: string;
  textInverse: string;
  textInactive: string;

  accent: string;
  accentSoft: string;
  accentMuted: string;
  positive: string;
  negative: string;

  /** поверхности запасного варианта стекла */
  glassFill: string;
  glassFillStrong: string;
  /** яркая кромка на освещённых (верхней и левой) гранях */
  glassBorder: string;
  /** слабая кромка на затенённых (нижней и правой) гранях */
  glassEdgeLow: string;
  /** зеркальный блик в верхней части поверхности */
  glassHighlight: string;
  /** лёгкая тень глубины в нижней части поверхности */
  glassShade: string;
  /** почти непрозрачная «таблетка» для выбранного сегмента или активного элемента на стекле */
  glassSelected: string;
  glassTint: string;

  /** матовые пилюли без стекла (строка разделов Crypto): заливка, плотная кромка, выбранная — мятная */
  pillFill: string;
  pillBorder: string;
  pillSelectedFill: string;

  divider: string;
  skeleton: string;
  shadow: string;
  /** затемнение под шторкой меню */
  overlay: string;
};

export type Theme = {
  name: 'light' | 'dark';
  isDark: boolean;
  colors: ThemeColors;
  spacing: typeof spacing;
  radii: typeof radii;
  sizes: typeof sizes;
  fonts: typeof fonts;
  typography: Typography;
  shadows: Shadows;
  durations: typeof durations;
  springs: typeof springs;
  /** интенсивность размытия для запасного варианта без Liquid Glass */
  blurIntensity: number;
};

const lightShadows: Shadows = {
  soft: {
    shadowColor: palette.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 3,
  },
  card: {
    shadowColor: palette.shadow,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 26,
    elevation: 6,
  },
  floating: {
    shadowColor: palette.shadow,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 10,
  },
  raised: {
    shadowColor: palette.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 14,
    elevation: 8,
  },
};

export const lightTheme: Theme = {
  name: 'light',
  isDark: false,
  colors: {
    backgroundTop: palette.bgTop,
    backgroundMid: palette.bgMid,
    backgroundBottom: palette.bgBottom,
    blobMint: palette.blobMint,
    blobTeal: palette.blobTeal,
    blobBlue: palette.blobBlue,
    blobLavender: palette.blobLavender,
    halo: palette.haloMint,

    textPrimary: palette.textPrimary,
    textMuted: palette.textMuted,
    textInverse: palette.white,
    textInactive: palette.inactive,

    accent: palette.accent,
    accentSoft: palette.accentSoft,
    accentMuted: 'rgba(36, 140, 102, 0.12)',
    positive: palette.accent,
    negative: palette.red,

    // низкая прозрачность заливки сделана намеренно: размытые насыщенные
    // цвета страницы должны просвечивать сквозь стекло, а не закрываться белым.
    glassFill: 'rgba(255, 255, 255, 0.18)',
    glassFillStrong: 'rgba(255, 255, 255, 0.34)',
    glassBorder: 'rgba(255, 255, 255, 0.85)',
    glassEdgeLow: 'rgba(255, 255, 255, 0.28)',
    glassHighlight: 'rgba(255, 255, 255, 0.5)',
    glassShade: 'rgba(13, 38, 31, 0.07)',
    glassSelected: 'rgba(255, 255, 255, 0.85)',
    glassTint: 'rgba(255, 255, 255, 0.55)',

    pillFill: 'rgba(13, 38, 31, 0.14)',
    pillBorder: palette.white,
    pillSelectedFill: 'rgba(36, 140, 102, 0.22)',

    divider: 'rgba(20, 31, 41, 0.08)',
    skeleton: 'rgba(20, 31, 41, 0.06)',
    shadow: palette.shadow,
    overlay: 'rgba(13, 38, 31, 0.32)',
  },
  spacing,
  radii,
  sizes,
  fonts,
  typography,
  shadows: lightShadows,
  durations,
  springs,
  blurIntensity: 55,
};

/** тёмная тема — основная тема приложения; той же формы, что и `lightTheme` */
export const darkTheme: Theme = {
  ...lightTheme,
  name: 'dark',
  isDark: true,
  colors: {
    ...lightTheme.colors,
    backgroundTop: '#0B1512',
    backgroundMid: '#0D1917',
    backgroundBottom: '#0E1A17',
    blobMint: '#1B4C3C',
    blobTeal: '#154B4A',
    blobBlue: '#1D3550',
    blobLavender: '#2E2A5A',
    halo: '#1B5A45',

    textPrimary: '#EAF4F0',
    textMuted: '#93A3A3',
    textInverse: palette.textPrimary,
    textInactive: '#5E6B66',

    glassFill: 'rgba(255, 255, 255, 0.08)',
    glassFillStrong: 'rgba(255, 255, 255, 0.14)',
    glassBorder: 'rgba(255, 255, 255, 0.3)',
    glassEdgeLow: 'rgba(255, 255, 255, 0.08)',
    glassHighlight: 'rgba(255, 255, 255, 0.14)',
    glassShade: 'rgba(0, 0, 0, 0.18)',
    glassSelected: 'rgba(255, 255, 255, 0.22)',
    glassTint: 'rgba(12, 24, 20, 0.5)',

    pillFill: 'rgba(255, 255, 255, 0.06)',
    pillBorder: 'rgba(255, 255, 255, 0.22)',
    pillSelectedFill: 'rgba(36, 140, 102, 0.32)',

    divider: 'rgba(255, 255, 255, 0.1)',
    skeleton: 'rgba(255, 255, 255, 0.08)',
    shadow: '#000000',
    overlay: 'rgba(0, 0, 0, 0.55)',
  },
  blurIntensity: 40,
};

export const themes = {
  light: lightTheme,
  dark: darkTheme,
} as const;

export type ThemeName = keyof typeof themes;
