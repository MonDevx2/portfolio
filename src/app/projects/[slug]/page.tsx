import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProject, projects } from '@/data/projects';
import { Gallery } from '@/components/Gallery';
import { asset } from '@/components/asset';
import { Microprint } from '@/components/Microprint';
import { Rosette } from '@/components/Rosette';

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
  const following = [...projects.slice(index + 1), ...projects.slice(0, index)];
  const next = following.find((p) => !project.related?.includes(p.slug)) ?? following[0];
  const others = [
    ...(project.related ?? []).map(getProject).filter((p) => p !== undefined).map((p) => ({ label: 'โปรเจคที่ทำคู่กัน', project: p })),
    { label: 'โปรเจคถัดไป', project: next },
  ];
  const mobile = project.shotKind === 'mobile';

  return (
    <article style={{ '--note': project.accent } as React.CSSProperties}>
      <header className="relative isolate overflow-hidden pt-28 sm:pt-32">
        <div className="container-page grid gap-12 pb-16 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <Link href="/#projects" className="-ml-2 inline-block p-2 text-muted underline-offset-4 hover:text-ink hover:underline">
              กลับไปหน้าผลงาน
            </Link>
            <h1 className="display mt-4 text-4xl sm:text-6xl">{project.name}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{project.tagline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={project.repo} className="btn-solid">ดูซอร์สโค้ดบน GitHub</a>
              <a href={asset(project.pdf)} className="btn-line">เอกสาร PDF</a>
            </div>
          </div>

          <div className="relative">
            <Rosette seed={project.slug} spin colors={[project.accent, project.accent, project.accent]} className="absolute left-1/2 top-1/2 -z-10 w-[125%] -translate-x-1/2 -translate-y-1/2 opacity-70" />
            {mobile ? (
              <div className="flex items-start justify-center gap-4">
                {project.shots.slice(0, 3).map((s, i) => (
                  <img key={s.src} src={asset(s.src)} alt="" className={`w-[30%] rounded-2xl shadow-shot ${i === 1 ? '' : 'mt-10'}`} />
                ))}
              </div>
            ) : (
              <img src={asset(project.shots[0].src)} alt="" className="w-full rounded-lg shadow-shot" />
            )}
          </div>
        </div>
        <Microprint text={project.name.toUpperCase()} className="text-[var(--note)]" />
        <div className="bg-sheet">
          <dl className="container-page grid gap-x-6 gap-y-5 py-7 sm:grid-cols-3">
            {[
              ['แพลตฟอร์ม', project.platforms.join(', ')],
              ['ช่วงเวลา', project.year],
              ['เวอร์ชัน', project.version],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-sm text-muted">{k}</dt>
                <dd className="mt-0.5 font-bold">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div className="container-page grid gap-14 py-20 lg:grid-cols-[1.6fr_1fr]">
        <section>
          <h2 className="section-title">ภาพรวม</h2>
          {project.summary.map((p) => (
            <p key={p} className="mt-5 text-lg leading-relaxed">{p}</p>
          ))}
          <dl className="mt-8 space-y-5 border-t border-ink/25 pt-6">
            <div>
              <dt className="font-bold text-[var(--note)]">งานที่ผมทำ</dt>
              <dd className="mt-1 leading-relaxed">{project.role}</dd>
            </div>
            {project.origin && (
              <div>
                <dt className="font-bold text-[var(--note)]">จุดเริ่มต้น</dt>
                <dd className="mt-1 leading-relaxed">{project.origin}</dd>
              </div>
            )}
          </dl>
        </section>

        <aside className="sheet self-start p-6">
          <h2 className="display text-2xl">เทคโนโลยีที่ใช้</h2>
          <dl className="mt-3 divide-y divide-rule">
            {project.stack.map((s) => (
              <div key={s.layer} className="py-3.5">
                <dt className="text-sm font-bold text-[var(--note)]">{s.layer}</dt>
                <dd className="mt-0.5 leading-relaxed">{s.items}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <section className="bg-sheet py-20">
        <div className="container-page">
          <h2 className="section-title">ฟีเจอร์หลัก</h2>
          <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
            {project.highlights.map((h) => (
              <li key={h.title} className="border-t border-[var(--note)] pb-9 pt-5">
                <h3 className="text-xl font-extrabold">{h.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{h.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page py-20">
        <h2 className="section-title">ภาพหน้าจอ</h2>
        <p className="mt-3 text-muted">กดที่ภาพเพื่อดูขนาดเต็ม ใช้ปุ่มลูกศรเลื่อนดูภาพถัดไปได้</p>
        <div className="mt-10">
          <Gallery shots={project.shots} kind={project.shotKind} />
        </div>
      </section>

      <nav aria-label="โปรเจคอื่น" className="container-page grid gap-4 pb-24 sm:grid-cols-2">
        {others.map(({ label, project: p }) => (
          <Link key={label} href={`/projects/${p.slug}/`} className="sheet block p-6 ring-1 ring-transparent transition hover:ring-ink">
            <span className="text-sm text-muted">{label}</span>
            <span className="display mt-1 block text-2xl">{p.name}</span>
          </Link>
        ))}
      </nav>
    </article>
  );
}
