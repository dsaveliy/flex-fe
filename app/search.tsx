import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { SearchPage } from '@/features/search/SearchPage';

export default function SearchRoute() {
  const { t } = useTranslation();
  return <><Stack.Screen options={{ headerShown: true, title: t('search.title') }} /><SearchPage /></>;
}
