import { View } from 'react-native';

import type { SectionSwitchProps } from './SectionSwitch';

/**
 * В обновлённой веб-версии навигация всегда доступна напрямую:
 * на десктопе через левый сайдбар, на мобильном вебе — через компактный
 * объёмный нижний док. Выпадающее меню из заголовка больше не требуется.
 */
export function SectionSwitch({ children, style }: SectionSwitchProps) {
  return <View style={style}>{children}</View>;
}

export function SectionChevron() {
  return null;
}
