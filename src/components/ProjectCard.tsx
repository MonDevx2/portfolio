import Link from 'next/link';
import type { Project } from '@/data/projects';
import { asset } from './asset';
import { SpotlightCard } from './motion';

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cover = project.shots[0];
  const mobile = project.shotKind === 'mobile';
  const href = `/projects/${project.slug}/`;
  return (
    <SpotlightCard accent={project.accent} className="group h-full rounded-3xl">
      <article className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-shadow duration-500 group-hover:shadow-2xl group-hover:shadow-slate-300/60">
        <Link href={href} className="relative block aspect-[16/10] overflow-hidden bg-ink" tabIndex={-1} aria-hidden>
          <div
            aria-hidden
            className="absolute inset-0 opacity-70 transition-opacity duration-500 group-hover:opacity-100"
            style={{ background: `radial-gradient(circle at 70% 20%, ${project.accent}40, transparent 60%)` }}
          />
          {mobile ? (
            <div className="relative flex h-full items-end justify-center gap-3 px-6 pt-8">
              {project.shots.slice(0, 3).map((s, i) => (
                <img
                  key={s.src}
                  src={asset(s.src)}
                  alt=""
                  loading="lazy"
                  className={`w-[27%] rounded-t-2xl border border-white/15 object-cover object-top shadow-2xl transition-transform duration-700 ease-out ${
                    i === 1 ? 'mb-[-4%] group-hover:-translate-y-3' : 'mb-[-14%] group-hover:-translate-y-1.5'
                  } ${i === 0 ? 'group-hover:-rotate-3' : ''} ${i === 2 ? 'group-hover:rotate-3' : ''}`}
                />
              ))}
            </div>
          ) : (
            <img
              src={asset(cover.src)}
              alt=""
              loading="lazy"
              className="relative h-full w-full object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-105"
            />
          )}
          <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-3 py-1 text-xs font-bold text-gold ring-1 ring-white/10 backdrop-blur">
            {String(index + 1).padStart(2, '0')} · {project.year}
          </span>
        </Link>
        <div className="relative z-10 flex flex-1 flex-col p-6 sm:p-7">
          <p className="eyebrow">
            <span className="h-2 w-2 rounded-full" style={{ background: project.accent }} />
            {project.category}
          </p>
          <h3 className="mt-2 text-2xl font-extrabold text-ink">
            <Link href={href} className="after:absolute after:inset-0">
              {project.name}
            </Link>
          </h3>
          <p className="mt-2 flex-1 leading-relaxed text-slate-600">{project.tagline}</p>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.platforms.map((p) => (
              <span key={p} className="tag">
                {p}
              </span>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-bold">
            <span className="text-ink transition-colors group-hover:text-gold-dark">
              อ่านเรื่องของโปรเจคนี้ <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
            </span>
            <a href={project.repo} className="relative z-20 text-slate-400 transition hover:text-ink">
              GitHub ↗
            </a>
          </div>
        </div>
      </article>
    </SpotlightCard>
  );
}
