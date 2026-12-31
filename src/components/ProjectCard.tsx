import Link from 'next/link';
import type { Project } from '@/data/projects';
import { asset } from './asset';

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cover = project.shots[0];
  const mobile = project.shotKind === 'mobile';
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
      <Link href={`/projects/${project.slug}/`} className="relative block aspect-[16/10] overflow-hidden bg-ink-2">
        {mobile ? (
          <div className="flex h-full items-end justify-center gap-3 px-6 pt-6">
            {project.shots.slice(0, 3).map((s, i) => (
              <img
                key={s.src}
                src={asset(s.src)}
                alt={i === 0 ? s.caption : ''}
                loading="lazy"
                className={`w-[28%] rounded-t-xl border border-white/10 object-cover object-top shadow-xl transition duration-500 group-hover:-translate-y-1 ${i === 1 ? 'mb-[-6%]' : 'mb-[-14%]'}`}
              />
            ))}
          </div>
        ) : (
          <img src={asset(cover.src)} alt={cover.caption} loading="lazy" className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]" />
        )}
        <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-2.5 py-1 text-xs font-bold text-gold">
          {String(index + 1).padStart(2, '0')}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <p className="eyebrow">{project.category}</p>
        <h3 className="mt-1 text-xl font-extrabold text-ink">
          <Link href={`/projects/${project.slug}/`} className="hover:underline">
            {project.name}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-slate-600">{project.tagline}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.platforms.map((p) => (
            <span key={p} className="tag">{p}</span>
          ))}
          <span className="tag">{project.version}</span>
        </div>
        <div className="mt-5 flex gap-4 text-sm font-bold">
          <Link href={`/projects/${project.slug}/`} className="text-ink hover:text-gold-dark">ดูรายละเอียด →</Link>
          <a href={project.repo} className="text-slate-500 hover:text-ink">GitHub</a>
        </div>
      </div>
    </article>
  );
}
