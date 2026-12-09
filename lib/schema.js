import { SITE_URL } from "@/data/site";
import { CONTACT } from "@/data/contact";
import { BRANCHES, SHOP_PAYMENT_SCHEMA, mapsAppUrl, openingHoursSpec } from "@/data/branches";
import { GOLD_TYPE_SECTIONS, servicesData } from "@/data/services";
import { SITE_ALT_NAME, SITE_NAME, SITE_NAME_EN } from "@/data/siteSeo";

/* ============================================
   Schema.org ของร้าน — ที่เดียว ใช้ทั้ง app/layout.js (ทุกหน้า) และหน้าสาขา
   ============================================
   โครงสร้าง (24 ต.ค. 2026):
   - ร้านแม่ #business = Organization (แบรนด์ ไม่มีที่อยู่/พิกัดของตัวเอง) → สาขาเป็น subOrganization
     เดิมเป็น LocalBusiness ที่ใช้ที่อยู่/พิกัดซ้ำกับสาขาพัทยาใต้ → Google อาจเห็นเป็นร้านซ้อนกัน 2 ร้านที่จุดเดียว
   - แต่ละสาขา = JewelryStore (ประเภทเดียวกันทุกที่ที่ใช้ @id เดียวกัน) ผูกกลับด้วย parentOrganization
   - บริการจริงของร้าน (data/services.js) ใส่เป็น hasOfferCatalog ของทุกสาขา
     แต่ละบริการมี @id เดียวกับ schema Service ในหน้า /services/<slug> → Google รวมเป็นชุดเดียว
     + บริการย่อย "รับซื้อทองรูปพรรณ" "รับซื้อทองคำแท่ง" ต่อจากรับซื้อทองเก่า ชี้ไปหัวข้อในหน้า /services/gold-buying (คำสั่งงาน SEO ข้อ 14 · 8 ธ.ค. 2569)
   - areaServed ของแต่ละสาขา = เมืองที่ตั้งสาขา (city ใน data/branches.js) (ข้อ 14)
   ⚠️ ห้ามใส่ aggregateRating เอง (Google ไม่แสดงดาวให้รีวิวที่ร้านใส่เอง + เสี่ยงโดนลงโทษ)
*/

export const BUSINESS_ID = `${SITE_URL}/#business`;
export const branchId = (b) => `${SITE_URL}/branch/${b.slug}#business`;
export const serviceId = (slug) => `${SITE_URL}/services/${slug}#service`;

// ชื่อร้าน (SITE_NAME / SITE_ALT_NAME / SITE_NAME_EN) อยู่ที่ data/siteSeo.js ที่เดียว (8 ธ.ค. 2569 แบบ ก: เฮงศิริ เป็นชื่อหลัก)
const OG_IMAGE = `${SITE_URL}/images/og-cover.jpg`;

// ลิงก์ Google Maps แบบ CID = ตัวตนถาวรของหมุดใน Google (ไม่เปลี่ยนแม้เปลี่ยนชื่อหมุด)
const cidUrl = (b) => (b.cid ? `https://maps.google.com/?cid=${b.cid}` : null);

// รายการบริการจริงของสาขา: สาขาพัทยาทำได้ทุกบริการ · สาขาที่ระบุ services ใน data/branches.js ใส่เฉพาะบริการที่ยืนยันแล้ว
export const offersService = (b, slug) => !b?.services || b.services.includes(slug);
const serviceOffer = (id, name, url) => ({
  "@type": "Offer",
  itemOffered: { "@type": "Service", "@id": id, name, url },
});
// ชนิดทองที่ร้านรับซื้อ (คำสั่งงาน SEO ข้อ 14): AI ใช้คำ "รับซื้อทองรูปพรรณ" "รับซื้อทองคำแท่ง" จัดกลุ่มร้าน
// @id = ที่อยู่หัวข้อในหน้า /services/gold-buying (จุดลิงก์จาก GOLD_TYPE_SECTIONS ใน data/services.js)
const goldTypeOffers = () =>
  GOLD_TYPE_SECTIONS.map((t) => {
    const url = `${SITE_URL}/services/gold-buying#${t.id}`;
    return serviceOffer(url, t.name, url);
  });
