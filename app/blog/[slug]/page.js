import { EN_FOR_TH } from "@/data/enPages";
import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { RichText, Section } from "@/components/ContentBlocks";
import ArticleLineBox, { lineBoxKind } from "@/components/ArticleLineBox";
import { notFound } from "next/navigation";
import { getUploadedImage } from "@/lib/getImage";
import { getAutoArticles, getAutoArticle, toThaiDate } from "@/lib/articles";
import { SITE_URL } from "@/data/site";
import { CONTACT } from "@/data/contact";
import { BRANCHES, directionsUrl } from "@/data/branches";
import { MELT_BONUS_HOOK } from "@/data/meltBonus";
import { fitTitle, pageOpenGraph } from "@/lib/seoMeta";
import { ARTICLE_SEO_TITLES } from "@/data/seoTitles";
import VideoShorts from "@/components/VideoShorts";

/* ============================================================
   หน้าบทความอัตโนมัติ
   ============================================================
   route นี้รองรับบทความทุกชิ้นที่อยู่ใน content/articles/*.json
   บทความเก่าที่มีโฟลเดอร์ของตัวเอง (เช่น /blog/rap-sue-thong-pattaya)
   จะยังทำงานเหมือนเดิม เพราะ Next.js ให้ static route ชนะ dynamic route
   ============================================================ */

// สร้างเฉพาะ slug ที่มีไฟล์จริง — slug อื่นให้ 404
export const dynamicParams = false;

export function generateStaticParams() {
  return getAutoArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getAutoArticle(slug);
  if (!article) return {};
  return {
    // ชื่อบน Google: บทความที่ชื่อเต็มยาวเกิน 60 ตัวใช้ชื่อสั้นจาก data/seoTitles.js เพื่อให้มีชื่อร้านต่อท้าย
    // หัวข้อบนหน้า (H1) og:title และ headline ใน schema ยังใช้ชื่อเต็ม
    title: fitTitle(ARTICLE_SEO_TITLES[article.slug] ?? article.title),
    description: article.description,
    keywords: article.keywords,
    openGraph: pageOpenGraph({
      path: `/blog/${article.slug}`,
      title: article.ogTitle || article.title,
      description: article.ogDescription || article.description,
      type: "article",
    }),
    alternates: {
      canonical: `/blog/${article.slug}`,
      // บทความที่มีฉบับอังกฤษตรงกัน (data/enPages.js) → hreflang ทั้งสองฝั่ง
      ...(EN_FOR_TH[`/blog/${article.slug}`] && {
        languages: {
          th: `/blog/${article.slug}`,
          en: EN_FOR_TH[`/blog/${article.slug}`],
          "x-default": `/blog/${article.slug}`,
        },
      }),
    },
  };
}

