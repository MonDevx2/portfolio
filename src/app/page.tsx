import Link from 'next/link';
import { projects } from '@/data/projects';
import { education, facts, jobs, marquee, profile, skills, training } from '@/data/profile';
import { ProjectCard } from '@/components/ProjectCard';
import { asset } from '@/components/asset';
import { CountUp, Parallax, Reveal, RotatingWord } from '@/components/motion';

function SectionHeading({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <Reveal>
      <p className="eyebrow">
        <span className="h-px w-8 bg-gold-dark" />
        {eyebrow}
      </p>
      <h2 className="section-title mt-2">{title}</h2>
      {children && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">{children}</p>}
    </Reveal>
  );
}

export default function Home() {
  const hotel = projects[0];
  const property = projects[1];
  const mobile = projects[2];

  return (
    <div className="page-enter">
      {/* ---------- Hero ---------- */}
      <section className="relative isolate overflow-hidden bg-ink pt-28 text-white sm:pt-32">
        <div aria-hidden className="hero-grid absolute inset-0 -z-10" />
        <div aria-hidden className="aurora -left-24 top-10 -z-10 h-80 w-80 bg-[#1d4ed8]" />
        <div aria-hidden className="aurora right-0 top-40 -z-10 h-96 w-96 bg-gold/60 [animation-delay:-6s]" />
        <div aria-hidden className="aurora bottom-0 left-1/3 -z-10 h-72 w-72 bg-[#7c3aed]/70 [animation-delay:-12s]" />

        <div className="container-page grid gap-14 pb-20 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:pb-28">
          <div>
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-sm text-slate-300 backdrop-blur">
                <span className="pulse-dot h-2 w-2 rounded-full bg-emerald-400" />
                {profile.role} · {profile.location}
              </p>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-6 text-4xl font-extrabold leading-[1.2] sm:text-6xl">
                สวัสดีครับ ผม{profile.nickname}
                <span className="mt-3 block text-2xl font-bold leading-snug text-slate-300 sm:text-4xl">
                  ผมชอบสร้าง <RotatingWord words={profile.roles} />
                  <span className="block">ที่คนใช้งานได้จริงทุกวัน</span>
                </span>
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">{profile.intro}</p>
            </Reveal>
            <Reveal delay={300}>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#projects" className="btn-gold shine">
                  ดูผลงาน
                </a>
                <a href={profile.links.linkedin} className="btn-ghost">
                  LinkedIn
                </a>
                <a href={asset('/docs/MonDevx-Portfolio-TH.pdf')} className="btn-ghost">
                  ดาวน์โหลด PDF
                </a>
              </div>
            </Reveal>
          </div>

          {/* Floating stack of real screenshots */}
          <Reveal variant="zoom" delay={200} className="relative hidden h-[440px] lg:block">
            <Parallax strength={22} className="absolute inset-0">
              <div className="float-slow absolute right-0 top-0 w-[88%] overflow-hidden rounded-2xl border border-white/15 shadow-2xl shadow-black/50">
                <img src={asset(property.shots[0].src)} alt="" className="w-full" />
              </div>
            </Parallax>
            <Parallax strength={36} className="absolute inset-0">
              <div className="float-slower absolute bottom-0 left-0 w-[70%] overflow-hidden rounded-2xl border border-white/15 shadow-2xl shadow-black/60">
                <img src={asset(hotel.shots[2].src)} alt="" className="w-full" />
              </div>
            </Parallax>
            <Parallax strength={50} className="absolute inset-0">
              <div className="float-slow absolute -bottom-6 right-6 w-[24%] overflow-hidden rounded-[1.4rem] border-4 border-ink-2 shadow-2xl shadow-black/60 [animation-delay:-3s]">
                <img src={asset(mobile.shots[0].src)} alt="" className="w-full" />
              </div>
            </Parallax>
          </Reveal>
        </div>

        <div className="container-page pb-14">
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {facts.map((f, i) => (
              <Reveal as="li" key={f.label} delay={i * 90} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur transition hover:border-gold/40 hover:bg-white/[0.07]">
                <p className="text-3xl font-extrabold text-gold sm:text-4xl">
                  <CountUp value={f.value} />
                  {f.suffix}
                </p>
                <p className="mt-1 text-sm text-slate-400">{f.label}</p>
              </Reveal>
            ))}
          </ul>
        </div>

        <div className="marquee border-t border-white/10 py-5" aria-hidden>
          <div className="marquee-track flex w-max gap-10 text-lg font-bold text-slate-500">
            {[...marquee, ...marquee].map((m, i) => (
              <span key={i} className="flex items-center gap-10 whitespace-nowrap">
                {m}
                <span className="text-gold/60">✦</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- About ---------- */}
      <section id="about" className="container-page scroll-mt-24 py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHeading eyebrow="เกี่ยวกับผม" title="จากการบ้านสมัยเรียน สู่ระบบที่ใช้กันทุกสาขา" />
            <Reveal delay={150}>
              <div className="mt-8 flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <img src={asset(education.logo)} alt="" className="h-14 w-14 rounded-xl object-contain" />
                <div>
                  <p className="font-extrabold text-ink">{education.school}</p>
                  <p className="text-sm text-slate-600">
                    {education.degree} · จบปี {education.year}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-slate-700">
            {profile.about.map((p, i) => (
              <Reveal as="p" key={i} delay={i * 120}>
                {p}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Projects ---------- */}
      <section id="projects" className="scroll-mt-24 bg-white py-24">
        <div className="container-page">
          <SectionHeading eyebrow="ผลงาน" title="โปรเจคที่ภูมิใจ">
            ทุกตัวเปิดโค้ดไว้บน GitHub มีทั้ง README และเอกสาร PDF ลองกดเข้าไปดูเรื่องราวเบื้องหลัง ภาพหน้าจอ และเหตุผลที่เลือกใช้แต่ละเทคโนโลยีได้ครับ
          </SectionHeading>
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 120} className="h-full">
                <ProjectCard project={p} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Experience ---------- */}
      <section id="experience" className="container-page scroll-mt-24 py-24">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.6fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading eyebrow="ประสบการณ์" title="ที่ที่เคยทำงาน">
              ส่วนใหญ่เป็นงานระบบองค์กรและธนาคาร ที่ต้องละเอียด ทดสอบเยอะ และต้องอยู่กับผู้ใช้จริงจนกว่าจะใช้งานได้
            </SectionHeading>
            {training.map((t) => (
              <Reveal key={t.title} delay={150}>
                <div className="mt-8 rounded-2xl bg-ink p-6 text-white">
                  <p className="text-sm font-bold text-gold">Bootcamp · {t.year}</p>
                  <p className="mt-2 font-extrabold leading-snug">{t.title}</p>
                  <p className="mt-1 text-sm text-slate-400">{t.org}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{t.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal as="ol" className="relative space-y-6 pl-8">
            <span aria-hidden className="timeline-line absolute bottom-2 left-[7px] top-2 w-0.5 rounded bg-gradient-to-b from-gold-dark via-slate-300 to-transparent" />
            {jobs.map((job, i) => (
              <Reveal as="li" key={job.company} delay={i * 150} variant="right" className="relative">
                <span
                  aria-hidden
                  className={`absolute -left-8 top-7 h-4 w-4 rounded-full border-4 border-paper ${job.current ? 'pulse-dot bg-emerald-400' : 'bg-gold-dark'}`}
                />
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-bold text-gold-dark">{job.period}</p>
                    {job.current && <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700">ทำงานอยู่ตอนนี้</span>}
                  </div>
                  <h3 className="mt-1 text-xl font-extrabold text-ink">{job.title}</h3>
                  <p className="text-slate-600">{job.url ? <a href={job.url} className="hover:underline">{job.company}</a> : job.company}</p>
                  <p className="mt-3 font-bold text-slate-700">{job.summary}</p>
                  <ul className="mt-2 space-y-1.5 text-slate-600">
                    {job.points.map((pt) => (
                      <li key={pt} className="flex gap-2.5">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {job.tech.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---------- Skills ---------- */}
      <section id="skills" className="scroll-mt-24 border-y border-slate-200 bg-white py-24">
        <div className="container-page">
          <SectionHeading eyebrow="ทักษะ" title="เครื่องมือที่หยิบใช้บ่อย">
            ไม่ได้เก่งทุกตัวเท่ากัน แต่ทุกตัวในนี้เคยใช้ทำงานหรือทำโปรเจคจริงมาแล้ว
          </SectionHeading>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s, i) => (
              <Reveal key={s.group} delay={(i % 3) * 100}>
                <div className="group h-full rounded-2xl border border-slate-200 bg-paper p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/60 hover:bg-white hover:shadow-lg">
                  <p className="text-lg font-extrabold text-ink">{s.group}</p>
                  <p className="text-sm text-slate-500">{s.note}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {s.items.map((item) => (
                      <span key={item} className="tag group-hover:border-gold/40">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Contact ---------- */}
      <section id="contact" className="container-page scroll-mt-24 py-24">
        <Reveal variant="zoom">
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-ink px-8 py-16 text-center text-white sm:px-16">
            <div aria-hidden className="hero-grid absolute inset-0 -z-10" />
            <div aria-hidden className="aurora left-1/2 top-0 -z-10 h-72 w-72 -translate-x-1/2 bg-gold/50" />
            <p className="font-bold text-gold">ติดต่อ</p>
            <h2 className="mx-auto mt-3 max-w-2xl text-balance text-3xl font-extrabold leading-snug sm:text-4xl">มีงานอยากให้ช่วย หรืออยากคุยกันก่อน ทักมาได้เลยครับ</h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-300">ส่งข้อความหาผมทาง LinkedIn ได้ ถ้าเป็นเรื่องโค้ดของโปรเจคไหน จะเปิด Issue ใน GitHub ของโปรเจคนั้นก็ได้ครับ</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a href={profile.links.linkedin} className="btn-gold shine">
                ส่งข้อความทาง LinkedIn
              </a>
              <a href={profile.links.github} className="btn-ghost">
                ดู GitHub
              </a>
            </div>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <p className="mt-6 text-center text-sm text-slate-500">
            อยากดูภาพรวมแบบอ่านง่าย? <Link href="/projects/bfhotel/" className="font-bold text-ink underline decoration-gold decoration-2 underline-offset-4">เริ่มจากโปรเจคโรงแรม</Link>
          </p>
        </Reveal>
      </section>
    </div>
  );
}
