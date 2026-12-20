import { useTranslation } from 'react-i18next';

import { useTheme } from '@/theme';
import { FlexWordmark } from '@/ui';

/** логотип крипто-раздела: обновлённый росток + плотное «flex» + мятное «crypto» в стиле v2 */
export function CryptoLogo() {
  const { t } = useTranslation();
  const theme = useTheme();

  return (
    <FlexWordmark
      size={32}
      color={theme.colors.textPrimary}
      suffix={t('crypto.logo.section').toLowerCase()}
      suffixColor={theme.isDark ? '#7EE7C2' : '#248C66'}
    />
  );
}

