import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RichText } from "@/components/ContentBlocks";
import { EN_BRANCH_PAGES, EN_BRANCH_UPDATED, VIA_EN, getEnBranchPage } from "@/data/enBranchPages";
import { getBranch, hoursEn, hoursEnParts } from "@/data/branches";
import { CONTACT } from "@/data/contact";
import { SITE_URL } from "@/data/site";
import { pageOpenGraph } from "@/lib/seoMeta";
import { getUploadedImages } from "@/lib/getImage";

/* ============================================
   หน้าสาขาภาษาอังกฤษ /en/branch/<slug> (คำสั่งงาน SEO รอบ 2 ข้อ 4 · พี่เลือก "สร้างหน้าสาขา 3 หน้า" 8 ธ.ค. 2569)
   ============================================
   คู่ภาษากับหน้าสาขาไทย /branch/<slug> (hreflang ทั้งสองฝั่งผ่าน EN_FOR_TH ใน data/enPages.js)
   ข้อความแปลจากหน้าสาขาไทย (app/branch/[slug]/page.js) · ที่อยู่ เวลา แผนที่ ระยะทาง ดึงจาก data/branches.js
   ไม่ใส่: นาฬิกา · ขายฝาก/ไถ่ตั๋ว · โปรหลอมทองบวกเพิ่ม (หน้าอังกฤษทุกหน้าไม่มี) · แผนที่ฝัง (ปุ่มในแผนที่เป็นภาษาไทย)
   หัวข้อ (h1-h3) ใช้ตัวอักษร ASCII เท่านั้น (ฟอนต์ Prompt ตัดเฉพาะตัวที่ใช้ · scripts/subset-prompt-font.py)
   ตัวนับคลิก: การ์ดสรุปและกล่องท้ายหน้าตั้งชื่อส่วนเป็น "EN <ชื่อสาขาไทย>: ..." ดูยอดที่ /admin/clicks
*/
export const dynamicParams = false;

export function generateStaticParams() {
  return EN_BRANCH_PAGES.map((p) => ({ slug: p.slug }));
}

const GOLD_TRADERS = "https://www.goldtraders.or.th/";
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const enDate = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};
// ระยะเส้นตรงแบบเดียวกับหน้าสาขาไทย: ต่ำกว่า 1 กม. ปัดเป็น 50 เมตร · เว้นวรรคแบบไม่ตัดบรรทัด (จอมือถือไม่ให้ "m" ตกไปบรรทัดใหม่)
const dist = (km) => (km < 1 ? `${Math.round((km * 1000) / 50) * 50}\u00A0m` : `${km.toFixed(1)}\u00A0km`);
// เปิดถึง 21:00 ขึ้นไปทุกวัน (สาขาชลบุรี) → บอกว่าเลิกงานแล้วแวะมาได้ (เงื่อนไขเดียวกับหน้าสาขาไทย)
const isLate = (b) => b.schedule.every((t) => t.closes >= "21:00");

// จุดสังเกต: ชื่อไทยต้องตรงกับ nearby ใน data/branches.js (ไม่ตรง = build ไม่ผ่าน)
function landmarksOf(p, b) {
  return p.landmarks.map(([th, en]) => {
    const n = b.nearby?.find((x) => x.name === th);
    if (!n) throw new Error(`data/enBranchPages.js: ไม่พบ "${th}" ใน nearby ของสาขา ${b.slug}`);
    return { th, en, km: n.km };
  });
}

// ย่านรอบสาขา: ระยะขับรถและเส้นทางจาก fromAreas ใน data/branches.js
function fromAreasOf(p, b) {
  if (!p.fromAreas || !b.fromAreas?.items?.length) return [];
  return b.fromAreas.items.map((x) => {
    const en = p.fromAreas[x.area];
    const via = VIA_EN[x.via];
    if (!en || !via) throw new Error(`data/enBranchPages.js: ไม่มีคำแปลของย่าน "${x.area}" หรือเส้นทาง "${x.via}"`);
    return { ...en, km: x.km, via };
  });
}

// คำอธิบายบน Google: ต้นข้อความของสาขา + บริการ + เปิดทุกวัน (สาขาที่เวลาเดียวทุกวันใส่เวลาด้วย)
function describe(p, b) {
  const hours = b.schedule.length === 1 ? ` ${hoursEn(b)}` : "";
  return `${p.descriptionLead} Sell or melt gold, free XRF test, cash on the spot. Open daily${hours}.`;
}

