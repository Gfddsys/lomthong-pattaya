import { SITE_NAME } from "@/data/siteSeo";
import { pageOpenGraph } from "@/lib/seoMeta";
import ReviewCards from "./ReviewCards";

const TITLE = "รีวิวร้านบน Google";
const DESCRIPTION = "รีวิวร้านเฮงศิริ หลอมทองพัทยา บน Google Maps เลือกสาขาที่ใช้บริการ";

// แท็กแชร์ (og) ใช้ชื่อหน้าและคำอธิบายเดิมของหน้านี้ (8 ธ.ค. 2569)
// เดิมไม่ได้ตั้ง → แชร์ลิงก์หน้านี้ใน LINE / เพจ ขึ้นชื่อ คำอธิบาย และลิงก์ของหน้าแรก
export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/reviews" },
  openGraph: pageOpenGraph({ path: "/reviews", title: `${TITLE} · ${SITE_NAME}`, description: DESCRIPTION }),
};

export default function ReviewsPage() {
  return <ReviewCards />;
}
