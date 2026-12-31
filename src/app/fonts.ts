import localFont from 'next/font/local';

// LINE Seed Sans TH, SIL Open Font License 1.1 (see ./fonts/LICENSE.txt)
export const lineSeed = localFont({
  src: [
    { path: './fonts/LINESeedSansTH-Regular.woff2', weight: '400' },
    { path: './fonts/LINESeedSansTH-Bold.woff2', weight: '700' },
    { path: './fonts/LINESeedSansTH-ExtraBold.woff2', weight: '800' },
  ],
  variable: '--font-line-seed',
  display: 'swap',
});
