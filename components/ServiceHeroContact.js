import { CONTACT } from "@/data/contact";

/* ============================================
   ข้อเสนอหลัก + ปุ่ม LINE / โทร บนหัวหน้าบริการ (จอแรกบนมือถือ)
   ============================================
   คำสั่งงาน SEO รอบ 2 ข้อ 2 · 8 ธ.ค. 2569: หน้า /services/gold-buying ไม่มีปุ่มติดต่อในเนื้อหาเลย
   (มีแค่แถบล่างกับท้ายเว็บ) → จอแรกต้องมี H1 ข้อเสนอหลัก ปุ่ม LINE ประเมินราคา และปุ่มโทร
   - ใช้เฉพาะบริการที่ตั้ง heroOffer ใน data/services.js (ตอนนี้มีหน้ารับซื้อทองหน้าเดียว)
   - ข้อเสนอ = ประโยคราคาของเจ้าของร้าน (data/ownerPriceLine.js) ใช้ตามนั้นทุกตัวอักษร
   - นับคลิกด้วยตัวนับเดิม (components/ClickTracker.js) ชื่อส่วน "หัวหน้าบริการ" ดูที่ /admin/clicks
   - ปุ่มสูงอย่างน้อย 48px กดด้วยนิ้วโป้งได้ · มือถือเรียงปุ่มเต็มความกว้าง (app/globals.css) */
export default function ServiceHeroContact({ offer }) {
  return (
    <>
      <p className="service-hero-offer">{offer}</p>
      <div className="service-hero-ctas" data-track="หัวหน้าบริการ">
        <a
          href={CONTACT.lineUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-line btn-lg hero-line-btn"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- ไอคอน SVG ไฟล์เดียวกับปุ่ม LINE ลอย */}
          <img src="/images/icons/line.svg" alt="" width={24} height={24} />
          ประเมินราคาทาง LINE
        </a>
        <a href={CONTACT.phoneHref} className="btn btn-primary btn-lg">
          {/* ไอคอนเดียวกับปุ่มโทรในแถบล่าง (components/MobileContactBar.js) */}
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path
              fill="currentColor"
              d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z"
            />
          </svg>
          โทร {CONTACT.phoneDisplay}
        </a>
      </div>
    </>
  );
}
