import { SITE_URL } from "@/data/site";
import { MELT_BONUS_LINE, MELT_BONUS_TERMS } from "@/data/meltBonus";
import { TAI_BASE, TAI_PHOTOS, TAI_PROMO, TAI_SITE, TAI_STEPS, TAI_VIDEO } from "@/data/pattayaTaiAds";
import { BigButtons, Facts, JsonLd, MeltPromo, OtherPages, Photo, pageJsonLd, semetMetadata } from "@/components/semet/parts";
import VideoFacade from "@/components/semet/VideoFacade";
import s from "@/components/semet/semet.module.css";

const PATH = `${TAI_BASE}/gold`;
const TITLE = "รับซื้อทอง รับหลอมทอง พัทยาใต้ · หลอมทองพัทยา สาขาพัทยาใต้";
const DESCRIPTION = `${MELT_BONUS_LINE} · รับซื้อทองเก่า ทองหัก ทองรูปพรรณ เศษทอง ทองเค และเงิน ที่หลอมทองพัทยา สาขาพัทยาใต้ ตรวจเปอร์เซ็นต์ทองฟรีด้วย XRF หลอมต่อหน้า ให้ราคาสูง จ่ายเงินสดทันที`;

export const metadata = semetMetadata({ path: PATH, title: TITLE, description: DESCRIPTION, site: TAI_SITE });

// ทองและโลหะที่รับซื้อ (ป้ายหน้าร้านพัทยาใต้ + บริการของเว็บหลัก)
const ACCEPTED = [
  "ทองรูปพรรณ เช่น สร้อย แหวน กำไล ต่างหู",
  "ทองเก่า ทองหัก เศษทอง ไม่มีใบรับประกันก็รับซื้อ",
  "ทองเค เช่น 18K 14K 9K",
  "เงิน และเครื่องเงิน",
  "เครื่องประดับ เพชร และพลอย",
];

export default function PattayaTaiGold() {
  return (
    <>
      <JsonLd data={pageJsonLd({ siteUrl: SITE_URL, path: PATH, title: TITLE, description: DESCRIPTION, site: TAI_SITE })} />

      <section className={s.hero}>
        <h1 className={s.h1}>รับซื้อทอง รับหลอมทอง พัทยาใต้</h1>
        <p className={s.lead}>
          หลอมทองพัทยา สาขาพัทยาใต้ รับซื้อทองเก่า ทองหัก ทองรูปพรรณ เศษทอง ทองเค และเงิน ตรวจเปอร์เซ็นต์ทองฟรีด้วยเครื่อง XRF
          รู้ผลในไม่กี่นาที ให้ราคาสูง จ่ายเงินสดทันที
        </p>
        <MeltPromo promo={TAI_PROMO} />
        <Facts site={TAI_SITE} />
        <BigButtons track="พัทยาใต้ หัวหน้าทอง" site={TAI_SITE} />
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
        <Photo photo={TAI_PHOTOS.jewelryTray} />
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>ตรวจเปอร์เซ็นต์ทองฟรีด้วยเครื่อง XRF</h2>
        <p className={s.p}>
          ทองแต่ละชิ้นมีเนื้อทองไม่เท่ากัน ทองรูปพรรณไทยส่วนใหญ่เป็นทอง 96.5% ส่วนทองเคมีเนื้อทองน้อยกว่า
          เช่น ทอง 18K มีเนื้อทองราว 75% และทอง 14K ราว 58.5% การตรวจเปอร์เซ็นต์จึงบอกได้ว่าชิ้นที่คุณถืออยู่มีเนื้อทองเท่าไร
          ก่อนตัดสินใจขาย
        </p>
        <p className={s.p}>
          ที่หลอมทองพัทยา สาขาพัทยาใต้ ตรวจเปอร์เซ็นต์ทองให้ฟรีต่อหน้าด้วยเครื่อง XRF ไม่ทำลายชิ้นงาน รู้ผลในไม่กี่นาที
          ตรวจแล้วยังไม่ขายก็ได้ ไม่มีค่าตรวจ
        </p>
        <Photo photo={TAI_PHOTOS.xrf} />
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>รับหลอมทอง หลอมต่อหน้า</h2>
        <p className={s.p}>
          การหลอมทองคือการรวมทองหลายชิ้น เช่น เศษทอง ทองหัก หรือทองชิ้นเล็ก ให้เป็นก้อนเดียว แล้วตรวจเปอร์เซ็นต์ของก้อนนั้น
          เหมาะกับคนที่มีทองหลายชิ้นปนกันหลายเปอร์เซ็นต์ เพราะได้ตัวเลขน้ำหนักและเนื้อทองรวมที่ชัดเจนในครั้งเดียว
        </p>
        <p className={s.p}>
          หลอมทองพัทยา สาขาพัทยาใต้ หลอมต่อหน้า ยืนดูได้ทุกขั้นตอน ชั่งน้ำหนักก่อนและหลังหลอมให้ดู แล้วตรวจเปอร์เซ็นต์ด้วยเครื่อง XRF
          หลอมแล้วเลือกได้ว่าจะขายรับเงินสดทันที หรือรับก้อนทองกลับ ไม่ต้องจองคิว
        </p>
        <p className={s.p}>
          {MELT_BONUS_LINE} {MELT_BONUS_TERMS}
        </p>
        <VideoFacade video={TAI_VIDEO} />
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>ขายทองที่สาขาพัทยาใต้ ใน 3 ขั้นตอน</h2>
        <ol className={s.steps}>
          {TAI_STEPS.map((st) => (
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
        <BigButtons track="พัทยาใต้ ท้ายหน้าทอง" site={TAI_SITE} />
      </section>

      <OtherPages current={PATH} site={TAI_SITE} />
    </>
  );
}
