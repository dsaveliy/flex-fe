import { StyleSheet, View, type ViewStyle } from 'react-native';

import { useTheme } from '@/theme';

/**
 * Веб-фон Obsidian Fluid: плавно перетекающие органические потоки цвета
 * на GPU без тяжёлого SVG-ресайза. В светлой теме мягко тонирует холст
 * в фирменной мятно-аквовой гамме.
 */
export function ScreenBackdrop() {
  const theme = useTheme();
  const dark = theme.isDark;

  const blobAStyle = {
    position: 'absolute',
    top: -120,
    left: -100,
    width: 440,
    height: 440,
    borderRadius: 999,
    backgroundColor: dark ? 'rgba(70, 207, 160, 0.16)' : 'rgba(70, 207, 160, 0.24)',
    filter: 'blur(90px)',
  } as ViewStyle;

  const blobBStyle = {
    position: 'absolute',
    top: '22%',
    right: -130,
    width: 480,
    height: 480,
    borderRadius: 999,
    backgroundColor: dark ? 'rgba(111, 168, 240, 0.13)' : 'rgba(111, 168, 240, 0.22)',
    filter: 'blur(96px)',
  } as ViewStyle;

  const blobCStyle = {
    position: 'absolute',
    bottom: -110,
    left: '28%',
    width: 420,
    height: 420,
    borderRadius: 999,
    backgroundColor: dark ? 'rgba(176, 160, 240, 0.11)' : 'rgba(176, 160, 240, 0.18)',
    filter: 'blur(92px)',
  } as ViewStyle;

  return (
    <View
      pointerEvents="none"
      style={[
        StyleSheet.absoluteFill,
        {
          overflow: 'hidden',
          backgroundColor: dark ? '#07100D' : '#ECF6F2',
        },
      ]}
    >
      <View {...({ dataSet: { flex: 'blob-a' } } as object)} style={blobAStyle} />
      <View {...({ dataSet: { flex: 'blob-b' } } as object)} style={blobBStyle} />
      <View {...({ dataSet: { flex: 'blob-a' } } as object)} style={blobCStyle} />
    </View>
  );
}
