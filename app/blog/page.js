import Image from "next/image";
import Link from "next/link";
import { getUploadedImage } from "@/lib/getImage";
import { getAutoArticles } from "@/lib/articles";
import { fitTitle, pageOpenGraph } from "@/lib/seoMeta";
import { SITE_URL } from "@/data/site";

const IMG_LOMTHONG = getUploadedImage("blog-lomthong", "/images/blog-lomthong.png");
const IMG_CHECK_GOLD = getUploadedImage("blog-check-gold", "/images/blog-check-gold.png");
const IMG_INSPECTION = getUploadedImage("inspection", "/images/inspection.png");
const IMG_GOLD_PRICE = getUploadedImage("blog-gold-price", "/images/blog-gold-price.png");

/* ============================================
   ข้อมูลบทความทั้งหมด
   เพิ่มบทความใหม่ได้ที่นี่
   ============================================ */
const articles = [
];

/* ============================================
   รวมบทความอัตโนมัติ (จาก content/articles/*.json)
   เข้ากับบทความเดิมด้านบน — บทความใหม่ขึ้นก่อน
   ============================================ */
function getAllArticles() {
  const auto = getAutoArticles().map((a) => ({
    slug: a.slug,
    title: a.title,
    excerpt: a.excerpt,
    image: a.fallbackImage,
    imageAlt: a.imageAlt,
    date: a.date,
    readTime: a.readTime,
    category: a.category,
    pinned: a.pinned,
  }));
  // บทความที่ปักหมุด ("pinned": true ในไฟล์ JSON) ขึ้นบนสุด · ที่เหลือใหม่ไปเก่าตามเดิม · 24 ธ.ค. 2569
  auto.sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));
  // กันซ้ำ: ถ้ามี slug ตรงกับบทความเดิม ให้ใช้ของเดิม
  const existing = new Set(articles.map((a) => a.slug));
  return [...auto.filter((a) => !existing.has(a.slug)), ...articles];
}

// 4 ธ.ค. 2569 (คำสั่งงาน SEO ข้อ 9): ชื่อหน้าไม่ต่อท้ายชื่อเว็บเมื่อจะเกิน 70 ตัวอักษร (fitTitle) · คำอธิบายไม่เกิน 160
export const metadata = {
  title: fitTitle("บทความ | ความรู้เรื่องทอง หลอมทอง รับซื้อทอง พัทยา ชลบุรี"),
  description:
    "รวมบทความเรื่องทองคำ การหลอมทอง รับซื้อทองพัทยา ขายทองเก่า ตรวจสอบทองฟรี แนวโน้มราคาทอง จากหลอมทองพัทยา ครอบคลุมพัทยา ชลบุรี บางละมุง ศรีราชา",
  // สำคัญ: ต้องกำหนด canonical ของหน้านี้เอง ไม่งั้นจะสืบทอด canonical ของหน้าแรกจาก root layout มาแทน
  alternates: {
    canonical: "/blog",
  },
  keywords: [
    "บทความเรื่องทอง",
    "หลอมทองพัทยา",
    "รับซื้อทองพัทยา",
    "ขายทองเก่าพัทยา",
    "ตรวจสอบทองฟรี พัทยา",
    "ร้านรับซื้อทอง ชลบุรี",
    "ร้านทอง บางละมุง",
    "หลอมทอง ศรีราชา",
    "วิธีตรวจสอบทองแท้",
    "ราคาทอง 2569",
    "ความรู้เรื่องทองคำ",
  ],
  openGraph: pageOpenGraph({
    path: "/blog",
    title: "บทความ · เฮงศิริ", // 8 ธ.ค. 2569 แบบ ก (เดิม "บทความ | หลอมทองพัทยา")
    description:
      "รวมบทความให้ความรู้เรื่องทองคำ การหลอมทอง วิธีตรวจสอบทองแท้ แนวโน้มราคาทอง",
  }),
};

// แถบเส้นทาง "หน้าแรก / บทความ" บนหัวหน้า ในรูป BreadcrumbList (คำสั่งงาน SEO ข้อ 10 · 4 ธ.ค. 2569)
// Google ไม่ให้ใส่ข้อมูลที่คนอ่านมองไม่เห็น หน้านี้จึงมีแถบเส้นทางให้เห็นด้วย แบบเดียวกับหน้าบทความ
const BREADCRUMB = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "หน้าแรก", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "บทความ", item: `${SITE_URL}/blog` },
  ],
};

export default function BlogPage() {
  const allArticles = getAllArticles();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB) }} />

      {/* Blog Hero Banner */}
      <section className="blog-hero">
        <div className="blog-hero-overlay"></div>
        <div className="container">
          <div className="blog-hero-content">
            <nav className="blog-article-nav blog-hero-nav" aria-label="Breadcrumb">
              <Link href="/" prefetch={false}>หน้าแรก</Link>
              <span>/</span>
              <span>บทความ</span>
            </nav>
            <span className="section-label">บทความ</span>
            <h1 className="blog-hero-title">
              ความรู้เรื่อง<span className="gold-text">ทองคำ</span>
            </h1>
            <p className="blog-hero-subtitle">
              รวมบทความให้ความรู้เกี่ยวกับทองคำ การหลอมทอง
              เคล็ดลับดีๆ และแนวโน้มราคาทอง จากผู้เชี่ยวชาญ เฮงศิริ
            </p>
          </div>
        </div>
      </section>

      {/* Blog Cards Grid */}
      <section className="section section-dark">
        <div className="container">
          <div className="blog-grid">
            {allArticles.map((article) => (
              <Link
                href={`/blog/${article.slug}`}
                key={article.slug}
                className="blog-card"
              >
                <div className="blog-card-image">
                  <Image
                    src={getUploadedImage(`blog-${article.slug}`, article.image)}
                    alt={article.imageAlt}
                    width={600}
                    height={400}
                    style={{ objectFit: "cover", width: "100%", height: "100%" }}
                  />
                  <span className="blog-card-category">{article.category}</span>
                </div>
                <div className="blog-card-body">
                  <div className="blog-card-meta">
                    <span>📅 {article.date}</span>
                    <span>⏱️ อ่าน {article.readTime}</span>
                  </div>
                  <h2 className="blog-card-title">{article.title}</h2>
                  <p className="blog-card-excerpt">{article.excerpt}</p>
                  <span className="blog-card-link">
                    อ่านเพิ่มเติม →
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* CTA Section */}
          <div className="blog-cta">
            <h3>
              สนใจบริการ<span className="gold">หลอมทองพัทยา</span>?
            </h3>
            <p>
              ติดต่อเราวันนี้เพื่อรับคำปรึกษาฟรี ให้ราคายุติธรรม จ่ายเงินทันที
            </p>
            <div className="blog-cta-actions">
              <Link href="/#contact" className="btn btn-primary">
                ติดต่อเรา
              </Link>
              <Link href="/" className="btn btn-outline">
                กลับหน้าแรก
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
