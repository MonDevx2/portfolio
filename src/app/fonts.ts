import localFont from 'next/font/local';

// All fonts are under the SIL Open Font License 1.1 (see the LICENSE files in ./fonts).

export const lineSeed = localFont({
  src: [
    { path: './fonts/LINESeedSansTH-Regular.woff2', weight: '400' },
    { path: './fonts/LINESeedSansTH-Bold.woff2', weight: '700' },
    { path: './fonts/LINESeedSansTH-ExtraBold.woff2', weight: '800' },
  ],
  variable: '--font-line-seed',
  display: 'swap',
});

// Display face. Thai and Latin ship as separate subsets, so the Thai one must
// not add a fallback of its own or Latin text would never reach the second file.
export const chonburiThai = localFont({
  src: './fonts/Chonburi-thai.woff2',
  weight: '400',
  variable: '--font-chonburi-thai',
  display: 'swap',
  adjustFontFallback: false,
});

export const chonburiLatin = localFont({
  src: './fonts/Chonburi-latin.woff2',
  weight: '400',
  variable: '--font-chonburi-latin',
  display: 'swap',
  adjustFontFallback: false,
});

// Printed figures: dates, balances, serial numbers.
export const courierPrime = localFont({
  src: [
    { path: './fonts/CourierPrime-400.woff2', weight: '400' },
    { path: './fonts/CourierPrime-700.woff2', weight: '700' },
  ],
  variable: '--font-courier-prime',
  display: 'swap',
  adjustFontFallback: false,
});
