import { useIsFocused } from 'expo-router';
import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

import type { CryptoAccessStatus } from '@/api/types';
import { useCryptoLogin, useCryptoSession } from '@/auth';
import { useTheme } from '@/theme';
import { GlassButton, GlassCard, Text } from '@/ui';

import { authErrorMessage, formatWait } from './authErrors';
import { GateMessage } from './GateMessage';
import { useCountdown } from './useCountdown';

export function CryptoUnlock({ status }: { status: CryptoAccessStatus }) {
  const { t } = useTranslation();
  const theme = useTheme();
  const focused = useIsFocused();
  const { lockReason } = useCryptoSession();
  const attempted = useRef(false);
  const { mutate, isPending, error } = useCryptoLogin();
  const wait = useCountdown(status.lockedUntil ? Date.parse(status.lockedUntil) : null);
  const prompt = status.biometricEnabled ? t('auth.crypto.biometricPrompt') : undefined;

  useEffect(() => {
    if (!focused || attempted.current || lockReason === 'manual' || status.blocked || wait > 0) return;
    attempted.current = true;
    mutate(prompt);
  }, [focused, lockReason, mutate, prompt, status.blocked, wait]);

  if (status.blocked || wait > 0) {
    return <GateMessage icon="lock"
      title={t(status.blocked ? 'auth.crypto.blockedTitle' : 'auth.crypto.lockedTitle')}
      text={status.blocked ? t('auth.crypto.blockedText') : t('auth.crypto.lockedUntil', { time: formatWait(wait) })} />;
  }
  if (isPending || (!error && lockReason !== 'manual')) return <Text>{t('common.loading')}</Text>;
  return <GlassCard contentStyle={{ gap: theme.spacing.md }}>
    {error && <Text color="negative">{authErrorMessage(error, t)}</Text>}
    <GlassButton label={t('auth.crypto.open')} onPress={() => mutate(prompt)} />
  </GlassCard>;
}
