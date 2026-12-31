import Link from 'next/link';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';

export function Footer() {
  return (
    <footer className="bg-ink text-slate-400">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-2.5 font-extrabold text-white">
            <span className="logo-mark grid h-9 w-9 place-items-center rounded-full text-sm text-ink">M</span>
            {profile.handle}
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            เว็บนี้เป็น static site ทำด้วย Next.js ทุกครั้งที่ merge เข้า main ระบบจะออก Release และ deploy ขึ้น GitHub Pages ให้เอง
          </p>
        </div>
        <div>
          <p className="text-sm font-bold text-white">ผลงาน</p>
          <ul className="mt-3 space-y-2 text-sm">
            {projects.map((p) => (
              <li key={p.slug}>
                <Link href={`/projects/${p.slug}/`} className="transition hover:text-gold">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold text-white">ช่องทางอื่น</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href={profile.links.linkedin} className="transition hover:text-gold">LinkedIn</a></li>
            <li><a href={profile.links.github} className="transition hover:text-gold">GitHub</a></li>
            <li><a href={`${profile.links.github}/portfolio`} className="transition hover:text-gold">ซอร์สโค้ดเว็บนี้</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-1 py-5 text-xs sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.handle} ({profile.fullName})</p>
          <p>เวอร์ชัน {process.env.NEXT_PUBLIC_APP_VERSION ?? 'dev'}</p>
        </div>
      </div>
    </footer>
  );
}
