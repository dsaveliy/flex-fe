import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Platform } from 'react-native';
import { SearchPage } from '@/features/search/SearchPage';

export default function SearchRoute() {
  const { t } = useTranslation();
  return <><Stack.Screen options={{ headerShown: Platform.OS !== 'web', title: t('search.title') }} /><SearchPage /></>;
}
