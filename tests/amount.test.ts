import { describe, expect, it, vi } from 'vitest';

// money.ts берёт локаль из i18n, а i18n тянет expo-localization — в тесте он не нужен
vi.mock('@/i18n', () => ({ getIntlLocale: () => 'ru-RU' }));

const { parseAmount, sanitizeAmount } = await import('@/features/operations/amount');

describe('ввод суммы перевода', () => {
  it('переводит текст в минорные единицы', () => {
    expect(parseAmount('12,5', 2)).toBe(1250);
    expect(parseAmount('1 000.01', 2)).toBe(100001);
    expect(parseAmount('0.00012345', 8)).toBe(12345);
  });

  it('отклоняет ноль, отрицательные и не числа', () => {
    for (const text of ['0', '0,00', '-5', 'abc', '1,2,3', '', '1e5']) expect(parseAmount(text, 2)).toBeNull();
  });

  it('лишние знаки после запятой отбрасываются', () => {
    expect(parseAmount('1,239', 2)).toBe(123);
  });

  it('поле ввода пропускает только цифры и один разделитель', () => {
    expect(sanitizeAmount('12.3456', 2)).toBe('12,34');
    expect(sanitizeAmount('1a2b,3', 2)).toBe('12,3');
    expect(sanitizeAmount('15,5', 0)).toBe('15');
  });
});
