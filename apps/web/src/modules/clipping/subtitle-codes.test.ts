import { expect, test } from 'vitest';
import { captions } from './segments.ts';

const one = (line: string) => captions(`1\n00:00:01,000 --> 00:00:02,000\n${line}\n`)[0]!.text;

test('drops SubRip position and style codes', () => {
  expect(one('{\\an8}Up here')).toBe('Up here');
  expect(one('{\\i1}Slanted{\\i0} words')).toBe('Slanted words');
});

test('keeps braces that are part of the words', () => {
  expect(one('Use {name} here')).toBe('Use {name} here');
});

test('decodes WebVTT and common HTML character codes once', () => {
  expect(one('One&nbsp;two &quot;three&quot; it&#39;s &#x2014; &amp; &lt;b&gt;')).toBe('One two "three" it\'s — & <b>');
  expect(one('&lrm;left&rlm;')).toBe('\u200eleft\u200f');
  expect(one('&amp;nbsp; &unknown;')).toBe('&nbsp; &unknown;');
});
