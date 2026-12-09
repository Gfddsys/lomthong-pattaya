/* ชิ้นส่วนที่ใช้ร่วมกันในหน้าโฆษณาของสาขา (server components ทั้งหมด ไม่เพิ่ม JS ฝั่งเครื่องลูกค้า)
   - 4 หน้าเฮงศิริ สาขา 3 (/semet-chonburi) ไม่ส่ง site → ใช้ค่าเริ่มต้น SEMET_SITE (หน้าออกมาเหมือนเดิมทุกตัวอักษร)
   - 4 หน้าเฮงศิริ สาขาพัทยาใต้ (/pattaya-tai, 29 พ.ย. 2569) ส่ง site={TAI_SITE} (data/pattayaTaiAds.js)
   ปุ่มโทร / LINE / นำทาง มี data-ads (ให้ AdsTag ยิง conversion) และ data-track (ให้ตัวนับคลิกของเว็บบอกตำแหน่ง) */
import Link from "next/link";
import Image from "next/image";
import { SEMET_SITE } from "@/data/semetChonburi";
import { SHOP_PAYMENT_SCHEMA } from "@/data/branches";
import s from "./semet.module.css";

/* metadata ของแต่ละหน้า: title / description / canonical และ meta สำหรับแชร์ (og: twitter:) เป็นของสาขานั้นทั้งหมด
   og:title = twitter:title = <title> · og:description = twitter:description = meta description · og:url = ที่อยู่หน้าตัวเอง
   canonical = หน้าตัวเอง เว้นแต่ชุดนั้นตั้งหน้าหลักไว้ที่ flags.canonical (สาขา 3 → /branch/chonburi · ข้อ 5 รอบ 2 แบบ ข 8 ธ.ค. 2569)
   Next.js รวม metadata แบบตื้น: openGraph / twitter / keywords ที่ตั้งตรงนี้ทับของ app/layout.js ทั้งก้อน เฉพาะหน้านี้ */
export function semetMetadata({ path, title, description, site = SEMET_SITE }) {
  const share = site.share;
  return {
    title: { absolute: title },
    description,
    keywords: share.keywords,
    alternates: { canonical: site.flags?.canonical || path },
    openGraph: {
      type: "website",
      locale: "th_TH",
      url: path,
      siteName: share.siteName,
      title,
      description,
      images: [share.image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: share.image.url, alt: share.image.alt }],
    },
  };
}

// รูปหน้าร้านจริง (data → *_PHOTOS) · ไม่ใส่ priority เพราะอยู่ใต้จอแรก ให้โหลดตอนเลื่อนถึง
export function Photo({ photo }) {
  return (
    <figure className={s.photo}>
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes="(max-width: 760px) 100vw, 728px"
        style={{ width: "100%", height: "auto" }}
      />
      <figcaption className={s.caption}>{photo.caption}</figcaption>
    </figure>
  );
}

export function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.36 11.36 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z" />
    </svg>
  );
}

export function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
    </svg>
  );
}

export function LineIcon() {
  // eslint-disable-next-line @next/next/no-img-element -- ไอคอน SVG เล็กในเว็บเอง next/image ไม่ช่วยอะไร
  return <img src="/images/icons/line.svg" alt="" width={24} height={24} />;
}

// ปุ่มใหญ่ 3 ปุ่มในเนื้อหา (นอกจากแถบลอยล่างจอ)
export function BigButtons({ track, lineLabel = "แชท LINE", site = SEMET_SITE }) {
  const b = site.info;
  return (
    <div className={s.bigButtons} data-track={track}>
      <a href={b.phoneHref} className={`${s.bigBtn} ${s.btnCall}`} data-ads="call">
        <PhoneIcon />
        โทร {b.phoneDisplay}
      </a>
      <a href={b.lineUrl} target="_blank" rel="noopener noreferrer" className={`${s.bigBtn} ${s.btnLine}`} data-ads="line">
        <LineIcon />
        {lineLabel}
      </a>
      <a href={b.directionsUrl} target="_blank" rel="noopener noreferrer" className={`${s.bigBtn} ${s.btnMap}`} data-ads="directions">
        <PinIcon />
        นำทางมาร้าน
      </a>
    </div>
  );
}

// ชื่อ ที่อยู่ เวลาเปิด เบอร์โทร — ชุดเดียวกันทุกหน้า (ตรงกับ Google Maps)
export function Facts({ site = SEMET_SITE }) {
  const b = site.info;
  const track = `${site.trackPrefix} ข้อมูลร้าน`;
  return (
    <ul className={s.facts}>
      <li>
        <span className={s.factLabel}>ร้าน</span>
        {b.name}
      </li>
      <li>
        <span className={s.factLabel}>ที่อยู่</span>
        {b.address}
      </li>
      <li>
        <span className={s.factLabel}>เวลา</span>
        {b.hours}
      </li>
      <li>
        <span className={s.factLabel}>โทร</span>
        <a href={b.phoneHref} className={s.textLink} data-ads="call" data-track={track}>
          {b.phoneDisplay}
        </a>
        {b.showPhone2 ? (
          <>
            {" · "}
            <a href={b.phone2Href} className={s.textLink} data-ads="call" data-track={track}>
              {b.phone2Display}
            </a>
          </>
        ) : null}
      </li>
    </ul>
  );
}

