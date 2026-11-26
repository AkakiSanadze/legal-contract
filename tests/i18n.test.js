import assert from 'node:assert/strict';
import test from 'node:test';
import {
  numberToWords,
  numberToWordsKa,
  numberToWordsEn,
  numberToWordsRu,
  transliterateKaToEn,
  transliterateKaToRu,
  resolveTextForLang,
  formatDate
} from '../js/i18n.js';

test('numberToWordsKa handles 0, decimals (truncated), vigesimal, millions, and billions', () => {
  assert.equal(numberToWordsKa(0), 'ნული');
  assert.equal(numberToWordsKa(12.99), 'თორმეტი');
  assert.equal(numberToWordsKa(20), 'ოცი');
  assert.equal(numberToWordsKa(21), 'ოცდაერთი');
  assert.equal(numberToWordsKa(57), 'ორმოცდაჩვიდმეტი');
  assert.equal(numberToWordsKa(99), 'ოთხმოცდაცხრამეტი');
  assert.equal(numberToWordsKa(1000000), 'ერთი მილიონი');
  assert.equal(numberToWordsKa(2500000), 'ორ მილიონ ხუთას ათასი');
  assert.equal(numberToWordsKa(1000000000), 'ერთი მილიარდი');
  assert.equal(numberToWordsKa(3000000001), 'სამ მილიარდ ერთი');
  assert.equal(numberToWordsKa(''), '');
  assert.equal(numberToWordsKa(NaN), '');
});

test('numberToWordsEn handles 0, decimals, vigesimal, millions, billions, and currency suffix', () => {
  assert.equal(numberToWordsEn(0), 'zero');
  assert.equal(numberToWordsEn(45.8), 'forty-five');
  assert.equal(numberToWordsEn(1234567), 'one million two hundred thirty-four thousand five hundred sixty-seven');
  assert.equal(numberToWordsEn(2000000000), 'two billion');
  assert.equal(numberToWordsEn(1500000042), 'one billion five hundred million forty-two');
  assert.equal(numberToWords(500, 'en', 'USD'), 'five hundred US Dollars');
  assert.equal(numberToWords(500, 'ka', 'EUR'), 'ხუთასი ევრო');
  assert.equal(numberToWords(500, 'ru', 'GEL'), 'пятьсот лари');
});

test('numberToWordsRu handles 0, decimals, feminine thousands, millions, and billions', () => {
  assert.equal(numberToWordsRu(0), 'ноль');
  assert.equal(numberToWordsRu(22.4), 'двадцать два');
  assert.equal(numberToWordsRu(2000), 'две тысячи');
  assert.equal(numberToWordsRu(1000000), 'один миллион');
  assert.equal(numberToWordsRu(2000000), 'два миллиона');
  assert.equal(numberToWordsRu(5000000), 'пять миллионов');
  assert.equal(numberToWordsRu(1000000000), 'один миллиард');
  assert.equal(numberToWordsRu(2000000000), 'два миллиарда');
  assert.equal(numberToWordsRu(5000000000), 'пять миллиардов');
});

test('transliterateKaToEn and transliterateKaToRu convert Georgian script cleanly', () => {
  assert.equal(transliterateKaToEn('თბილისი'), 'Tbilisi');
  assert.equal(transliterateKaToEn('გიორგი ჭავჭავაძე'), 'Giorgi Chavchavadze');
  assert.equal(transliterateKaToEn(''), '');
  assert.equal(transliterateKaToRu('თბილისი'), 'Тбилиси');
  assert.equal(transliterateKaToRu('გიორგი ჯავახიშვილი'), 'Гиорги Джавахишвили');
  assert.equal(transliterateKaToRu(null), '');
});

test('resolveTextForLang resolves bilingual/trilingual slashes, smart dictionary, addresses, and fallback transliteration', () => {
  assert.equal(resolveTextForLang('ბინა / Apartment / Квартира', 'ka'), 'ბინა');
  assert.equal(resolveTextForLang('ბინა / Apartment / Квартира', 'en'), 'Apartment');
  assert.equal(resolveTextForLang('ბინა / Apartment / Квартира', 'ru'), 'Квартира');
  assert.equal(resolveTextForLang('ქ. თბილისი, ჭავჭავაძის გამზ. 10', 'en').startsWith('Tbilisi, '), true);
  assert.equal(resolveTextForLang('ქ. თბილისი, ჭავჭავაძის გამზ. 10', 'ru').startsWith('г. Тбилиси, '), true);
  assert.equal(resolveTextForLang('', 'en'), '');
  assert.equal(resolveTextForLang('-', 'ru'), '-');
});

test('formatDate formats valid ISO/DMY dates and rejects invalid calendar rollovers', () => {
  assert.equal(formatDate('2026-05-01', 'ka'), '1 მაისი, 2026 წ.');
  assert.equal(formatDate('2026-05-01', 'en'), 'May 1, 2026');
  assert.equal(formatDate('2026-05-01', 'ru'), '1 мая 2026 г.');
  assert.equal(formatDate('01.05.2026', 'en'), 'May 1, 2026');
  assert.equal(formatDate('2026-02-31', 'en'), '');
  assert.equal(formatDate('2026-04-31', 'ka'), '');
  assert.equal(formatDate('31.02.2026', 'ru'), '');
  assert.equal(formatDate('not-a-date', 'en'), '');
  assert.equal(formatDate('', 'ka'), '');
});
