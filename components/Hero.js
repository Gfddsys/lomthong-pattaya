import { Fragment } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CONTACT } from '@/data/contact';
import MeltPromo from './MeltPromo';
import PriceBoard from './PriceBoard';
import { getUploadedImage } from '@/lib/getImage';

const HERO_POINTS = [
  'รับหลอมทองต่อหน้าคุณ',
  'ชั่งก่อน-หลังหลอม',
  'ตรวจเปอร์เซ็นต์ทองด้วย XRF ฟรี',
  'ขายรับเงินสดทันที',
  'หรือรับก้อนทองกลับ ·',
  'รับซื้อทองเก่า ทองหัก',
  'ไม่มีใบเสร็จก็ขายได้',
];

export default function Hero() {
  const heroSrc = getUploadedImage('hero', '/images/hero.png');
  return (
    <section id="hero" className="hero" aria-label="หน้าแรก">
      {/* Background Image */}
      <div className="hero-bg">
        <Image
          src={heroSrc}
          alt="เฮงศิริ รับหลอมทอง รับซื้อทอง พัทยา"
          fill={true}
          style={{ objectFit: 'cover' }}
          priority
        />
      </div>

      {/* Gradient Overlay */}
      <div className="hero-overlay" aria-hidden="true"></div>

      {/* Floating Gold Particles */}
      <div className="hero-particles" aria-hidden="true">
        <div className="hero-particle" style={{ top: '15%', left: '10%', animationDelay: '0s' }}></div>
        <div className="hero-particle" style={{ top: '25%', right: '20%', animationDelay: '1s' }}></div>
        <div className="hero-particle" style={{ top: '60%', left: '25%', animationDelay: '2s' }}></div>
        <div className="hero-particle" style={{ top: '40%', right: '10%', animationDelay: '3s' }}></div>
        <div className="hero-particle" style={{ top: '75%', left: '60%', animationDelay: '1.5s' }}></div>
        <div className="hero-particle" style={{ top: '10%', left: '50%', animationDelay: '4s' }}></div>
        <div className="hero-particle" style={{ top: '85%', right: '35%', animationDelay: '2.5s' }}></div>
        <div className="hero-particle" style={{ top: '50%', left: '80%', animationDelay: '0.5s' }}></div>
      </div>

      {/* Hero Content */}
      <div className="container">
        <div className="hero-content">
          {/* Badge: จำนวนสาขา · 2 ธ.ค. 2569 ชื่อร้านจริง "เฮงศิริ" ย้ายไปอยู่ต้น H1 แล้ว (เดิมป้ายนี้คือ "เฮงศิริ · 2 สาขาในพัทยา เปิดทุกวัน") */}
          <div className="hero-badge animate-on-scroll">
            <span className="hero-badge-dot"></span>
            3 สาขา · เปิดทุกวัน
          </div>

          {/* Heading: 2 ธ.ค. 2569 พี่อนุมัติ (คำสั่งงาน SEO ข้อ 1) เดิม "ร้านหลอมทองพัทยา" → ชื่อร้านจริง + คำหลักของหน้าแรก */}
          {/* 12 ธ.ค. 2569 พี่สั่งเพิ่ม "- ชลบุรี" (สาขา 3) ต่อท้าย "พัทยา" */}
          {/* ไม่ใส่ animate-on-scroll: H1 เป็นส่วนใหญ่สุดของจอแรกบนมือถือ (LCP) ต้องขึ้นทันที ไม่รอค่อยๆ ปรากฏ (2 ธ.ค. 2569) */}
          {/* แต่ละวลีห้ามตัดกลาง (nowrap ใน globals.css) → บนมือถือขึ้นบรรทัดใหม่ก่อน "พัทยา - ชลบุรี" ไม่ตัด "ขาย / ทอง" */}
          {/* 18 ธ.ค. 2569 พี่อนุมัติแบบ ข: ใส่คำ "หลอมทอง" กลับเข้าหัวข้อ (หายไปตั้งแต่ 2 ธ.ค.) คงคำเดิมครบ
              เหตุผล: หน้าแรกเป็นหน้าเดียวที่ Google เอาขึ้นให้คำกลุ่มหลอมทอง
              วลีสีทองแยก 2 ท่อน → บนมือถือขึ้นบรรทัดใหม่ก่อน "ขายทอง" ได้ ไม่ตัดกลางคำ (ขนาดตัวอักษรดู globals.css) */}
          <h1>
            <span className="hero-h1-part">เฮงศิริ</span>{' '}
            <span className="gold-text">หลอมทอง รับซื้อทอง</span>{' '}
            <span className="gold-text">ขายทอง</span>{' '}
            <span className="hero-h1-part">พัทยา - ชลบุรี</span>
          </h1>

          {/* โปรหลอมทอง — พี่สั่ง 29 ต.ค. 2026 ให้คนเห็นทุกครั้ง · กดดูเงื่อนไขที่หน้าหลอมทอง */}
          <MeltPromo className="hero-promo animate-on-scroll animate-delay-100" />

          {/* Description: บอกสิ่งที่ลูกค้าได้จริงตอนมาหลอมทอง (ข้อมูลเดียวกับหน้า /services/gold-melting)
              แต่ละวลีห้ามตัดกลาง (เช่น "ตรวจ / XRF") → ขึ้นบรรทัดใหม่ได้เฉพาะระหว่างวลี */}
          <p className="hero-description animate-on-scroll animate-delay-200">
            {HERO_POINTS.map((phrase, i) => (
              <Fragment key={phrase}>
                {i > 0 && ' '}
                <span style={{ whiteSpace: 'nowrap' }}>{phrase}</span>
              </Fragment>
            ))}
          </p>

          {/* CTA Buttons */}
          <div className="hero-actions animate-on-scroll animate-delay-300">
            {/* ปุ่มบนสุดคือ LINE: ลูกค้าส่งรูปทองให้ประเมินราคาได้ทันทีโดยไม่ต้องเลื่อนหาช่องทางติดต่อ */}
            <a
              href={CONTACT.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-line btn-lg hero-line-btn"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- ไอคอน SVG ไฟล์เดียวกับปุ่ม LINE ลอย */}
              <img src="/images/icons/line.svg" alt="" width={24} height={24} />
              ประเมินราคา - สอบถาม
            </a>
            <a href="#contact" className="btn btn-primary btn-lg">
              รับซื้อทองเก่าให้ราคาสูงพิเศษ
            </a>
          </div>

          {/* ป้ายราคาทอง/แท่งเงิน (ภาพป้ายหน้าร้าน + ราคาจริงอัปเดตทุก 5 นาที) */}
          <div className="hero-price-board">
            <h2 className="hero-price-board-title">ราคาทองคำ<span>ประจำวัน</span></h2>
            <p className="hero-price-board-sub">อ้างอิงจากสมาคมค้าทองคำแห่งประเทศไทย</p>
            <PriceBoard />
          </div>
          {/* ลิงก์จากหน้าแรก (หน้าที่แข็งแรงที่สุด) ไปหน้าราคาทอง ช่วยให้หน้าราคาทองติดคำค้น "ราคาทองวันนี้ พัทยา" */}
          {/* 12 ธ.ค. 2569 พี่สั่งให้ข้อความเหลือ "ดูราคาทองวันนี้ทั้งหมด" (เดิมต่อด้วย "+ คำนวณราคาขายทองของคุณ →") */}
          <Link href="/rakha-thong-wan-nee" className="hero-price-link">
            ดูราคาทองวันนี้ทั้งหมด
          </Link>
        </div>
      </div>
    </section>
  );
}
