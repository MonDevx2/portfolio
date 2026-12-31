export const profile = {
  handle: 'MonDevx',
  name: 'มน (Peemapod Neamkur)',
  role: 'Full Stack Developer',
  intro:
    'ทำงานสาย Full Stack มาตั้งแต่ปี 2022 ทั้งระบบธนาคารและระบบองค์กร ผมทำงานตั้งแต่ออกแบบฐานข้อมูล เขียน API ไปจนถึงหน้าเว็บ แอปมือถือ และแอปเดสก์ท็อป งานส่วนใหญ่เป็นระบบที่ใช้งานได้จริงตั้งแต่ต้นจนจบ พร้อมเอกสารและ CI ครบ',
  focus: [
    'ระบบ Full-Stack สำหรับธุรกิจ เช่น โรงแรมและอสังหาริมทรัพย์',
    'แอปมือถือด้วย Flutter ที่ใช้ API ชุดเดียวกับเว็บ',
    'การนำ LLM มาใช้ร่วมกับเว็บแอป และเวิร์กโฟลว์อัตโนมัติ',
  ],
  links: {
    github: 'https://github.com/MonDevx2',
    linkedin: 'https://th.linkedin.com/in/peemapod-neamkur-a3b6721a8',
  },
};

export const skills: { group: string; items: string[] }[] = [
  { group: 'Frontend', items: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'Tailwind CSS'] },
  { group: 'Mobile และ Desktop', items: ['Flutter', 'Dart', 'Tauri', 'Riverpod'] },
  { group: 'Backend', items: ['Spring Boot', 'Java', 'Kotlin', 'Rust (Axum)', 'Node.js'] },
  { group: 'ฐานข้อมูล', items: ['PostgreSQL', 'SQLite', 'MongoDB', 'Firebase'] },
  { group: 'DevOps', items: ['Docker', 'GitHub Actions', 'Flyway', 'OpenAPI'] },
  { group: 'AI และ Automation', items: ['OpenAI API', 'LangChain', 'Ollama', 'n8n', 'Python'] },
];

export type Job = {
  company: string;
  url?: string;
  logo?: string;
  title: string;
  period: string;
  tech: string[];
  points: string[];
};

export const jobs: Job[] = [
  {
    company: 'ธนาคารเพื่อการเกษตรและสหกรณ์การเกษตร (ธ.ก.ส.)',
    url: 'https://www.baac.or.th/',
    title: 'Full Stack Developer',
    period: 'ส.ค. 2022 – ปัจจุบัน',
    tech: ['React.js', 'Node.js', 'Spring Boot', 'SQL Server', 'PostgreSQL', 'Jenkins', 'Docker'],
    points: [
      'พัฒนาและดูแลระบบ back-office บริหารสินเชื่อที่ใช้งานทุกสาขา',
      'เขียน test case และสนับสนุนการทดสอบ SIT และ UAT',
      'ติดตาม ดูแล และปรับปรุงประสิทธิภาพระบบเป็นประจำ',
      'ให้การสนับสนุนทางเทคนิคและแก้ปัญหาที่ผู้ใช้แจ้งเข้ามา',
    ],
  },
  {
    company: 'PUUMSOFT CO., LTD.',
    url: 'https://www.puumsoft.com/',
    logo: '/images/puumsoft.webp',
    title: 'Full Stack Developer',
    period: 'ม.ค. 2022 – ก.ค. 2022',
    tech: ['VB.NET', 'SQL Server', 'Flutter'],
    points: [
      'ร่วมพัฒนาระบบบริหารงานบุคคล HRM/HRD "Coach" สำหรับองค์กร',
      'พัฒนาฟีเจอร์หลักด้วย VB.NET และปรับปรุง stored procedure ใน SQL Server ให้ทำงานเร็วขึ้น',
      'สร้างรายงาน RDLC สำหรับวิเคราะห์ข้อมูลฝ่ายบุคคล',
      'ช่วยพัฒนาแอปมือถือ Coach ด้วย Flutter',
    ],
  },
  {
    company: 'RISE CONSULTING CO., LTD.',
    title: '.NET Developer (ฝึกงาน)',
    period: 'พ.ค. 2021 – ก.ย. 2021',
    tech: ['.NET', 'SQL Server'],
    points: [
      'พัฒนาและดูแลระบบที่ใช้บนแพลตฟอร์มสาขาธนาคาร',
      'เขียน test case และสนับสนุนการทดสอบ SIT และ UAT',
      'ตรวจสอบและบำรุงรักษาระบบ และแก้ปัญหาให้ผู้ใช้',
    ],
  },
];

export const education = {
  school: 'มหาวิทยาลัยแม่ฟ้าหลวง',
  url: 'https://www.mfu.ac.th/',
  logo: '/images/mfu.webp',
  degree: 'วท.บ. เทคโนโลยีสารสนเทศ',
  year: '2021',
  detail: 'โปรเจคจบ: เว็บอสังหาริมทรัพย์แบบ Full-Stack ด้วย React.js และ Node.js',
};
