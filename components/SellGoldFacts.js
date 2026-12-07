import { BRANCHES, HOURS_SUMMARY } from "@/data/branches";
import { OWNER_PRICE_LINE } from "@/data/ownerPriceLine";
import NoWrapTimes from "@/components/NoWrapTimes";

/* ============================================
   4 บรรทัดตอบตรง ๆ: ขายทองในพัทยาที่ไหน · รับซื้ออะไร · อ้างอิงราคาอะไร · สาขาไหนเปิดกี่โมง
   ============================================
   คำสั่งงาน SEO ข้อ 14 · พี่อนุมัติ 8 ธ.ค. 2569 · ใช้ 2 ที่ ข้อความตรงกันทุกตัวอักษร
   - หน้าแรก ส่วน #khai-thong-pattaya (components/SellGoldAnswer.js)
   - หน้า /services/gold-buying กล่องสรุปใต้แถบนำทาง (answerBox ใน data/services.js)
   ชื่อสาขา จุดสังเกต (nearby[0]) และเวลาเปิด (HOURS_SUMMARY แยกรายสาขา) ดึงจาก data/branches.js
   ห้ามเขียนเวลาปิดรวมทุกสาขา · ประโยคราคาเป็นคำของเจ้าของร้าน (data/ownerPriceLine.js) อยู่ในกรอบเด่น
   แก้ข้อความแล้วต้องวัดความสูงส่วนหน้าแรกใหม่ (--cv-h ของ #khai-thong-pattaya ใน globals.css) */
const near = (b) => (b.nearby?.[0] ? `${b.shortName} ใกล้${b.nearby[0].name}` : b.shortName);

export default function SellGoldFacts() {
  const pattaya = BRANCHES.filter((b) => b.city === "พัทยา");
  const others = BRANCHES.filter((b) => b.city !== "พัทยา");
  const where = [
    `ขายทองในพัทยาได้ที่ร้านเฮงศิริ (หลอมทองพัทยา) มี ${pattaya.length} สาขาในพัทยา คือ ${pattaya.map(near).join(" และ")}`,
    ...others.map((b) => (b.nearby?.[0] ? `ส่วน${b.shortName}อยู่ใกล้${b.nearby[0].name}` : `และมี${b.shortName}`)),
  ].join(" ");
  return (
    <ul className="sell-facts">
      <li>{where}</li>
      <li>รับซื้อทองรูปพรรณ ทองคำแท่ง ทองเก่า ทองหัก ทองเค 9K 14K 18K ตรวจเปอร์เซ็นต์ทองด้วยเครื่อง XRF ฟรีต่อหน้า</li>
      <li className="sell-facts-owner">
        <strong>{OWNER_PRICE_LINE}</strong>
      </li>
      <li>
        <NoWrapTimes text={HOURS_SUMMARY} />
      </li>
    </ul>
  );
}
