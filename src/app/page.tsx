import { projects } from '@/data/projects';
import { education, jobs, profile, skills, training } from '@/data/profile';
import { asset } from '@/components/asset';
import { HeroRosette } from '@/components/HeroRosette';
import { Microprint } from '@/components/Microprint';
import { ProjectNote } from '@/components/ProjectNote';
import { Rosette } from '@/components/Rosette';
import { Tenure } from '@/components/Tenure';
import { Reveal, RotatingWord } from '@/components/motion';

const mmYYYY = ([y, m]: [number, number]) => `${String(m).padStart(2, '0')}/${y}`;

const ledgerCols = 'lg:grid lg:grid-cols-[8.5rem_1fr_8rem_9rem] lg:gap-6';

export default function Home() {
  // Oldest first, the way a passbook is printed.
  const history = [...jobs].reverse();
  const web = projects.filter((p) => p.shotKind === 'web');
  const mobile = projects.filter((p) => p.shotKind === 'mobile');

  return (
    <>
      {/* ---------- Cover ---------- */}
      <section className="relative isolate overflow-hidden">
        <div className="container-page relative pb-32 pt-28 sm:pb-20 sm:pt-32">
          <HeroRosette />
          <h1>
            <span className="sr-only">{profile.fullName} </span>
            <span className="display -ml-1 block text-[clamp(7.5rem,24vw,18rem)] !leading-[1.25] text-ink">{profile.nickname}</span>
          </h1>
          <p className="display max-w-2xl text-2xl sm:text-4xl">
            สร้าง <RotatingWord words={profile.roles} />
            <span className="block">ที่คนใช้งานได้จริงทุกวัน</span>
          </p>
          <p className="mt-6 max-w-lg text-lg leading-relaxed">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-solid">ดูผลงาน</a>
            <a href={profile.links.linkedin} className="btn-line">LinkedIn</a>
            <a href={asset('/docs/MonDevx-Portfolio-TH.pdf')} className="btn-line">ดาวน์โหลด PDF</a>
          </div>
        </div>
        <Microprint text="MONDEVX FULL STACK DEVELOPER" className="text-ink" />
        <div className="bg-sheet">
          <dl className="container-page grid grid-cols-2 gap-x-6 gap-y-5 py-7 lg:grid-cols-4">
            {[
              ['ชื่อ', profile.fullName],
              ['ตำแหน่ง', profile.role],
              ['ทำงานที่', 'ธ.ก.ส.'],
              ['ประจำอยู่', profile.location],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-sm text-muted">{k}</dt>
                <dd className="mt-0.5 font-bold sm:text-lg">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- Projects ---------- */}
      <section id="projects" className="container-page scroll-mt-20 py-20 sm:py-28">
        <h2 className="section-title">โปรเจคที่ภูมิใจ</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          ทุกตัวเปิดโค้ดไว้บน GitHub มีทั้ง README และเอกสาร PDF ลายพื้นหลังของแต่ละโปรเจคสร้างจากชื่อของมันเอง จึงไม่มีลายไหนซ้ำกัน
        </p>
        <div className="mt-12 grid gap-6 sm:gap-8 md:grid-cols-2">
          {web.map((p) => (
            <Reveal key={p.slug} className="md:col-span-2">
              <ProjectNote project={p} />
            </Reveal>
          ))}
          {mobile.map((p, i) => (
            <Reveal key={p.slug} delay={i * 100}>
              <ProjectNote project={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Experience as a passbook statement ---------- */}
      <section id="experience" className="container-page scroll-mt-20 pb-20 sm:pb-28">
        <h2 className="section-title">รายการเดินประสบการณ์</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          เรียงจากเก่าไปใหม่แบบสมุดบัญชี ทุกงานฝากเวลาเพิ่มเข้าไป ส่วนยอดสะสมนับรวมช่วงฝึกงานด้วย
        </p>

        <div className="sheet mt-10 overflow-hidden">
          <div aria-hidden className={`hidden bg-ink px-8 py-3 text-sm font-bold text-sheet ${ledgerCols}`}>
            <span>วันที่</span>
            <span>รายการ</span>
            <span className="text-right">ฝาก</span>
            <span className="text-right">ยอดสะสม</span>
          </div>
          <ol className="divide-y divide-rule">
            <li className={`px-5 py-6 sm:px-8 ${ledgerCols}`}>
              <p className="figures font-bold text-muted">{education.year}</p>
              <Reveal variant="print" className="mt-2 flex items-start gap-4 lg:mt-0">
                <img src={asset(education.logo)} alt="" className="h-12 w-12 shrink-0 object-contain" />
                <div>
                  <h3 className="text-lg font-extrabold">{education.degree}</h3>
                  <p className="text-muted">
                    <a href={education.url} className="underline-offset-4 hover:underline">{education.school}</a>
                  </p>
                  <p className="mt-2 leading-relaxed">{education.detail}</p>
                </div>
              </Reveal>
            </li>
            {history.map((job, i) => (
              <li key={job.company} className={`px-5 py-7 sm:px-8 ${ledgerCols} ${job.current ? 'bg-paper/60' : ''}`}>
                <p className="figures font-bold text-muted">
                  {mmYYYY(job.start)}
                  <span className="lg:block">
                    <span className="lg:hidden"> – </span>
                    {job.end ? mmYYYY(job.end) : <span className="font-sans">ปัจจุบัน</span>}
                  </span>
                </p>
                <Reveal variant="print" className="mt-2 lg:mt-0">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <h3 className="text-lg font-extrabold">{job.title}</h3>
                    {job.current && <span className="stamp mb-1">ทำงานอยู่ตอนนี้</span>}
                  </div>
                  <p className="text-muted">
                    {job.url ? <a href={job.url} className="underline-offset-4 hover:underline">{job.company}</a> : job.company}
                  </p>
                  <p className="mt-3 font-bold">{job.summary}</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 leading-relaxed marker:text-rose">
                    {job.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <p className="mt-3 text-sm text-muted">{job.tech.join(', ')}</p>
                </Reveal>
                <p className="mt-4 flex justify-between font-bold lg:mt-0 lg:block lg:text-right">
                  <span className="text-sm font-normal text-muted lg:sr-only">ฝาก</span>
                  <Tenure sign="+" periods={[job]} />
                </p>
                <p className={`mt-1 flex justify-between font-bold lg:mt-0 lg:block lg:text-right ${job.current ? 'text-rose' : ''}`}>
                  <span className="text-sm font-normal text-muted lg:sr-only">ยอดสะสม</span>
                  <Tenure periods={history.slice(0, i + 1)} />
                </p>
              </li>
            ))}
          </ol>
          <div className="border-t-2 border-ink px-5 py-6 sm:px-8">
            {training.map((t) => (
              <div key={t.title} className="lg:grid lg:grid-cols-[8.5rem_1fr] lg:gap-6">
                <p className="text-muted">อบรมเพิ่ม <span className="figures font-bold">{t.year}</span></p>
                <div className="mt-1 max-w-2xl lg:mt-0">
                  <h3 className="font-extrabold">{t.title}</h3>
                  <p className="text-muted">{t.org}</p>
                  <p className="mt-1 leading-relaxed">{t.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- About ---------- */}
      <section id="about" className="scroll-mt-20 bg-ink text-sheet">
        <div className="container-page grid gap-10 py-20 sm:py-28 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <h2 className="display text-4xl sm:text-5xl">จากการบ้านสมัยเรียน สู่ระบบที่ใช้กันทุกสาขา</h2>
          <div className="space-y-5 text-lg leading-relaxed text-sheet/85">
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Skills ---------- */}
      <section id="skills" className="container-page scroll-mt-20 py-20 sm:py-28">
        <h2 className="section-title">เครื่องมือที่หยิบใช้บ่อย</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">ไม่ได้เก่งทุกตัวเท่ากัน แต่ทุกตัวในนี้เคยใช้ทำงานหรือทำโปรเจคจริงมาแล้ว ยกเว้นแถวสุดท้ายที่กำลังเรียนอยู่</p>
        <dl className="mt-10 border-t-2 border-ink">
          {skills.map((s) => (
            <div key={s.group} className="grid gap-x-8 gap-y-2 border-b border-ink/25 py-5 md:grid-cols-[17rem_1fr] md:items-baseline">
              <dt>
                <span className="display block text-2xl">{s.group}</span>
                <span className="text-sm text-muted">{s.note}</span>
              </dt>
              <dd className="text-lg font-bold leading-relaxed">{s.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ---------- Contact slip ---------- */}
      <section id="contact" className="container-page scroll-mt-20 pb-24 sm:pb-32">
        <Reveal>
          <div className="sheet grid overflow-hidden md:grid-cols-[16rem_1fr]">
            <div className="perforated relative isolate grid min-h-44 place-items-center overflow-hidden border-b-2 md:border-b-0 md:border-r-2">
              <Rosette seed="contact" colors={['#2f7a6c', '#b8325a', '#b07d1c']} className="absolute left-1/2 top-1/2 -z-10 w-[24rem] -translate-x-1/2 -translate-y-1/2" />
              <span className="display rounded-lg bg-sheet px-4 py-1 text-2xl">ใบฝาก</span>
            </div>
            <div className="p-6 sm:p-12">
              <h2 className="section-title">ฝากข้อความไว้ได้เลยครับ</h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
                มีงานอยากให้ช่วย หรืออยากคุยกันก่อน ทักมาทาง LinkedIn ได้ ถ้าเป็นเรื่องโค้ดของโปรเจคไหน จะเปิด Issue ใน GitHub ของโปรเจคนั้นก็ได้ครับ
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={profile.links.linkedin} className="btn-solid">ส่งข้อความทาง LinkedIn</a>
                <a href={profile.links.github} className="btn-line">ดู GitHub</a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
