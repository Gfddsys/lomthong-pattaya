import { servicesData } from "../data/services";
import { BRANCHES } from "../data/branches";
import { AREAS } from "../data/areas";
import { getAutoArticles } from "../lib/articles";
import { SITE_URL } from "@/data/site";
import { EN_PAGES, EN_FOR_TH } from "@/data/enPages";
import { EN_BRANCH_PAGES, EN_BRANCH_UPDATED } from "@/data/enBranchPages";
import { WATCH_BRANDS } from "@/data/watchBrands";
import { VIDEOS, KHLIP_UPDATED } from "@/data/videos";
import { HISTORY_READY } from "@/data/goldHistory";
import { SEMET_FLAGS, SEMET_PAGES } from "@/data/semetChonburi";

export default function sitemap() {
  const baseUrl = SITE_URL;
  // วันแก้ไขเนื้อหาจริงครั้งล่าสุด — อัปเดตค่านี้เมื่อมีการแก้เนื้อหาเว็บครั้งใหญ่
  // (อย่าใช้ new Date() เพราะจะทำให้ lastmod ขยับทุกครั้งที่ regenerate = โกหก Googlebot)
  const LASTMOD = new Date("2026-11-10"); // 10 พ.ย. ชื่อหน้า/หัวข้อหน้าสาขาให้คำหลอมทองนำ + โปร 1,500
  const AREAS_LASTMOD = new Date("2026-11-10"); // 10 พ.ย. หน้าชลบุรีครอบคลุมบางแสน หนองมน บ้านสวน บางพระ + โปร 1,500
  const EN_LASTMOD = new Date("2026-12-08"); // 8 ธ.ค. บอกครบ 3 สาขา + BreadcrumbList (คำสั่งงาน SEO รอบ 2 ข้อ 4) · ก่อนหน้า 1 พ.ย. เวลาเปิดสาขาพัทยาใต้ใหม่
  const HOME_LASTMOD = new Date("2026-12-19"); // 19 ธ.ค. หัวข้อใหญ่ใส่คำหลอมทองกลับ · ก่อนหน้า 8 ธ.ค. ส่วนขายทองพัทยา 4 บรรทัด + เวลาเปิด + การ์ดรับซื้อทองรูปพรรณ/ทองคำแท่ง (คำสั่งงาน SEO ข้อ 14) · ก่อนหน้า: 2 ธ.ค. สรุปร้าน หัวข้อขายทอง การ์ดเงินแท้ (แผนคีย์เวิร์ด 28 พ.ย.) · ก่อนหน้า: 25 พ.ย. // 25 พ.ย. หน้าแรกเพิ่มสาขาชลบุรี (การ์ดสาขาที่ 3)
  // หน้า "ร้านหลอมทองใกล้ฉัน": 25 พ.ย. เพิ่มสาขาชลบุรีในตัวหาสาขา · เดิมค้างที่ 20 ต.ค. Google จึงไม่กลับมาอ่านเลยตั้งแต่วันนั้น (เช็ก 26 พ.ย.)
  const NEAR_LASTMOD = new Date("2026-11-25");
  // หน้าแรกภาษาไทย ↔ หน้าภาษาอังกฤษ เป็นคู่ภาษากัน (hreflang)
  const LANGS = { th: baseUrl, en: `${baseUrl}/en` };

  // คู่ภาษา ไทย ↔ อังกฤษ ของหน้าที่มีฉบับอังกฤษ (data/enPages.js)
  const pairLangs = (thPath) => ({ th: `${baseUrl}${thPath}`, en: `${baseUrl}${EN_FOR_TH[thPath]}` });

  const servicePages = servicesData.map((service) => {
    const path = `/services/${service.slug}`;
    return {
      url: `${baseUrl}${path}`,
      // บริการที่แก้เนื้อหาทีหลังมีวันที่ของตัวเอง (updated ใน data/services.js)
      lastModified: service.updated ? new Date(service.updated) : LASTMOD,
      changeFrequency: "monthly",
      priority: 0.8,
      ...(EN_FOR_TH[path] && { alternates: { languages: pairLangs(path) } }),
    };
  });

  const EN_GUIDES_LASTMOD = new Date("2026-12-08"); // 8 ธ.ค. ป้ายบนหัวหน้าและท้ายหน้าบอกครบ 3 สาขา (ข้อ 4 รอบ 2) · เดิม 19 ต.ค. วันที่เพิ่มหน้าอังกฤษชุดที่ 2
  const enGuidePages = [
    ...EN_PAGES.map((p) => ({ url: `${baseUrl}/en/${p.slug}`, langs: p.thPath ? pairLangs(p.thPath) : null, updated: p.updated })),
    { url: `${baseUrl}/en/gold-price-today`, langs: pairLangs("/rakha-thong-wan-nee") },
  ].map(({ url, langs, updated }) => ({
    url,
    lastModified: updated ? new Date(updated) : EN_GUIDES_LASTMOD, // หน้าที่แก้ทีหลังใส่ "updated" ใน data/enPages.js
    changeFrequency: "monthly",
    priority: 0.7,
    ...(langs && { alternates: { languages: langs } }),
  }));

  // หน้าสาขาภาษาอังกฤษ (data/enBranchPages.js) คู่ภาษากับหน้าสาขาไทย (ข้อ 4 รอบ 2 · 8 ธ.ค. 2569)
  const enBranchPages = EN_BRANCH_PAGES.map((p) => ({
    url: `${baseUrl}/en/branch/${p.slug}`,
    lastModified: new Date(EN_BRANCH_UPDATED),
    changeFrequency: "monthly",
    priority: 0.7,
    alternates: { languages: pairLangs(`/branch/${p.branch}`) },
  }));

  // บทความอัตโนมัติจาก content/articles/*.json — เพิ่มเข้า sitemap เองโดยไม่ต้องแก้ไฟล์นี้
  const autoArticlePages = getAutoArticles().map((a) => ({
    url: `${baseUrl}/blog/${a.slug}`,
    lastModified: new Date(a.updatedIso),
    // บทความที่มีฉบับอังกฤษ (data/enPages.js) → ประกาศคู่ภาษาใน sitemap ทั้งสองฝั่ง (เดิมมีแค่ฝั่งอังกฤษ · ข้อ 4 รอบ 2)
    ...(EN_FOR_TH[`/blog/${a.slug}`] && { alternates: { languages: pairLangs(`/blog/${a.slug}`) } }),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // หน้าสาขา: ใช้วันที่ปรับข้อมูลสาขาจริง (updated ใน data/branches.js = วันเดียวกับที่โชว์บนหน้า)
  const branchPages = BRANCHES.map((b) => ({
    url: `${baseUrl}/branch/${b.slug}`,
    // คู่ภาษากับหน้าสาขาภาษาอังกฤษ /en/branch/<slug> (ข้อ 4 รอบ 2 · 8 ธ.ค. 2569)
    ...(EN_FOR_TH[`/branch/${b.slug}`] && { alternates: { languages: pairLangs(`/branch/${b.slug}`) } }),
    lastModified: b.updated ? new Date(b.updated) : LASTMOD,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const areaPages = AREAS.map((a) => ({
    url: `${baseUrl}/area/${a.slug}`,
    lastModified: a.updated ? new Date(a.updated) : AREAS_LASTMOD,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: HOME_LASTMOD,
      changeFrequency: "weekly",
      priority: 1,
      alternates: { languages: LANGS },
    },
    {
      url: `${baseUrl}/en`,
      lastModified: EN_LASTMOD,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: { languages: LANGS },
    },
    {
      // หน้ารวมบทความเปลี่ยนทุกครั้งที่มีบทความใหม่ → ใช้วันที่ของบทความล่าสุด
      url: `${baseUrl}/blog`,
      lastModified: autoArticlePages.reduce((latest, p) => (p.lastModified > latest ? p.lastModified : latest), LASTMOD),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      // ราคาเปลี่ยนทุกวัน → lastmod = วันนี้ (เนื้อหาเปลี่ยนจริง ไม่ได้หลอก Googlebot)
      url: `${baseUrl}/rakha-thong-wan-nee`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
      alternates: { languages: pairLangs("/rakha-thong-wan-nee") },
    },
    {
      // หน้ารวมทุกสาขาสำหรับคำค้น "…ใกล้ฉัน" (เพิ่ม 20 ต.ค. 2569) · แก้หน้านี้เมื่อไหร่ อัปเดต NEAR_LASTMOD ด้วย
      url: `${baseUrl}/ran-lomthong-klai-chan`,
      lastModified: NEAR_LASTMOD,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    // หน้ารับซื้อนาฬิการายแบรนด์ (data/watchBrands.js)
    ...WATCH_BRANDS.map((b) => ({
      url: `${baseUrl}/rap-sue-nalika/${b.slug}`,
      lastModified: new Date(b.updated ?? "2026-10-20"),
      changeFrequency: "monthly",
      priority: 0.7,
    })),
    // หน้าดูคลิป หน้าละ 1 คลิป (data/videos.js)
    { url: `${baseUrl}/khlip`, lastModified: new Date(KHLIP_UPDATED), changeFrequency: "monthly", priority: 0.6 },
    ...VIDEOS.map((v) => ({
      url: `${baseUrl}/khlip/${v.slug}`,
      lastModified: new Date(v.updated ?? KHLIP_UPDATED),
      changeFrequency: "monthly",
      priority: 0.5,
    })),
    // ราคาทองย้อนหลัง: ใส่ sitemap เมื่อข้อมูลครบ HISTORY_MIN_DAYS วัน (data/goldHistory.js)
    ...(HISTORY_READY
      ? [{ url: `${baseUrl}/rakha-thong-yon-lang`, lastModified: new Date(), changeFrequency: "daily", priority: 0.7 }]
      : []),
    ...enGuidePages,
    ...enBranchPages,
    ...branchPages,
    ...areaPages,
    ...servicePages,
    ...autoArticlePages,
    // หน้าเฮงศิริ สาขา 3 (หน้าโฆษณา Google Ads) — ใส่เมื่อพี่ให้ติดค้นหา (SEMET_FLAGS.indexable ใน data/semetChonburi.js)
    // และไม่ได้ชี้ canonical ไปหน้าอื่น (SEMET_FLAGS.canonical = /branch/chonburi ตั้งแต่ 8 ธ.ค. 2569 → ไม่ใส่ 4 หน้านี้)
    ...(SEMET_FLAGS.indexable && !SEMET_FLAGS.canonical
      ? SEMET_PAGES.map((p) => ({ url: `${baseUrl}${p.href}`, lastModified: new Date("2026-11-28"), changeFrequency: "monthly", priority: 0.6 }))
      : []),
    // นโยบายความเป็นส่วนตัว (เปิดให้ Google เก็บอยู่แล้ว · คำสั่งงาน SEO ข้อ 6 · 3 ธ.ค. 2569)
    // หน้า /reviews* ไม่ใส่: ตั้งใจ noindex เพราะเป็นหน้า QR ให้ลูกค้าในร้านกดรีวิว (app/reviews/layout.js)
    { url: `${baseUrl}/privacy`, lastModified: new Date("2026-12-09"), changeFrequency: "yearly", priority: 0.2 },
  ];
}
