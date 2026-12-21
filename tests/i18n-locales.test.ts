import { describe, expect, it } from 'vitest';

import be from '@/i18n/locales/be.json';
import en from '@/i18n/locales/en.json';
import ru from '@/i18n/locales/ru.json';

type Tree = { [key: string]: string | Tree };

/** все ключи словаря в виде `auth.errors.phoneFormat` */
function keys(tree: Tree, prefix = ''): string[] {
  return Object.entries(tree).flatMap(([key, value]) =>
    typeof value === 'string' ? [prefix + key] : keys(value, `${prefix}${key}.`),
  );
}

function leaf(tree: Tree, path: string): string {
  return path.split('.').reduce<string | Tree>((node, key) => (node as Tree)[key], tree) as string;
}

/** {{count}}, {{name}} — переменные подстановки */
const placeholders = (text: string) => [...text.matchAll(/{{\s*(\w+)\s*}}/g)].map((m) => m[1]).sort();

const locales = { ru, be, en } as unknown as Record<string, Tree>;
const reference = keys(locales.ru);

describe('мультиязычность: словари ru, be, en', () => {
  it.each(['be', 'en'])('в %s те же ключи, что в ru', (language) => {
    const own = new Set(keys(locales[language]));
    expect(reference.filter((key) => !own.has(key))).toEqual([]);
    expect([...own].filter((key) => !reference.includes(key))).toEqual([]);
  });

  it.each(['ru', 'be', 'en'])('в %s нет пустых строк', (language) => {
    expect(keys(locales[language]).filter((key) => !leaf(locales[language], key).trim())).toEqual([]);
  });

  it.each(['be', 'en'])('в %s те же переменные подстановки, что в ru', (language) => {
    const broken = reference.filter(
      (key) =>
        !/_(one|few|many|other|zero|two)$/.test(key) &&
        placeholders(leaf(locales.ru, key)).join() !== placeholders(leaf(locales[language], key)).join(),
    );
    expect(broken).toEqual([]);
  });
});
