import { router, useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Platform, type TextInput, View } from 'react-native';

import { isApiError } from '@/api';
import { useLogin, useSession } from '@/auth';
import { useTheme } from '@/theme';
import { GlassButton, TextField } from '@/ui';

import { AuthLink, AuthNotice, AuthScreen } from './AuthScreen';
import { authErrorMessage } from './authErrors';
import { setPendingCredentials } from './pendingCredentials';

/**
 * Уровень 1: телефон или email + пароль. после успеха `Stack.Protected` в
 * корневом layout сам переводит на вкладки
 */
export function LoginForm() {
  const { t } = useTranslation();
  const theme = useTheme();
  const params = useLocalSearchParams<{ registered?: string }>();
  const { signOutReason } = useSession();
  const login = useLogin();
  const passwordRef = useRef<TextInput>(null);
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const submit = () => {
    if (!identifier.trim() || !password) {
      setError(t('auth.errors.required'));
      return;
    }
    setError(null);
    login.mutate(
      { identifier, password },
      {
        onSuccess: () => {
          if (Platform.OS === 'web') {
            router.replace('/home');
          }
        },
        onError: (failure) => {
          if (isApiError(failure, 'CONTACT_NOT_VERIFIED')) {
            const channels = failure.details?.channels;
            const verificationId = String(failure.details?.verificationId ?? '');
            setPendingCredentials(verificationId, { identifier, password });
            router.push({
              pathname: '/verify',
              params: {
                verificationId,
                channels: Array.isArray(channels) ? channels.join(',') : 'phone,email',
                emailLink: failure.details?.emailLink === true ? '1' : '0',
              },
            });
            return;
          }
          setError(authErrorMessage(failure, t));
        },
      },
    );
  };

  const notice = params.registered
    ? { text: t('auth.login.registered'), tone: 'info' as const }
    : signOutReason === 'revoked' || signOutReason === 'expired'
      ? { text: t(`auth.reason.${signOutReason}`), tone: 'warning' as const }
      : null;

  return (
    <AuthScreen
      title={t('auth.login.title')}
      subtitle={t('auth.login.subtitle')}
      footer={
        <AuthLink
          question={t('auth.login.noAccount')}
          action={t('auth.login.register')}
          onPress={() => router.push('/register')}
        />
      }
    >
      {notice ? <AuthNotice text={notice.text} tone={notice.tone} /> : null}

      <View style={{ gap: theme.spacing.lg }}>
        <TextField
          label={t('auth.login.identifier')}
          placeholder={t('auth.login.identifierPlaceholder')}
          value={identifier}
          onChangeText={setIdentifier}
          icon="user"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="username"
          textContentType="username"
          keyboardType="email-address"
          returnKeyType="next"
          onSubmitEditing={() => passwordRef.current?.focus()}
        />
        <TextField
          ref={passwordRef}
          label={t('auth.login.password')}
          placeholder={t('auth.login.passwordPlaceholder')}
          value={password}
          onChangeText={setPassword}
          icon="lock"
          secureTextEntry
          autoComplete="current-password"
          textContentType="password"
          returnKeyType="go"
          onSubmitEditing={submit}
          error={error}
        />
      </View>

      <GlassButton
        accent
        label={login.isPending ? t('auth.login.submitting') : t('auth.login.submit')}
        onPress={login.isPending ? undefined : submit}
        size={theme.sizes.touchTarget + theme.spacing.xs}
        style={{ alignSelf: 'stretch' }}
      />
    </AuthScreen>
  );
}
