import Link from 'next/link';
import { profile } from '@/data/profile';

const nav: { href: string; label: string; wide?: boolean }[] = [
  { href: '/#projects', label: 'ผลงาน' },
  { href: '/#experience', label: 'ประสบการณ์' },
  { href: '/#skills', label: 'ทักษะ', wide: true },
  { href: '/#contact', label: 'ติดต่อ' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-extrabold text-white">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gold text-ink">M</span>
          {profile.handle}
        </Link>
        <nav aria-label="เมนูหลัก" className="flex items-center gap-1 sm:gap-2">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className={`${item.wide ? 'hidden sm:inline-block' : ''} whitespace-nowrap rounded-full px-2 py-1.5 text-sm sm:px-3 text-slate-300 transition hover:bg-white/10 hover:text-white`}>
              {item.label}
            </Link>
          ))}
          <a href={profile.links.github} className="ml-1 hidden rounded-full border border-white/20 px-3 py-1.5 text-sm text-white transition hover:bg-white/10 sm:inline-block">
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}
