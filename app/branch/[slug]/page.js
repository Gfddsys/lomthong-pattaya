import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { reviewCount } from "@/data/reviewStats";
import { BRANCHES, SHOP_EXPERIENCE, SHOP_PAYMENT_TEXT, getBranch, hoursShort, reviewUrl } from "@/data/branches";
import { CONTACT } from "@/data/contact";
import { MELT_BONUS_HOOK, MELT_BONUS_LINE, MELT_BONUS_TERMS } from "@/data/meltBonus";
import { servicesData } from "@/data/services";
import { getAutoArticles, toThaiDate } from "@/lib/articles";
import { SITE_URL } from "@/data/site";
import SocialLinks from "@/components/SocialLinks";
import MeltPromo from "@/components/MeltPromo";
import MapEmbed from "@/components/MapEmbed";
import ShopFacts from "@/components/ShopFacts";
import NoWrapTimes from "@/components/NoWrapTimes";
import { getUploadedImages } from "@/lib/getImage";
import { branchSchema } from "@/lib/schema";
import { fitTitle, pageOpenGraph } from "@/lib/seoMeta";
import { EN_FOR_TH } from "@/data/enPages"; // คู่ภาษากับหน้าสาขาภาษาอังกฤษ /en/branch/<slug> (ข้อ 4 รอบ 2 · 8 ธ.ค. 2569)


// ทุกสาขาใช้ข้อความมาตรฐานชุดเดียวกัน (หลอมต่อหน้า ชั่งก่อน-หลัง ตรวจ XRF โปรหลอมทอง เงินแท้ นาฬิกา)
// 25 พ.ย. 2569 ร้านยืนยันว่าสาขาชลบุรีทำทุกอย่างเหมือนสาขาอื่น
// ช่องเสริมต่อสาขาใน data/branches.js: metaLead (ต้นคำอธิบายบน Google), intro, steps, buys, extra, faqExtra, fromAreas (เส้นทางจากย่านรอบสาขา)
// ถ้าวันหนึ่งมีสาขาที่ทำไม่ครบ: services: [...] = จำกัดรายการบริการ · promo: false = สาขานั้นไม่มีโปรหลอมทอง (ซ่อนป้ายและข้อความโปรทุกจุดในหน้านี้)
const hasPromo = (b) => b.promo !== false;
const branchServices = (b) => servicesData.filter((s) => !b.services || b.services.includes(s.slug));

/* คำถามที่พบบ่อยของแต่ละสาขา — ข้อมูลตรงกับบทความในเว็บ (ใช้บัตร ปชช.ตัวจริง, ไม่มีใบเสร็จก็ขายได้, ตรวจ XRF ฟรี)
   ใส่ชื่อพื้นที่ของสาขาในคำถาม เพื่อให้ตรงกับคำค้นแบบ "ร้านทอง <พื้นที่>" */
