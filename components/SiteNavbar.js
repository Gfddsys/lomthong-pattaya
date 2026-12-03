import Navbar from './Navbar';
import { REVIEW_BRANCHES } from '@/data/branches';

/* เมนูบนสุดของเว็บ (ส่วนที่ทำบนเซิร์ฟเวอร์)
   ทำรายการลิงก์ใต้เมนู "รีวิว" ที่นี่ แล้วส่งให้ Navbar เป็นรายการสั้น ๆ (ชื่อเมนู + ลิงก์)
   เดิม Navbar (โค้ดที่ทำงานในเบราว์เซอร์) ดึง data/branches.js มาเอง ข้อมูลทุกสาขาทั้งไฟล์ (ที่อยู่ เวลาเปิด พิกัด ฯลฯ)
   จึงติดไปกับ JavaScript ของทุกหน้า ทั้งที่เมนูใช้แค่ชื่อกับลิงก์ (คำสั่งงาน SEO ข้อ 12, 4 ธ.ค. 2569) */
export default function SiteNavbar(props) {
  const reviewLinks = REVIEW_BRANCHES.map((b) => ({ label: `รีวิว${b.menuName}`, href: `/reviews/${b.slug}` }));
  return <Navbar {...props} reviewLinks={reviewLinks} />;
}
