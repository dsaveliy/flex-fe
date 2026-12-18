import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { useTheme } from '@/theme';
import { Chip, Text } from '@/ui';

import { changeLanguage, getCurrentLanguage, SUPPORTED_LANGUAGES } from './index';

const names = { ru: 'Русский', be: 'Беларуская', en: 'English' };

export function LanguagePicker({ hideLabel = false }: { hideLabel?: boolean } = {}) {
  const { t } = useTranslation();
  const theme = useTheme();
  return (
    <View style={{ gap: theme.spacing.sm, paddingVertical: theme.spacing.sm }}>
      {!hideLabel && <Text variant="bodyStrong">{t('account.rows.language')}</Text>}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm }}>
        {SUPPORTED_LANGUAGES.map(code => (
          <Chip key={code} label={names[code]} selected={getCurrentLanguage() === code}
            onPress={() => void changeLanguage(code)} />
        ))}
      </View>
    </View>
  );
}