function branchFaq(b) {
  return [
    {
      q: `ร้านรับซื้อทอง${b.area} อยู่ตรงไหน`,
      a: `${b.name} ตั้งอยู่ที่ ${b.address} กดปุ่ม "นำทางมาสาขานี้" เพื่อเปิด Google Maps ได้ทันที หรือโทร ${CONTACT.phoneDisplay} สอบถามเส้นทาง`,
    },
    // หมุดเนินพลับหวานแทบไม่ติดคำ "หลอมทอง" (วัด 29 ต.ค. 2026) → หน้าที่หมุดลิงก์มาต้องบอกชัดว่าสาขานี้รับหลอม
    {
      q: `${b.shortName} รับหลอมทองไหม`,
      a: `รับ หลอมต่อหน้าคุณที่${b.shortName} ชั่งก่อนหลอม หลอม เทแม่พิมพ์ ชั่งหลังหลอม แล้วตรวจเปอร์เซ็นต์ด้วยเครื่อง XRF ไม่ต้องจองคิว หลอมแล้วเลือกได้ว่าจะขายรับเงินสดทันที${hasPromo(b) ? ` (${MELT_BONUS_LINE})` : ""} หรือรับก้อนทองกลับ`,
    },
    // หมุดทั้ง 2 สาขาไม่ขึ้นเลยในแผนที่คำ "รับซื้อเงินแท้" (81 จุด 31 ต.ค. 2026) ทั้งที่รับจริง → หน้าสาขาบอกให้ชัด
    {
      q: `${b.shortName} รับซื้อเงินแท้ไหม`,
      a: `รับ สร้อยเงิน แหวนเงิน เงิน 925 ขันเงิน พานเงิน เงินแท่ง และเศษเงิน คิดราคาตามเนื้อเงินจริงที่ตรวจต่อหน้า จ่ายเงินสดทันที เครื่องเงินหลายชิ้นรับหลอมเงินได้ ส่งรูปให้ประเมินก่อนทาง LINE ${CONTACT.lineId} ได้`,
    },
    // คำที่คนค้นจริง (คำเดาของ Google 28 พ.ย. 2569): รับซื้อเศษทอง · รับซื้อแหวนเพชร · ไถ่ตั๋วจำนำ — ข้อความตามหน้าบริการ
    {
      q: `${b.shortName} รับซื้อเศษทองไหม`,
      a: `รับ เศษทอง ผงทอง ขี้ตะไบทอง และทองหักชิ้นเล็กหลายชิ้น หลอมรวมเป็นก้อนเดียวต่อหน้าคุณก่อน แล้วตรวจเปอร์เซ็นต์ด้วยเครื่อง XRF ครั้งเดียว คิดราคาตามน้ำหนักจริง ไม่มีราคาตายตัวต่อกรัม เพราะเปอร์เซ็นต์ทองของเศษแต่ละชุดไม่เท่ากัน`,
    },
    {
      q: `${b.shortName} รับซื้อเพชร แหวนเพชรไหม`,
      a: `รับ แหวนเพชร และเครื่องประดับที่มีเพชร พลอย ตีราคาแยกตัวเรือนกับอัญมณี ส่งรูปให้ประเมินก่อนทาง LINE ${CONTACT.lineId} ได้`,
    },
    {
      q: `${b.shortName} ช่วยไถ่ตั๋วจำนำไหม`,
      a: `ได้ ส่งรูปตั๋วจำนำพร้อมยอดไถ่มาทาง LINE ${CONTACT.lineId} ร้านประเมินว่าคุ้มไหม แล้วนัดช่วยไถ่ถอนให้`,
    },
    {
      // วันหยุดนักขัตฤกษ์เปิดตามเวลาปกติ ไม่มีวันหยุด (เจ้าของร้านยืนยัน 8 ธ.ค. 2569 · เดิมบอกให้โทรถามก่อน)
      q: `ร้านรับซื้อทอง${b.area} เปิดกี่โมง เปิดวันอาทิตย์ไหม`,
      a: `${b.hours} รวมวันเสาร์ อาทิตย์${b.schedule.every((t) => t.closes >= "21:00") ? ` เปิดถึง ${b.schedule[0].closes} น. เลิกงานแล้วแวะมาได้` : ""} · วันหยุดนักขัตฤกษ์ก็เปิดตามเวลาปกติ ไม่มีวันหยุด`,
    },
    // 3 ข้อนี้เคยเหมือนกันทุกตัวอักษรทั้ง 3 สาขา → ใส่ชื่อสาขาในคำถามและคำตอบ (2 ธ.ค. 2569)
    // กติกา Google: คำถาม-คำตอบเดียวกันใส่ FAQ schema ได้หน้าเดียวทั้งเว็บ
    {
      q: `ขายทองที่${b.shortName} ต้องใช้เอกสารอะไรบ้าง`,
      a: `ที่${b.shortName} ใช้บัตรประจำตัวประชาชนตัวจริงของผู้ขาย (ใช้สำเนาแทนไม่ได้) ส่วนใบรับประกันหรือใบเสร็จ ไม่มีก็ขายได้`,
    },
    {
      q: `${b.shortName} ตรวจทองเสียค่าใช้จ่ายไหม`,
      a: `ไม่เสีย ${b.shortName}ตรวจเปอร์เซ็นต์ทองด้วยเครื่อง XRF ฟรี ใช้เวลาไม่กี่นาที ทำต่อหน้าลูกค้าทุกขั้นตอน ไม่ขายก็ไม่มีค่าใช้จ่าย`,
    },
    {
      q: `ขายทองที่${b.shortName} ได้เงินสดเลยไหม`,
      a: `ได้ ${b.shortName}จ่ายเงินสดทันทีหลังตกลงราคา หรือเลือกรับโอนเข้าบัญชีธนาคารได้ตามสะดวก`,
    },
    {
      q: `${b.shortName} รับซื้อนาฬิกาไหม`,
      a: `รับ นาฬิกาทุกยี่ห้อ ทั้งแบรนด์หรูอย่าง Rolex, Omega, Cartier และนาฬิกาทั่วไปอย่าง Seiko, Casio, G-Shock มือสอง เก่า เสีย หรือไม่มีกล่องก็รับ ส่งรูปให้ประเมินก่อนทาง LINE ${CONTACT.lineId} ได้`,
    },
    // คำถามเฉพาะสาขา (data/branches.js → faqExtra) เช่นสาขาชลบุรีที่คนค้นคนละชุดคำกับพัทยา
    ...(b.faqExtra ?? []),
  ];
}

