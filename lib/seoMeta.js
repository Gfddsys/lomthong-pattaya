import { SITE_NAME, SITE_NAME_EN } from "@/data/siteSeo";

/* แท็กตอนแชร์ลิงก์ (LINE / Facebook) และชื่อหน้าบน Google ใช้ร่วมกันทุกหน้า (คำสั่งงาน SEO ข้อ 9 · 4 ธ.ค. 2569)
   Next.js รวม metadata ของหน้าแบบตื้น: หน้าที่ตั้ง openGraph เองจะทับ openGraph ของ app/layout.js ทั้งก้อน
   รูป ชื่อเว็บ ภาษา และลิงก์หน้าจึงหายไป (เว็บจริง 4 ธ.ค.: ไม่มีรูป 79 หน้า ไม่มีชื่อเว็บ 97 หน้า)
   → หน้าไหนตั้ง openGraph ให้ห่อด้วย pageOpenGraph() ค่ากลางจะติดมาครบ ค่าที่หน้าส่งมาเองทับค่ากลางได้ */

// รูปตัวแทนเว็บตอนแชร์ ขนาด 1200x630 ตามมาตรฐาน og:image (หน้าแรกและทุกหน้าที่ไม่มีรูปของตัวเอง)
export const OG_IMAGE = {
  url: "/images/og-cover.jpg",
  width: 1200,
  height: 630,
  alt: "หลอมทองพัทยา - เฮงศิริ รับซื้อทอง หลอมทอง พัทยา",
};

// path = ที่อยู่หน้า เช่น "/branch/chonburi" (metadataBase ใน app/layout.js เติมโดเมนให้)
export function pageOpenGraph({ path, ...og }) {
  return {
    type: "website",
    locale: "th_TH",
    siteName: og.locale === "en_US" ? SITE_NAME_EN : SITE_NAME, // หน้าภาษาอังกฤษ = Hengsiri (8 ธ.ค. 2569 แบบ ก)
    images: [OG_IMAGE],
    ...(path && { url: path }),
    ...og,
  };
}

// ชื่อหน้าบน Google ไม่เกิน 70 ตัวอักษร (นับสระและวรรณยุกต์ตัวละ 1 แบบเดียวกับคำสั่งงาน)
// ชื่อที่ต่อท้าย " · เฮงศิริ" แล้วเกิน 70 → ไม่ต่อท้าย ให้คำหลักของหน้าโชว์ครบแทน (ท้ายชื่อเดิม " | หลอมทองพัทยา" เปลี่ยน 8 ธ.ค. 2569)
const TITLE_MAX = 70;
const SUFFIX_LEN = [...` · ${SITE_NAME}`].length; // ต้องตรงกับ title.template ใน app/layout.js
// ชื่อที่มีคำว่า "เฮงศิริ" อยู่แล้ว (เช่นหน้าสาขาพัทยาใต้) ไม่ต่อท้ายซ้ำ (8 ธ.ค. 2569)
export function fitTitle(title) {
  return title.includes(SITE_NAME) || [...title].length + SUFFIX_LEN > TITLE_MAX ? { absolute: title } : title;
}