// คำถามเฉพาะสาขาชลบุรี: แปลจาก faqExtra ใน data/branches.js (ไม่รวมข้อขายฝาก/ไถ่ตั๋ว) · ระยะดึงจาก fromAreas
const FAQ_EXTRA = {
  chonburi: (b, areas) => {
    const area = (en) => areas.find((x) => x.area === en);
    const bangSaen = area("Bang Saen");
    const others = ["Nong Mon", "Ban Suan", "Bang Phra"].map(area).filter(Boolean);
    return [
      {
        q: "Is gold melting at the Chonburi Branch different from the Pattaya shops?",
        a: "No. The Chonburi Branch melts gold in front of you, weighs it before and after melting, tests it on the XRF machine and prices it the same way as our 2 shops in Pattaya. If you live in Chonburi city, Samet, Ang Sila or Bang Saen, come to Khiri Intersection. There is no need to drive to Pattaya.",
      },
      {
        q: "Does the gold shop at Khiri Intersection buy old gold and 9K to 24K gold?",
        a: "Yes: Thai gold jewelry, gold bars, old and damaged gold, 9K, 14K, 18K, 22K and 24K gold, gold coins and gold amulet cases. The Chonburi Branch tests your gold on the XRF machine in front of you and prices it by the real gold content. Once you agree on the price, you are paid in cash on the spot.",
      },
      {
        q: "Does the Chonburi Branch buy designer bags and branded goods?",
        a: `Yes, designer bags and branded goods, as well as diamonds, gemstones, platinum and pink gold. Send photos on LINE ${CONTACT.lineId} for an estimate first.`,
      },
      ...(bangSaen
        ? [
            {
              q: "I live in Bang Saen or Ang Sila. Can I come to the Chonburi Branch?",
              a: `Yes. The Chonburi Branch is at Khiri Intersection, Samet, Mueang Chonburi. From ${bangSaen.from} it is about ${bangSaen.km.toFixed(1)} km by car via ${bangSaen.via}. Open daily ${hoursEn(b)}. Send photos of your gold on LINE ${CONTACT.lineId} for an estimate, then tap Get directions to open Google Maps from where you are.`,
            },
          ]
        : []),
      ...(others.length
        ? [
            {
              q: `How far is the Chonburi Branch from ${others.map((x) => x.area).join(", ").replace(/, ([^,]+)$/, " or $1")}?`,
              a: `Not far. On the fastest Google Maps route it is ${others
                .map((x) => `about ${x.km.toFixed(1)} km by car from ${x.from}`)
                .join(", ")
                .replace(/, (about [^,]+)$/, " and $1")}. Open daily ${hoursEn(b)}. Send photos of your gold on LINE ${CONTACT.lineId} for an estimate first.`,
            },
          ]
        : []),
    ];
  },
};

/* คำถามที่พบบ่อย: แปลจาก branchFaq ในหน้าสาขาไทย (ไม่รวมนาฬิกา ไถ่ตั๋ว และโปรหลอมทอง)
   ใส่ชื่อสาขาทั้งคำถามและคำตอบ → ไม่ซ้ำกันระหว่าง 3 หน้า (กติกา Google: FAQ เดียวกันใส่ schema ได้หน้าเดียว) */
function enBranchFaq(p, b, areas) {
  const n = b.nameEn;
  return [
    {
      q: `Where is the ${n} of Hengsiri?`,
      a: `The ${n} is at ${b.addressEn}. Thai address for your driver: ${b.address}. Tap Get directions to open Google Maps, or call ${CONTACT.phoneDisplay} to ask the way.`,
    },
    {
      q: `Can I melt gold at the ${n}?`,
      a: `Yes. The ${n} melts gold in front of you: weigh before melting, melt, pour into a mould, weigh after melting, then test the purity on the XRF machine. No appointment needed. After melting, you choose to sell for cash on the spot or take the gold bar home.`,
    },
    {
      q: `Does the ${n} buy sterling silver?`,
      a: `Yes: silver chains, silver rings, 925 silver, silver bowls and trays, silver bars and scrap silver. The ${n} prices silver by the real silver content tested in front of you and pays cash on the spot. Send photos on LINE ${CONTACT.lineId} for an estimate first.`,
    },
    {
      q: `Does the ${n} buy scrap gold and gold dust?`,
      a: `Yes: scrap gold, gold dust, gold filings and small broken pieces. The ${n} melts them together into one bar in front of you, then tests the purity once on the XRF machine. The price follows the real weight. There is no fixed price per gram, because the gold content of every batch is different.`,
    },
    {
      q: `Does the ${n} buy diamond rings?`,
      a: `Yes, diamond rings and jewelry set with diamonds or gemstones. The ${n} values the gold and the stones separately. Send photos on LINE ${CONTACT.lineId} for an estimate first.`,
    },
    {
      q: `When is the ${n} open? Is it open on Sunday?`,
      a: `The ${n} is open every day, including Saturday and Sunday: ${hoursEn(b)}.${isLate(b) ? ` It is open until ${b.schedule[0].closes}, so you can drop by after work.` : ""} It is also open on public holidays, at the usual hours.`,
    },
    {
      q: `What do I need to sell gold at the ${n}?`,
      a: `At the ${n}, foreigners bring their original passport and Thai customers their original Thai ID card. Copies are not accepted. A receipt or certificate is not needed.`,
    },
    {
      q: `Is the gold test at the ${n} free?`,
      a: `Yes. The ${n} tests the purity on the XRF machine for free. It takes a few minutes and is done in front of you at every step. If you do not sell, you pay nothing.`,
    },
    {
      q: `Do I get cash on the spot at the ${n}?`,
      a: `Yes. The ${n} pays in Thai baht, in cash right after you agree on the price, or by transfer to a Thai bank account if you prefer.`,
    },
    ...(FAQ_EXTRA[p.slug]?.(b, areas) ?? []),
  ];
}

