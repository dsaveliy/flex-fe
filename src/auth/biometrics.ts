import * as LocalAuthentication from 'expo-local-authentication';
import { Platform } from 'react-native';

import { SECURE_KEYS, secureStorage } from './secureStorage';

export type BiometryKind = 'faceId' | 'touchId' | 'biometrics';

/** какая биометрия доступна и настроена; `null` — нет (или web) */
export async function getBiometryKind(): Promise<BiometryKind | null> {
  if (Platform.OS === 'web') return null;
  try {
    const [hardware, enrolled] = await Promise.all([
      LocalAuthentication.hasHardwareAsync(),
      LocalAuthentication.isEnrolledAsync(),
    ]);
    if (!hardware || !enrolled || !secureStorage.canUseBiometric()) return null;
    const types = await LocalAuthentication.supportedAuthenticationTypesAsync();
    if (Platform.OS !== 'ios') return 'biometrics';
    if (types.includes(LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION)) return 'faceId';
    if (types.includes(LocalAuthentication.AuthenticationType.FINGERPRINT)) return 'touchId';
    return 'biometrics';
  } catch {
    return null;
  }
}

/**
 * секрет устройства для входа в Crypto по биометрии. сервер выдаёт его при
 * включении Face ID, а Keychain отдаёт только после успешного Face ID.
 * в проде — подпись challenge ключом из Secure Enclave (docs/auth.md)
 */
export async function saveBiometricCredential(userId: string, credential: string): Promise<void> {
  await secureStorage.setBiometric(SECURE_KEYS.biometricCredential + '.' + userId, credential);
  await secureStorage.set(SECURE_KEYS.biometricEnabled + '.' + userId, '1');
}

export async function readBiometricCredential(userId: string, prompt: string): Promise<string | null> {
  const scoped = await secureStorage.get(SECURE_KEYS.biometricEnabled + '.' + userId);
  // У ранних установок секрет записан под общим ключом устройства.
  const key = scoped ? SECURE_KEYS.biometricCredential + '.' + userId : SECURE_KEYS.biometricCredential;
  return secureStorage.getBiometric(key, prompt);
}

export async function clearBiometricCredential(userId: string): Promise<void> {
  await secureStorage.remove(SECURE_KEYS.biometricCredential + '.' + userId);
  await secureStorage.remove(SECURE_KEYS.biometricEnabled + '.' + userId);
}
