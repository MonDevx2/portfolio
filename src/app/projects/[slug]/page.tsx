import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProject, projects } from '@/data/projects';
import { Gallery } from '@/components/Gallery';
import { asset } from '@/components/asset';
import { Parallax, Reveal } from '@/components/motion';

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
  const cover = project.shots[0];
  const mobile = project.shotKind === 'mobile';

  return (
    <article className="page-enter">
      <header className="relative isolate overflow-hidden bg-ink pt-28 text-white sm:pt-32">
        <div aria-hidden className="hero-grid absolute inset-0 -z-10" />
        <div aria-hidden className="aurora -left-20 top-0 -z-10 h-80 w-80" style={{ background: project.accent, opacity: 0.35 }} />
        <div aria-hidden className="aurora bottom-0 right-0 -z-10 h-80 w-80 bg-[#1d4ed8] [animation-delay:-8s]" />

        <div className="container-page grid gap-12 pb-16 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <div>
            <Reveal>
              <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white">
                <span aria-hidden>←</span> กลับไปหน้าผลงาน
              </Link>
            </Reveal>
            <Reveal delay={80}>
              <p className="mt-8 inline-flex items-center gap-2 font-bold" style={{ color: project.accent }}>
                <span className="h-2 w-2 rounded-full" style={{ background: project.accent }} />
                {project.category}
              </p>
            </Reveal>
            <Reveal delay={140}>
              <h1 className="mt-3 text-4xl font-extrabold leading-tight sm:text-6xl">{project.name}</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300">{project.tagline}</p>
            </Reveal>
            <Reveal delay={260}>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={project.repo} className="btn-gold shine">
                  ดูซอร์สโค้ดบน GitHub
                </a>
                <a href={asset(project.pdf)} className="btn-ghost">
                  เอกสาร PDF
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal variant="zoom" delay={200} className="hidden lg:block">
            <Parallax strength={20}>
              {mobile ? (
                <div className="flex items-end justify-center gap-4">
                  {project.shots.slice(0, 3).map((s, i) => (
                    <img
                      key={s.src}
                      src={asset(s.src)}
                      alt=""
                      className={`w-[30%] rounded-[1.4rem] border-4 border-ink-2 shadow-2xl shadow-black/60 ${i === 1 ? 'float-slow -mb-4' : 'float-slower'}`}
                    />
                  ))}
                </div>
              ) : (
                <img src={asset(cover.src)} alt="" className="float-slow w-full rounded-2xl border border-white/15 shadow-2xl shadow-black/60" />
              )}
            </Parallax>
          </Reveal>
        </div>

        <div className="container-page pb-12">
          <dl className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
            {[
              ['แพลตฟอร์ม', project.platforms.join(', ')],
              ['ช่วงเวลา', project.year],
              ['เวอร์ชัน', project.version],
              ['ภาพหน้าจอ', `${project.shots.length} ภาพ`],
            ].map(([k, v], i) => (
              <Reveal key={k} delay={i * 80} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur">
                <dt className="text-slate-400">{k}</dt>
                <dd className="mt-1 font-bold">{v}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </header>

      <div className="container-page grid gap-14 py-20 lg:grid-cols-[1.7fr_1fr]">
        <section>
          <Reveal>
            <p className="eyebrow">
              <span className="h-px w-8 bg-gold-dark" />
              เรื่องของโปรเจคนี้
            </p>
            <h2 className="section-title mt-2">ภาพรวม</h2>
          </Reveal>
          {project.summary.map((p, i) => (
            <Reveal as="p" key={p} delay={i * 100} className="mt-5 text-lg leading-relaxed text-slate-700">
              {p}
            </Reveal>
          ))}
          <Reveal delay={200}>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="text-sm font-bold text-gold-dark">งานที่ผมทำ</p>
                <p className="mt-2 text-slate-700">{project.role}</p>
              </div>
              {project.origin && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <p className="text-sm font-bold text-gold-dark">จุดเริ่มต้น</p>
                  <p className="mt-2 text-slate-700">{project.origin}</p>
                </div>
              )}
            </div>
          </Reveal>
        </section>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <Reveal variant="right">
            <h2 className="text-xl font-extrabold text-ink">เทคโนโลยีที่ใช้</h2>
            <dl className="mt-4 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
              {project.stack.map((s) => (
                <div key={s.layer} className="p-4 transition hover:bg-paper">
                  <dt className="text-sm font-bold text-gold-dark">{s.layer}</dt>
                  <dd className="mt-1 text-sm text-slate-700">{s.items}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </aside>
      </div>

      <section className="border-y border-slate-200 bg-white py-20">
        <div className="container-page">
          <Reveal>
            <p className="eyebrow">
              <span className="h-px w-8 bg-gold-dark" />
              ทำอะไรได้บ้าง
            </p>
            <h2 className="section-title mt-2">ฟีเจอร์หลัก</h2>
          </Reveal>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {project.highlights.map((h, i) => (
              <Reveal as="li" key={h.title} delay={(i % 3) * 100}>
                <div className="group h-full rounded-2xl border border-slate-200 bg-paper p-6 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg">
                  <span className="grid h-10 w-10 place-items-center rounded-xl text-sm font-extrabold text-ink transition group-hover:scale-110" style={{ background: `${project.accent}55` }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 text-lg font-extrabold text-ink">{h.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{h.detail}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page py-20">
        <Reveal>
          <p className="eyebrow">
            <span className="h-px w-8 bg-gold-dark" />
            หน้าตาจริง
          </p>
          <h2 className="section-title mt-2">ภาพหน้าจอ</h2>
          <p className="mt-3 text-slate-600">กดที่ภาพเพื่อดูขนาดเต็ม ใช้ปุ่มลูกศรเลื่อนดูภาพถัดไปได้</p>
        </Reveal>
        <div className="mt-10">
          <Gallery shots={project.shots} kind={project.shotKind} />
        </div>
      </section>

      <nav aria-label="โปรเจคอื่น" className="container-page grid gap-4 pb-24 sm:grid-cols-2">
        {related.map((r) => (
          <Reveal key={r.slug}>
            <Link href={`/projects/${r.slug}/`} className="group block rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-ink hover:shadow-lg">
              <span className="text-sm text-slate-500">โปรเจคที่ทำคู่กัน</span>
              <span className="mt-1 block text-lg font-extrabold text-ink">{r.name}</span>
            </Link>
          </Reveal>
        ))}
        <Reveal delay={100} className="sm:col-start-2">
          <Link href={`/projects/${next.slug}/`} className="group block rounded-2xl bg-ink p-6 text-right text-white transition hover:-translate-y-1 hover:shadow-xl">
            <span className="text-sm text-slate-400">
              โปรเจคถัดไป <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </span>
            <span className="mt-1 block text-lg font-extrabold">{next.name}</span>
          </Link>
        </Reveal>
      </nav>
    </article>
  );
}
