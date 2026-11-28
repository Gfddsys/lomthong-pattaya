/* ชิ้นส่วนที่ใช้ร่วมกันใน 4 หน้าของเฮงศิริ สาขา 3 (server components ทั้งหมด ไม่เพิ่ม JS ฝั่งเครื่องลูกค้า)
   ปุ่มโทร / LINE / นำทาง มี data-ads (ให้ AdsTag ยิง conversion) และ data-track (ให้ตัวนับคลิกของเว็บบอกตำแหน่ง) */
import Link from "next/link";
import Image from "next/image";
import { SEMET, SEMET_PAGES, SEMET_SHARE } from "@/data/semetChonburi";
import s from "./semet.module.css";

/* metadata ของแต่ละหน้า: title / description / canonical และ meta สำหรับแชร์ (og: twitter:) เป็นของสาขา 3 ทั้งหมด
   og:title = twitter:title = <title> · og:description = twitter:description = meta description · og:url = canonical
   Next.js รวม metadata แบบตื้น: openGraph / twitter / keywords ที่ตั้งตรงนี้ทับของ app/layout.js ทั้งก้อน เฉพาะหน้านี้ */
export function semetMetadata({ path, title, description }) {
  return {
    title: { absolute: title },
    description,
    keywords: SEMET_SHARE.keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "th_TH",
      url: path,
      siteName: SEMET_SHARE.siteName,
      title,
      description,
      images: [SEMET_SHARE.image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: SEMET_SHARE.image.url, alt: SEMET_SHARE.image.alt }],
    },
  };
}

// รูปหน้าร้านจริง (data/semetChonburi.js → SEMET_PHOTOS) · ไม่ใส่ priority เพราะอยู่ใต้จอแรก ให้โหลดตอนเลื่อนถึง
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
export function BigButtons({ track, lineLabel = "แชท LINE" }) {
  return (
    <div className={s.bigButtons} data-track={track}>
      <a href={SEMET.phoneHref} className={`${s.bigBtn} ${s.btnCall}`} data-ads="call">
        <PhoneIcon />
        โทร {SEMET.phoneDisplay}
      </a>
      <a href={SEMET.lineUrl} target="_blank" rel="noopener noreferrer" className={`${s.bigBtn} ${s.btnLine}`} data-ads="line">
        <LineIcon />
        {lineLabel}
      </a>
      <a href={SEMET.directionsUrl} target="_blank" rel="noopener noreferrer" className={`${s.bigBtn} ${s.btnMap}`} data-ads="directions">
        <PinIcon />
        นำทางมาร้าน
      </a>
    </div>
  );
}

// ชื่อ ที่อยู่ เวลาเปิด เบอร์โทร — ชุดเดียวกันทุกหน้า (ตรงกับ Google Maps)
export function Facts() {
  return (
    <ul className={s.facts}>
      <li>
        <span className={s.factLabel}>ร้าน</span>
        {SEMET.name}
      </li>
      <li>
        <span className={s.factLabel}>ที่อยู่</span>
        {SEMET.address}
      </li>
      <li>
        <span className={s.factLabel}>เวลา</span>
        {SEMET.hours}
      </li>
      <li>
        <span className={s.factLabel}>โทร</span>
        <a href={SEMET.phoneHref} className={s.textLink} data-ads="call" data-track="สาขา 3 ข้อมูลร้าน">
          {SEMET.phoneDisplay}
        </a>
        {SEMET.showPhone2 ? (
          <>
            {" · "}
            <a href={SEMET.phone2Href} className={s.textLink} data-ads="call" data-track="สาขา 3 ข้อมูลร้าน">
              {SEMET.phone2Display}
            </a>
          </>
        ) : null}
      </li>
    </ul>
  );
}

// ลิงก์ไปหน้าอื่นของสาขา 3 (ท้ายเนื้อหาแต่ละหน้า)
export function OtherPages({ current }) {
  return (
    <section className={s.section} aria-labelledby="semet-more">
      <h2 id="semet-more" className={s.h2}>
        หน้าอื่นของ{SEMET.shortName}
      </h2>
      <ul className={s.pageLinks}>
        {SEMET_PAGES.filter((p) => p.href !== current).map((p) => (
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
export function ActionBar() {
  return (
    <nav className={s.actionBar} aria-label={`ติดต่อ${SEMET.shortName}`} data-track="สาขา 3 แถบปุ่มลอย">
      <a href={SEMET.phoneHref} className={`${s.actionBtn} ${s.btnCall}`} data-ads="call" aria-label={`โทร ${SEMET.phoneDisplay}`}>
        <PhoneIcon />
        โทร
      </a>
      <a
        href={SEMET.lineUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`${s.actionBtn} ${s.btnLine}`}
        data-ads="line"
        aria-label={`แชท LINE ${SEMET.shortName}`}
      >
        <LineIcon />
        LINE
      </a>
      <a
        href={SEMET.directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`${s.actionBtn} ${s.btnMap}`}
        data-ads="directions"
        aria-label={`นำทางไป${SEMET.shortName} ด้วย Google Maps`}
      >
        <PinIcon />
        นำทาง
      </a>
    </nav>
  );
}

// JSON-LD ของหน้า: WebPage ที่ชี้ไปร้านสาขา 3 (@id เดียวกับ schema หลัก) + ข้อมูลร้านครบ (ไม่มีรายการบริการชุดเว็บหลัก)
export function pageJsonLd({ siteUrl, path, title, description, faq }) {
  const storeId = `${siteUrl}${SEMET.schemaId}`;
  const url = `${siteUrl}${path}`;
  const graph = [
    {
      "@type": "JewelryStore",
      "@id": storeId,
      name: SEMET.name,
      alternateName: SEMET.gbpName,
      // หน้าสาขา 3 บนเว็บหลัก (@id เดียวกัน) · รูปหน้าร้านสาขา 3 · ช่วงราคาแบบเดียวกับทุกสาขา (lib/schema.js)
      url: storeId.split("#")[0],
      image: `${siteUrl}${SEMET_SHARE.image.url}`,
      priceRange: "฿",
      telephone: SEMET.phoneE164,
      address: {
        "@type": "PostalAddress",
        streetAddress: SEMET.streetAddress,
        addressLocality: SEMET.locality,
        addressRegion: SEMET.region,
        postalCode: SEMET.postalCode,
        addressCountry: "TH",
      },
      geo: { "@type": "GeoCoordinates", latitude: SEMET.lat, longitude: SEMET.lng },
      hasMap: SEMET.mapsUrl,
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: SEMET.opens,
        closes: SEMET.closes,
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
