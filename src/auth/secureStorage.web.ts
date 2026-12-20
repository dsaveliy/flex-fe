/**
 * web-вариант: Keychain нет, поэтому localStorage — только для несекретных значений
 * (id устройства, язык, флаги подсказок). токенов здесь нет: с настоящим сервером refresh
 * лежит в HttpOnly-cookie, которую ставит сервер (`sessionActions.ts`), access — только в памяти.
 * биометрии на web нет.
 */
export const SECURE_KEYS = {
  refreshToken: 'flex.auth.refresh',
  deviceId: 'flex.auth.device-id',
  biometricCredential: 'flex.crypto.bio-credential',
  biometricEnabled: 'flex.crypto.bio-enabled',
} as const;

function storage(): Storage | null {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}

export const secureStorage = {
  get: async (key: string) => storage()?.getItem(key) ?? null,
  set: async (key: string, value: string) => storage()?.setItem(key, value),
  remove: async (key: string) => storage()?.removeItem(key),
  canUseBiometric: () => false,
  setBiometric: async (_key: string, _value: string) => {},
  getBiometric: async (_key: string, _prompt: string): Promise<string | null> => null,
};
