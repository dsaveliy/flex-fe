import { type Href, router } from 'expo-router';
import { createElement, useState } from 'react';
import { Linking, Platform, Pressable, Text, View, type ViewStyle } from 'react-native';

export type MagneticButtonProps = {
  label: string;
  onPress?: () => void;
  /** Если задан `href`, кнопка рендерится как настоящая ссылка `<a href>` (работает клик колёсиком и Ctrl+Click) */
  href?: string;
  /** Открывать `href` в новой вкладке (`target="_blank"`) */
  newTab?: boolean;
  variant?: 'accent' | 'secondary' | 'subtle';
  size?: 'md' | 'lg';
  style?: ViewStyle;
};

/**
 * Живая 3D-кнопка для сайта Flex:
 * наклоняется в перспективе вслед за курсором и переливается направленным
 * световым бликом, в одном тактильном языке с 3D-картой Flex.
 */
export function MagneticButton({
  label,
  onPress,
  href,
  newTab = false,
  variant = 'accent',
  size = 'lg',
  style,
}: MagneticButtonProps) {
  const [hover, setHover] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });

  const handleMouseMove = (event: {
    currentTarget: { getBoundingClientRect?: () => DOMRect };
    clientX?: number;
    clientY?: number;
  }) => {
    const rect = event.currentTarget?.getBoundingClientRect?.();
    if (!rect || event.clientX == null || event.clientY == null) return;
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 14,
      ry: (x - 0.5) * 16,
      mx: Math.round(x * 100),
      my: Math.round(y * 100),
    });
  };

  const handleMouseEnter = () => setHover(true);
  const handleMouseLeave = () => {
    setHover(false);
    setPressed(false);
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });
  };

  const isAccent = variant === 'accent';
  const isSubtle = variant === 'subtle';

  const padH = size === 'lg' ? 24 : 16;
  const padV = size === 'lg' ? 14 : 9;
  const radius = size === 'lg' ? 16 : 999;

  const baseBackground = isAccent
    ? {
        backgroundColor: '#248C66',
        backgroundImage: 'linear-gradient(135deg, #39C693 0%, #248C66 55%, #1D7554 100%)',
        borderWidth: 1,
        borderColor: hover ? 'rgba(166, 245, 215, 0.55)' : 'rgba(140, 209, 173, 0.34)',
        boxShadow: hover
          ? '0 20px 40px -10px rgba(63, 212, 159, 0.62), inset 0 1px 0 rgba(255, 255, 255, 0.42)'
          : '0 14px 30px -10px rgba(36, 140, 102, 0.78), inset 0 1px 0 rgba(255, 255, 255, 0.32)',
      }
    : isSubtle
      ? {
          backgroundColor: 'rgba(63, 212, 159, 0.11)',
          borderWidth: 1,
          borderColor: hover ? 'rgba(70, 207, 160, 0.52)' : 'rgba(63, 212, 159, 0.28)',
          boxShadow: hover
            ? '0 14px 28px -10px rgba(36, 140, 102, 0.42), inset 0 1px 0 rgba(166, 245, 215, 0.24)'
            : 'none',
        }
      : {
          backgroundColor: 'rgba(255, 255, 255, 0.06)',
          backgroundImage: 'linear-gradient(155deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.03) 100%)',
          borderWidth: 1,
          borderColor: hover ? 'rgba(140, 209, 173, 0.45)' : 'rgba(140, 209, 173, 0.24)',
          boxShadow: hover
            ? '0 16px 32px -12px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
            : '0 10px 22px -12px rgba(0, 0, 0, 0.55)',
        };

  const scale = pressed ? 0.97 : hover ? 1.03 : 1;
  const translateY = pressed ? 1 : hover ? -2.5 : 0;

  const visualSurface = (
    <View
      style={
        {
          position: 'relative',
          overflow: 'hidden',
          paddingHorizontal: padH,
          paddingVertical: padV,
          borderRadius: radius,
          cursor: 'pointer',
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${translateY}px) scale(${scale})`,
          transition:
            'transform 170ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 260ms ease, border-color 220ms ease',
          ...baseBackground,
        } as unknown as ViewStyle
      }
    >
      {/* Живой блик, бегущий за курсором */}
      <View
        pointerEvents="none"
        style={
          {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            opacity: hover ? 1 : 0,
            transition: 'opacity 220ms ease',
            backgroundImage: isAccent
              ? `radial-gradient(circle at ${tilt.mx}% ${tilt.my}%, rgba(255,255,255,0.42) 0%, rgba(166,245,215,0.18) 38%, transparent 72%)`
              : `radial-gradient(circle at ${tilt.mx}% ${tilt.my}%, rgba(126,231,194,0.28) 0%, rgba(255,255,255,0.08) 40%, transparent 72%)`,
          } as ViewStyle
        }
      />

      <Text
        style={{
          position: 'relative',
          zIndex: 2,
          color: isAccent ? '#FFFFFF' : isSubtle ? '#7EE7C2' : '#EEF8F4',
          fontSize: size === 'lg' ? 14 : 12.5,
          fontFamily: 'Inter_600SemiBold',
          textAlign: 'center',
        }}
      >
        {label}
      </Text>
    </View>
  );

  if (Platform.OS === 'web' && href) {
    const isExternal = /^https?:\/\//i.test(href);
    return (
      <View style={[{ perspective: '700px' } as ViewStyle, style]}>
        {createElement(
          'a',
          {
            href,
            target: newTab ? '_blank' : undefined,
            rel: newTab ? 'noopener noreferrer' : undefined,
            style: {
              textDecoration: 'none',
              display: 'block',
              color: 'inherit',
            },
            onMouseMove: handleMouseMove,
            onMouseEnter: handleMouseEnter,
            onMouseLeave: handleMouseLeave,
            onMouseDown: () => setPressed(true),
            onMouseUp: () => setPressed(false),
            onClick: (e: {
              button?: number;
              metaKey?: boolean;
              ctrlKey?: boolean;
              shiftKey?: boolean;
              altKey?: boolean;
              preventDefault: () => void;
            }) => {
              onPress?.();
              if (newTab || isExternal) return;
              if (e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                router.push(href as Href);
              }
            },
          },
          visualSurface,
        )}
      </View>
    );
  }

  return (
    <View style={[{ perspective: '700px' } as ViewStyle, style]}>
      <Pressable
        onPress={() => {
          onPress?.();
          if (href) {
            if (/^https?:\/\//i.test(href)) {
              void Linking.openURL(href);
            } else {
              router.push(href as Href);
            }
          }
        }}
        onPressIn={() => setPressed(true)}
        onPressOut={() => setPressed(false)}
        {...({
          onMouseMove: handleMouseMove,
          onMouseEnter: handleMouseEnter,
          onMouseLeave: handleMouseLeave,
        } as object)}
      >
        {visualSurface}
      </Pressable>
    </View>
  );
}
