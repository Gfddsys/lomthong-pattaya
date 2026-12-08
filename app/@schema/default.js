import { BRANCHES } from "@/data/branches";
import { SITE_URL } from "@/data/site";
import { HOME_DESCRIPTION, HOME_TITLE, SITE_ALT_NAME, SITE_DESCRIPTION, SITE_NAME } from "@/data/siteSeo";
import { BUSINESS_ID, branchSchema, organizationSchema } from "@/lib/schema";

/* ช่อง @schema (parallel route ของ app/layout.js) = JSON-LD ข้อมูลร้านชุดใหญ่ใน <head>
   - ทุกหน้าใช้ไฟล์นี้ → <script> ชุดเดิม ข้อความเดิม ตำแหน่งเดิม (ย้ายมาจาก app/layout.js 29 พ.ย. 2569)
   - หน้าที่มีไฟล์ของตัวเองใน app/@schema/ ใช้ไฟล์นั้นแทน: ตอนนี้มีแค่ 4 หน้าเฮงศิริ สาขา 3 (app/@schema/semet-chonburi/)
     ซึ่งไม่ใส่ชุดนี้ เพราะคำสั่งงานพี่ 29 พ.ย.: JSON-LD ของ 4 หน้านั้นต้องเป็นของสาขา 3 ล้วน ห้ามมีข้อมูลสาขาพัทยา
   - ชื่อไฟล์ต้องเป็น default.js (Next.js ใช้ไฟล์นี้กับทุก URL ที่ช่องนี้ไม่มีหน้าเฉพาะ)
   - หน้า 404 ไม่มีช่องนี้ → ไม่มีชุดนี้ (ตั้งใจ เหตุผลใน app/layout.js ตรง {schema}) */

/* ============================================
   Schema Markup (Structured Data) สำหรับ Google
   ============================================ */
const schemaData = {
  "@context": "https://schema.org",
  "@graph": [
    // ร้านแม่ = แบรนด์ (Organization) · สาขา = JewelryStore แต่ละแห่ง — รายละเอียดใน lib/schema.js
    organizationSchema(SITE_DESCRIPTION),
    ...BRANCHES.map((b) => branchSchema(b)),
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: SITE_ALT_NAME, // ชื่อเว็บเดิม (8 ธ.ค. 2569 แบบ ก)
      description: SITE_DESCRIPTION,
      publisher: { "@id": BUSINESS_ID },
      inLanguage: "th",
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: HOME_TITLE,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": BUSINESS_ID },
      description: HOME_DESCRIPTION,
      inLanguage: "th",
    },
  ],
};

export default function SiteSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}
