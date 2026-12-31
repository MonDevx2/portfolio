import { projects } from '@/data/projects';
import { education, jobs, profile, skills } from '@/data/profile';
import { ProjectCard } from '@/components/ProjectCard';
import { asset } from '@/components/asset';

const facts = [
  { value: String(projects.length), label: 'โปรเจคหลัก' },
  { value: '4', label: 'แพลตฟอร์ม: เว็บ มือถือ เดสก์ท็อป API' },
  { value: '2022', label: 'เริ่มทำงานสาย Full Stack' },
  { value: '100%', label: 'มีเอกสาร PDF และ CI ทุกโปรเจค' },
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink text-white">
        <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
        <div className="container-page relative grid gap-12 py-20 sm:py-28 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <p className="font-bold text-gold">{profile.role}</p>
            <h1 className="mt-3 text-4xl font-extrabold leading-tight sm:text-5xl text-balance">
              สวัสดีครับ ผม{profile.name.split(' ')[0]}
              <span className="mt-2 block text-2xl leading-snug text-slate-300 sm:text-3xl">สร้างระบบที่ใช้งานได้จริง ตั้งแต่ฐานข้อมูลจนถึงหน้าจอ</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">{profile.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="btn-gold">ดูผลงาน</a>
              <a href={profile.links.github} className="btn-ghost">GitHub</a>
              <a href={asset('/docs/MonDevx-Portfolio-TH.pdf')} className="btn-ghost">ดาวน์โหลด PDF</a>
            </div>
          </div>
          <ul className="grid grid-cols-2 gap-4">
            {facts.map((f) => (
              <li key={f.label} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-3xl font-extrabold text-gold">{f.value}</p>
                <p className="mt-1 text-sm text-slate-300">{f.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="projects" className="container-page scroll-mt-20 py-20">
        <p className="eyebrow">ผลงาน</p>
        <h2 className="section-title mt-1">โปรเจคที่ผ่านมา</h2>
        <p className="mt-3 max-w-2xl text-slate-600">
          ทุกโปรเจคเปิดซอร์สโค้ดบน GitHub มี README และเอกสาร PDF รูปแบบเดียวกัน กดที่การ์ดเพื่อดูรายละเอียด ภาพหน้าจอ และเทคโนโลยีที่ใช้
        </p>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </section>

      <section id="experience" className="scroll-mt-20 border-t border-slate-200 bg-white py-20">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div>
            <p className="eyebrow">ประสบการณ์</p>
            <h2 className="section-title mt-1">การทำงานและการศึกษา</h2>
            <div className="mt-8 flex gap-4 rounded-2xl border border-slate-200 p-5">
              <img src={asset(education.logo)} alt="" className="h-12 w-12 shrink-0 rounded-lg object-contain" />
              <div>
                <p className="font-extrabold text-ink">
                  <a href={education.url} className="hover:underline">{education.school}</a>
                </p>
                <p className="text-sm text-slate-600">{education.degree} · จบปี {education.year}</p>
                <p className="mt-2 text-sm text-slate-600">{education.detail}</p>
              </div>
            </div>
          </div>
          <ol className="relative space-y-8 border-l-2 border-slate-200 pl-8">
            {jobs.map((job) => (
              <li key={job.company + job.period} className="relative">
                <span aria-hidden className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-4 border-white bg-gold-dark ring-2 ring-slate-200" />
                <p className="text-sm font-bold text-gold-dark">{job.period}</p>
                <h3 className="mt-1 text-lg font-extrabold text-ink">{job.title}</h3>
                <p className="text-slate-600">
                  {job.url ? <a href={job.url} className="hover:underline">{job.company}</a> : job.company}
                </p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-600">
                  {job.points.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {job.tech.map((t) => <span key={t} className="tag">{t}</span>)}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="skills" className="scroll-mt-20 border-y border-slate-200 bg-paper py-20">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div>
            <p className="eyebrow">ทักษะ</p>
            <h2 className="section-title mt-1">เครื่องมือที่ใช้ทำงาน</h2>
            <ul className="mt-6 space-y-3 text-slate-600">
              {profile.focus.map((f) => (
                <li key={f} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <dl className="grid gap-4 sm:grid-cols-2">
            {skills.map((s) => (
              <div key={s.group} className="rounded-2xl border border-slate-200 bg-white p-5">
                <dt className="font-extrabold text-ink">{s.group}</dt>
                <dd className="mt-3 flex flex-wrap gap-1.5">
                  {s.items.map((i) => (
                    <span key={i} className="tag">{i}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="contact" className="container-page scroll-mt-20 py-20">
        <div className="rounded-3xl bg-ink px-8 py-12 text-white sm:px-12">
          <p className="font-bold text-gold">ติดต่อ</p>
          <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">สนใจร่วมงาน หรืออยากคุยเรื่องโปรเจค</h2>
          <p className="mt-3 max-w-xl text-slate-300">ติดต่อผ่าน LinkedIn หรือเปิด Issue ใน repository ที่เกี่ยวข้องบน GitHub ได้เลยครับ</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={profile.links.linkedin} className="btn-gold">LinkedIn</a>
            <a href={profile.links.github} className="btn-ghost">GitHub</a>
          </div>
        </div>
      </section>
    </>
  );
}
