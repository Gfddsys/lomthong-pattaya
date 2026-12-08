import Link from "next/link";
import { BRANCHES } from "@/data/branches";
import { offersService } from "@/lib/schema";

/* ============================================
   บล็อก "ขายที่สาขาไหน" + ปุ่มนำทาง Google Maps ทุกสาขา (หน้า /services/gold-buying)
   ============================================
   คำสั่งงาน SEO รอบ 2 ข้อ 2 · 8 ธ.ค. 2569: หน้ารับซื้อทองไม่มีปุ่มขอเส้นทางเลย (ยอดนำทาง 0 ใน 30 วัน)
   - ใช้เฉพาะบริการที่ตั้ง branchNav ใน data/services.js · แสดงเฉพาะสาขาที่ให้บริการนั้น (ชุดเดียวกับ schema ของหน้า)
   - ชื่อ ที่อยู่ เวลาเปิด และลิงก์แผนที่ ดึงจาก data/branches.js ทั้งหมด · เวลาเปิดแยกรายสาขา ห้ามเขียนรวม
   - นับคลิกด้วยตัวนับเดิม (components/ClickTracker.js) ชื่อส่วน "ขายที่สาขาไหน"
     ปุ่มนำทางมี aria-label บอกชื่อสาขา → /admin/clicks แยกแถวตามสาขา */

// วันกับช่วงเวลาไม่ขาดจากกัน เช่น "ส.-อา. 10:00-19:00 น." อยู่บรรทัดเดียวกันบนจอ 360px
// (components/NoWrapTimes.js กันแค่ช่วงเวลา · ข้อความเหมือนใน data/branches.js ทุกตัวอักษร)
const DAY_TIME = /((?:\S+\.-\S+\.\s)?\d{1,2}:\d{2}-\d{1,2}:\d{2} น\.)/;
const hoursParts = (text) =>
  String(text)
    .split(DAY_TIME)
    .map((part, i) => (i % 2 ? <span key={i} className="nowrap">{part}</span> : part));

export default function SellGoldBranches({ slug }) {
  const list = BRANCHES.filter((b) => offersService(b, slug));
  return (
    <section
      id="khai-thong-sakha"
      className="branch-nav"
      aria-labelledby="khai-thong-sakha-title"
      data-track="ขายที่สาขาไหน"
    >
      <h2 id="khai-thong-sakha-title" className="branch-nav-title">
        ขายทองได้ที่สาขาไหน
      </h2>
      <p className="branch-nav-intro">
        รับซื้อทองทั้ง {list.length} สาขา เปิดทุกวัน กดปุ่มนำทางเพื่อเปิดเส้นทางใน Google Maps
      </p>
      <ul className="branch-nav-list">
        {list.map((b) => (
          <li key={b.slug} className="branch-nav-card">
            <h3>{b.name}</h3>
            <p className="branch-nav-addr">{b.address}</p>
            <p className="branch-nav-hours">{hoursParts(b.hours)}</p>
            <div className="branch-nav-actions">
              <a
                href={b.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                aria-label={`นำทางไป ${b.name} ด้วย Google Maps`}
              >
                🧭 นำทาง
              </a>
              <Link href={`/branch/${b.slug}`} className="btn btn-outline">
                ดูรายละเอียดสาขา
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
