import { BRANCHES } from "@/data/branches";

/* ============================================
   หน้าแรก: คำตอบสั้นสำหรับคนที่ค้น "ขายทองพัทยาที่ไหนดี" (อยู่ต่อจาก Hero)
   ============================================
   คำสั่งงาน SEO ข้อ 1 · พี่อนุมัติ 2 ธ.ค. 2569 · ตอบก่อนในย่อหน้าแรก คนอ่านและคำตอบ AI ยกไปใช้ได้ทันที
   - ประโยคเรื่องราคา (OWNER_PRICE_LINE) เป็นคำของเจ้าของร้าน ใช้ตามนี้ทุกตัวอักษร ห้ามแต่งเพิ่ม
   - จำนวนสาขาและชื่อย่านดึงจาก data/branches.js
   - ไม่ใส่ animate-on-scroll → ข้อความขึ้นทันทีแม้ JavaScript ยังไม่ทำงาน */
export const OWNER_PRICE_LINE =
  "ซื้อตามราคามาตรฐาน อ้างอิงสมาคมค้าทองคำ ถ้าเป็นงานรูปพรรณหรือทอง 9K ที่เป็นชิ้นงานสวย ซื้อเป็นชิ้นงานได้โดยไม่หักเปอร์เซ็นต์";

export default function SellGoldAnswer() {
  const areas = BRANCHES.map((b) => b.area).join(" · ");
  return (
    <section id="khai-thong-pattaya" className="section section-darker sell-answer" aria-labelledby="khai-thong-pattaya-title">
      <div className="container">
        <h2 id="khai-thong-pattaya-title" className="section-title">
          <span className="gold">ขายทองพัทยา</span>ที่ไหนดี · ร้านรับซื้อทองรูปพรรณ ทองคำแท่ง ทองเค
        </h2>
        <p className="sell-answer-text">
          ขายทองในพัทยา นำมาขายที่เฮงศิริได้ทุกวัน มี {BRANCHES.length} สาขา ({areas}) รับซื้อทองรูปพรรณ
          ทองคำแท่ง ทองเก่า ทองหัก ทองเค {OWNER_PRICE_LINE} ตรวจเปอร์เซ็นต์ทองด้วยเครื่อง XRF ฟรีต่อหน้า
        </p>
      </div>
    </section>
  );
}
