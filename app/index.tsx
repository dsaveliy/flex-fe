import { Redirect } from 'expo-router';
import { Platform } from 'react-native';

import { useSession } from '@/auth';
import { HomeSiteScreen } from '@/features/site/HomeSiteScreen';
import { isBankSubdomain } from '@/features/site/webOrigin';

/**
 * На основном веб-домене (`flexbank.online`) `/` открывает публичный motion-сайт Flex.
 * На выделенном поддомене интернет-банкинга (`app.flexbank.online`) и на iOS/Android
 * `/` сразу перенаправляет в кабинет (`/home`) или на вход (`/login`).
 */
export default function IndexRoute() {
  const { status } = useSession();

  if (Platform.OS !== 'web' || isBankSubdomain()) {
    return <Redirect href={status === 'signedIn' ? '/home' : '/login'} />;
  }

  return <HomeSiteScreen />;
}
