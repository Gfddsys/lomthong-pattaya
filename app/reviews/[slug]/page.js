import { notFound } from "next/navigation";
import { REVIEW_BRANCHES } from "@/data/branches";
import { SITE_NAME } from "@/data/siteSeo";
import { pageOpenGraph } from "@/lib/seoMeta";
import ReviewCards from "../ReviewCards";

/* /reviews/<slug> — ปลายทางของ QR บนเคาน์เตอร์แต่ละสาขา แสดงเฉพาะปุ่มรีวิวของสาขานั้น
   รวมสาขาที่กำลังจะเปิด (UPCOMING_BRANCHES) ซึ่งยังไม่มีปุ่มรีวิว */
export function generateStaticParams() {
  return REVIEW_BRANCHES.map((b) => ({ slug: b.slug }));
}

export const dynamicParams = false;

/* คำอธิบาย + แท็กแชร์ (og) เป็นของสาขานั้น (คำสั่งงาน SEO รอบ 2 ข้อ 3 แบบ ก · 8 ธ.ค. 2569)
   เดิมไม่ได้ตั้ง → ใช้คำอธิบาย og:title og:url ของหน้าแรก แชร์ลิงก์ใน LINE จึงขึ้นเป็นหน้าแรก
   หน้านี้ noindex (app/reviews/layout.js) คำอธิบายจึงมีผลแค่ตอนแชร์ลิงก์ · og:title = <title> ของหน้า */
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const b = REVIEW_BRANCHES.find((x) => x.slug === slug);
  if (!b) return {};
  const title = `รีวิว${b.menuName}บน Google`;
  const description = b.upcoming
    ? undefined
    : `เขียนรีวิวร้านเฮงศิริ ${b.menuName} บน Google Maps หรือกดนำทางมาที่ร้าน และทัก LINE ร้านได้จากหน้านี้`;
  return {
    title,
    ...(description && { description }),
    alternates: { canonical: `/reviews/${b.slug}` },
    openGraph: pageOpenGraph({
      path: `/reviews/${b.slug}`,
      title: `${title} · ${SITE_NAME}`,
      ...(description && { description }),
    }),
  };
}

export default async function BranchReviewPage({ params }) {
  const { slug } = await params;
  if (!REVIEW_BRANCHES.some((b) => b.slug === slug)) notFound();
  return <ReviewCards slug={slug} />;
}
