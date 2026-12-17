import { MELT_BONUS_LINE, MELT_BONUS_TERMS } from "@/data/meltBonus";
import { NPW_BASE, NPW_FAQ_GOLD, NPW_PHOTOS, NPW_PROMO, NPW_SITE } from "@/data/noenPlapWanAds";
import { BigButtons, Facts, JsonLd, MeltPromo, OtherPages, Photo, semetMetadata } from "@/components/semet/parts";
import { H1, npwJsonLd } from "@/components/noenPlapWan/parts";
import s from "@/components/semet/semet.module.css";

// หน้า B: รับซื้อทอง รับหลอมทอง — ทองที่รับซื้อ ขั้นตอนตรวจ XRF ฟรี การหลอมทอง โปรหลอมทอง
const PATH = `${NPW_BASE}/gold`;
const TITLE = "รับซื้อทอง รับหลอมทอง ซอยเนินพลับหวาน · เฮงศิริ สาขา 2";
const DESCRIPTION = `${MELT_BONUS_LINE} · รับซื้อทองรูปพรรณ ทองคำแท่ง ทองเก่า ทองหัก และทองเค ที่เฮงศิริ สาขา 2 ซอยเนินพลับหวาน ตรวจเปอร์เซ็นต์ทองฟรีด้วยเครื่อง XRF รู้ผลภายใน 3 นาที ให้ราคาสูง`;

export const metadata = semetMetadata({ path: PATH, title: TITLE, description: DESCRIPTION, site: NPW_SITE });

// ทองที่รับซื้อ ตามคำสั่งงาน: ทองรูปพรรณ ทองคำแท่ง ทองเก่า ทองหัก ทองเค
const ACCEPTED = [
  "ทองรูปพรรณ เช่น สร้อย แหวน กำไล ต่างหู",
  "ทองคำแท่ง",
  "ทองเก่า ทองหัก ทองชำรุด",
  "ทองเค เช่น 18K 14K 9K",
];

// ขั้นตอนตรวจเปอร์เซ็นต์ทองฟรีด้วยเครื่อง XRF (ไม่ซ้ำกับ 3 ขั้นตอนขายของหน้าหลัก)
const XRF_STEPS = [
  { title: "ยื่นทองให้ร้านที่เคาน์เตอร์", text: "บอกพนักงานว่าต้องการตรวจเปอร์เซ็นต์ทอง ตรวจได้ทั้งทองรูปพรรณ ทองคำแท่ง และทองเค" },
  { title: "ชั่งน้ำหนักต่อหน้า", text: "ร้านชั่งน้ำหนักทองต่อหน้าคุณก่อนตรวจ" },
  { title: "ตรวจด้วยเครื่อง XRF", text: "เครื่อง XRF อ่านส่วนผสมของโลหะโดยไม่ต้องตัดหรือขูดชิ้นงาน ทองของคุณอยู่ในสภาพเดิม" },
  { title: "รู้ผลภายใน 3 นาที", text: "ร้านบอกเปอร์เซ็นต์ทองที่ตรวจได้ แล้วแจ้งราคาตามน้ำหนักและเปอร์เซ็นต์นั้น จะขายหรือยังไม่ขายก็ได้ ไม่มีค่าตรวจ" },
];

export default function NoenPlapWanGold() {
  return (
    <>
      <JsonLd data={npwJsonLd({ path: PATH, title: TITLE, description: DESCRIPTION, faq: NPW_FAQ_GOLD })} />

      <section className={s.hero}>
        <H1 text="รับซื้อทอง รับหลอมทอง ซอยเนินพลับหวาน" />
        <p className={s.lead}>
          เฮงศิริ สาขา 2 รับซื้อทองรูปพรรณ ทองคำแท่ง ทองเก่า ทองหัก และทองเค พร้อมรับหลอมทอง
          ตรวจเปอร์เซ็นต์ทองฟรีด้วยเครื่อง XRF รู้ผลภายใน 3 นาที ให้ราคาสูง
        </p>
        <MeltPromo promo={NPW_PROMO} />
        <Facts site={NPW_SITE} />
        <BigButtons track="สาขา 2 หัวหน้าทอง" site={NPW_SITE} />
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>ทองที่รับซื้อ</h2>
        <ul className={s.ticks}>
          {ACCEPTED.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <p className={s.p} style={{ marginTop: 12 }}>
          ทองที่ใส่มานาน สีหมอง หัก หรือขาด ยังขายได้ตามเนื้อทองที่มีอยู่จริง ไม่มีใบรับประกันก็รับซื้อ
          ร้านชั่งน้ำหนักและตรวจเปอร์เซ็นต์ทองให้ก่อนแจ้งราคา
        </p>
        <Photo photo={NPW_PHOTOS.counter} />
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>ทำไมต้องตรวจเปอร์เซ็นต์ทองก่อนขาย</h2>
        <p className={s.p}>
          ทองแต่ละชิ้นมีเนื้อทองไม่เท่ากัน ทองรูปพรรณไทยส่วนใหญ่เป็นทอง 96.5% ทองคำแท่งมีทั้ง 96.5% และ 99.99%
          ส่วนทองเคมีเนื้อทองน้อยกว่า เช่น ทอง 18K มีเนื้อทองราว 75% ทอง 14K ราว 58.5% และทอง 9K ราว 37.5%
        </p>
        <p className={s.p}>
          ทองสองชิ้นที่หนักเท่ากันจึงได้ราคาไม่เท่ากันถ้าเปอร์เซ็นต์ต่างกัน
          การตรวจช่วยให้คุณรู้ว่าชิ้นที่ถืออยู่มีเนื้อทองเท่าไร และราคาที่ร้านเสนอคิดจากตัวเลขไหน
        </p>
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>ขั้นตอนตรวจเปอร์เซ็นต์ทองฟรีด้วยเครื่อง XRF</h2>
        <ol className={s.steps}>
          {XRF_STEPS.map((st) => (
            <li key={st.title} className={s.step}>
              <div>
                <h3 className={s.h3}>{st.title}</h3>
                <p className={s.cardText}>{st.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>รับหลอมทอง หลอมต่อหน้า</h2>
        <p className={s.p}>
          การหลอมทองคือการรวมทองหลายชิ้นให้เป็นก้อนเดียว แล้วตรวจเปอร์เซ็นต์ของก้อนนั้น
          เหมาะกับคนที่มีทองหลายชิ้นปนกันหลายเปอร์เซ็นต์ เพราะได้น้ำหนักและเปอร์เซ็นต์รวมที่ชัดเจนในครั้งเดียว
        </p>
        <p className={s.p}>
          เฮงศิริ สาขา 2 หลอมต่อหน้า ชั่งน้ำหนักก่อนและหลังหลอมให้ดู แล้วตรวจเปอร์เซ็นต์ของก้อนทองด้วยเครื่อง XRF
        </p>
        <p className={s.p}>
          {MELT_BONUS_LINE} {MELT_BONUS_TERMS}
        </p>
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>คำถามเรื่องขายทองและหลอมทอง</h2>
        <div className={s.faq}>
          {NPW_FAQ_GOLD.map((f) => (
            <details key={f.q} className={s.faqItem}>
              <summary>{f.q}</summary>
              <p className={s.faqAnswer}>{f.a}</p>
            </details>
          ))}
        </div>
        <BigButtons track="สาขา 2 ท้ายหน้าทอง" site={NPW_SITE} />
      </section>

      <OtherPages current={PATH} site={NPW_SITE} />
    </>
  );
}