// เวลาเปิดแยกช่วง แต่ละช่วงไม่ตัดกลางบรรทัด (จอ 375px)
function Hours({ b }) {
  return hoursEnParts(b).map((h, i) => (
    <Fragment key={h}>
      {i > 0 && ", "}
      <span className="nowrap">{h}</span>
    </Fragment>
  ));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getEnBranchPage(slug);
  if (!p) return {};
  const b = getBranch(p.branch);
  const path = `/en/branch/${p.slug}`;
  const thPath = `/branch/${b.slug}`;
  const description = describe(p, b);
  return {
    title: { absolute: p.title },
    description,
    keywords: p.keywords,
    alternates: {
      canonical: path,
      languages: { th: thPath, en: path, "x-default": thPath },
    },
    openGraph: pageOpenGraph({ locale: "en_US", url: `${SITE_URL}${path}`, title: p.title, description }),
  };
}

export default async function EnBranchPage({ params }) {
  const { slug } = await params;
  const p = getEnBranchPage(slug);
  if (!p) notFound();
  const b = getBranch(p.branch);
  if (!b) notFound();

  const pageUrl = `${SITE_URL}/en/branch/${p.slug}`;
  const landmarks = landmarksOf(p, b);
  const near = landmarks[0];
  const areas = fromAreasOf(p, b);
  const faq = enBranchFaq(p, b, areas);
  // รูปจริงในร้านชุดเดียวกับหน้าสาขาไทย (public/images/uploads/branch-<slug>/ · ไม่มีรูป = ไม่แสดง)
  const photos = getUploadedImages(`branch-${b.slug}`).slice(0, 2);
  const others = EN_BRANCH_PAGES.filter((x) => x.slug !== p.slug);
  const trackCard = `EN ${b.shortName}: การ์ดสรุป`;
  const trackCta = `EN ${b.shortName}: กล่องท้ายหน้า`;

  // ผูกหน้ากับร้านสาขานี้ (@id เดียวกับข้อมูลร้านใน app/layout.js และหน้าสาขาไทย → Google รวมเป็นร้านเดียว)
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: p.title,
    description: describe(p, b),
    inLanguage: "en",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/branch/${b.slug}#business` },
    dateModified: EN_BRANCH_UPDATED,
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Sell gold in Pattaya", item: `${SITE_URL}/en` },
      { "@type": "ListItem", position: 2, name: b.nameEn, item: pageUrl },
    ],
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "en",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <article className="blog-article">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <nav className="blog-article-nav" aria-label="Breadcrumb">
        <Link href="/en">Sell gold in Pattaya</Link>
        <span>/</span>
        <span>{b.nameEn}</span>
      </nav>

      <header className="blog-article-header">
        <h1>{p.h1}</h1>
        <div className="blog-article-meta">
          <span>📍 {p.badge}</span>
          <span>🕐 Open daily</span>
          <span>🛂 Bring your passport</span>
          <span>
            <Link href={`/branch/${b.slug}`} hrefLang="th" lang="th" className="lang-switch-link" style={{ textDecoration: "underline" }}>
              อ่านหน้านี้เป็นภาษาไทย
            </Link>
          </span>
        </div>
      </header>

      {/* การ์ดสรุปสาขา + ปุ่มนำทาง/LINE (แบบเดียวกับการ์ดสรุปของหน้าสาขาไทย)
          ปุ่มอยู่บนการ์ด: จอมือถือเห็นปุ่มนำทางในจอแรก ไม่ต้องเลื่อนผ่านการ์ด 7 แถว */}
      <div data-track={trackCard}>
        <div className="blog-article-cta-actions" style={{ justifyContent: "flex-start" }}>
          <a
            href={b.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            aria-label={`Get directions to ${b.nameEn}`}
          >
            🧭 Get directions
          </a>
          <a href={CONTACT.lineUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            💬 Send photos on LINE
          </a>
        </div>
        <dl className="shop-facts" aria-label={`${b.nameEn} at a glance`}>
          <div>
            <dt>Address</dt>
            <dd>
              {b.addressEn}
              {near ? ` · near ${near.en} (about ${dist(near.km)})` : ""}
            </dd>
          </div>
          <div>
            <dt>In Thai</dt>
            <dd lang="th">{b.address}</dd>
          </div>
          <div>
            <dt>Hours</dt>
            <dd>
              Open daily <Hours b={b} />
            </dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>
              <a href={CONTACT.phoneHref} className="shop-facts-tel">
                {CONTACT.phoneDisplay}
              </a>
            </dd>
          </div>
          <div>
            <dt>We buy</dt>
            <dd>Thai gold jewelry, gold bars, old, broken and scrap gold, 9K, 14K and 18K gold, sterling silver, diamonds and gemstones</dd>
          </div>
          <div>
            <dt>Price</dt>
            <dd>
              Real weight × purity tested on the XRF machine in front of you (free), based on the daily price of the{" "}
              <a href={GOLD_TRADERS} target="_blank" rel="noopener">Thai Gold Traders Association</a>
            </dd>
          </div>
          <div>
            <dt>Bring</dt>
            <dd>Your original passport (Thai customers: Thai ID card). No receipt needed. Cash on the spot or bank transfer.</dd>
          </div>
        </dl>
      </div>

      {/* รูปอยู่ใต้การ์ด (นอกจอแรกทั้งมือถือและคอม) → โหลดแบบ lazy ไม่แย่งโหลดกับหัวหน้า */}
      {photos.length > 0 && (
        <div className="branch-photos">
          {photos.map((src, i) => (
            <div key={src} className="branch-photo">
              <Image
                src={src}
                alt={b.photoAltsEn?.[i] ? b.photoAltsEn[i] : i === 0 ? `Storefront of Hengsiri ${b.nameEn}, gold buyer and gold melting` : `Gold testing counter in front of customers at Hengsiri ${b.nameEn}`}
                fill
                sizes="(max-width: 768px) 50vw, 400px"
                style={{ objectFit: "cover" }}
              />
            </div>
          ))}
        </div>
      )}

      <div className="blog-article-content">
        {/* ประโยคสรุปสาขา แปลจากหน้าสาขาไทย (ข้อ 14): รับซื้ออะไร ที่อยู่ จุดสังเกต เบอร์ เวลาเปิด */}
        <p>
          The <strong>Hengsiri {b.nameEn}</strong> buys{" "}
          <strong>Thai gold jewelry, gold bars, old, broken and damaged gold, sterling silver and jewelry</strong>, and
          melts gold in front of you. Address: {b.addressEn}
          {near ? `, near ${near.en}` : ""}. Phone <span className="nowrap">{CONTACT.phoneDisplay}</span>. Open daily{" "}
          <Hours b={b} />. We test the purity on the XRF machine in front of you, price your gold by the Thai Gold
          Traders Association rate of the day and pay cash on the spot.
        </p>
        {p.intro.map((t) => (
          <p key={t}>
            <RichText>{t}</RichText>
          </p>
        ))}
        {isLate(b) && landmarks.length > 1 && (
          <p>
            Open every day until {b.schedule[0].closes}, so you can drop by after work. Landmarks near the shop:{" "}
            {landmarks[0].en}, about {dist(landmarks[0].km)} away, and {landmarks[1].en}, about {dist(landmarks[1].km)}{" "}
            away (straight line).
          </p>
        )}

        <h2>Gold melting at the {b.nameEn}</h2>
        <p>
          We melt your gold in front of you, and you can watch every step: weigh before melting → melt → pour into a
          mould → weigh after melting → test the purity on the XRF machine. You see every number used for the price,
          then choose to sell for cash on the spot or take the gold bar home. No appointment needed.
        </p>
        <p>
          <Link href="/en/gold-melting">How gold melting works</Link>
        </p>

        <h2>Free XRF gold test</h2>
        <p>
          Every piece is tested on the XRF machine at the counter, in front of you. The test is free, takes a few
          minutes and does not scratch or cut your jewelry. If you decide not to sell, you pay nothing.{" "}
          <Link href="/en/xrf-gold-test">About the free XRF gold test</Link>
        </p>

        <h2>Sterling silver at the {b.nameEn}</h2>
        <p>
          We buy silver chains, silver rings, 925 silver, silver bowls and trays, silver bars and scrap silver. The
          price follows the real silver content tested in front of you, paid in cash on the spot. Several silver
          pieces can be melted together. Not sure it is real silver? Bring it in and we test it first.
        </p>

        {p.steps?.length > 0 && (
          <>
            <h2>How selling works at the {b.nameEn}</h2>
            <ol>
              {p.steps.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ol>
          </>
        )}
        {p.buys?.length > 0 && (
          <>
            <h2>What the {b.nameEn} buys</h2>
            <ul>
              {p.buys.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </>
        )}

        <h2>Landmarks near the {b.nameEn}</h2>
        <p>
          Places you may know around the shop, useful when you come by taxi or motorbike. Thai names are in brackets
          for your driver. Distances are straight-line and approximate; the road distance is longer.
        </p>
        <ul>
          {landmarks.map((l) => (
            <li key={l.th}>
              {l.en} <span lang="th" className="nowrap">({l.th})</span> · about {dist(l.km)}
            </li>
          ))}
        </ul>
        {b.city === "พัทยา" && (
          <p>
            Staying in Jomtien, Pratumnak, Walking Street, Naklua or near Terminal 21? See{" "}
            <Link href="/en/areas">which of our Pattaya shops is closer to you</Link>.
          </p>
        )}

        {areas.length > 0 && (
          <>
            <h2>Coming from {areas.map((x) => x.area).join(", ").replace(/, ([^,]+)$/, " or $1")}</h2>
            <p>
              People living in these areas can sell or melt gold at the {b.nameEn}. The distances below are driving
              distances on the fastest Google Maps route from a landmark in each area (measured{" "}
              <time dateTime={b.fromAreas.measured}>{enDate(b.fromAreas.measured)}</time>). Travel time depends on
              traffic.
            </p>
            <ul>
              {areas.map((x) => (
                <li key={x.area}>
                  <strong>{x.area}</strong> · from {x.from}, about {x.km.toFixed(1)}&nbsp;km by car via {x.via}
                </li>
              ))}
            </ul>
            <p>
              Tap Get directions to see the route from where you are, or send photos of your gold on LINE{" "}
              {CONTACT.lineId} for an estimate first.
            </p>
          </>
        )}

        <h2>Questions about the {b.nameEn}</h2>
        {faq.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}

        <h2>Useful guides before you come</h2>
        <ul>
          <li>
            <Link href="/en/gold-price-today">Gold price today, per gram by karat</Link>
          </li>
          <li>
            <Link href="/en/sell-k-gold">Selling 9K, 14K, 18K and Italian gold</Link>
          </li>
          <li>
            <Link href="/en/faq">Questions foreigners ask most</Link>
          </li>
        </ul>

        <p className="note">
          Page updated <time dateTime={EN_BRANCH_UPDATED}>{enDate(EN_BRANCH_UPDATED)}</time>
        </p>
      </div>

      <div className="blog-article-cta" data-track={trackCta}>
        <h3>Visit the {b.nameEn}</h3>
        <p>
          {b.addressEn} · Open daily <Hours b={b} /> · We test your gold in front of you and pay cash on the spot
        </p>
        <div className="blog-article-cta-actions">
          <a
            href={b.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            aria-label={`Get directions to ${b.nameEn}`}
          >
            🧭 Get directions
          </a>
          <a href={CONTACT.phoneHref} className="btn btn-outline">
            📞 Call {CONTACT.phoneDisplay}
          </a>
        </div>
      </div>

      <nav className="blog-article-nav" aria-label="Other shops" style={{ marginTop: "var(--space-2xl)" }}>
        <span>Other shops:</span>
        {others.map((x) => (
          <Link key={x.slug} href={`/en/branch/${x.slug}`}>
            {getBranch(x.branch).nameEn}
          </Link>
        ))}
        <Link href="/en">All shops and guides</Link>
      </nav>
    </article>
  );
}
