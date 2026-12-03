import Link from "next/link";
import { notFound } from "next/navigation";
import { AREAS, getArea } from "@/data/areas";
import { BRANCHES, hoursShort } from "@/data/branches";
import { CONTACT } from "@/data/contact";
import { MELT_BONUS_HOOK } from "@/data/meltBonus";
import { SITE_URL } from "@/data/site";
import { fitTitle, pageOpenGraph } from "@/lib/seoMeta";
import MeltPromo from "@/components/MeltPromo";

export const dynamicParams = false;

export function generateStaticParams() {
  return AREAS.map((a) => ({ slug: a.slug }));
}

/* ระยะเส้นตรง (กม.) ระหว่าง 2 พิกัด — ระยะขับรถจริงจะไกลกว่านี้ ในหน้าจึงบอกว่า "ระยะเส้นตรง" ชัดเจน */
function distanceKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

function branchesByDistance(area) {
  return BRANCHES.map((b) => ({
    ...b,
    km: distanceKm(area.lat, area.lng, b.lat, b.lng),
    // ไม่ใส่ origin → Google Maps ใช้ตำแหน่งปัจจุบันของลูกค้าเป็นจุดเริ่ม
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${b.lat},${b.lng}`,
  })).sort((x, y) => x.km - y.km);
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) return {};
  const [nearest] = branchesByDistance(area);
  // พื้นที่ที่เน้นคำค้นอื่น (เช่น "หลอมทอง ชลบุรี") ตั้ง title/description/h1/label เองใน data/areas.js
  const title = area.title ?? `รับซื้อทอง ${area.name} · ขายทอง หลอมทอง ใกล้${area.name}`;
  // คำอธิบาย: คำค้นของย่าน (รับซื้อทอง + ชื่อย่าน) นำ ตามด้วยโปรหลอมทอง (data/meltBonus.js) · ไม่เกิน 160 ตัวอักษร
  // 4 ธ.ค. 2569 (คำสั่งงาน SEO ข้อ 9): เดิมโปรนำและยาวเกิน 160 Google ตัดท้าย · ย่านที่ตั้งคำอธิบายเองใน data/areas.js ใช้ข้อความนั้นตรง ๆ
  const description =
    area.description ??
    `รับซื้อทอง ${area.name} ขายทองเก่า ทองหัก ทองเค ได้ที่${nearest.shortName} ห่างประมาณ ${Math.round(nearest.km)} กม. · ${MELT_BONUS_HOOK} · ตรวจ XRF ฟรี จ่ายเงินสดทันที เปิดทุกวัน`;
  return {
    title: fitTitle(title),
    description,
    keywords: area.keywords,
    alternates: { canonical: `/area/${area.slug}` },
    openGraph: pageOpenGraph({ path: `/area/${area.slug}`, title, description }),
  };
}

export default async function AreaPage({ params }) {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) notFound();

  const all = branchesByDistance(area);
  // ทุกสาขาให้บริการเหมือนกัน (ร้านยืนยัน 25 พ.ย. 2569) → สาขาหลักของหน้า = สาขาที่ใกล้ย่านนี้ที่สุด
  const nearest = all[0];
  // รายการสาขา: สาขาพัทยาทุกสาขา + สาขาเมืองอื่นเฉพาะที่ใกล้ย่านนี้กว่าสาขาพัทยา (ศรีราชา → สาขาชลบุรี)
  // หน้าย่านในพัทยาจึงไม่ขึ้นสาขาที่อยู่ไกล 40-50 กม.
  const nearestPattaya = all.find((b) => b.city === "พัทยา");
  const branches = all.filter((b) => b.city === "พัทยา" || b.km < nearestPattaya.km);
  const pageUrl = `${SITE_URL}/area/${area.slug}`;
  const label = area.label ?? `รับซื้อทอง ${area.name}`;

  // Service + areaServed — บอก Google ว่าธุรกิจหลัก (entity เดียวกับ root layout) ให้บริการคนในพื้นที่นี้
  // ไม่ประกาศ LocalBusiness ใหม่ที่พื้นที่นี้ เพราะไม่มีหน้าร้านในย่าน
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: `รับซื้อทอง หลอมทอง สำหรับลูกค้า${area.name}`,
    serviceType: "รับซื้อทอง หลอมทอง",
    url: pageUrl,
    areaServed: {
      "@type": "Place",
      name: area.name,
      geo: { "@type": "GeoCoordinates", latitude: area.lat, longitude: area.lng },
    },
    provider: { "@id": `${SITE_URL}/#business` },
    availableChannel: branches.map((b) => ({
      "@type": "ServiceChannel",
      serviceLocation: { "@id": `${SITE_URL}/branch/${b.slug}#business` },
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: area.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "หน้าแรก", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: label, item: pageUrl },
    ],
  };

  return (
    <article className="blog-article">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <nav className="blog-article-nav" aria-label="Breadcrumb">
        <Link href="/" prefetch={false}>หน้าแรก</Link>
        <span>/</span>
        <span>{label}</span>
      </nav>

      <header className="blog-article-header">
        <h1>{area.h1 ?? `รับซื้อทอง ${area.name} — ขายทองใกล้${area.name} ได้ราคาตามเนื้อทองจริง`}</h1>
        <div className="blog-article-meta">
          <span>📍 ใกล้สุด: {nearest.shortName} (~{nearest.km.toFixed(1)} กม.)</span>
          <span>🔬 ตรวจ XRF ฟรี</span>
          <span>🕐 {hoursShort(nearest)}</span>
        </div>
      </header>

      <MeltPromo />

      <div className="blog-article-content">
        <p>{area.intro}</p>

        <h2>{`ร้านที่ใกล้${area.name}ที่สุด`}</h2>
        <p>
          ระยะด้านล่างเป็นระยะเส้นตรงจากใจกลาง{area.name} ระยะขับรถจริงจะไกลกว่านี้{" "}
          กด &quot;นำทาง&quot; เพื่อเปิดเส้นทางจากตำแหน่งของคุณใน Google Maps
        </p>
        <ul>
          {branches.map((b) => (
            <li key={b.slug}>
              <strong>
                <Link href={`/branch/${b.slug}`}>{b.shortName}</Link>
              </strong>{" "}
              — ประมาณ {b.km.toFixed(1)} กม. · {b.address} ·{" "}
              <a href={b.directionsUrl} target="_blank" rel="noopener noreferrer">
                นำทาง
              </a>
            </li>
          ))}
        </ul>

        <p>
          อยู่ที่อื่นหรือกำลังเดินทาง กด <Link href="/ran-lomthong-klai-chan">หาร้านหลอมทองใกล้ฉัน</Link> ดูสาขาที่ใกล้ตำแหน่งของคุณและเปิดอยู่ตอนนี้
        </p>

        <h2>เส้นทางจาก{area.name}</h2>
        <p>{area.route}</p>

        {area.sections.map((s) => (
          <section key={s.h}>
            <h2>{s.h}</h2>
            <p>{s.p}</p>
            {s.links?.length > 0 && (
              <ul>
                {s.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <h2>คำถามจากลูกค้า{area.name}</h2>
        {area.faq.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </div>

      <div className="blog-article-cta">
        <h3>มาจาก{area.name} แวะ{nearest.shortName}ได้เลย</h3>
        <p>{nearest.address} · {nearest.hours} · ใช้บัตรประชาชนตัวจริง ไม่มีใบเสร็จก็ขายได้</p>
        <div className="blog-article-cta-actions">
          <a href={nearest.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            🧭 นำทางไป{nearest.shortName}
          </a>
          <a href={CONTACT.phoneHref} className="btn btn-outline">
            📞 โทร {CONTACT.phoneDisplay}
          </a>
        </div>
      </div>

      <nav className="blog-article-nav" aria-label="พื้นที่อื่น" style={{ marginTop: "var(--space-2xl)" }}>
        <span>พื้นที่อื่น:</span>
        {AREAS.filter((x) => x.slug !== area.slug).map((x) => (
          <Link key={x.slug} href={`/area/${x.slug}`}>{x.name}</Link>
        ))}
      </nav>
    </article>
  );
}