export function offerCatalog(b) {
  return {
    "@type": "OfferCatalog",
    name: "บริการของร้านเฮงศิริ (หลอมทองพัทยา)",
    itemListElement: servicesData
      .filter((s) => offersService(b, s.slug))
      .flatMap((s) => [
        serviceOffer(serviceId(s.slug), s.title, `${SITE_URL}/services/${s.slug}`),
        ...(s.slug === "gold-buying" ? goldTypeOffers() : []),
      ]),
  };
}

// สาขา 1 แห่ง — extra ใช้เติมเฉพาะหน้า (เช่น รูปจริงในหน้าสาขา)
export function branchSchema(b, extra = {}) {
  return {
    "@type": "JewelryStore",
    "@id": branchId(b),
    // ชื่อสาขา = ชื่อหมุด Google ตรงทุกตัวอักษร (คำสั่งงาน SEO รอบ 2 ข้อ 1 · 8 ธ.ค. 2569)
    // ชื่อที่เว็บใช้เรียกสาขา (เช่น "เฮงศิริ สาขาพัทยาใต้") เป็นชื่อรอง · เดิม name = ชื่อเว็บเรียก, alternateName = ชื่อหมุด
    name: b.gbpName,
    alternateName: b.name,
    url: `${SITE_URL}/branch/${b.slug}`,
    image: OG_IMAGE,
    telephone: CONTACT.phoneE164,
    parentOrganization: { "@id": BUSINESS_ID },
    address: {
      "@type": "PostalAddress",
      streetAddress: b.streetAddress,
      addressLocality: b.locality,
      addressRegion: b.region,
      postalCode: b.postalCode,
      addressCountry: "TH",
    },
    geo: { "@type": "GeoCoordinates", latitude: b.lat, longitude: b.lng },
    // ลิงก์ถาวร (place_id + พิกัด) แทน maps.app.goo.gl ที่เป็นลิงก์ย่อและอาจเปลี่ยนปลายทางได้
    hasMap: mapsAppUrl(b),
    sameAs: [cidUrl(b), b.facebookUrl].filter(Boolean),
    priceRange: "฿",
    paymentAccepted: SHOP_PAYMENT_SCHEMA, // วิธีชำระเงินที่ร้านรับ (เจ้าของร้านยืนยัน 8 ธ.ค. 2569)
    openingHoursSpecification: openingHoursSpec(b),
    // พื้นที่ให้บริการ = เมืองที่ตั้งสาขา (คำสั่งงาน SEO ข้อ 14 · 8 ธ.ค. 2569)
    areaServed: { "@type": "City", name: b.city },
    hasOfferCatalog: offerCatalog(b),
    ...extra,
  };
}

// ร้านแม่ (แบรนด์) — ไม่มีที่อยู่/พิกัดของตัวเอง ที่ตั้งจริงอยู่ที่สาขา
export function organizationSchema(description) {
  return {
    "@type": "Organization",
    "@id": BUSINESS_ID,
    name: SITE_NAME,
    alternateName: [SITE_ALT_NAME, SITE_NAME_EN], // หลอมทองพัทยา, Hengsiri (เดิม name หลอมทองพัทยา · alternateName เฮงศิริ, Hengsiri)
    url: SITE_URL,
    description,
    logo: { "@type": "ImageObject", url: `${SITE_URL}/images/logo-512.png`, width: 512, height: 512 },
    image: OG_IMAGE,
    telephone: CONTACT.phoneE164,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: CONTACT.phoneE164,
      contactType: "customer service",
      areaServed: "TH",
      availableLanguage: ["th", "en"],
    },
    // บัญชีทางการของแบรนด์ (หมุด Google Maps อยู่ที่แต่ละสาขา ไม่ใช่ที่แบรนด์)
    // LINE ใช้หน้าบัญชี line.me แบบเดิม (ปุ่มในเว็บใช้ลิงก์เพิ่มเพื่อน lin.ee · 9 ธ.ค. 2569)
    sameAs: [CONTACT.facebookUrl, CONTACT.lineProfileUrl, CONTACT.tiktokUrl, CONTACT.youtubeUrl, CONTACT.instagramUrl],
    subOrganization: BRANCHES.map((b) => ({ "@id": branchId(b) })),
  };
}
