import type { Metadata, Viewport } from 'next';
import { chonburiLatin, chonburiThai, courierPrime, lineSeed } from './fonts';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { profile } from '@/data/profile';
import './globals.css';

export const metadata: Metadata = {
  title: { default: `${profile.handle} · ${profile.role}`, template: `%s · ${profile.handle}` },
  description: `รวมผลงานของ ${profile.handle}: ระบบโรงแรม แพลตฟอร์มอสังหาริมทรัพย์ แอปมือถือ และพจนานุกรมออฟไลน์`,
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/favicon.svg` },
};

export const viewport: Viewport = { themeColor: '#e3eee7' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={[lineSeed, chonburiThai, chonburiLatin, courierPrime].map((f) => f.variable).join(' ')}>
      <body className="font-sans">
        <noscript>
          <style>{'.reveal{opacity:1!important;transform:none!important}.reveal>*{clip-path:none!important}'}</style>
        </noscript>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2">
          ข้ามไปที่เนื้อหา
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
