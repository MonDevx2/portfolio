export const profile = {
  handle: 'MonDevx',
  nickname: 'ม่อน',
  fullName: 'Peemapod Neamkur',
  role: 'Full Stack Developer',
  location: 'กรุงเทพฯ',
  /** Words cycled in the hero headline. */
  roles: ['ระบบหลังบ้าน', 'เว็บแอป', 'แอปมือถือ', 'แอปเดสก์ท็อป'],
  intro:
    'ตอนนี้ทำงานเป็น Full Stack Developer ที่ ธ.ก.ส. ดูแลระบบสินเชื่อที่พนักงานใช้กันทุกสาขา เวลาว่างก็ทำโปรเจคของตัวเอง เลยเอามารวมไว้ในเว็บนี้ครับ',
  about: [
    'ผมจบ IT จากมหาวิทยาลัยแม่ฟ้าหลวง ปี 2021 ตอนฝึกงานได้ช่วยดูแลระบบที่ใช้ในสาขาธนาคาร ทำแล้วชอบ เพราะเป็นระบบที่มีคนใช้จริงทุกวัน ถ้ามีปัญหาก็ต้องรีบแก้ และได้เห็นว่าผู้ใช้ติดตรงไหน',
    'เรียนจบแล้วเริ่มงานที่ PUUMSOFT อยู่ประมาณครึ่งปี ได้ใช้ทั้ง VB.NET, SQL Server และ Flutter จากนั้นย้ายมา ธ.ก.ส. เมื่อเดือนสิงหาคม 2022 และอยู่มาจนถึงตอนนี้ งานหลักเป็นระบบ back-office ด้านสินเชื่อ ทำตั้งแต่เขียนโค้ด เขียน test case ไปจนถึงช่วยผู้ใช้ช่วง UAT',
    'โปรเจคในเว็บนี้บางตัวเริ่มมาจากงานส่งอาจารย์ อย่างระบบโรงแรมก็มาจากวิชา Web Programming ส่วนแอปพจนานุกรมมาจากวิชา Mobile ผมเอากลับมาเขียนใหม่ โดยใช้สิ่งที่ได้เรียนรู้จากการทำงานจริง ทั้งเรื่องความปลอดภัย การออกแบบฐานข้อมูล และ CI/CD',
  ],
  links: {
    github: 'https://github.com/MonDevx2',
    linkedin: 'https://th.linkedin.com/in/peemapod-neamkur-a3b6721a8',
    resume: 'https://drive.google.com/file/d/1W34b4kcc-tOjXjesyK2YIhLCm6R8J7xs/view',
  },
};

export const skills: { group: string; note: string; items: string[] }[] = [
  { group: 'Frontend', note: 'ใช้บ่อยที่สุด', items: ['React', 'Next.js', 'TypeScript', 'Redux', 'Tailwind CSS', 'Material UI', 'Vue.js'] },
  { group: 'Backend', note: 'ใช้ทั้งในงานและโปรเจคส่วนตัว', items: ['Spring Boot', 'Java', 'Kotlin', 'Node.js', 'Express', 'Rust (Axum)', 'VB.NET'] },
  { group: 'Mobile และ Desktop', note: 'เขียนครั้งเดียว ใช้ได้หลายเครื่อง', items: ['Flutter', 'Dart', 'Riverpod', 'GetX', 'Tauri'] },
  { group: 'ฐานข้อมูล', note: 'ออกแบบตารางและปรับ query', items: ['PostgreSQL', 'SQL Server', 'MySQL', 'SQLite', 'MongoDB', 'Firebase'] },
  { group: 'DevOps และเครื่องมือ', note: 'ใช้ build, ทดสอบ และ deploy', items: ['Docker', 'Jenkins', 'Argo CD', 'GitHub Actions', 'Git', 'TFS', 'Postman'] },
  { group: 'กำลังศึกษา', note: 'กำลังลองเล่นอยู่ช่วงนี้', items: ['LLM + Web', 'LangChain', 'Ollama', 'n8n', 'Kubernetes'] },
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
    summary: 'พัฒนาและดูแลระบบ back-office ด้านสินเชื่อ ที่พนักงานใช้กันทุกสาขา',
    points: [
      'ทำฟีเจอร์ใหม่และปรับปรุงระบบเดิม ทั้ง frontend และ backend',
      'เขียน test case และช่วยทดสอบช่วง SIT กับ UAT',
      'คอยดูแลระบบให้ทำงานได้ดี และแก้ปัญหาที่ผู้ใช้แจ้งเข้ามา',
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
    summary: 'ร่วมทีมพัฒนา Coach ระบบบริหารงานบุคคล (HRM/HRD)',
    points: [
      'เขียนฟีเจอร์หลักด้วย VB.NET และปรับ stored procedure ให้ทำงานเร็วขึ้น',
      'ทำรายงานด้วย RDLC ให้ฝ่ายบุคคล',
      'ช่วยทำแอปมือถือของ Coach ด้วย Flutter',
    ],
  },
  {
    company: 'RISE CONSULTING CO., LTD.',
    title: '.NET Developer (ฝึกงาน)',
    start: [2021, 5],
    end: [2021, 9],
    tech: ['.NET', 'SQL Server'],
    summary: 'ฝึกงานในทีมที่ดูแลระบบสำหรับสาขาธนาคาร',
    points: [
      'ช่วยพัฒนาและดูแลระบบที่ใช้ในสาขา',
      'เขียน test case สำหรับ SIT และ UAT',
      'เช็กระบบและช่วยแก้ปัญหาให้ผู้ใช้',
    ],
  },
];

export const education = {
  school: 'มหาวิทยาลัยแม่ฟ้าหลวง',
  url: 'https://www.mfu.ac.th/',
  logo: '/images/mfu.webp',
  degree: 'วท.บ. เทคโนโลยีสารสนเทศ',
  year: '2021',
  detail: 'โปรเจคจบทำเว็บอสังหาริมทรัพย์ด้วย React.js กับ Node.js',
};

export const training = [
  {
    title: 'KBTG Kampus ClassNest: Java Software Engineering Bootcamp (รุ่นที่ 2)',
    org: 'KASIKORN Business-Technology Group (KBTG)',
    year: '2022',
    detail: 'เรียนเขียน API ด้วย Spring Boot ต่อฐานข้อมูล และทำงานเป็นทีมด้วย Git',
  },
];