export default async function AutoArticlePage({ params }) {
  const { slug } = await params;
  const article = getAutoArticle(slug);
  if (!article) notFound();

  const coverImage = getUploadedImage(`blog-${article.slug}`, article.fallbackImage);

  const pageUrl = `${SITE_URL}/blog/${article.slug}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    keywords: article.keywords.join(", "),
    mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
    url: pageUrl,
    // ผูกผู้เขียน/ผู้เผยแพร่กับธุรกิจหลักใน root layout → Google รู้ว่าบทความนี้เป็นของร้านไหน
    author: { "@id": `${SITE_URL}/#business` },
    publisher: { "@id": `${SITE_URL}/#business` },
    datePublished: article.dateIso,
    dateModified: article.updatedIso || article.dateIso,
    image: coverImage.startsWith("http") ? coverImage : `${SITE_URL}${coverImage}`,
    inLanguage: "th-TH",
  };

  // สารบัญจากหัวข้อ h2 (โชว์เมื่อมีตั้งแต่ 3 หัวข้อ) — ช่วยคนอ่านบนมือถือ และ Google ใช้ทำลิงก์ "ข้ามไปส่วนนี้"
  const headingIds = new Map();
  article.sections.forEach((b, i) => {
    if (b.type === "h2") headingIds.set(i, `h-${headingIds.size + 1}`);
  });
  const toc = [...headingIds].map(([i, id]) => ({ id, text: article.sections[i].text.replace(/\*\*/g, "") }));
  const lead = article.sections[0]?.type === "summary" ? 1 : 0; // จำนวนบล็อกที่แสดงก่อนสารบัญ

  // บทความที่เกี่ยวข้อง: หมวดรูปเดียวกันก่อน แล้วเติมด้วยบทความล่าสุด
  const others = getAutoArticles().filter((a) => a.slug !== article.slug);
  const related = [
    ...others.filter((a) => a.coverTheme === article.coverTheme),
    ...others.filter((a) => a.coverTheme !== article.coverTheme),
  ].slice(0, 3);

  // แถบ "บทความล่าสุด" ข้างบทความ (20 ธ.ค. 2569 · พี่สั่ง): 5 เรื่องใหม่สุด ไม่ซ้ำกับ "บทความที่เกี่ยวข้อง" ท้ายหน้า
  const relatedSlugs = new Set(related.map((a) => a.slug));
  // แบนเนอร์ท้ายบทความ: รูปแรกใน public/images/uploads/article-end-banner/ (ไม่มีรูป = ไม่แสดง) · พี่สั่ง 21 ธ.ค. 2569
  const endBanner = getUploadedImage("article-end-banner", null);
  const latest = others.filter((a) => !relatedSlugs.has(a.slug)).slice(0, 5);

  const faqSchema =
    article.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }
      : null;

  // แถบเส้นทาง "หน้าแรก / บทความ / ..." ที่เห็นบนหน้า ในรูป BreadcrumbList (คำสั่งงาน SEO ข้อ 10 · 4 ธ.ค. 2569)
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "หน้าแรก", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "บทความ", item: `${SITE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: article.breadcrumb, item: pageUrl },
    ],
  };

  return (
    <div className="blog-layout">
    <article className="blog-article">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <nav className="blog-article-nav" aria-label="Breadcrumb">
        <Link href="/" prefetch={false}>หน้าแรก</Link>
        <span>/</span>
        <Link href="/blog">บทความ</Link>
        <span>/</span>
        <span>{article.breadcrumb}</span>
      </nav>

      <header className="blog-article-header">
        <h1>{article.title}</h1>
        <div className="blog-article-meta">
          <span>📅 <time dateTime={article.dateIso}>{article.date}</time></span>
          {/* วันที่แก้เนื้อหาครั้งล่าสุด: โชว์เฉพาะบทความที่เคยแก้ (updated ใหม่กว่า date) ให้ตรงกับ dateModified ใน schema (17 ธ.ค. 2569 เจ้าของสั่ง) */}
          {article.updatedIso > article.dateIso && (
            <span>🔄 อัปเดตล่าสุด <time dateTime={article.updatedIso}>{toThaiDate(article.updatedIso)}</time></span>
          )}
          <span>⏱️ อ่าน {article.readTime}</span>
          <span>✍️ เฮงศิริ</span>{/* ผู้เขียน = ร้าน (author ใน schema ชี้ไป Organization ที่ชื่อเฮงศิริ · 8 ธ.ค. 2569 แบบ ก) */}
        </div>
      </header>

      <div className="blog-article-hero-image">
        <Image
          src={coverImage}
          alt={article.imageAlt}
          width={800}
          height={450}
          priority
          style={{ objectFit: "cover", width: "100%", height: "100%" }}
        />
      </div>

      <div className="blog-article-content">
        {/* สรุปสั้นๆ (บล็อกแรก) ขึ้นก่อนสารบัญ — คำตอบอยู่ใต้รูปปกเลย บนมือถือไม่ต้องเลื่อนผ่านสารบัญยาวๆ */}
        {article.sections.slice(0, lead).map((block, i) => (
          <Section key={i} block={block} />
        ))}

        {/* ปุ่ม LINE ใต้คำตอบแรก (ข้อ 69 · 7 พ.ย. 2569) คนอ่านคำตอบแล้วอยากรู้ราคาของตัวเอง กดเปิด LINE ได้ทันที */}
        <ArticleLineBox kind={lineBoxKind(article)} />

        {toc.length >= 3 && (
          <nav className="blog-toc" aria-label="สารบัญ">
            <p className="blog-toc-title">สารบัญ</p>
            <ol>
              {toc.map((h) => (
                <li key={h.id}>
                  <a href={`#${h.id}`}>{h.text}</a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {article.sections.slice(lead).map((block, i) => (
          <Section key={i + lead} block={block} id={headingIds.get(i + lead)} />
        ))}

        {/* คลิปจริงของร้านที่ตรงกับเรื่องในบทความ (data/videos.js ช่อง articles) ไม่มีคลิปก็ไม่โชว์ · 16 ธ.ค. 2569 */}
        <VideoShorts article={article.slug} title="ดูเคสจริงในคลิปของร้าน" pageUrl={`/blog/${article.slug}`} limit={2} />

        {article.faq.length > 0 && (
          <>
            <h2>คำถามที่พบบ่อย</h2>
            {article.faq.map((f, i) => (
              <div key={i}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </>
        )}
      </div>

      {/* แบนเนอร์ท้ายบทความ กดแล้วเปิด LINE · จอมือถือแสดงเฉพาะฝั่งซ้ายของรูปให้ตัวหนังสืออ่านออก (globals.css .blog-end-banner)
          นับยอดที่ /admin/clicks ช่อง "บทความ: แบนเนอร์ท้ายบทความ" */}
      {endBanner && (
        <a
          href={CONTACT.lineUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="blog-end-banner"
          data-track="บทความ: แบนเนอร์ท้ายบทความ"
        >
          <Image
            src={endBanner}
            alt="เฮงศิริ หลอมทองพัทยา.com บริการรับหลอมทอง รับซื้อทองเก่า ทองหัก ทองเค ประเมินราคาฟรี แอดไลน์ @hengsiri"
            fill
            sizes="(max-width: 600px) 160vw, 800px"
          />
        </a>
      )}

      {/* กล่องท้ายบทความ: ปุ่มหลักเปิด LINE ทันที (เดิมพาไปหน้าแรกก่อน ลูกค้าต้องกดอีกทอด) + นำทางไปสาขาได้ในคลิกเดียว
          นับยอดที่ /admin/clicks ช่อง "บทความ: กล่องท้ายบทความ" */}
      <div className="blog-article-cta" data-track="บทความ: กล่องท้ายบทความ">
        <h3>{article.ctaTitle}</h3>
        <p>
          <RichText>{article.ctaText}</RichText>
        </p>
        {/* โปรหลอมทอง (data/meltBonus.js) ท้ายทุกบทความ — พี่สั่ง 29 ต.ค. 2026 ให้คนเห็นทุกครั้ง */}
        <p className="blog-article-cta-promo">
          <Link href="/services/gold-melting">
            <strong>{MELT_BONUS_HOOK}</strong> จากราคารับซื้อทองคำแท่ง →
          </Link>
        </p>
        <div className="blog-article-cta-actions">
          <a href={CONTACT.lineUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
            {/* eslint-disable-next-line @next/next/no-img-element -- ไอคอน SVG ไฟล์เดียวกับปุ่ม LINE ลอย */}
            <img src="/images/icons/line.svg" alt="" width={22} height={22} />
            ส่งรูปประเมินทาง LINE
          </a>
          <Link href={article.ctaLink} className="btn btn-outline">
            {article.ctaLinkText}
          </Link>
        </div>
        <p className="blog-article-cta-visit">
          มาที่ร้านได้เลย เปิดทุกวัน:{" "}
          {BRANCHES.map((b, i) => (
            <Fragment key={b.slug}>
              {i > 0 && " · "}
              <a href={directionsUrl(b)} target="_blank" rel="noopener noreferrer">
                🧭 นำทางไป{b.shortName}
              </a>
            </Fragment>
          ))}
        </p>
      </div>

      {related.length > 0 && (
        <aside className="blog-related" aria-label="บทความที่เกี่ยวข้อง">
          <h2>บทความที่เกี่ยวข้อง</h2>
          <ul>
            {related.map((a) => (
              <li key={a.slug}>
                <Link href={`/blog/${a.slug}`}>
                  <span className="blog-related-title">{a.title}</span>
                  <span className="blog-related-excerpt">{a.excerpt}</span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </article>

    {/* แถบบทความล่าสุด: จอกว้างอยู่ขวาของบทความและเลื่อนตามจอ · จอแคบอยู่ใต้บทความ (สไตล์ .blog-latest ใน globals.css) */}
    {latest.length > 0 && (
      <aside className="blog-latest" aria-label="บทความล่าสุด">
        <p className="blog-latest-heading">บทความล่าสุด</p>
        <ul>
          {latest.map((a) => (
            <li key={a.slug}>
              <Link href={`/blog/${a.slug}`}>
                <span className="blog-latest-thumb">
                  <Image
                    src={getUploadedImage(`blog-${a.slug}`, a.fallbackImage)}
                    alt=""
                    fill
                    sizes="112px"
                    style={{ objectFit: "cover" }}
                  />
                </span>
                <span className="blog-latest-text">
                  <span className="blog-latest-title">{a.title}</span>
                  <span className="blog-latest-date">{a.date}</span>
                  <span className="blog-latest-more">อ่านต่อ →</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/blog" className="blog-latest-all">
          ดูบทความทั้งหมด →
        </Link>
      </aside>
    )}
    </div>
  );
}
