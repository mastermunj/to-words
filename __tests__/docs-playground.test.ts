import { describe, expect, test } from 'vitest';
import {
  defaultMoney,
  differences,
  literal,
  parseMoney,
  parseDecimalStyle,
  presets,
} from '../docs/.vitepress/components/playground';
import options from '../docs/.vitepress/data/options.data';
import { SUPPORTED_LOCALES } from '../src/locale-manifest';

describe('interactive documentation', () => {
  test.each(presets)('preset %s opens a supported locale and mode', (_, query) => {
    const params = new URLSearchParams(query);
    expect(SUPPORTED_LOCALES).toContain(params.get('locale'));
    expect(['words', 'currency', 'ordinal']).toContain(params.get('mode'));
    expect(params.get('value')).toBeTruthy();
    expect([null, ...SUPPORTED_LOCALES]).toContain(params.get('compare'));
  });

  test('every API example demonstrates an observable change', () => {
    for (const item of options.load()) {
      expect(item.after).not.toEqual(item.before);
      const query = new URLSearchParams(item.query);
      expect(query.get('locale')).toEqual(item.locale);
      expect(query.get('value')).toEqual(item.amount);
    }
  });

  test('custom currencies survive URL encoding including script delimiters and non-ASCII names', () => {
    const money = { ...defaultMoney(), name: "L'été & ₹ </script>" };
    const query = new URLSearchParams({ currencyOptions: JSON.stringify(money) });
    const restored = parseMoney(new URLSearchParams(query.toString()).get('currencyOptions'));
    expect(restored).toEqual(money);
    const code = literal(restored);
    expect(code).not.toContain('</script>');
    expect(JSON.parse(code)).toEqual(money);
  });

  test('invalid or incomplete editor settings fall back to locale defaults', () => {
    for (const invalid of [
      null,
      '{',
      '{}',
      JSON.stringify({ ...defaultMoney(), precision: -1 }),
      JSON.stringify({ ...defaultMoney(), fractionalUnit: null }),
    ]) {
      expect(parseMoney(invalid)).toBeUndefined();
    }
  });

  test('comparison highlights changed words and preserves the original text', () => {
    const text = 'One Pound And One Penny';
    const parts = differences(text, 'One Dollar And One Cent');
    expect(parts.map((part) => part.text).join('')).toEqual(text);
    expect(parts.filter((part) => part.changed).map((part) => part.text)).toEqual(['Pound', 'Penny']);
  });
});

test('playground links distinguish grouped digits from the locale default', () => {
  expect(parseDecimalStyle(null)).toBeUndefined();
  expect(parseDecimalStyle('unknown')).toBeUndefined();
  for (const style of ['digit', 'digit-by-digit', 'fraction']) {
    expect(parseDecimalStyle(style)).toBe(style);
  }
});
