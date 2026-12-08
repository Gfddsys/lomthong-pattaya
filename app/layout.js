import "./globals.css";
import localFont from "next/font/local";
import { getUploadedImage } from "@/lib/getImage";
import { SITE_URL } from "@/data/site";
import { HOME_DESCRIPTION, HOME_TITLE, SITE_NAME } from "@/data/siteSeo";
import { OG_IMAGE } from "@/lib/seoMeta";
import ScrollAnimation from "@/components/ScrollAnimation";
import ClickTracker from "@/components/ClickTracker";
import EntryPopup from "@/components/EntryPopup";

/* แอนิเมชันทั้งเว็บ (ข้อความหัวเว็บเลื่อนขึ้น, ประกายทอง, จุดกะพริบ ฯลฯ) รอจนจอแรกแสดงเสร็จก่อนค่อยเล่น
   วัด 24 ต.ค. 2026: ถ้ามีแอนิเมชันวิ่งอยู่ตอนวาดจอแรก งานกราฟิกของมือถือเพิ่มเกือบเท่าตัว → จอแรกขึ้นช้า
   html[data-anim-wait] ส่งมากับ HTML (หยุดแอนิเมชันไว้ที่เฟรมแรก) → สคริปต์ท้ายหน้าเอาออกทันทีที่จอแรกขึ้น
   หน้าตาเหมือนเดิม แค่เริ่มเล่นหลังจอแรกแสดง · ไม่มี JS = เล่นตามปกติ (noscript) · กันพลาด: ปล่อยเองใน 3 วิ */
const START_ANIMATIONS = `(function(){var d=document.documentElement,done=false;function go(){if(done)return;done=true;d.removeAttribute('data-anim-wait')}var P=window.PerformanceObserver;if(P&&P.supportedEntryTypes&&P.supportedEntryTypes.indexOf('paint')>-1){new P(function(l){if(l.getEntriesByName('first-contentful-paint').length)go()}).observe({type:'paint',buffered:true})}else{requestAnimationFrame(function(){requestAnimationFrame(go)})}setTimeout(go,3000)})();`;

// ฟอนต์ Prompt แบบ self-host — ตัดเหลือเฉพาะตัวอักษรที่เว็บใช้ (ไทย + อังกฤษ/ตัวเลข/เครื่องหมาย) 1 ไฟล์ต่อน้ำหนัก
// เดิม next/font/google = 12 ไฟล์ 103 KB → 6 ไฟล์ 76 KB หน้าตาตัวอักษรเหมือนเดิมทุกตัว (วิธีสร้าง: scripts/subset-prompt-font.py)
const prompt = localFont({
  src: [
    { path: "./fonts/prompt-300.woff2", weight: "300", style: "normal" },
    { path: "./fonts/prompt-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/prompt-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/prompt-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/prompt-700.woff2", weight: "700", style: "normal" },
    { path: "./fonts/prompt-800.woff2", weight: "800", style: "normal" },
  ],
  display: "swap",
  variable: "--font-prompt",
});

/* ============================================
   ข้อมูล SEO หลัก - แก้ไขได้ที่นี่
   ============================================ */
