import { describe, expect, it } from 'vitest';

import { base64UrlDecode, base64UrlEncode, decodeJws, expiresInMs, isExpired } from '@/auth/jws';

const encode = (value: object) => base64UrlEncode(JSON.stringify(value));

describe('разбор JWT на клиенте (только чтение, подпись проверяет сервер)', () => {
  it('base64url туда и обратно', () => {
    for (const text of ['', 'a', 'ab', 'abc', '{"sub":"u1","exp":1}']) {
      expect(base64UrlDecode(base64UrlEncode(text))).toBe(text);
    }
  });

  it('читает заголовок и claims', () => {
    const token = `${encode({ alg: 'HS256', kid: 'l1' })}.${encode({ sub: 'user-1', role: 'pro', exp: 2_000_000_000 })}.sig`;
    const decoded = decodeJws<{ sub: string; role: string; exp: number }>(token);
    expect(decoded?.payload).toMatchObject({ sub: 'user-1', role: 'pro' });
  });

  it('испорченный токен — null, без исключения', () => {
    for (const token of ['', 'abc', 'a.b', '###.###.###']) expect(decodeJws(token)).toBeNull();
  });

  it('срок жизни с запасом', () => {
    const now = 1_000_000;
    const claims = { exp: (now + 20_000) / 1000 };
    expect(expiresInMs(claims, now)).toBe(20_000);
    expect(isExpired(claims, 0, now)).toBe(false);
    expect(isExpired(claims, 30_000, now)).toBe(true);
  });
});
