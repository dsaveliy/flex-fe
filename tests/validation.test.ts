import { describe, expect, it } from 'vitest';

import {
  PASSWORD_MIN_LENGTH,
  isValidEmail,
  isValidPhone,
  normalizeIdentifier,
  normalizePhone,
  validateRegistration,
} from '@/auth/validation';

describe('валидация полей входа и регистрации', () => {
  it('телефон приводится к +375XXXXXXXXX', () => {
    expect(normalizePhone('+375 (29) 111-22-33')).toBe('+375291112233');
    expect(normalizePhone('   ')).toBe('');
  });

  it('принимается только белорусский номер из 12 цифр', () => {
    expect(isValidPhone('+375 29 111 22 33')).toBe(true);
    expect(isValidPhone('+7 999 111 22 33')).toBe(false);
    expect(isValidPhone('+375 29 111 22')).toBe(false);
  });

  it('email проверяется без учёта регистра и пробелов', () => {
    expect(isValidEmail('  Pro@Flex.BY ')).toBe(true);
    expect(isValidEmail('pro@flex')).toBe(false);
    expect(isValidEmail('pro flex@flex.by')).toBe(false);
  });

  it('логин — email или телефон', () => {
    expect(normalizeIdentifier(' Pro@Flex.by')).toBe('pro@flex.by');
    expect(normalizeIdentifier('8 (029) 111-22-33')).toBe('+80291112233');
  });

  it('форма регистрации возвращает ключи i18n для каждой ошибки', () => {
    expect(validateRegistration({ phone: '123', email: 'x', password: 'short', confirm: 'other' })).toEqual({
      phone: 'auth.errors.phoneFormat',
      email: 'auth.errors.emailFormat',
      password: 'auth.errors.passwordShort',
      confirm: 'auth.errors.passwordMismatch',
    });
    const password = 'a'.repeat(PASSWORD_MIN_LENGTH);
    expect(validateRegistration({ phone: '+375291112233', email: 'a@b.by', password, confirm: password })).toEqual({});
  });
});
