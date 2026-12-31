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
    tagline: 'ระบบจัดการโรงแรม มีทั้งเว็บให้ลูกค้าจองห้อง และแอปสำหรับพนักงานหน้าเคาน์เตอร์',
    category: 'Full-Stack · Hotel PMS',
    platforms: ['Web', 'Desktop', 'API'],
    year: '2026',
    version: 'Spring Boot 4 / Next.js 15 / Tauri v2',
    summary: [
      'ลูกค้าจองห้องผ่านเว็บ จ่ายด้วย PromptPay แล้วแนบสลิปได้เลย ส่วนพนักงานใช้แอปบนคอมที่เคาน์เตอร์ ดูผังห้อง เช็คอิน ลงค่ามินิบาร์ ตรวจสลิป และปิดยอดประจำวัน ทั้งสองส่วนใช้ API ตัวเดียวกัน',
      'เรื่องที่ใช้เวลาคิดนานที่สุดคือ ถ้ามีสองคนกดจองห้องสุดท้ายพร้อมกันจะทำยังไง ผมแก้ด้วยการล็อกแถวประเภทห้องใน Transaction ก่อนเช็กห้องว่าง คนที่กดทีหลังจะเห็นว่าห้องเต็ม ไม่เกิดการจองซ้ำ',
    ],
    role: 'ออกแบบฐานข้อมูล 16 ตาราง เขียน API เว็บลูกค้า และแอปเดสก์ท็อป รวมถึงทำเอกสาร',
    origin: 'เคยทำเป็นเว็บ Spring Boot + MySQL ส่งวิชา Web Programming แล้วเอากลับมาเขียนใหม่ทั้งหมด',
    accent: '#94630c',
    highlights: [
      { title: 'จองห้องและจ่ายเงินออนไลน์', detail: 'เช็คห้องว่างแบบเรียลไทม์ ราคาตามฤดูกาลและโค้ดส่วนลด จ่ายด้วย PromptPay QR (EMVCo) แล้วแนบสลิป เว็บใช้ได้ทั้งไทยและอังกฤษ' },
      { title: 'แอป Front Desk 11 โมดูล', detail: 'ผังห้อง 20 ห้อง เช็คอิน/เอาท์ Folio และมินิบาร์ ตรวจสลิป แจ้งซ่อม คลังสินค้า พนักงาน และ Audit Log' },
      { title: 'รายงานสำหรับผู้บริหาร', detail: 'ADR, RevPAR, Occupancy และ Night Audit ปิดยอดประจำวัน พร้อม Export CSV' },
      { title: 'สิทธิ์และความปลอดภัย', detail: 'JWT แบบ stateless ร่วมกับ RBAC ระดับเมธอด 4 บทบาท และบันทึกทุกเหตุการณ์สำคัญลง Audit Log' },
      { title: 'ตัดสต็อกแบบ atomic', detail: 'ลงค่ามินิบาร์เข้า Folio และตัดสต็อกใน Transaction เดียว ยอดเงินกับสต็อกเลยตรงกันเสมอ' },
      { title: 'แจ้งเตือนแขก', detail: 'ส่งผ่าน LINE Messaging API หรือ Webhook และเก็บประวัติการส่งทุกครั้ง' },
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
    tagline: 'เว็บหาบ้านและคอนโด ค้นหาบนแผนที่ แชทกับผู้ขายได้ และมีระบบให้นายหน้าดูแลลูกค้า',
    category: 'Full-Stack · Real Estate',
    platforms: ['Web', 'API'],
    year: '2026',
    version: 'v2.5',
    summary: [
      'ค้นหาบ้านได้ทั้ง 77 จังหวัด หรือดูจากแผนที่รอบสถานีรถไฟฟ้า เปรียบเทียบได้ครั้งละ 3 ประกาศ คำนวณค่าผ่อนกับค่าโอนได้ และแชทถามผู้ขายได้เลย ส่วนนายหน้ามีหน้า CRM ไว้ดูว่าลูกค้าแต่ละคนถึงขั้นไหนแล้ว',
      'เวอร์ชันแรกใช้ React กับ Firebase พอฟีเจอร์เยอะขึ้นเลยย้ายมาใช้ Rust (Axum) กับ PostgreSQL แล้วตรวจความปลอดภัยตาม OWASP Top 10 เจอและแก้ไปทั้งหมด 20 จุด',
    ],
    role: 'ย้ายระบบจาก React 17 + Firebase มาเป็น Rust + PostgreSQL + Next.js และทำฟีเจอร์เพิ่มมาจนถึง v2.5',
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
    tagline: 'แอปมือถือของ BF-property ใช้หาบ้าน แชทกับผู้ขาย และลงประกาศได้เหมือนบนเว็บ',
    category: 'Mobile · Real Estate',
    platforms: ['Android', 'iOS', 'Web'],
    year: '2026',
    version: 'v2.5',
    summary: [
      'อยากให้คนที่ใช้มือถือเป็นหลักทำทุกอย่างได้ในแอปเดียว ทั้งหาบ้าน ดูแผนที่ คำนวณค่าผ่อน แชทกับผู้ขาย และถ่ายรูปลงประกาศ ใช้ได้ทั้ง Android, iOS และเว็บ',
      'ใช้ Riverpod จัดการ state กับ GoRouter 25 เส้นทาง ดูเรื่องความปลอดภัยตามแนวทาง OWASP MASVS และมีเทสต์ 44 ตัวที่รันใน CI ทุกครั้งที่ push',
    ],
    role: 'เขียนแอปเองทั้งหมดให้มีฟีเจอร์เท่ากับเว็บ รวมถึงออกแบบแถบเมนูด้านล่าง',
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
    tagline: 'แอปพจนานุกรมอังกฤษ-ไทย ใช้ได้โดยไม่ต้องต่อเน็ต มีเกมให้เล่นทบทวนคำศัพท์ด้วย',
    category: 'Mobile · Education',
    platforms: ['Android', 'iOS'],
    year: '2020 – 2026',
    version: '2.1.0',
    summary: [
      'คำศัพท์มาจาก LEXiTRON อังกฤษกว่า 83,000 คำ ไทยกว่า 40,000 คำ เก็บไว้ใน SQLite ในตัวแอป เลยค้นหาได้แม้ไม่มีเน็ต',
      'เวอร์ชันแรกทำไว้ตั้งแต่ปี 2020 ตอนนั้นการค้นหายังไม่ค่อยดี ค้นจากท้ายคำและแสดงได้แค่ 5 คำ เวอร์ชัน 2 เลยทำใหม่ทั้งหน้าตาและการค้นหา แล้วเพิ่มเกม Word Rain กับ Spell It เข้ามา',
    ],
    role: 'ทำมาตั้งแต่เวอร์ชันแรก และตั้ง GitHub Actions ให้ build APK กับ IPA อัตโนมัติเมื่อออกเวอร์ชันใหม่',
    origin: 'เป็นมินิโปรเจคในวิชา Mobile Application สมัยเรียน',
    accent: '#6545ad',
    highlights: [
      { title: 'ค้นหาทันทีขณะพิมพ์', detail: 'แยกภาษาอังกฤษกับไทยให้อัตโนมัติ เรียงคำที่ตรงที่สุดก่อน และไฮไลต์ส่วนที่ตรงกัน' },
      { title: 'รายละเอียดคำศัพท์', detail: 'ทุกความหมายจัดกลุ่มตามชนิดของคำ ประโยคตัวอย่าง ลักษณนาม คำพ้องและคำตรงข้าม' },
      { title: 'เกม Word Rain', detail: 'แตะฟองความหมายที่ตรงกับคำก่อนตกถึงพื้น มีคอมโบและเลเวลที่เร็วขึ้น' },
      { title: 'เกม Spell It', detail: 'เรียงตัวอักษรให้เป็นคำจากความหมายภาษาไทยภายใน 60 วินาที' },
      { title: 'XP และสถิติรายวัน', detail: 'เลเวล XP และวันใช้งานต่อเนื่อง และเกมจะสุ่มคำที่บันทึกไว้มาให้เล่นด้วย' },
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
