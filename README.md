# MonDevx Portfolio

เว็บรวมผลงานของ MonDevx สร้างด้วย Next.js แบบ static export และ deploy บน GitHub Pages อัตโนมัติทุกครั้งที่ merge

[![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?logo=next.js&logoColor=white)](package.json)
[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](package.json)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-38BDF8?logo=tailwindcss&logoColor=white)](src/app/globals.css)
[![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-222222?logo=githubpages&logoColor=white)](.github/workflows/release-deploy.yml)
[![Release](https://img.shields.io/badge/Release-อัตโนมัติ-2088FF?logo=githubactions&logoColor=white)](.github/workflows/release-deploy.yml)
[![License](https://img.shields.io/badge/License-MIT-blue)](LICENSE)

[ภาพรวม](#ภาพรวม) · [ฟีเจอร์](#ฟีเจอร์หลัก) · [เริ่มต้นใช้งาน](#เริ่มต้นใช้งาน) · [การตั้งค่า](#การตั้งค่า) · [Release และ Deploy](#release-และ-deploy) · [เอกสาร](#เอกสารประกอบ)

---

## ภาพรวม

เว็บนี้รวบรวมโปรเจคหลัก 4 ชิ้น ได้แก่ ระบบจัดการโรงแรม BFhotel, แพลตฟอร์มอสังหาริมทรัพย์ BF-property, แอปมือถือ BF-property Mobile และพจนานุกรม Mini Project Dictionary แต่ละโปรเจคมีหน้ารายละเอียด ภาพหน้าจอจริง เทคโนโลยีที่ใช้ และลิงก์ไปยังซอร์สโค้ดกับเอกสาร PDF

เว็บเป็น static ทั้งหมด ไม่มีเซิร์ฟเวอร์หรือฐานข้อมูล เนื้อหาเก็บเป็นไฟล์ TypeScript ใน `src/data/` เพิ่มหรือแก้ผลงานได้โดยแก้ไฟล์เดียว

> เว็บนี้เขียนใหม่ทั้งหมดในเวอร์ชัน 4 แทนโค้ดเดิมที่ fork มา (Next.js 12 + GraphCMS) ไม่มีโค้ดจากเวอร์ชันเดิมหลงเหลืออยู่

## ภาพตัวอย่าง

| หน้าแรก | หน้ารายละเอียดโปรเจค |
| :---: | :---: |
| ![หน้าแรก](docs/screenshots/home.png) | ![หน้ารายละเอียด](docs/screenshots/project.png) |

## ฟีเจอร์หลัก

- ดีไซน์ธีมสมุดบัญชีธนาคาร: กระดาษสีเขียวอ่อน หมึกพิมพ์ ตัวหนังสือจิ๋ว (microprint) และลายเส้น guilloche แบบธนบัตร
- ลาย guilloche วาดด้วย SVG จากเลข seed ใน `src/components/Rosette.tsx` แต่ละโปรเจคมีลายและสีหมึกของตัวเอง และผู้ชมกด "พิมพ์ลายใหม่" ที่หน้าแรกได้
- ประวัติการทำงานแสดงเป็นรายการเดินบัญชี มีช่องฝากและยอดสะสมที่นับเดือนให้เองจาก `start` และ `end` ใน `profile.ts`
- แถบนำทางแบบลอยตัว ไฮไลต์หัวข้อตามตำแหน่งที่เลื่อนอยู่ มีแถบความคืบหน้าการอ่านและเมนูมือถือ
- หน้ารายละเอียดของแต่ละโปรเจค: ภาพรวม งานที่ทำ จุดเริ่มต้น เทคโนโลยี ฟีเจอร์หลัก และแกลเลอรีภาพหน้าจอ
- ปิดแอนิเมชันให้อัตโนมัติเมื่อเครื่องตั้งค่า "ลดการเคลื่อนไหว" (prefers-reduced-motion)
- แกลเลอรีกดดูภาพขนาดเต็มได้ เลื่อนด้วยปุ่มลูกศร และกด Esc เพื่อปิด
- ดาวน์โหลดเอกสาร PDF ของทุกโปรเจคได้จากในเว็บ
- รองรับมือถือ ใช้งานด้วยคีย์บอร์ดได้ และมีลิงก์ข้ามไปที่เนื้อหา
- ฟอนต์ Chonburi สำหรับหัวเรื่อง, LINE Seed Sans TH สำหรับเนื้อหา และ Courier Prime สำหรับตัวเลข
- แสดงเลขเวอร์ชันของ Release ที่ footer

## เทคโนโลยีที่ใช้

| ส่วน | เทคโนโลยี |
| :--- | :--- |
| Framework | Next.js 16.5 (App Router, `output: 'export'`), React 19 |
| ภาษา | TypeScript 5.9 |
| Styling | Tailwind CSS 4 |
| ฟอนต์ | Chonburi, LINE Seed Sans TH และ Courier Prime ผ่าน `next/font/local` (SIL OFL 1.1) |
| ทดสอบ | `node:test` สำหรับสคริปต์เวอร์ชัน, สคริปต์ตรวจลิงก์ในผล export |
| CI/CD | GitHub Actions, GitHub Pages, GitHub Releases |

## โครงสร้างโปรเจค

```text
portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx            # โครงหน้า, metadata, ฟอนต์
│   │   ├── page.tsx              # หน้าแรก
│   │   ├── projects/[slug]/      # หน้ารายละเอียดโปรเจค (สร้างล่วงหน้าทุกหน้า)
│   │   ├── not-found.tsx
│   │   ├── globals.css
│   │   └── fonts/                # ไฟล์ฟอนต์ woff2 และสัญญาอนุญาต
│   ├── components/               # Header, Footer, ProjectNote, Rosette, Gallery, asset()
│   └── data/
│       ├── projects.ts           # ข้อมูลผลงานทั้งหมด
│       └── profile.ts            # ข้อมูลส่วนตัว ทักษะ ประวัติการทำงาน และการศึกษา
├── public/
│   ├── projects/<slug>/          # ภาพหน้าจอ (WebP)
│   ├── images/                   # โลโก้องค์กรและสถานศึกษา
│   └── docs/                     # PDF ของแต่ละโปรเจค
├── scripts/
│   ├── next-version.mjs          # คำนวณเวอร์ชันถัดไปจาก commit
│   ├── next-version.test.mjs
│   └── check-export.mjs          # ตรวจว่าหน้าและลิงก์ใน out/ ครบ
├── docs/                         # PDF ของ README และ screenshots
└── .github/workflows/            # ci.yml, release-deploy.yml
```

## เริ่มต้นใช้งาน

### สิ่งที่ต้องมี
- Node.js 22 (ดู `.nvmrc`) และ npm

### ติดตั้งและรัน

```bash
npm install
npm run dev          # http://localhost:3000
```

ดูผล static export ก่อนขึ้นจริง:

```bash
npm run build
npm start            # เปิดโฟลเดอร์ out/ ที่ http://localhost:3000
```

### เพิ่มหรือแก้ผลงาน
1. วางภาพหน้าจอ (แนะนำ WebP) ไว้ที่ `public/projects/<slug>/`
2. วาง PDF ไว้ที่ `public/docs/`
3. เพิ่มข้อมูลโปรเจคใน `src/data/projects.ts` แล้วเพิ่ม path หน้าใหม่ใน `scripts/check-export.mjs`

## การตั้งค่า

| ตัวแปร | ค่าเริ่มต้น | คำอธิบาย |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_BASE_PATH` | *(ว่าง)* | path ที่เว็บอยู่ บน GitHub Pages คือ `/portfolio` (workflow ตั้งให้อัตโนมัติจากชื่อ repo) |
| `NEXT_PUBLIC_APP_VERSION` | `dev` | เลขเวอร์ชันที่แสดงใน footer (workflow ใส่เลข Release ให้) |

## Release และ Deploy

เมื่อ merge เข้า `master` หรือ `main` workflow `release-deploy.yml` จะทำงานตามลำดับ

| ขั้นตอน | สิ่งที่เกิดขึ้น |
| :--- | :--- |
| 1. version | อ่าน commit ตั้งแต่ tag `vX.Y.Z` ล่าสุด แล้วคำนวณเวอร์ชันถัดไป |
| 2. build | typecheck, test, build, ตรวจลิงก์ แล้วแพ็กเว็บเป็น zip |
| 3. deploy | อัปโหลดขึ้น GitHub Pages |
| 4. release | สร้าง tag และ GitHub Release พร้อม release notes อัตโนมัติ แนบ zip ของเว็บและ PDF |

**การนับเวอร์ชัน** ใช้รูปแบบ [Conventional Commits](https://www.conventionalcommits.org/)

| ข้อความ commit | ผล |
| :--- | :--- |
| `fix: ...`, `docs: ...`, `chore: ...` | เพิ่มเลข patch เช่น v4.0.0 → v4.0.1 |
| `feat: ...` | เพิ่มเลข minor เช่น v4.0.1 → v4.1.0 |
| `feat!: ...` หรือมี `BREAKING CHANGE:` | เพิ่มเลข major เช่น v4.1.0 → v5.0.0 |

Release แรกใช้เวอร์ชันใน `package.json` (4.0.0) tag เดิมของโค้ดที่ fork มา (เช่น `3.4.2`) ไม่มีตัว `v` นำหน้า จึงไม่ถูกนำมานับ ถ้าไม่มี commit ใหม่ตั้งแต่ Release ล่าสุด ระบบจะ deploy อย่างเดียวโดยไม่ออก Release

**ตั้งค่าครั้งแรก (ทำครั้งเดียว)**: ไปที่ Settings → Pages → Build and deployment แล้วเลือก Source เป็น **GitHub Actions** เว็บจะอยู่ที่ `https://mondevx2.github.io/portfolio/`

## การทดสอบและ Build

```bash
npm run typecheck      # ตรวจ TypeScript
npm test               # ทดสอบสคริปต์คำนวณเวอร์ชัน
NEXT_PUBLIC_BASE_PATH=/portfolio npm run build
NEXT_PUBLIC_BASE_PATH=/portfolio npm run check:export   # ตรวจว่าทุกหน้าและลิงก์ใน out/ มีจริง
```

workflow `ci.yml` รันชุดคำสั่งนี้กับทุก Pull Request

## เอกสารประกอบ

| เอกสาร | Markdown | PDF |
| :--- | :--- | :--- |
| ภาพรวมโปรเจค | [README.md](README.md) | [Portfolio-README-TH.pdf](docs/Portfolio-README-TH.pdf) |
| โปรไฟล์และรวมผลงาน | [MonDevx](https://github.com/MonDevx2/MonDevx) | [MonDevx-Portfolio-TH.pdf](public/docs/MonDevx-Portfolio-TH.pdf) |

## ประวัติเวอร์ชัน

| เวอร์ชัน | การเปลี่ยนแปลงหลัก |
| :--- | :--- |
| v4.1.0 | แถบนำทางแบบลอยตัวพร้อม scrollspy, แอนิเมชันทั้งเว็บ, ส่วนเกี่ยวกับผมและ Bootcamp, ปรับข้อความทั้งหมดให้อ่านเป็นธรรมชาติ, อัปเกรด GitHub Actions |
| v4.0.0 | เขียนใหม่ทั้งหมดเป็นเว็บรวมผลงานของ MonDevx ด้วย Next.js 16 + Tailwind 4, หน้ารายละเอียด 4 โปรเจค, ย้ายประวัติการทำงานและการศึกษาจากเว็บเดิมมาไว้ในหน้าแรก, Release และ deploy GitHub Pages อัตโนมัติ |
| 2.x – 3.x | โค้ดเดิมที่ fork มา (Next.js 12 + GraphCMS) |

## โปรเจคที่เกี่ยวข้อง

- [HotelManagement](https://github.com/MonDevx2/HotelManagement) · [BF-property](https://github.com/MonDevx2/BF-property) · [BF-property-Mobile](https://github.com/MonDevx2/BF-property-Mobile) · [Mini-project-dictionary-application](https://github.com/MonDevx2/Mini-project-dictionary-application) · [MonDevx](https://github.com/MonDevx2/MonDevx)

## สัญญาอนุญาต

โค้ดเผยแพร่ภายใต้ [MIT License](LICENSE) ภาพหน้าจอเป็นของแต่ละโปรเจค ฟอนต์ LINE Seed Sans TH เป็นลิขสิทธิ์ของ LINE Corporation ภายใต้ SIL Open Font License 1.1 (`src/app/fonts/LICENSE.txt`)
