import { SITE_URL } from "@/data/site";
import { SEMET, SEMET_BASE, SEMET_FAQ_WATCHES, SEMET_PHOTOS } from "@/data/semetChonburi";
import { BigButtons, Facts, JsonLd, LineIcon, OtherPages, Photo, pageJsonLd, semetMetadata } from "@/components/semet/parts";
import s from "@/components/semet/semet.module.css";

const PATH = `${SEMET_BASE}/watches`;
const TITLE = "รับซื้อนาฬิกาทุกยี่ห้อ แบรนด์เนม เสม็ด ชลบุรี · เฮงศิริ สาขา 3";
// 4 ธ.ค. 2569 (คำสั่งงาน SEO ข้อ 9): ไม่เกิน 160 ตัวอักษร
const DESCRIPTION =
  "รับซื้อนาฬิกาทุกยี่ห้อ มือ 2 ไม่มีใบรับประกันก็รับซื้อ และรับซื้อของแบรนด์เนม ที่เฮงศิริ สาขา 3 เสม็ด ชลบุรี ส่งรูปประเมินทาง LINE ได้ จ่ายเงินสด เปิดทุกวัน";

export const metadata = semetMetadata({ path: PATH, title: TITLE, description: DESCRIPTION });

const PHOTO_TIPS = [
  "หน้าปัด ให้เห็นยี่ห้อและรุ่นชัด",
  "ด้านหลังตัวเรือน",
  "สายและตัวล็อก",
  "กล่อง ใบรับประกัน หรือใบเสร็จ ถ้ามี",
];

const WATCH_STEPS = [
  { title: "ส่งรูปหรือนำนาฬิกามาที่ร้าน", text: "ส่งรูปให้ประเมินทาง LINE ก่อน หรือถือนาฬิกามาที่ร้านเลยก็ได้" },
  { title: "ร้านดูของจริงและแจ้งราคา", text: "ร้านประเมินนาฬิกาต่อหน้าคุณ แล้วแจ้งราคาให้ตัดสินใจ" },
  { title: "รับเงินสด", text: "ตกลงราคาแล้วจ่ายเงินสดทันที" },
];

export default function SemetWatches() {
  return (
    <>
      <JsonLd data={pageJsonLd({ siteUrl: SITE_URL, path: PATH, title: TITLE, description: DESCRIPTION, faq: SEMET_FAQ_WATCHES })} />

      <section className={s.hero}>
        <h1 className={s.h1}>รับซื้อนาฬิกาทุกยี่ห้อ และของแบรนด์เนม เสม็ด ชลบุรี</h1>
        <p className={s.lead}>
          เฮงศิริ สาขา 3 รับซื้อนาฬิกาทุกยี่ห้อ มือ 2 ทุกรุ่น ไม่มีใบรับประกันก็รับซื้อ
          ส่งรูปให้ประเมินทาง LINE ก่อนเดินทางมาได้ ตกลงราคาแล้วจ่ายเงินสดทันที
        </p>
        <Facts />
        <BigButtons track="สาขา 3 หัวหน้านาฬิกา" lineLabel="ส่งรูปประเมินทาง LINE" />
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>นาฬิกาที่รับซื้อ</h2>
        <p className={s.p}>
          รับซื้อนาฬิกาทุกแบรนด์ มือ 2 ทุกรุ่น ตั้งแต่นาฬิกาแบรนด์หรูอย่าง Rolex, Omega และ Cartier
          ไปจนถึงนาฬิกาที่ใช้กันทั่วไปอย่าง Seiko และ Casio ไม่มีใบรับประกันก็รับซื้อ นาฬิกาเก่า เสีย
          หรือไม่มีกล่องก็รับ
        </p>
        <p className={s.p}>
          ราคานาฬิกามือ 2 ขึ้นกับยี่ห้อ รุ่น สภาพ และของที่มากับนาฬิกา เช่น กล่องหรือใบรับประกัน
          นาฬิกาเรือนเดียวกันจึงได้ราคาไม่เท่ากันถ้าสภาพต่างกัน ร้านจะดูของจริงแล้วแจ้งราคาให้คุณตัดสินใจ
        </p>
        <Photo photo={SEMET_PHOTOS.watchTray} />
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>รับซื้อของแบรนด์เนม</h2>
        <p className={s.p}>
          นอกจากนาฬิกา เฮงศิริ สาขา 3 รับซื้อของแบรนด์เนมทุกชนิด เช่น กระเป๋า นำมาให้ร้านดูได้ทุกวัน 10:00–22:00 น.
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
        <div className={s.bigButtons} data-track="สาขา 3 ส่งรูปนาฬิกา">
          <a href={SEMET.lineUrl} target="_blank" rel="noopener noreferrer" className={`${s.bigBtn} ${s.btnLine}`} data-ads="line">
            <LineIcon />
            ส่งรูปนาฬิกาทาง LINE {SEMET.lineId}
          </a>
        </div>
        <p className={s.p}>ร้านตอบ LINE ในเวลาเปิดร้าน 10:00–22:00 น.</p>
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>ขายนาฬิกาที่สาขา 3 ใน 3 ขั้นตอน</h2>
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

      <section className={s.section}>
        <h2 className={s.h2}>คำถามที่พบบ่อย</h2>
        <div className={s.faq}>
          {SEMET_FAQ_WATCHES.map((f) => (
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
