import { SITE_URL } from "@/data/site";
import { TAI, TAI_BASE, TAI_PHOTOS, TAI_SITE } from "@/data/pattayaTaiAds";
import { BigButtons, Facts, JsonLd, LineIcon, OtherPages, Photo, pageJsonLd, semetMetadata } from "@/components/semet/parts";
import s from "@/components/semet/semet.module.css";

// หน้านี้ไม่มีโปรหลอมทอง (พี่เลือก 29 พ.ย. 2569: โปรอยู่หน้าแรกกับหน้าทองเท่านั้น)
const PATH = `${TAI_BASE}/watches`;
const TITLE = "รับซื้อนาฬิกาทุกยี่ห้อ แบรนด์เนม พัทยาใต้ · หลอมทองพัทยา สาขาพัทยาใต้";
const DESCRIPTION =
  "รับซื้อนาฬิกาทุกยี่ห้อ มือสอง ทุกรุ่น ทุกสภาพ ไม่มีใบรับประกันก็รับซื้อ และรับซื้อของแบรนด์เนม ที่หลอมทองพัทยา สาขาพัทยาใต้ ส่งรูปให้ประเมินทาง LINE ก่อนได้ จ่ายเงินสดทันที เปิดทุกวัน";

export const metadata = semetMetadata({ path: PATH, title: TITLE, description: DESCRIPTION, site: TAI_SITE });

const PHOTO_TIPS = [
  "หน้าปัด ให้เห็นยี่ห้อและรุ่นชัด",
  "ด้านหลังตัวเรือน",
  "สายและตัวล็อก",
  "กล่อง ใบรับประกัน หรือใบเสร็จ ถ้ามี",
];

const WATCH_STEPS = [
  { title: "ส่งรูปหรือนำนาฬิกามาที่ร้าน", text: "ส่งรูปให้ประเมินทาง LINE ก่อน หรือถือนาฬิกามาที่ร้านเลยก็ได้ ไม่ต้องจองคิว" },
  { title: "ร้านดูของจริงและแจ้งราคา", text: "ร้านประเมินนาฬิกาต่อหน้าคุณ แล้วแจ้งราคาให้ตัดสินใจ" },
  { title: "รับเงินสด", text: "ตกลงราคาแล้วจ่ายเงินสดทันที" },
];

export default function PattayaTaiWatches() {
  return (
    <>
      <JsonLd data={pageJsonLd({ siteUrl: SITE_URL, path: PATH, title: TITLE, description: DESCRIPTION, site: TAI_SITE })} />

      <section className={s.hero}>
        <h1 className={s.h1}>รับซื้อนาฬิกาทุกยี่ห้อ และของแบรนด์เนม พัทยาใต้</h1>
        <p className={s.lead}>
          หลอมทองพัทยา สาขาพัทยาใต้ รับซื้อนาฬิกาทุกยี่ห้อ มือสอง ทุกรุ่น ทุกสภาพ ไม่มีใบรับประกันก็รับซื้อ
          ส่งรูปให้ประเมินทาง LINE ก่อนเดินทางมาได้ ตกลงราคาแล้วจ่ายเงินสดทันที
        </p>
        <Facts site={TAI_SITE} />
        <BigButtons track="พัทยาใต้ หัวหน้านาฬิกา" lineLabel="ส่งรูปประเมินทาง LINE" site={TAI_SITE} />
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>นาฬิกาที่รับซื้อ</h2>
        <p className={s.p}>
          รับซื้อนาฬิกาทุกยี่ห้อ มือสอง ทุกรุ่น ทุกสภาพ ตั้งแต่นาฬิกาแบรนด์หรูอย่าง Rolex, Omega และ Cartier
          ไปจนถึงนาฬิกาที่ใช้กันทั่วไปอย่าง Seiko และ Casio ไม่มีใบรับประกันก็รับซื้อ นาฬิกาเก่า เสีย หรือไม่มีกล่องก็รับ
        </p>
        <p className={s.p}>
          ราคานาฬิกามือสองขึ้นกับยี่ห้อ รุ่น สภาพ และของที่มากับนาฬิกา เช่น กล่องหรือใบรับประกัน
          นาฬิกาเรือนเดียวกันจึงได้ราคาไม่เท่ากันถ้าสภาพต่างกัน ร้านจะดูของจริงแล้วแจ้งราคาให้คุณตัดสินใจ
          ส่วนนาฬิกาตัวเรือนทองคำ ร้านประเมินได้ทั้งแบบนาฬิกาและแบบเนื้อทอง
        </p>
        <Photo photo={TAI_PHOTOS.watchTray} />
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>รับซื้อของแบรนด์เนม</h2>
        <p className={s.p}>
          นอกจากนาฬิกา หลอมทองพัทยา สาขาพัทยาใต้ รับซื้อของแบรนด์เนมทุกชนิด เช่น กระเป๋า นำมาให้ร้านดูได้ทุกวันในเวลาเปิดร้าน
        </p>
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>ต้องเตรียมอะไรมาขายนาฬิกา</h2>
        <ul className={s.ticks}>
          <li>นาฬิกาที่จะขาย</li>
          <li>กล่อง ใบรับประกัน หรือใบเสร็จ ถ้ามี (ไม่มีใบรับประกันก็รับซื้อ)</li>
          <li>บัตรประชาชนตัวจริงของผู้ขาย</li>
        </ul>
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>ส่งรูปให้ประเมินทาง LINE ก่อนได้</h2>
        <p className={s.p}>
          ไม่แน่ใจว่านาฬิกาเรือนนี้ขายได้เท่าไร ส่งรูปให้ร้านประเมินทาง LINE ก่อนเดินทางมาได้
          ถ่ายรูปตามนี้ ร้านจะดูได้ง่ายขึ้น
        </p>
        <ul className={s.ticks}>
          {PHOTO_TIPS.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className={s.bigButtons} data-track="พัทยาใต้ ส่งรูปนาฬิกา">
          <a href={TAI.lineUrl} target="_blank" rel="noopener noreferrer" className={`${s.bigBtn} ${s.btnLine}`} data-ads="line">
            <LineIcon />
            ส่งรูปนาฬิกาทาง LINE {TAI.lineId}
          </a>
        </div>
        <p className={s.p}>ร้านตอบ LINE ในเวลาเปิดร้าน จ.–ศ. 10:00–20:00 น. · ส.–อา. 10:00–19:00 น.</p>
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>ขายนาฬิกาที่สาขาพัทยาใต้ ใน 3 ขั้นตอน</h2>
        <ol className={s.steps}>
          {WATCH_STEPS.map((st) => (
            <li key={st.title} className={s.step}>
              <div>
                <h3 className={s.h3}>{st.title}</h3>
                <p className={s.cardText}>{st.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <OtherPages current={PATH} site={TAI_SITE} />
    </>
  );
}