export function generateStaticParams() {
  return BRANCHES.map((b) => ({ slug: b.slug }));
}

// ชื่อหน้า ใช้ทั้ง <title> และ name ของ WebPage schema (geo audit 27 พ.ย. 2569: WebPage ไม่มี name)
const pageTitle = (b) => b.seoTitle || `ร้านทอง ${b.area} · รับซื้อทอง หลอมทอง ${b.area}`;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const b = getBranch(slug);
  if (!b) return {};
  const title = pageTitle(b);
  // คำอธิบายบน Google: ชื่อร้านและสาขาที่คนค้น (b.metaLead ใน data/branches.js) นำ → โปรหลอมทอง (data/meltBonus.js) → บริการ
  // 4 ธ.ค. 2569 (คำสั่งงาน SEO ข้อ 9): เดิมโปรนำ ตามด้วยที่อยู่และเบอร์โทร ยาวเกิน 160 ตัวอักษร Google ตัดท้าย
  // ที่อยู่ เบอร์โทร เวลาเปิด ยังโชว์ในหน้าสาขาครบ · สาขาที่ไม่มีโปร (hasPromo) ไม่ใส่โปร
  const description = [
    b.metaLead ?? `ร้าน${b.name}`,
    hasPromo(b) && MELT_BONUS_HOOK,
    "รับหลอมทอง รับซื้อทองเก่า ทองหัก ทองเค ตรวจ XRF ฟรี จ่ายเงินสด เปิดทุกวัน",
  ]
    .filter(Boolean)
    .join(" · ");
  return {
    title: fitTitle(title),
    description,
    alternates: {
      canonical: `/branch/${b.slug}`,
      ...(EN_FOR_TH[`/branch/${b.slug}`] && {
        languages: { th: `/branch/${b.slug}`, en: EN_FOR_TH[`/branch/${b.slug}`], "x-default": `/branch/${b.slug}` },
      }),
    },
    openGraph: pageOpenGraph({ path: `/branch/${b.slug}`, title, description }),
  };
}

