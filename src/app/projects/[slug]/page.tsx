import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProject, projects } from '@/data/projects';
import { Gallery } from '@/components/Gallery';
import { asset } from '@/components/asset';

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? { title: project.name, description: project.tagline } : {};
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const related = (project.related ?? []).map(getProject).filter((p) => p !== undefined);

  return (
    <article>
      <header className="bg-ink text-white">
        <div className="container-page py-14 sm:py-20">
          <Link href="/#projects" className="text-sm text-slate-400 hover:text-white">← กลับไปหน้าผลงาน</Link>
          <p className="mt-6 font-bold text-gold">{project.category}</p>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-5xl">{project.name}</h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-300">{project.tagline}</p>
          <dl className="mt-8 grid max-w-3xl grid-cols-2 gap-4 text-sm sm:grid-cols-4">
            {[
              ['แพลตฟอร์ม', project.platforms.join(', ')],
              ['ปี', project.year],
              ['เวอร์ชัน', project.version],
              ['ภาพหน้าจอ', `${project.shots.length} ภาพ`],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl border border-white/10 bg-white/5 p-3">
                <dt className="text-slate-400">{k}</dt>
                <dd className="mt-1 font-bold">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={project.repo} className="btn-gold">ดูซอร์สโค้ดบน GitHub</a>
            <a href={asset(project.pdf)} className="btn-ghost">เอกสาร PDF</a>
          </div>
        </div>
      </header>

      <div className="container-page grid gap-12 py-16 lg:grid-cols-[2fr_1fr]">
        <section>
          <h2 className="section-title">ภาพรวม</h2>
          {project.summary.map((p) => (
            <p key={p} className="mt-4 leading-relaxed text-slate-700">{p}</p>
          ))}
          <p className="mt-4 rounded-xl border-l-4 border-gold-dark bg-white p-4 text-slate-700">
            <span className="font-bold text-ink">งานที่ทำ: </span>
            {project.role}
          </p>
        </section>
        <aside>
          <h2 className="section-title">เทคโนโลยี</h2>
          <dl className="mt-4 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {project.stack.map((s) => (
              <div key={s.layer} className="p-4">
                <dt className="text-sm font-bold text-gold-dark">{s.layer}</dt>
                <dd className="mt-1 text-sm text-slate-700">{s.items}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <section className="border-y border-slate-200 bg-white py-16">
        <div className="container-page">
          <h2 className="section-title">ฟีเจอร์หลัก</h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {project.highlights.map((h, i) => (
              <li key={h.title} className="rounded-2xl border border-slate-200 p-5">
                <span className="text-sm font-extrabold text-gold-dark">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-1 font-extrabold text-ink">{h.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{h.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page py-16">
        <h2 className="section-title">ภาพหน้าจอ</h2>
        <p className="mt-2 text-slate-600">กดที่ภาพเพื่อดูขนาดเต็ม ใช้ปุ่มลูกศรเพื่อเลื่อนภาพ</p>
        <div className="mt-8">
          <Gallery shots={project.shots} kind={project.shotKind} />
        </div>
      </section>

      <nav aria-label="โปรเจคอื่น" className="container-page grid gap-4 pb-20 sm:grid-cols-2">
        {related.map((r) => (
          <Link key={r.slug} href={`/projects/${r.slug}/`} className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-ink">
            <span className="text-sm text-slate-500">โปรเจคที่เกี่ยวข้อง</span>
            <span className="mt-1 block font-extrabold text-ink">{r.name}</span>
          </Link>
        ))}
        <Link href={`/projects/${next.slug}/`} className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-ink sm:col-start-2 sm:text-right">
          <span className="text-sm text-slate-500">โปรเจคถัดไป →</span>
          <span className="mt-1 block font-extrabold text-ink">{next.name}</span>
        </Link>
      </nav>
    </article>
  );
}
