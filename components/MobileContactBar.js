import { CONTACT } from "@/data/contact";

/* ============================================
   แถบติดต่อติดจอล่าง (มือถือเท่านั้น) · คำสั่งงาน SEO ข้อ 8 · 3 ธ.ค. 2569
   ============================================
   - ปุ่มโทร + LINE ใหญ่ กดด้วยนิ้วโป้งได้ (สูง 48px) อยู่ทุกหน้าที่มีปุ่ม LINE ลอย
   - บนมือถือซ่อนปุ่ม LINE ลอย (.floating-cta) แทน เพราะมี LINE ในแถบแล้ว ไม่ให้ปุ่มซ้อนกัน · จอคอมยังเป็นปุ่มลอยเหมือนเดิม
   - ไม่ใช้ JavaScript → ขึ้นพร้อมหน้าเว็บ ไม่ขยับเนื้อหา (CLS 0)
   - body เว้นที่ด้านล่างเท่าความสูงแถบ (app/globals.css · body:has) → ไม่บังเนื้อหาท้ายหน้าและ footer
   - ไม่ใส่ในหน้าโฆษณา (/semet-chonburi, /pattaya-tai มีแถบของตัวเอง) และหน้า QR รีวิว (/reviews)
   - data-track = ชื่อที่ตัวนับคลิก (/admin/clicks) ใช้ */
const TEXT = {
  th: { aria: "ติดต่อร้าน", call: "โทร", line: "ถามราคา LINE" },
  en: { aria: "Contact the shop", call: "Call", line: "LINE quote" },
};

export default function MobileContactBar({ lang = "th" }) {
  const t = TEXT[lang] || TEXT.th;
  return (
    <nav className="mobile-contact-bar" aria-label={t.aria}>
      <a href={CONTACT.phoneHref} className="mcb-btn mcb-call" data-track="แถบล่าง โทร">
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path
            fill="currentColor"
            d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z"
          />
        </svg>
        {t.call} {CONTACT.phoneDisplay}
      </a>
      <a href={CONTACT.lineUrl} target="_blank" rel="noopener noreferrer" className="mcb-btn mcb-line" data-track="แถบล่าง LINE">
        {/* eslint-disable-next-line @next/next/no-img-element -- ไอคอน SVG เล็กไฟล์เดียวกับปุ่ม LINE ลอย */}
        <img src="/images/icons/line.svg" alt="" width={22} height={22} />
        {t.line}
      </a>
    </nav>
  );
}
