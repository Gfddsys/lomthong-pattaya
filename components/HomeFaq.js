import { BRANCHES, hoursShort } from "@/data/branches";
import { CONTACT } from "@/data/contact";
import { MELT_BONUS_LINE, MELT_BONUS_TERMS } from "@/data/meltBonus";
import { SITE_URL } from "@/data/site";
import { OWNER_PIECE_CLAUSE, OWNER_PRICE_LINE } from "@/data/ownerPriceLine";

/* ============================================
   หน้าแรก: คำถามที่พบบ่อยเรื่องขายทอง พัทยา (มองเห็นได้ + FAQPage schema)
   ============================================
   คำสั่งงาน SEO ข้อ 5 · 2 ธ.ค. 2569 · คำตอบทุกข้อมาจากข้อมูลที่เว็บมีอยู่แล้ว (ShopFacts · บริการ · data/*)
   - เวลาเปิดดึงจาก data/branches.js แยกรายสาขา (กติกา: ห้ามเขียนรวมว่าทุกสาขาเปิดถึงกี่โมง)
   - โปรหลอมทองดึงจาก data/meltBonus.js · ประโยคราคาเป็นคำของเจ้าของร้าน (data/ownerPriceLine.js)
     ข้อ 14 · 8 ธ.ค. 2569: OWNER_PRICE_LINE เปลี่ยนเป็นถ้อยคำตามคำสั่งงาน · คำตอบ "ร้านคิดราคา…" ใช้ครึ่งหลังแบบเดิม (OWNER_PIECE_CLAUSE)
   - คำถาม-คำตอบต้องไม่ซ้ำกับ FAQ หน้าอื่นทุกตัวอักษร (กติกา Google: FAQ เดียวกันใส่ schema ได้หน้าเดียว)
   - ไม่ใส่ animate-on-scroll → อ่านได้ทันทีแม้ JavaScript ยังไม่ทำงาน */
const AREAS = BRANCHES.map((b) => b.area).join(" · ");
const HOURS = BRANCHES.map((b) => `${b.shortName} ${hoursShort(b).replace(/^ทุกวัน /, "")} น.`).join(" / ");

export const HOME_FAQ = [
  {
    q: "ขายทองพัทยาที่ไหนได้ราคาดี",
    a: `ขายได้ที่เฮงศิริ (หลอมทองพัทยา) ${BRANCHES.length} สาขา ${AREAS} เปิดทุกวัน ร้าน${OWNER_PRICE_LINE} และตรวจเปอร์เซ็นต์ทองด้วยเครื่อง XRF ให้ดูต่อหน้าฟรี`,
  },
  {
    q: "ขายทองไม่มีใบเสร็จได้ไหม ต้องใช้อะไรบ้าง",
    a: "ได้ ไม่มีใบเสร็จก็ขายได้ ใช้บัตรประชาชนตัวจริงของผู้ขาย ชาวต่างชาติใช้พาสปอร์ต ร้านคิดราคาจากน้ำหนักและเปอร์เซ็นต์ทองที่ตรวจให้ดูต่อหน้า",
  },
  {
    q: "ร้านคิดราคารับซื้อทองอย่างไร",
    a: `คิดจากน้ำหนักจริง × เปอร์เซ็นต์ทองที่ตรวจด้วยเครื่อง XRF ต่อหน้า (ตรวจฟรี) อ้างอิงราคาประกาศของสมาคมค้าทองคำของวันนั้น ${OWNER_PIECE_CLAUSE}`,
  },
  {
    q: "ขายทองแล้วได้เงินทันทีไหม",
    a: "ได้ทันทีที่ร้าน รับเป็นเงินสดหรือโอนก็ได้ ไม่ต้องจองคิว",
  },
  {
    q: "หลอมทองแล้วขายให้ร้าน ได้เพิ่มเท่าไหร่",
    a: `${MELT_BONUS_LINE} ${MELT_BONUS_TERMS} หลอมต่อหน้าคุณ ชั่งน้ำหนักก่อนและหลังหลอม แล้วเลือกได้ว่าจะขายหรือรับก้อนทองกลับ`,
  },
  {
    q: "รับซื้อทองแบบไหนบ้าง",
    a: "ทองรูปพรรณ ทองคำแท่ง ทองเก่า ทองหัก เศษทอง ทองเค 9K 14K 18K และทองคำขาว รวมถึงรับซื้อเงินแท้ เพชร พลอย และนาฬิกา",
  },
  {
    q: "ร้านเปิดกี่โมง",
    a: `เปิดทุกวัน ${HOURS}`,
  },
  {
    q: "ร้านมีทองขายด้วยไหม",
    a: `มี ที่ร้านมีทองรูปพรรณ ทองเค นาฬิกา สินค้าแบรนด์เนม และเครื่องเงินขาย ทักถามสินค้าและราคาทาง LINE ${CONTACT.lineId} ก่อนมาร้านได้`,
  },
];

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${SITE_URL}/#faq`,
  isPartOf: { "@id": `${SITE_URL}/#webpage` },
  mainEntity: HOME_FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function HomeFaq() {
  return (
    <section id="faq" className="section section-dark home-faq" aria-labelledby="faq-title">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <div className="container">
        <h2 id="faq-title" className="section-title">
          คำถามที่พบบ่อย<span className="gold"> ขายทอง พัทยา</span>
        </h2>
        <div className="home-faq-list">
          {HOME_FAQ.map((f) => (
            <div key={f.q} className="home-faq-item">
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
