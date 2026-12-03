import { SITE_URL } from "@/data/site";
import { SEMET_BASE, SEMET_FAQ_GOLD, SEMET_PHOTOS, SEMET_STEPS, SEMET_VIDEO } from "@/data/semetChonburi";
import { BigButtons, Facts, JsonLd, OtherPages, Photo, pageJsonLd, semetMetadata } from "@/components/semet/parts";
import VideoFacade from "@/components/semet/VideoFacade";
import s from "@/components/semet/semet.module.css";

const PATH = `${SEMET_BASE}/gold`;
const TITLE = "รับซื้อทอง รับหลอมทอง เสม็ด ชลบุรี · เฮงศิริ สาขา 3";
// 4 ธ.ค. 2569 (คำสั่งงาน SEO ข้อ 9): ไม่เกิน 160 ตัวอักษร
const DESCRIPTION =
  "รับซื้อทองเก่า ทองหัก ทองรูปพรรณ เงิน นาก และรับหลอมทอง ที่เฮงศิริ สาขา 3 เสม็ด ชลบุรี ตรวจเปอร์เซ็นต์ทองฟรี รู้ผลภายใน 3 นาที จ่ายเงินสด เปิดทุกวัน 10:00–22:00";

export const metadata = semetMetadata({ path: PATH, title: TITLE, description: DESCRIPTION });

const ACCEPTED = [
  "ทองรูปพรรณ เช่น สร้อย แหวน กำไล ต่างหู",
  "ทองเก่า ทองหัก ไม่มีใบรับประกันก็รับซื้อ",
  "เงิน และเข็มขัด",
  "นาก (ทองผสมทองแดง สีออกชมพู)",
  "โลหะมีค่าอื่น",
  "เพชร พลอย และเครื่องประดับ",
];

export default function SemetGold() {
  return (
    <>
      <JsonLd data={pageJsonLd({ siteUrl: SITE_URL, path: PATH, title: TITLE, description: DESCRIPTION, faq: SEMET_FAQ_GOLD })} />

      <section className={s.hero}>
        <h1 className={s.h1}>รับซื้อทอง รับหลอมทอง เสม็ด ชลบุรี</h1>
        <p className={s.lead}>
          เฮงศิริ สาขา 3 รับซื้อทองเก่า ทองหัก ทองรูปพรรณ เงิน นาก และโลหะมีค่า ตรวจเปอร์เซ็นต์ทองฟรี
          รู้ผลภายใน 3 นาที ให้ราคาสูง จ่ายเงินสดทันที
        </p>
        <Facts />
        <BigButtons track="สาขา 3 หัวหน้าทอง" />
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>ทองและโลหะที่รับซื้อ</h2>
        <ul className={s.ticks}>
          {ACCEPTED.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <p className={s.p} style={{ marginTop: 12 }}>
          ทองที่ใส่จนเก่า หัก หรือขาด ยังขายได้ ร้านรับซื้อทองเก่า ทองหัก ไม่มีใบรับประกันก็รับซื้อ
          ราคาของแต่ละชิ้นขึ้นกับน้ำหนักและเปอร์เซ็นต์ทองที่ตรวจได้จริง ถ้าเป็นงานรูปพรรณหรือทอง 9K ที่เป็นชิ้นงานสวย ซื้อเป็นชิ้นงานได้โดยไม่หักเปอร์เซ็นต์
        </p>
        <Photo photo={SEMET_PHOTOS.jewelryTray} />
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>ตรวจเปอร์เซ็นต์ทองฟรี รู้ผลภายใน 3 นาที</h2>
        <p className={s.p}>
          ทองแต่ละชิ้นมีเนื้อทองไม่เท่ากัน ทองรูปพรรณไทยส่วนใหญ่เป็นทอง 96.5% ส่วนทองเคมีเนื้อทองน้อยกว่า
          เช่น ทอง 18K มีเนื้อทองราว 75% และทอง 14K ราว 58.5% การตรวจเปอร์เซ็นต์จึงบอกได้ว่าชิ้นที่คุณถืออยู่มีเนื้อทองเท่าไร
          ก่อนตัดสินใจขาย
        </p>
        <p className={s.p}>
          ที่เฮงศิริ สาขา 3 ตรวจเปอร์เซ็นต์ทองให้ฟรีต่อหน้า ด้วยเครื่องตรวจโลหะมีค่า ไม่ทำลายชิ้นงาน รู้ผลภายใน 3 นาที
          ตรวจแล้วยังไม่ขายก็ได้ ไม่มีค่าตรวจ
        </p>
        <Photo photo={SEMET_PHOTOS.xrf} />
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>รับหลอมทอง</h2>
        <p className={s.p}>
          การหลอมทองคือการรวมทองหลายชิ้น เช่น เศษทอง ทองหัก หรือทองชิ้นเล็ก ให้เป็นก้อนเดียว แล้วตรวจเปอร์เซ็นต์ของก้อนนั้น
          เหมาะกับคนที่มีทองหลายชิ้นปนกันหลายเปอร์เซ็นต์ เพราะได้ตัวเลขน้ำหนักและเนื้อทองรวมที่ชัดเจนในครั้งเดียว
        </p>
        <p className={s.p}>
          เฮงศิริ สาขา 3 รับหลอมทอง นำทองที่จะหลอมมาที่ร้านได้ทุกวัน 10:00–22:00 น. ร้านชั่งน้ำหนักก่อนและหลังหลอมให้ดูต่อหน้า
          หลอมแล้วเลือกได้ว่าจะขายหรือรับก้อนทองกลับ
        </p>
        <VideoFacade video={SEMET_VIDEO} />
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>ขายทองที่สาขา 3 ใน 3 ขั้นตอน</h2>
        <ol className={s.steps}>
          {SEMET_STEPS.map((st) => (
            <li key={st.title} className={s.step}>
              <div>
                <h3 className={s.h3}>{st.title}</h3>
                <p className={s.cardText}>{st.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className={s.p} style={{ marginTop: 12 }}>
          ให้ราคาสูง ตกลงราคาแล้วจ่ายเงินสดทันทีที่ร้าน
        </p>
        <BigButtons track="สาขา 3 ท้ายหน้าทอง" />
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>คำถามที่พบบ่อย</h2>
        <div className={s.faq}>
          {SEMET_FAQ_GOLD.map((f) => (
            <details key={f.q} className={s.faqItem}>
              <summary>{f.q}</summary>
              <p className={s.faqAnswer}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <OtherPages current={PATH} />
    </>
  );
}
