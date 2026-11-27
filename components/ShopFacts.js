import { BRANCHES, hoursShort } from "@/data/branches";

/* สรุปร้านสั้นๆ บนหน้าแรกและหน้าสาขา (แผนคีย์เวิร์ด 3 สาขา 28 พ.ย. 2569 · สกิล geo-optimizer แนะนำให้ขึ้นต้นด้วยข้อเท็จจริง
   คนอ่านและคำตอบ AI ยกไปใช้ได้ทันที) ทุกบรรทัดมาจาก data/branches.js และข้อความที่เว็บเขียนไว้แล้ว
   ห้ามใส่ราคา ดอกเบี้ย หรือบริการที่ร้านไม่ได้ยืนยัน */
const BUYS = "ทองเก่า ทองหัก เศษทอง ทองเค 9K 14K 18K ทองคำขาว เงินแท้ เพชร พลอย และนาฬิกา";
const GOLD_TRADERS = "https://www.goldtraders.or.th/";

export default function ShopFacts({ branch }) {
  const rows = branch
    ? [
        ["ที่อยู่", `${branch.address}${branch.nearby?.[0] ? ` · ใกล้${branch.nearby[0].name}` : ""}`],
        ["เวลาเปิด", branch.hours],
      ]
    : [
        ["สาขา", BRANCHES.map((b) => `${b.shortName} ${b.streetAddress}`).join(" / ")],
        ["เวลาเปิด", BRANCHES.map((b) => `${b.area} ${hoursShort(b)}`).join(" / ")],
      ];
  return (
    <dl className="shop-facts" aria-label={branch ? `ข้อมูลสั้น ${branch.shortName}` : "ข้อมูลร้านโดยย่อ"}>
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
      <div>
        <dt>รับซื้อ</dt>
        <dd>{BUYS}</dd>
      </div>
      <div>
        <dt>คิดราคา</dt>
        <dd>
          น้ำหนักจริง × เปอร์เซ็นต์ทองที่ตรวจด้วยเครื่อง XRF ต่อหน้า (ตรวจฟรี) อ้างอิงราคาประกาศของ{" "}
          <a href={GOLD_TRADERS} target="_blank" rel="noopener">สมาคมค้าทองคำ</a>
        </dd>
      </div>
      <div>
        <dt>ต้องนำมา</dt>
        <dd>บัตรประชาชนตัวจริงของผู้ขาย ชาวต่างชาติใช้พาสปอร์ต ไม่มีใบเสร็จก็ขายได้ · รับเงินสดทันทีหรือโอน</dd>
      </div>
    </dl>
  );
}
