import { Redirect } from 'expo-router';
import { Platform } from 'react-native';

import { useSession } from '@/auth';
import { HomeSiteScreen } from '@/features/site/HomeSiteScreen';

/**
 * На вебе `/` открывает публичный motion-сайт Flex Bank.
 * На iOS и Android `/` сразу перенаправляет в приложение (`/home` или `/login`).
 */
export default function IndexRoute() {
  const { status } = useSession();

  if (Platform.OS !== 'web') {
    return <Redirect href={status === 'signedIn' ? '/home' : '/login'} />;
  }

  return <HomeSiteScreen />;
}
