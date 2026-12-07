import SellGoldFacts from "@/components/SellGoldFacts";

/* ============================================
   หน้าแรก: คำตอบสั้นสำหรับคนที่ค้น "ขายทองพัทยาที่ไหนดี" (อยู่ต่อจาก Hero)
   ============================================
   คำสั่งงาน SEO ข้อ 1 · พี่อนุมัติ 2 ธ.ค. 2569 · ตอบก่อนในย่อหน้าแรก คนอ่านและคำตอบ AI ยกไปใช้ได้ทันที
   ข้อ 14 · พี่อนุมัติ 8 ธ.ค. 2569 (ห่อ "ทองรูปพรรณ" "ทองคำแท่ง" ในหัวข้อไม่ให้ขาดกลางคำบนจอ 375)
   - หัวข้อมีคำ "รับซื้อทองรูปพรรณ" และ "รับซื้อทองคำแท่ง" ครบทั้งคำ
   - เนื้อหาเปลี่ยนจากย่อหน้ายาวเป็น 4 บรรทัดสั้น มีเวลาเปิดแยกรายสาขา (components/SellGoldFacts.js ใช้ร่วมกับหน้า /services/gold-buying)
   - ประโยคราคาของเจ้าของร้านย้ายไปอยู่ที่ data/ownerPriceLine.js
   - ไม่ใส่ animate-on-scroll → ข้อความขึ้นทันทีแม้ JavaScript ยังไม่ทำงาน */
export default function SellGoldAnswer() {
  return (
    <section id="khai-thong-pattaya" className="section section-darker sell-answer" aria-labelledby="khai-thong-pattaya-title">
      <div className="container">
        <h2 id="khai-thong-pattaya-title" className="section-title">
          <span className="gold">ขายทองพัทยา</span>ที่ไหนดี · รับซื้อ<span className="nowrap">ทองรูปพรรณ</span> รับซื้อ<span className="nowrap">ทองคำแท่ง</span> ทองเค
        </h2>
        <SellGoldFacts />
      </div>
    </section>
  );
}