// โปรหลอมทอง (หน้าแรก + หน้าทองของสาขาพัทยาใต้) — ข้อความจาก data/meltBonus.js ผ่าน TAI_PROMO
export function MeltPromo({ promo }) {
  return (
    <div className={s.promo}>
      <p className={s.promoHook}>
        {promo.hookParts[0]} <span className={s.promoNum}>{promo.hookParts[1]}</span>
      </p>
      <p className={s.promoLine}>{promo.line}</p>
      <p className={s.promoTerms}>{promo.terms}</p>
    </div>
  );
}

// ลิงก์ไปหน้าอื่นของสาขาเดียวกัน (ท้ายเนื้อหาแต่ละหน้า)
export function OtherPages({ current, site = SEMET_SITE }) {
  const id = `${site.key}-more`;
  return (
    <section className={s.section} aria-labelledby={id}>
      <h2 id={id} className={s.h2}>
        หน้าอื่นของ{site.info.shortName}
      </h2>
      <ul className={s.pageLinks}>
        {site.pages
          .filter((p) => p.href !== current)
          .map((p) => (
            <li key={p.href}>
              <Link href={p.href} className={s.pageLink}>
                {p.label}
              </Link>
            </li>
          ))}
      </ul>
    </section>
  );
}

// แถบปุ่มลอยติดล่างจอ 3 ปุ่ม: โทร · LINE · นำทาง
export function ActionBar({ site = SEMET_SITE }) {
  const b = site.info;
  return (
    <nav className={s.actionBar} aria-label={`ติดต่อ${b.shortName}`} data-track={`${site.trackPrefix} แถบปุ่มลอย`}>
      <a href={b.phoneHref} className={`${s.actionBtn} ${s.btnCall}`} data-ads="call" aria-label={`โทร ${b.phoneDisplay}`}>
        <PhoneIcon />
        โทร
      </a>
      <a
        href={b.lineUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`${s.actionBtn} ${s.btnLine}`}
        data-ads="line"
        aria-label={`แชท LINE ${b.shortName}`}
      >
        <LineIcon />
        LINE
      </a>
      <a
        href={b.directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`${s.actionBtn} ${s.btnMap}`}
        data-ads="directions"
        aria-label={`นำทางไป${b.shortName} ด้วย Google Maps`}
      >
        <PinIcon />
        นำทาง
      </a>
    </nav>
  );
}

// JSON-LD ของหน้า: WebPage ที่ชี้ไปร้านของสาขานั้น (@id เดียวกับ schema หลัก) + ข้อมูลร้านครบ (ไม่มีรายการบริการชุดเว็บหลัก)
export function pageJsonLd({ siteUrl, path, title, description, faq, site = SEMET_SITE }) {
  const b = site.info;
  const storeId = `${siteUrl}${b.schemaId}`;
  const url = `${siteUrl}${path}`;
  const graph = [
    {
      "@type": "JewelryStore",
      "@id": storeId,
      // ชื่อหลัก = ชื่อหมุด Google ตรงทุกตัวอักษร เหมือน schema ของเว็บหลัก (ข้อมูลเพิ่มเติมจากร้าน 8 ธ.ค. 2569)
      // ชื่อที่หน้าโฆษณาใช้เรียกสาขา (เช่น "เฮงศิริ สาขาพัทยาใต้") เป็นชื่อรอง · ตัวตรวจ scripts/check-semet.mjs และ check-pattaya-tai.mjs เช็กทั้งคู่
      name: b.gbpName,
      alternateName: b.name,
      // หน้าสาขาบนเว็บหลัก (@id เดียวกัน) · รูปหน้าร้านของสาขา · ช่วงราคาแบบเดียวกับทุกสาขา (lib/schema.js)
      url: storeId.split("#")[0],
      image: `${siteUrl}${site.share.image.url}`,
      priceRange: "฿",
      paymentAccepted: SHOP_PAYMENT_SCHEMA, // วิธีชำระเงินที่ร้านรับ (data/branches.js · เจ้าของร้านยืนยัน 8 ธ.ค. 2569)
      telephone: b.phoneE164,
      address: {
        "@type": "PostalAddress",
        streetAddress: b.streetAddress,
        addressLocality: b.locality,
        addressRegion: b.region,
        postalCode: b.postalCode,
        addressCountry: "TH",
      },
      geo: { "@type": "GeoCoordinates", latitude: b.lat, longitude: b.lng },
      hasMap: b.mapsUrl,
      // เวลาเปิดหลายช่วง (เช่น พัทยาใต้ วันธรรมดา/เสาร์-อาทิตย์) ใส่ใน hoursSpec · ไม่มี = เปิดทุกวันเวลาเดียว
      openingHoursSpecification: b.hoursSpec || {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: b.opens,
        closes: b.closes,
      },
    },
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: title,
      description,
      about: { "@id": storeId },
      inLanguage: "th",
    },
  ];
  if (faq?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

export function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
