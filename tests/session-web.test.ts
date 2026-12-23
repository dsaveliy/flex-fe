/**
 * отчёт 7-5, F-02: на web с настоящим сервером refresh живёт только в HttpOnly-cookie.
 * проверяем, что клиент просит cookie при входе, обновляет сессию без refresh в теле
 * и ничего токенного не кладёт в хранилище (на web это localStorage)
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';

const stored = new Map<string, string>();
const api = { login: vi.fn(), refresh: vi.fn(), logout: vi.fn() };

vi.mock('react-native', () => ({ Platform: { OS: 'web' }, AppState: { addEventListener: () => ({ remove() {} }) } }));
vi.mock('@/api/config', () => ({ USE_MOCK_API: false, API_BASE_URL: '/api/v1' }));
vi.mock('@/api/services', () => ({ baseApi: api }));
vi.mock('@/auth/deviceId', () => ({ getDeviceId: async () => 'web-device-0001' }));
vi.mock('@/auth/secureStorage', () => ({
  SECURE_KEYS: { refreshToken: 'flex.auth.refresh', deviceId: 'flex.auth.device-id' },
  secureStorage: {
    get: async (key: string) => stored.get(key) ?? null,
    set: async (key: string, value: string) => void stored.set(key, value),
    remove: async (key: string) => void stored.delete(key),
  },
}));

const b64 = (value: object) => Buffer.from(JSON.stringify(value)).toString('base64url');
const access = (exp: number) => `${b64({ alg: 'HS256' })}.${b64({ sub: 'u1', sid: 's1', role: 'pro', exp })}.sig`;

const { bootstrapSession, refreshSession, signInWithPassword } = await import('@/auth/sessionActions');
const { sessionStore } = await import('@/auth/session');
const { ApiError } = await import('@/api/client');

describe('web-сессия: refresh только в HttpOnly-cookie', () => {
  beforeEach(() => {
    stored.clear();
    vi.clearAllMocks();
  });

  it('вход просит cookie и не сохраняет refresh', async () => {
    stored.set('flex.auth.refresh', 'old-token-from-previous-version');
    api.login.mockResolvedValue({ accessToken: access(4_000_000_000), refreshToken: null });
    await signInWithPassword('pro@flex.by', 'TestOnly-Passw0rd');
    expect(api.login).toHaveBeenCalledWith(expect.objectContaining({ refreshCookie: true, deviceId: 'web-device-0001' }));
    expect(stored.has('flex.auth.refresh')).toBe(false);
    expect(sessionStore.get().status).toBe('signedIn');
  });

  it('обновление идёт без refresh в теле — сервер берёт его из cookie', async () => {
    api.refresh.mockResolvedValue({ accessToken: access(4_000_000_000), refreshToken: null });
    await refreshSession();
    expect(api.refresh).toHaveBeenCalledWith({ deviceId: 'web-device-0001' });
    expect([...stored.values()].some((value) => value.includes('.'))).toBe(false);
  });

  it('холодный старт без cookie — экран входа без «сессия истекла»', async () => {
    api.refresh.mockRejectedValue(new ApiError({ status: 401, code: 'TOKEN_INVALID', message: 'no cookie' }));
    await bootstrapSession();
    expect(sessionStore.get()).toMatchObject({ status: 'signedOut', accessToken: null });
    expect(sessionStore.get().signOutReason ?? null).toBeNull();
  });
});
