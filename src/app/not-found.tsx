import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="container-page pb-32 pt-44 text-center">
      <p className="figures text-2xl font-bold text-rose">404</p>
      <h1 className="section-title mt-2">ไม่พบหน้าที่ต้องการ</h1>
      <Link href="/" className="btn-line mt-8">กลับหน้าแรก</Link>
    </section>
  );
}