// ชื่อเว็บ (SITE_NAME) · คำอธิบายร้าน (SITE_DESCRIPTION) · ชื่อและคำอธิบายหน้าแรก (HOME_TITLE / HOME_DESCRIPTION)
// ย้ายไป data/siteSeo.js (29 พ.ย. 2569) เพราะ JSON-LD ชุดใหญ่ใน app/@schema/default.js ใช้ด้วย — แก้ข้อความที่ไฟล์นั้น
// วางรูปจริงไว้ที่ public/images/uploads/hero/ เพื่อแทนที่รูปตัวอย่าง (ไม่ต้องเปลี่ยนชื่อไฟล์)
const HERO_IMAGE = getUploadedImage("hero", "/images/hero.png");
// รูปตัวแทนเว็บตอนแชร์ (OG_IMAGE 1200x630) และตัวช่วยแท็กแชร์ของแต่ละหน้า ย้ายไป lib/seoMeta.js (4 ธ.ค. 2569)

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    // ท้ายชื่อหน้า " · เฮงศิริ" (8 ธ.ค. 2569 แบบ ก · เดิม " | หลอมทองพัทยา") ต้องตรงกับ SUFFIX_LEN ใน lib/seoMeta.js
    template: `%s · ${SITE_NAME}`,
  },
  description: HOME_DESCRIPTION,
  keywords: [
    "หลอมทองพัทยา",
    "หลอมทอง",
    "รับซื้อทอง พัทยา",
    "รับซื้อทองเก่า",
    "รับหลอมทอง",
    "ร้านรับซื้อทอง ชลบุรี",
    "หลอมทองคำ",
    "รับซื้อทองชำรุด",
    "ตรวจสอบทอง",
    "ทองเก่า พัทยา",
    "รับซื้อเครื่องประดับ",
    "หลอมทอง ชลบุรี",
    "ร้านทอง พัทยา",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  openGraph: {
    type: "website",
    locale: "th_TH",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [OG_IMAGE],
  },
  // twitter ตั้งแค่ชนิดการ์ด · ชื่อ คำอธิบาย รูป Next.js เติมจาก openGraph ของแต่ละหน้าให้เอง
  // (เดิมตั้งชื่อและคำอธิบายหน้าแรกไว้ตรงนี้ เลยทุกหน้าส่งข้อความของหน้าแรกในแท็ก twitter · แก้ 4 ธ.ค. 2569)
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // canonical ของหน้าแรกย้ายไปประกาศที่ app/page.js เอง
  // (กันหน้าอื่นที่ลืมประกาศ canonical แล้ว inherit "/" จาก root โดยไม่ตั้งใจ = §2.3 metadata merge trap)
  verification: {
    // google: "YOUR_GOOGLE_VERIFICATION_CODE", // ← ใส่ Google Search Console Verification Code
  },
};

/* JSON-LD ข้อมูลร้านชุดใหญ่ของทั้งเว็บ (schemaData) ย้ายไป app/@schema/default.js (29 พ.ย. 2569)
   ยังอยู่ใน <head> ทุกหน้าเหมือนเดิม ผ่านช่อง {schema} ด้านล่าง · ยกเว้นหน้าที่มีไฟล์ของตัวเองใน app/@schema/ */

export default function RootLayout({ children, schema }) {
  return (
    <html lang="th" className={prompt.variable} data-anim-wait="" suppressHydrationWarning>
      <head>
        {/* Schema Markup for Google — ชุดใหญ่จาก app/@schema/default.js (4 หน้าสาขา 3 /semet-chonburi ไม่ใส่: app/@schema/semet-chonburi/)
            ⚠️ อย่าเขียน {schema ?? <ชุดใหญ่ />}: หน้า 404 ไม่มีช่องนี้ และ Next.js ฝังหน้า 404 ไว้ในข้อมูลซ่อน (self.__next_f) ของทุกหน้า
            ถ้าใส่ชุดใหญ่ให้ 404 → 4 หน้าสาขา 3 จะมีข้อมูลพัทยาใต้ เนินพลับหวาน และตัวเลขโปรหลอมทอง กลับมาใน view-source (ทดสอบแล้ว 29 พ.ย. 2569)
            หน้า 404 จึงไม่มี JSON-LD ชุดใหญ่ ซึ่งไม่มีผล เพราะ Google ไม่เก็บหน้า 404 */}
        {schema}
        <noscript
          dangerouslySetInnerHTML={{
            __html: "<style>html[data-anim-wait] *,html[data-anim-wait] *::before,html[data-anim-wait] *::after{animation-play-state:running!important}</style>",
          }}
        />
        {/* ฟีดบทความ (app/blog/feed.xml) — ใส่ที่ layout เพราะ alternates ใน metadata ของแต่ละหน้าจะทับของ layout */}
        <link rel="alternate" type="application/rss+xml" title="บทความ เฮงศิริ" href="/blog/feed.xml" />
        {/* หมายเหตุ: ไม่ต้องใส่ <link rel="icon"> เองแล้ว เพราะ Next.js ดึง app/favicon.ico
            มาสร้าง tag นี้ให้อัตโนมัติอยู่แล้ว (ใส่ซ้ำจะได้ favicon tag ซ้ำ 2 อัน) */}
      </head>
      <body>
        <ScrollAnimation />
        {/* นับคลิกปุ่มโทร / LINE / ขอเส้นทาง → หลังบ้าน /admin/clicks */}
        <ClickTracker />
        {children}
        {/* ป๊อปอัปรูปตอนเข้าเว็บ (เปิด/ปิด และเปลี่ยนรูปที่ data/popup.js) */}
        <EntryPopup />
        <script dangerouslySetInnerHTML={{ __html: START_ANIMATIONS }} />
      </body>
    </html>
  );
}
