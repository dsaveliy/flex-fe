import { type Href, router } from 'expo-router';
import { createElement, type ReactNode } from 'react';
import { Linking, Platform, Pressable, type StyleProp, type ViewStyle } from 'react-native';

export type SiteLinkProps = {
  href: string;
  newTab?: boolean;
  onPressAfter?: () => void;
  style?: StyleProp<ViewStyle>;
  fullWidth?: boolean;
  children: ReactNode;
};

/**
 * Веб-ссылка с настоящим DOM-тегом `<a href>`:
 * - Обычный левый клик по внутреннему маршруту делает быстрый SPA-переход без перезагрузки;
 * - Нажатие колёсиком мыши (middle-click), Ctrl/Cmd+Click и контекстное меню браузера
 *   нативно открывают страницу в новой вкладке;
 * - При `newTab` открывает ссылку в отдельной вкладке (`target="_blank"`).
 */
export function SiteLink({
  href,
  newTab = false,
  onPressAfter,
  style,
  fullWidth = false,
  children,
}: SiteLinkProps) {
  const isExternal = /^https?:\/\//i.test(href);

  if (Platform.OS === 'web') {
    return createElement(
      'a',
      {
        href,
        target: newTab ? '_blank' : undefined,
        rel: newTab ? 'noopener noreferrer' : undefined,
        style: {
          textDecoration: 'none',
          color: 'inherit',
          display: fullWidth ? 'flex' : 'inline-flex',
          width: fullWidth ? '100%' : undefined,
          alignItems: 'center',
          cursor: 'pointer',
        },
        onClick: (e: {
          button?: number;
          metaKey?: boolean;
          ctrlKey?: boolean;
          shiftKey?: boolean;
          altKey?: boolean;
          preventDefault: () => void;
        }) => {
          onPressAfter?.();
          if (newTab || isExternal) return;
          if (e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
            e.preventDefault();
            router.push(href as Href);
          }
        },
      },
      children,
    );
  }

  return (
    <Pressable
      style={style}
      onPress={() => {
        onPressAfter?.();
        if (isExternal) {
          void Linking.openURL(href);
        } else {
          router.push(href as Href);
        }
      }}
    >
      {children}
    </Pressable>
  );
}
