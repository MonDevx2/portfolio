export const profile = {
  handle: 'MonDevx',
  nickname: 'ม่อน',
  fullName: 'Peemapod Neamkur',
  role: 'Full Stack Developer',
  location: 'กรุงเทพฯ',
  /** Words cycled in the hero headline. */
  roles: ['ระบบหลังบ้าน', 'เว็บแอป', 'แอปมือถือ', 'แอปเดสก์ท็อป'],
  intro:
    'งานประจำของผมคือดูแลระบบสินเชื่อที่ ธ.ก.ส. ใช้กันทุกสาขา นอกเวลางานชอบหยิบโปรเจคสมัยเรียนมารื้อทำใหม่ให้ดีกว่าเดิม เว็บนี้คือที่รวมของพวกนั้นครับ',
  about: [
    'ผมเรียนจบ IT จากมหาวิทยาลัยแม่ฟ้าหลวงเมื่อปี 2021 ช่วงฝึกงานได้เข้าไปช่วยดูแลระบบที่ใช้ในสาขาธนาคาร แล้วก็ติดใจงานแบบนี้มาตั้งแต่ตอนนั้น คือระบบที่มีคนใช้จริงทุกวัน พังไม่ได้ และต้องรู้ว่าผู้ใช้ติดตรงไหน',
    'หลังเรียนจบ ผมทำงานที่ PUUMSOFT อยู่ครึ่งปี ได้จับทั้ง VB.NET, SQL Server และ Flutter จากนั้นย้ายมาเป็น Full Stack Developer ที่ ธ.ก.ส. ตั้งแต่ปี 2022 จนถึงตอนนี้ งานหลักคือระบบ back-office ด้านสินเชื่อ ตั้งแต่เขียนโค้ด เขียน test case ไปจนถึงยืนข้างผู้ใช้ตอนทดสอบ UAT',
    'โปรเจคในเว็บนี้หลายตัวเริ่มจากการบ้านสมัยเรียน ระบบโรงแรมเคยเป็นเว็บ Spring Boot + MySQL ส่งอาจารย์วิชา Web Programming ส่วนพจนานุกรมเป็นมินิโปรเจควิชา Mobile ผมเอากลับมาเขียนใหม่ด้วยของที่เรียนรู้จากงานจริง ทั้งเรื่อง security, การออกแบบฐานข้อมูล และ CI/CD',
  ],
  links: {
    github: 'https://github.com/MonDevx2',
    linkedin: 'https://th.linkedin.com/in/peemapod-neamkur-a3b6721a8',
  },
};

export const skills: { group: string; note: string; items: string[] }[] = [
  { group: 'Frontend', note: 'ใช้ทำงานทุกวัน', items: ['React', 'Next.js', 'TypeScript', 'Redux', 'Tailwind CSS', 'Material UI', 'Vue.js'] },
  { group: 'Backend', note: 'ทั้งงานธนาคารและโปรเจคส่วนตัว', items: ['Spring Boot', 'Java', 'Kotlin', 'Node.js', 'Express', 'Rust (Axum)', 'VB.NET'] },
  { group: 'Mobile และ Desktop', note: 'ข้ามแพลตฟอร์มด้วยโค้ดชุดเดียว', items: ['Flutter', 'Dart', 'Riverpod', 'GetX', 'Tauri'] },
  { group: 'ฐานข้อมูล', note: 'ออกแบบ schema และจูน query', items: ['PostgreSQL', 'SQL Server', 'MySQL', 'SQLite', 'MongoDB', 'Firebase'] },
  { group: 'DevOps และเครื่องมือ', note: 'จาก commit จนถึง production', items: ['Docker', 'Jenkins', 'Argo CD', 'GitHub Actions', 'Git', 'TFS', 'Postman'] },
  { group: 'กำลังศึกษา', note: 'ของที่เล่นอยู่ช่วงนี้', items: ['LLM + Web', 'LangChain', 'Ollama', 'n8n', 'Kubernetes'] },
];

export type Job = {
  company: string;
  url?: string;
  logo?: string;
  title: string;
  /** [year, month]. No end means the job is ongoing. */
  start: [number, number];
  end?: [number, number];
  current?: boolean;
  tech: string[];
  summary: string;
  points: string[];
};

export const jobs: Job[] = [
  {
    company: 'ธนาคารเพื่อการเกษตรและสหกรณ์การเกษตร (ธ.ก.ส.)',
    url: 'https://www.baac.or.th/',
    title: 'Full Stack Developer',
    start: [2022, 8],
    current: true,
    tech: ['React.js', 'Node.js', 'Spring Boot', 'SQL Server', 'PostgreSQL', 'Jenkins', 'Docker'],
    summary: 'ดูแลระบบ back-office ด้านสินเชื่อที่พนักงานทุกสาขาใช้งาน',
    points: [
      'พัฒนาฟีเจอร์ใหม่และแก้ไขระบบเดิมทั้งฝั่งหน้าบ้านและหลังบ้าน',
      'เขียน test case และอยู่กับทีมทดสอบตลอดช่วง SIT และ UAT',
      'เฝ้าดูระบบ ปรับให้เร็วขึ้น และแก้ปัญหาที่ผู้ใช้แจ้งเข้ามาให้เร็วที่สุด',
    ],
  },
  {
    company: 'PUUMSOFT CO., LTD.',
    url: 'https://www.puumsoft.com/',
    logo: '/images/puumsoft.webp',
    title: 'Full Stack Developer',
    start: [2022, 1],
    end: [2022, 7],
    tech: ['VB.NET', 'SQL Server', 'RDLC', 'Flutter'],
    summary: 'ร่วมพัฒนา "Coach" ระบบบริหารงานบุคคล (HRM/HRD) สำหรับองค์กร',
    points: [
      'เขียนฟีเจอร์หลักด้วย VB.NET และปรับ stored procedure ใน SQL Server ให้ทำงานเร็วขึ้น',
      'ทำรายงาน RDLC ให้ฝ่ายบุคคลใช้วิเคราะห์ข้อมูล',
      'ช่วยทำแอปมือถือ Coach ด้วย Flutter',
    ],
  },
  {
    company: 'RISE CONSULTING CO., LTD.',
    title: '.NET Developer (ฝึกงาน)',
    start: [2021, 5],
    end: [2021, 9],
    tech: ['.NET', 'SQL Server'],
    summary: 'ฝึกงานในทีมที่ดูแลระบบบนแพลตฟอร์มสาขาธนาคาร',
    points: [
      'ช่วยพัฒนาและดูแลระบบที่ใช้งานในสาขา',
      'เขียน test case สนับสนุนการทดสอบ SIT และ UAT',
      'ตรวจเช็กระบบและช่วยแก้ปัญหาให้ผู้ใช้',
    ],
  },
];

export const education = {
  school: 'มหาวิทยาลัยแม่ฟ้าหลวง',
  url: 'https://www.mfu.ac.th/',
  logo: '/images/mfu.webp',
  degree: 'วท.บ. เทคโนโลยีสารสนเทศ',
  year: '2021',
  detail: 'โปรเจคจบเป็นเว็บอสังหาริมทรัพย์ ทำด้วย React.js กับ Node.js',
};

export const training = [
  {
    title: 'KBTG Kampus ClassNest: Java Software Engineering Bootcamp (รุ่นที่ 2)',
    org: 'KASIKORN Business-Technology Group (KBTG)',
    year: '2022',
    detail: 'Bootcamp เข้มข้นสาย Java ฝึกเขียน API ด้วย Spring Boot เชื่อมฐานข้อมูล และทำงานร่วมกันผ่าน Git',
  },
];
