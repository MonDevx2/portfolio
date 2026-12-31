import { profile } from '@/data/profile';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="container-page flex flex-col gap-2 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {profile.handle} · สร้างด้วย Next.js และ deploy บน GitHub Pages</p>
        <p>
          เวอร์ชัน {process.env.NEXT_PUBLIC_APP_VERSION ?? 'dev'} ·{' '}
          <a className="underline hover:text-ink" href={`${profile.links.github}/portfolio`}>
            ซอร์สโค้ด
          </a>
        </p>
      </div>
    </footer>
  );
}