export default async function BranchPage({ params }) {
  const { slug } = await params;
  const b = getBranch(slug);
  if (!b) notFound();
  // รูปจริงในร้าน วางที่ public/images/uploads/branch-<slug>/ (ไม่มีรูป = ไม่แสดงส่วนนี้)
  const photos = getUploadedImages(`branch-${b.slug}`).slice(0, 2);

  // schema เดียวกับใน app/layout.js (@id เดียวกัน → Google รวมเป็น entity เดียว) + รูปจริงของสาขานี้
  const schema = {
    "@context": "https://schema.org",
    ...branchSchema(b, photos.length ? { image: photos.map((p) => `${SITE_URL}${p}`) } : {}),
  };


  // หน้าเว็บของสาขา: วันที่อัปเดตตรงกับที่โชว์บนหน้า (geo audit 19 พ.ย. 2569: G-DATES)
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/branch/${b.slug}#webpage`,
    url: `${SITE_URL}/branch/${b.slug}`,
    name: pageTitle(b),
    about: { "@id": `${SITE_URL}/branch/${b.slug}#business` },
    inLanguage: "th",
    ...(b.updated ? { dateModified: b.updated } : {}),
  };

  const faq = branchFaq(b);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  // บทความที่พูดถึงพื้นที่ของสาขานี้ขึ้นก่อน แล้วเติมด้วยบทความล่าสุด (ลิงก์ภายใน = ส่งน้ำหนัก SEO ระหว่างหน้า)
  const articles = getAutoArticles();
  const areaFirst = [
    ...articles.filter((a) => a.title.includes(b.area)),
    ...articles.filter((a) => !a.title.includes(b.area)),
  ].slice(0, 6);

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "หน้าแรก", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: b.shortName, item: `${SITE_URL}/branch/${b.slug}` },
    ],
  };

  return (
    <article className="blog-article">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />

      <nav className="blog-article-nav" aria-label="Breadcrumb">
        <Link href="/" prefetch={false}>หน้าแรก</Link>
        <span>/</span>
        <span>{b.shortName}</span>
      </nav>

      <header className="blog-article-header">
        <h1>{b.h1 ?? `ร้านทอง ${b.area} — รับซื้อทอง หลอมทอง`}</h1>
        <div className="blog-article-meta branch-meta">
          <span>📍 {b.shortName}</span>
          <span>{reviewCount(b.slug) > 0 ? `⭐ Google รีวิว ${reviewCount(b.slug)}` : "✨ สาขาใหม่"}</span>
          <span>🏅 {SHOP_EXPERIENCE}</span>
          <span>🕐 {hoursShort(b)}</span>
          {/* ลิงก์หน้าอังกฤษของสาขานี้ (8 ธ.ค. 2569 · พี่สั่ง): ลูกค้าต่างชาติที่กดเว็บไซต์จากหมุด Google มาลงหน้านี้
              เดิมมีแค่แท็กคู่ภาษาให้ Google · prefetch ปิด ไม่ให้ลูกค้าไทยโหลดหน้าอังกฤษล่วงหน้าเปลืองเน็ต */}
          {EN_FOR_TH[`/branch/${b.slug}`] && (
            <span>
              <Link
                href={EN_FOR_TH[`/branch/${b.slug}`]}
                hrefLang="en"
                lang="en"
                prefetch={false}
                className="lang-switch-link"
                style={{ textDecoration: "underline" }}
              >
                🌐 Read this page in English
              </Link>
            </span>
          )}
        </div>
      </header>

      {hasPromo(b) && <MeltPromo />}

      {/* สรุปสาขา 5 บรรทัด (แผนคีย์เวิร์ด 28 พ.ย. 2569) */}
      <ShopFacts branch={b} />

      {photos.length > 0 && (
        <div className="branch-photos">
          {photos.map((src, i) => (
            <div key={src} className="branch-photo">
              <Image
                src={src}
                alt={b.photoAlts?.[i] ? b.photoAlts[i] : i === 0 ? `หน้าร้านเฮงศิริ หลอมทองพัทยา ${b.shortName} รับหลอมทอง รับซื้อทอง` : `เคาน์เตอร์ตรวจทองต่อหน้าลูกค้า ร้านเฮงศิริ ${b.shortName}`}
                fill
                sizes="(max-width: 768px) 50vw, 400px"
                style={{ objectFit: "cover" }}
                priority={i === 0}
              />
            </div>
          ))}
        </div>
      )}

      <div className="store-map" style={{ marginBottom: "var(--space-2xl)" }}>
        {/* แผนที่แบบกดโหลด (เหมือนหน้าแรก) — Google Maps embed หนักมาก โหลดเฉพาะตอนลูกค้าแตะ */}
        <MapEmbed src={b.mapEmbedUrl} title={`แผนที่ ${b.name}`} label={`ดูแผนที่${b.shortName}`} />
      </div>

      <div className="blog-article-content">
        {/* ประโยคสรุปสาขา (คำสั่งงาน SEO ข้อ 14 · พี่อนุมัติ 8 ธ.ค. 2569): รับซื้ออะไร ที่อยู่ จุดสังเกต เบอร์ เวลาเปิด
            ในประโยคเดียว ดึงจาก data/branches.js และ data/contact.js (ไม่พิมพ์ข้อมูลร้านเอง) */}
        <p>
          <strong>{b.name}</strong> ให้บริการ<strong>รับหลอมทอง รับซื้อทองรูปพรรณ ทองคำแท่ง ทองเก่า ทองหัก ทองชำรุด
          เงินแท้ เครื่องประดับ และ<Link href="/services/watch-buying">นาฬิกาทุกยี่ห้อ</Link></strong>{" "}
          ที่อยู่ {b.address}
          {b.nearby?.[0] ? ` ใกล้${b.nearby[0].name}` : ""} โทร <span className="nowrap">{CONTACT.phoneDisplay}</span>{" "}
          <NoWrapTimes text={b.hours} />{" "}
          ตรวจเปอร์เซ็นต์ทองด้วยเครื่อง XRF ต่อหน้าคุณ ให้ราคาสูงตามสมาคมค้าทองคำ จ่ายเงินสดทันที
        </p>
        {/* ย่อหน้าเฉพาะสาขา (data/branches.js → intro): จุดสังเกต การเดินทาง คนในพื้นที่ */}
        {b.intro?.map((t) => <p key={t}>{t}</p>)}

        <h2>หลอมทองที่{b.shortName}</h2>
        <p>
          หลอมต่อหน้าคุณ ยืนดูได้ทุกขั้นตอน: ชั่งก่อนหลอม → หลอม → เทแม่พิมพ์ → ชั่งหลังหลอม → ตรวจเปอร์เซ็นต์ทองด้วยเครื่อง XRF
          เห็นทุกตัวเลขที่ใช้คิดราคา แล้วเลือกได้ว่าจะขายรับเงินสดทันที หรือรับก้อนทองกลับ ไม่ต้องจองคิว
        </p>
        {hasPromo(b) ? (
          <p>
            <strong>{MELT_BONUS_LINE}</strong> {MELT_BONUS_TERMS} ·{" "}
            <Link href="/services/gold-melting">ดูขั้นตอนและเงื่อนไขหลอมทอง</Link>
          </p>
        ) : (
          <p>
            <Link href="/services/gold-melting">ดูขั้นตอนหลอมทอง</Link>
          </p>
        )}

        <h2>รับซื้อเงินแท้ เครื่องเงินที่{b.shortName}</h2>
        <p>
          รับซื้อสร้อยเงิน แหวนเงิน เงิน 925 ขันเงิน พานเงิน เงินแท่ง และเศษเงิน คิดราคาตามเนื้อเงินจริงที่ตรวจต่อหน้าคุณ
          จ่ายเงินสดทันที เครื่องเงินหลายชิ้นปนกันรับหลอมเงินได้ ไม่แน่ใจว่าเป็นเงินแท้ไหม เอามาให้ตรวจก่อนได้ ·{" "}
          <Link href="/services/silver-buying">ดูวิธีคิดราคาเงินแท้และเครื่องเงิน</Link>
        </p>

        {/* ส่วนเสริมเฉพาะสาขา (data/branches.js → steps, buys, extra) เช่นสาขาชลบุรี ตามที่ร้านเขียนไว้ในหมุด Google */}
        {b.steps?.length > 0 && (
          <>
            <h2>ขั้นตอนขายทองที่{b.shortName}</h2>
            <ol>
              {b.steps.map((t) => <li key={t}>{t}</li>)}
            </ol>
          </>
        )}
        {b.buys?.length > 0 && (
          <>
            <h2>{b.shortName}รับซื้ออะไรบ้าง</h2>
            <ul>
              {b.buys.map((t) => <li key={t}>{t}</li>)}
            </ul>
            {b.extra && <p>{b.extra}</p>}
          </>
        )}

        <h2>ข้อมูลติดต่อ {b.shortName}</h2>
        <ul>
          <li><strong>ที่อยู่:</strong> {b.address}</li>
          <li><strong>เวลาทำการ:</strong> {b.hours}</li>
          <li><strong>รับชำระเงิน:</strong> {SHOP_PAYMENT_TEXT}</li>
          <li><strong>โทรศัพท์:</strong> <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a></li>
          <li><strong>LINE:</strong> <a href={CONTACT.lineUrl} target="_blank" rel="noopener noreferrer">{CONTACT.lineId}</a></li>
          <li><strong>Facebook:</strong> <a href={b.facebookUrl} target="_blank" rel="noopener noreferrer">เพจ{b.slug === 'noen-plap-wan' ? 'สาขาเนินพลับหวาน' : 'หลักของร้าน'}</a></li>
          {/* ลิงก์ขอรีวิวของหมุดสาขานี้ (เจ้าของร้านให้มา 8 ธ.ค. 2569) · ไม่ใช่ปุ่มติดต่อ ตัวนับคลิกจึงไม่นับ */}
          <li><strong>รีวิว:</strong> <a href={reviewUrl(b)} target="_blank" rel="noopener noreferrer">เขียนรีวิวสาขานี้บน Google</a></li>
        </ul>
        {b.updated && (
          <p className="note">
            ข้อมูลสาขาอัปเดตล่าสุด <time dateTime={b.updated}>{toThaiDate(b.updated)}</time>
          </p>
        )}
        <SocialLinks facebookUrl={b.facebookUrl} className="social-links--branch" />

        {b.nearby?.length > 0 && (
          <>
            <h2>สถานที่ใกล้{b.shortName}</h2>
            <p>
              รอบ{b.shortName}มีสถานที่ที่คน{b.city}รู้จัก ใช้เป็นจุดสังเกตตอนมาร้านได้
              (ระยะเส้นตรงโดยประมาณ ขับรถจริงอาจไกลกว่านี้)
            </p>
            <ul>
              {b.nearby.map((n) => (
                <li key={n.name}>{n.name} · ราว {n.km < 1 ? `${Math.round(n.km * 1000 / 50) * 50} เมตร` : `${n.km.toFixed(1)} กม.`}</li>
              ))}
            </ul>
          </>
        )}

        {b.fromAreas?.items?.length > 0 && (
          <>
            <h2>มาจาก{b.fromAreas.items.map((x) => x.area).join(" ")}</h2>
            <p>
              คนที่อยู่{b.fromAreas.items.map((x) => x.area).join(" ")} มาขายทองหรือหลอมทองที่{b.shortName}ได้
              ระยะด้านล่างเป็นระยะขับรถตามเส้นทางที่เร็วที่สุดใน Google Maps จากจุดสังเกตของแต่ละย่าน
              (วัด {toThaiDate(b.fromAreas.measured)}) เวลาเดินทางขึ้นกับสภาพรถ
            </p>
            <ul>
              {b.fromAreas.items.map((x) => (
                <li key={x.area}>
                  <strong>{x.area}</strong> · จาก{x.from} ขับรถราว {x.km.toFixed(1)} กม. ไปทาง{x.via}
                </li>
              ))}
            </ul>
            <p>
              กด &quot;นำทางมาสาขานี้&quot; ท้ายหน้าเพื่อดูเส้นทางจากตำแหน่งของคุณ
              หรือส่งรูปทองให้ประเมินราคาก่อนทาง LINE {CONTACT.lineId}
            </p>
          </>
        )}

        <h2>บริการที่ {b.shortName}</h2>
        <ul>
          {branchServices(b).map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`}>{s.title}</Link>
            </li>
          ))}
        </ul>

        <h2>คำถามที่พบบ่อย — {b.shortName}</h2>
        {faq.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}

        {areaFirst.length > 0 && (
          <>
            <h2>บทความที่น่าอ่านก่อนมาขายทอง</h2>
            <ul>
              {areaFirst.map((a) => (
                <li key={a.slug}>
                  <Link href={`/blog/${a.slug}`}>{a.title}</Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      <div className="blog-article-cta">
        <h3>แวะมาที่ {b.shortName} ได้เลย</h3>
        <p>{b.address} · {b.hours} · ตรวจทองต่อหน้าคุณ จ่ายเงินสดทันที</p>
        <div className="blog-article-cta-actions">
          <a href={b.mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            🧭 นำทางมาสาขานี้
          </a>
          <a href={CONTACT.phoneHref} className="btn btn-outline">
            📞 โทร {CONTACT.phoneDisplay}
          </a>
        </div>
      </div>

      <nav className="blog-article-nav" aria-label="สาขาอื่น" style={{ marginTop: "var(--space-2xl)" }}>
        <span>สาขาอื่น:</span>
        {BRANCHES.filter((x) => x.slug !== b.slug).map((x) => (
          <Link key={x.slug} href={`/branch/${x.slug}`}>{x.shortName}</Link>
        ))}
        <Link href="/">กลับหน้าแรก</Link>
      </nav>
    </article>
  );
}
