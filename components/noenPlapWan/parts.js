/* ชิ้นส่วนเฉพาะของ 4 หน้าโฆษณาเฮงศิริ สาขา 2 ซอยเนินพลับหวาน (/noen-plap-wan) — server components ทั้งหมด
   ชิ้นส่วนกลาง (ปุ่มโทร LINE นำทาง ข้อมูลร้าน โปร แถบปุ่มลอย) ใช้ของ components/semet/parts.js โดยส่ง site={NPW_SITE}
   ไฟล์นี้มีแค่ของที่ชุดอื่นไม่มี: ปุ่ม Messenger (คำสั่งงาน 18 ธ.ค. 2569 หน้า D) และ JSON-LD ที่ตั้งชื่อรองเป็นชื่อเรียกสั้น
   ไม่แก้ชิ้นส่วนกลาง → หน้าโฆษณาสาขา 3 และพัทยาใต้ออกมาเหมือนเดิมทุกตัวอักษร */
import { SITE_URL } from "@/data/site";
import { NPW, NPW_SITE } from "@/data/noenPlapWanAds";
import { pageJsonLd } from "@/components/semet/parts";
import s from "@/components/semet/semet.module.css";

/* JSON-LD ของหน้า: ร้าน (JewelryStore = ชนิดย่อยของ LocalBusiness) + WebPage (+ FAQPage ถ้าส่ง faq)
   @id = /noen-plap-wan#business · url = /noen-plap-wan · ชื่อ ที่อยู่ เบอร์ เวลาเปิด พิกัด ตามคำสั่งงาน · ไม่มีคะแนนรีวิว
   ชื่อหลักกับชื่อที่หน้าใช้เป็นชื่อเดียวกัน จึงตั้งชื่อรอง (alternateName) เป็นชื่อเรียกสั้น "เฮงศิริ สาขา 2" */
export function npwJsonLd({ path, title, description, faq }) {
  const data = pageJsonLd({ siteUrl: SITE_URL, path, title, description, faq, site: NPW_SITE });
  data["@graph"][0].alternateName = NPW.shortName;
  return data;
}

/* หัวข้อใหญ่ของหน้า: ตัดบรรทัดเฉพาะตรงช่องว่าง (บนจอ 360px ไม่ให้คำขาดกลางคำ เช่น "สินค้าแบ / รนด์เนม") ข้อความที่ Google อ่านยังเป็นประโยคเดิม */
export function H1({ text }) {
  return (
    <h1 className={s.h1}>
      {text.split(" ").map((w, i) => (
        <span key={i}>
          {i > 0 && " "}
          <span style={{ whiteSpace: "nowrap" }}>{w}</span>
        </span>
      ))}
    </h1>
  );
}

// ไอคอนกล่องข้อความแบบทั่วไป (ไม่ใช้โลโก้ของแบรนด์)
export function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 3C6.48 3 2 6.94 2 11.8c0 2.63 1.32 4.98 3.4 6.58V22l3.3-1.82c1.04.29 2.15.44 3.3.44 5.52 0 10-3.94 10-8.82S17.52 3 12 3zm-4.5 10.3a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm4.5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm4.5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z" />
    </svg>
  );
}

/* ปุ่ม Messenger ของสาขา 2 (เปิดแชทกับเพจของสาขา) · สีพื้นใส่ตรงนี้ ไม่เพิ่มคลาสในไฟล์ CSS กลาง
   ตัวนับคลิกของเว็บ (components/ClickTracker.js) นับเฉพาะโทร / LINE / แผนที่ → ปุ่มนี้ยังไม่ถูกนับ (ไม่ได้แก้ตัวนับ เพราะเป็นไฟล์กลางของทั้งเว็บ) */
export function MessengerButton({ track, label = "แชท Messenger" }) {
  return (
    <div className={s.bigButtons} data-track={track}>
      <a
        href={NPW.messengerUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={s.bigBtn}
        style={{ background: "#0866ff" }}
        data-ads="messenger"
      >
        <ChatIcon />
        {label}
      </a>
    </div>
  );
}
