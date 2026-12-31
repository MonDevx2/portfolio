import Link from 'next/link';
import type { Project } from '@/data/projects';
import { asset } from './asset';
import { Microprint } from './Microprint';
import { Rosette } from './Rosette';

/** A project drawn as a banknote, with its own ink and its own pattern. */
export function ProjectNote({ project }: { project: Project }) {
  const mobile = project.shotKind === 'mobile';
  const href = `/projects/${project.slug}/`;
  const ink = project.accent;
  return (
    <article className="note group relative h-full" style={{ '--note': ink } as React.CSSProperties}>
      <div className={`relative grid h-full overflow-hidden rounded-lg border border-[var(--note)] ${mobile ? 'grid-rows-[auto_1fr]' : 'lg:grid-cols-[1.35fr_1fr]'}`}>
        <div className={`relative isolate overflow-hidden ${mobile ? 'h-72 sm:h-80' : 'px-6 py-10 sm:px-12 sm:py-14'}`}>
          <Rosette seed={project.slug} colors={[ink, ink, ink]} className="note-rosette absolute left-1/2 top-1/2 -z-10 w-[135%] opacity-60" />
          {mobile ? (
            <div className="flex h-full items-start justify-center gap-4 px-6 pt-10">
              {project.shots.slice(0, 3).map((s, i) => (
                <img
                  key={s.src}
                  src={asset(s.src)}
                  alt=""
                  loading="lazy"
                  className={`w-[29%] max-w-40 rounded-xl shadow-shot transition-transform duration-500 ease-out ${i === 1 ? 'group-hover:-translate-y-2' : 'mt-10 group-hover:-translate-y-4'}`}
                />
              ))}
            </div>
          ) : (
            <img src={asset(project.shots[0].src)} alt="" loading="lazy" className="w-full rounded-lg shadow-shot transition-transform duration-500 ease-out group-hover:-translate-y-1.5" />
          )}
        </div>

        <div className={`relative flex flex-col bg-sheet p-6 sm:p-8 ${mobile ? 'border-t' : 'border-t lg:border-l lg:border-t-0'} border-[var(--note)]`}>
          <div className="flex items-baseline justify-between gap-4 text-sm text-[var(--note)]">
            <span className="font-bold">{project.platforms.join(', ')}</span>
            <span className="figures shrink-0 font-bold">{project.year}</span>
          </div>
          <h3 className="display mt-4 text-3xl text-ink sm:text-4xl">
            <Link href={href} className="after:absolute after:inset-0">
              {project.name}
            </Link>
          </h3>
          <p className="mt-3 leading-relaxed text-muted">{project.tagline}</p>
          <div className="mt-auto pt-8">
            <Microprint text={project.name.toUpperCase()} className="text-[var(--note)]" />
            <div className="mt-4 flex items-center justify-between text-sm font-bold">
              <span className="text-ink underline decoration-[var(--note)] decoration-2 underline-offset-4">อ่านเรื่องของโปรเจคนี้</span>
              <a href={project.repo} className="relative z-10 -m-2 p-2 text-muted transition hover:text-ink">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
