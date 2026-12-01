import { CONTACT } from "@/data/contact";

/* ============================================
   หน้าแรก: "ร้านขายทอง พัทยา" สำหรับคนที่อยากซื้อ (อยู่ต่อจากบริการ)
   ============================================
   คำสั่งงาน SEO ข้อ 3 แบบ ก (ส่วนสั้นในหน้าแรก ไม่ทำหน้าใหม่) · พี่อนุมัติ 2 ธ.ค. 2569
   - รายการสินค้า = ที่เจ้าของร้านยืนยันในคำสั่งงานเท่านั้น
   - ห้ามใส่ราคา สต็อก รุ่น หรือสินค้าอื่นที่ร้านไม่ได้ให้ข้อมูลมา ให้ลูกค้าถามทาง LINE
   - ไม่ใส่โปรหลอมทองบวกเพิ่มในส่วนนี้ (เป็นเรื่องซื้อของจากร้าน ไม่ใช่หลอมขาย) */
const SELLS = ["ทองเค", "ทองรูปพรรณ", "นาฬิกา", "สินค้าแบรนด์เนม", "เครื่องเงิน"];

export default function GoldShopSells() {
  return (
    <section id="ran-khai-thong" className="section section-dark shop-sells" aria-labelledby="ran-khai-thong-title">
      <div className="container">
        <h2 id="ran-khai-thong-title" className="section-title">
          <span className="gold">ร้านขายทอง พัทยา</span>: ซื้อทองและสินค้าที่ร้านได้ด้วย
        </h2>
        <p>เฮงศิริไม่ได้รับซื้ออย่างเดียว ที่ร้านมีขาย</p>
        <ul className="shop-sells-list">
          {SELLS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>เว็บนี้ไม่ได้ลงราคาและรายการสินค้าไว้ ทักถามทาง LINE ได้ว่าตอนนี้มีชิ้นไหน ราคาเท่าไหร่ ก่อนเดินทางมาที่ร้าน</p>
        <a href={CONTACT.lineUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
          ถามสินค้าทาง LINE
        </a>
      </div>
    </section>
  );
}
