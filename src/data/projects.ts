export type Shot = { src: string; caption: string };

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  platforms: string[];
  year: string;
  version: string;
  summary: string[];
  role: string;
  highlights: { title: string; detail: string }[];
  stack: { layer: string; items: string }[];
  shots: Shot[];
  /** web = landscape screenshots, mobile = portrait phone screenshots */
  shotKind: 'web' | 'mobile';
  repo: string;
  pdf: string;
  related?: string[];
  /** How the project started, when known. */
  origin?: string;
  /** Ink colour for the note, its pattern and its labels. Dark enough for text on paper. */
  accent: string;
};

const GH = 'https://github.com/MonDevx2';

export const projects: Project[] = [
  {
    slug: 'bfhotel',
    name: 'BFhotel Management System',
    tagline: 'ระบบโรงแรมที่ลูกค้าจองห้องเองได้ และพนักงานหน้าเคาน์เตอร์ใช้ทำงานได้ทั้งวัน',
    category: 'Full-Stack · Hotel PMS',
    platforms: ['Web', 'Desktop', 'API'],
    year: '2026',
    version: 'Spring Boot 4 / Next.js 15 / Tauri v2',
    summary: [
      'ลูกค้าเข้าเว็บ เลือกห้อง สแกน PromptPay แล้วแนบสลิปได้เลย ฝั่งพนักงานเปิดแอปบนเครื่องหน้าเคาน์เตอร์ เห็นผังห้องทั้งโรงแรม เช็คอิน ลงค่ามินิบาร์ ตรวจสลิป ไปจนถึงปิดยอดตอนเที่ยงคืน ทั้งสองฝั่งคุยกับ API ตัวเดียวกัน',
      'ส่วนที่คิดนานที่สุดคือกรณีมีคนกดจองห้องสุดท้ายพร้อมกันสองคน สุดท้ายเลือกล็อกแถวประเภทห้องไว้ใน Transaction ก่อนนับห้องว่าง ใครมาทีหลังจะได้คำตอบว่าห้องเต็ม (409) แทนที่จะได้ห้องซ้ำกัน',
    ],
    role: 'ออกแบบฐานข้อมูล 16 ตาราง เขียน API เว็บลูกค้า แอปเดสก์ท็อป และเอกสารทั้งชุด',
    origin: 'เริ่มจากเว็บ Spring Boot + MySQL ที่ทำส่งวิชา Web Programming สมัยเรียน แล้วเขียนใหม่ทั้งระบบ',
    accent: '#94630c',
    highlights: [
      { title: 'จองห้องและจ่ายเงินออนไลน์', detail: 'เช็คห้องว่างแบบเรียลไทม์ ราคาตามฤดูกาลและโค้ดส่วนลด จ่ายด้วย PromptPay QR (EMVCo) แล้วแนบสลิป เว็บใช้ได้ทั้งไทยและอังกฤษ' },
      { title: 'แอป Front Desk 11 โมดูล', detail: 'ผังห้อง 20 ห้อง เช็คอิน/เอาท์ Folio และมินิบาร์ ตรวจสลิป แจ้งซ่อม คลังสินค้า พนักงาน และ Audit Log' },
      { title: 'รายงานสำหรับผู้บริหาร', detail: 'ADR, RevPAR, Occupancy และ Night Audit ปิดยอดประจำวัน พร้อม Export CSV' },
      { title: 'สิทธิ์และความปลอดภัย', detail: 'JWT แบบ stateless ร่วมกับ RBAC ระดับเมธอด 4 บทบาท และบันทึกทุกเหตุการณ์สำคัญลง Audit Log' },
      { title: 'ตัดสต็อกแบบ atomic', detail: 'ลงค่ามินิบาร์เข้า Folio และตัดสต็อกใน Transaction เดียว ข้อมูลจึงไม่คลาดกัน' },
      { title: 'แจ้งเตือนแขก', detail: 'ส่งผ่าน LINE Notify หรือ Webhook และเก็บประวัติการส่งทุกครั้ง' },
    ],
    stack: [
      { layer: 'Backend', items: 'Spring Boot 4.0.11, Java 21, Spring Security 7, JPA (Hibernate 7), Flyway 11, OpenAPI 3' },
      { layer: 'ฐานข้อมูล', items: 'PostgreSQL 16, H2 สำหรับ dev/test' },
      { layer: 'เว็บ', items: 'Next.js 15, React 19, TypeScript, Tailwind CSS' },
      { layer: 'Desktop', items: 'Rust, Tauri v2, React 19, Vite' },
      { layer: 'DevOps', items: 'Docker Compose, GitHub Actions (CodeQL)' },
    ],
    shotKind: 'web',
    shots: [
      { src: '/projects/hotel/web-home.webp', caption: 'หน้าแรกของเว็บลูกค้า (English)' },
      { src: '/projects/hotel/web-booking-promptpay.webp', caption: 'ยืนยันการจองพร้อม PromptPay QR และแนบสลิป' },
      { src: '/projects/hotel/desktop-dashboard.webp', caption: 'แอป Front Desk: ภาพรวมประจำวัน' },
      { src: '/projects/hotel/desktop-room-grid.webp', caption: 'ผังห้องพัก 20 ห้องพร้อมสถานะแม่บ้าน' },
      { src: '/projects/hotel/desktop-reports.webp', caption: 'รายงาน ADR, RevPAR และ Night Audit' },
    ],
    repo: `${GH}/HotelManagement`,
    pdf: '/docs/BFhotel-README-TH.pdf',
  },
  {
    slug: 'bf-property',
    name: 'BF-property',
    tagline: 'เว็บหาบ้านและคอนโดที่คุยกับผู้ขายได้ทันที และนายหน้าใช้ติดตามลูกค้าได้ในที่เดียว',
    category: 'Full-Stack · Real Estate',
    platforms: ['Web', 'API'],
    year: '2026',
    version: 'v2.5',
    summary: [
      'คนหาบ้านค้นได้ทั่ว 77 จังหวัด ลากแผนที่ดูรอบสถานีรถไฟฟ้า เทียบห้องได้ทีละ 3 ที่ แล้วคำนวณค่าผ่อนกับค่าโอนก่อนตัดสินใจ ถ้าสนใจก็ทักแชทผู้ขายได้เลย ส่วนนายหน้ามีหน้า CRM ไว้ไล่ดูว่าลูกค้าแต่ละคนอยู่ขั้นไหนแล้ว',
      'เวอร์ชันแรกเป็น React กับ Firebase พอฟีเจอร์เยอะขึ้นเลยย้ายมาเป็น Rust (Axum) กับ PostgreSQL ทั้งหมด แล้วไล่ตรวจตาม OWASP Top 10 เจอและแก้ไป 20 จุด',
    ],
    role: 'ย้ายระบบจาก React 17 + Firebase มาเป็น Rust + PostgreSQL + Next.js SSR แล้วทำฟีเจอร์ต่อจนถึง v2.5',
    accent: '#1a6496',
    highlights: [
      { title: 'ค้นหาบนแผนที่', detail: 'ค้นตามกรอบพื้นที่ หรือตามรัศมีจากสถานีรถไฟฟ้า 43 สถานี (BTS, MRT, ARL, SRT) พร้อมจัดกลุ่มหมุด' },
      { title: 'Financial Suite 4 แบบ', detail: 'ผ่อนบ้านเทียบดอกเบี้ยธนาคาร, DSR, ค่าโอนและภาษีที่กรมที่ดิน และผลตอบแทนการปล่อยเช่า' },
      { title: 'แชทผ่าน WebSocket', detail: 'สถานะออนไลน์ กำลังพิมพ์ อ่านแล้ว ส่งรูป แชร์ตำแหน่ง และการ์ดนัดดูทรัพย์ เชื่อมต่อด้วย ticket ใช้ครั้งเดียว' },
      { title: 'Agent CRM', detail: 'pipeline ลูกค้าตั้งแต่ติดต่อจนปิดการขาย ปฏิทินนัดดูทรัพย์ และ Export ไฟล์ .ics' },
      { title: 'ความน่าเชื่อถือ', detail: 'ประวัติราคา รีวิวนายหน้าเฉพาะคนที่เคยติดต่อจริง และโบรชัวร์ A4 พร้อม QR Code' },
      { title: 'ความปลอดภัย', detail: 'Argon2id, JWT อายุสั้นคู่ refresh token ที่หมุนเวียน และเก็บ token ฝั่งเว็บใน HttpOnly cookie' },
    ],
    stack: [
      { layer: 'Backend', items: 'Rust, Axum 0.8, SQLx 0.8, Tokio, utoipa (OpenAPI 3.1)' },
      { layer: 'ฐานข้อมูล', items: 'PostgreSQL 17, 17 ตาราง' },
      { layer: 'เว็บ', items: 'Next.js 16.5 (SSR), React 19, TypeScript, Leaflet, Vitest' },
      { layer: 'DevOps', items: 'Docker Compose, Mailpit, GitHub Actions' },
    ],
    shotKind: 'web',
    shots: [
      { src: '/projects/bf-property/home.webp', caption: 'หน้าแรก' },
      { src: '/projects/bf-property/map-split.webp', caption: 'ค้นหาบนแผนที่แบบแบ่งจอ' },
      { src: '/projects/bf-property/detail.webp', caption: 'หน้ารายละเอียดประกาศ' },
      { src: '/projects/bf-property/financial-suite.webp', caption: 'Financial Suite' },
      { src: '/projects/bf-property/chat.webp', caption: 'แชทผู้ซื้อกับผู้ขาย' },
      { src: '/projects/bf-property/crm-pipeline.webp', caption: 'Agent CRM' },
    ],
    repo: `${GH}/BF-property`,
    pdf: '/docs/BF-property-README-TH.pdf',
    related: ['bf-property-mobile'],
  },
  {
    slug: 'bf-property-mobile',
    name: 'BF-property Mobile',
    tagline: 'BF-property ฉบับพกพา ทำได้ทุกอย่างเหมือนเว็บ ตั้งแต่ค้นบ้านจนถึงลงประกาศเอง',
    category: 'Mobile · Real Estate',
    platforms: ['Android', 'iOS', 'Web'],
    year: '2026',
    version: 'v2.5',
    summary: [
      'ตั้งใจให้คนที่ใช้แต่มือถือไม่ต้องเปิดเว็บเลย ค้นบ้าน ดูแผนที่ คำนวณค่าผ่อน แชทกับผู้ขาย และลงประกาศพร้อมถ่ายรูปได้จากแอปเดียว รันได้ทั้ง Android, iOS และเว็บ',
      'ใช้ Riverpod จัดการ state กับ GoRouter 25 เส้นทาง เรื่อง security ทำตามแนวทาง OWASP MASVS และมีเทสต์ 44 ตัวรันใน CI ทุกครั้งที่ push',
    ],
    role: 'เขียนแอปทั้งหมดให้ฟีเจอร์เท่ากับเว็บ และออกแบบแถบนำทางแบบ Floating Pill เอง',
    accent: '#17704d',
    highlights: [
      { title: 'ค้นหาและแผนที่', detail: 'สลับรายการกับแผนที่ ค้นในพื้นที่ที่เลื่อนดู และค้นตามรัศมีสถานีรถไฟฟ้า' },
      { title: 'เครื่องคิดเงิน 4 โหมด', detail: 'ผ่อนบ้าน, DSR, ค่าโอนและภาษี, ผลตอบแทนการปล่อยเช่า ใน bottom sheet เดียว' },
      { title: 'ลงประกาศ 3 ขั้นตอน', detail: 'ข้อมูลทรัพย์ ปักหมุดบนแผนที่ และอัปโหลดรูป พร้อมจัดการประกาศของตัวเอง' },
      { title: 'แชทเรียลไทม์', detail: 'WebSocket พร้อมเชื่อมต่อใหม่อัตโนมัติ ส่งรูป ตำแหน่ง และการ์ดนัดดูทรัพย์' },
      { title: 'สามภาษา', detail: 'ไทย อังกฤษ จีน ธีมสว่างและมืด แสดงราคาเป็น THB, USD หรือ CNY' },
      { title: 'ความปลอดภัย', detail: 'เก็บ token ใน secure storage ต่ออายุอัตโนมัติเมื่อได้ 401 และปิด cleartext traffic' },
    ],
    stack: [
      { layer: 'Framework', items: 'Flutter 3.50, Dart 3.14, Material 3' },
      { layer: 'State และ Routing', items: 'Riverpod 3, GoRouter 18' },
      { layer: 'Network', items: 'Dio, flutter_secure_storage, web_socket_channel' },
      { layer: 'แผนที่', items: 'flutter_map, latlong2' },
      { layer: 'DevOps', items: 'GitHub Actions (analyze + test)' },
    ],
    shotKind: 'mobile',
    shots: [
      { src: '/projects/bf-property-mobile/home.webp', caption: 'หน้าแรก' },
      { src: '/projects/bf-property-mobile/search.webp', caption: 'ค้นหา' },
      { src: '/projects/bf-property-mobile/map-search.webp', caption: 'ค้นหาบนแผนที่' },
      { src: '/projects/bf-property-mobile/detail.webp', caption: 'รายละเอียดประกาศ' },
      { src: '/projects/bf-property-mobile/financial-suite.webp', caption: 'เครื่องคิดเงิน' },
      { src: '/projects/bf-property-mobile/chat.webp', caption: 'แชท' },
    ],
    repo: `${GH}/BF-property-Mobile`,
    pdf: '/docs/BF-property-Mobile-README-TH.pdf',
    related: ['bf-property'],
  },
  {
    slug: 'dictionary',
    name: 'Mini Project Dictionary',
    tagline: 'พจนานุกรมอังกฤษ ↔ ไทย ที่เปิดได้แม้ไม่มีเน็ต และมีเกมให้ทวนศัพท์แบบไม่น่าเบื่อ',
    category: 'Mobile · Education',
    platforms: ['Android', 'iOS'],
    year: '2020 – 2026',
    version: '2.1.0',
    summary: [
      'คำศัพท์มาจาก LEXiTRON อังกฤษกว่า 83,000 คำ ไทยกว่า 40,000 คำ ทั้งหมดอยู่ใน SQLite ที่ติดมากับแอป บนรถไฟฟ้าหรือบนเครื่องบินก็เปิดได้',
      'เวอร์ชันแรกทำตั้งแต่ปี 2020 การค้นหาตอนนั้นยังจับคำจากท้ายคำและโชว์ได้แค่ 5 ผลลัพธ์ เวอร์ชัน 2 เลยรื้อใหม่หมด ทั้ง UI การค้นหา และเพิ่มเกม Word Rain กับ Spell It ไว้ทวนศัพท์',
    ],
    role: 'ทำตั้งแต่เวอร์ชันแรก และตั้ง GitHub Actions ให้ build APK กับ IPA เองทุกครั้งที่ออกเวอร์ชันใหม่',
    origin: 'เริ่มจากมินิโปรเจควิชา Mobile Application สมัยเรียน',
    accent: '#6545ad',
    highlights: [
      { title: 'ค้นหาทันทีขณะพิมพ์', detail: 'แยกภาษาอังกฤษกับไทยให้อัตโนมัติ เรียงคำที่ตรงที่สุดก่อน และไฮไลต์ส่วนที่ตรงกัน' },
      { title: 'หน้ารายละเอียดครบ', detail: 'ทุกความหมายจัดกลุ่มตามชนิดของคำ ประโยคตัวอย่าง ลักษณนาม คำพ้องและคำตรงข้าม' },
      { title: 'เกม Word Rain', detail: 'แตะฟองความหมายที่ตรงกับคำก่อนตกถึงพื้น มีคอมโบและเลเวลที่เร็วขึ้น' },
      { title: 'เกม Spell It', detail: 'เรียงตัวอักษรให้เป็นคำจากความหมายภาษาไทยภายใน 60 วินาที' },
      { title: 'XP และสถิติรายวัน', detail: 'เลเวล XP และวันใช้งานต่อเนื่อง เกมสุ่มคำที่ผู้ใช้บันทึกไว้มาผสม' },
      { title: 'อ่านออกเสียง', detail: 'Text-to-Speech ทั้งคำ ความหมาย และประโยคตัวอย่าง ปรับความเร็วได้' },
    ],
    stack: [
      { layer: 'Framework', items: 'Flutter 3, Dart 3, Material 3' },
      { layer: 'ข้อมูล', items: 'SQLite (sqflite), LEXiTRON, shared_preferences' },
      { layer: 'อื่น ๆ', items: 'flutter_tts, share_plus' },
      { layer: 'DevOps', items: 'GitHub Actions (build APK และ IPA เมื่อ push tag)' },
    ],
    shotKind: 'mobile',
    shots: [
      { src: '/projects/dictionary/light-home.webp', caption: 'หน้าแรก' },
      { src: '/projects/dictionary/light-search.webp', caption: 'ค้นหา' },
      { src: '/projects/dictionary/light-detail-th.webp', caption: 'รายละเอียดคำ' },
      { src: '/projects/dictionary/games-hub.webp', caption: 'ศูนย์รวมเกม' },
      { src: '/projects/dictionary/game-word-rain.webp', caption: 'Word Rain' },
      { src: '/projects/dictionary/game-spell.webp', caption: 'Spell It' },
      { src: '/projects/dictionary/game-over.webp', caption: 'สรุปผลเกม' },
      { src: '/projects/dictionary/dark-home.webp', caption: 'Dark mode' },
    ],
    repo: `${GH}/Mini-project-dictionary-application`,
    pdf: '/docs/Dictionary-App-README-TH.pdf',
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
