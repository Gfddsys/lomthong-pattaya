import { NPW, NPW_BASE, NPW_FAQ_WATCHES, NPW_PHOTOS, NPW_SITE } from "@/data/noenPlapWanAds";
import { BigButtons, Facts, JsonLd, LineIcon, OtherPages, Photo, semetMetadata } from "@/components/semet/parts";
import { H1, npwJsonLd } from "@/components/noenPlapWan/parts";
import s from "@/components/semet/semet.module.css";

// หน้า C: รับซื้อนาฬิกาทุกยี่ห้อ สินค้าแบรนด์เนม เครื่องเงิน — ขั้นตอนประเมิน สิ่งที่ต้องเตรียม · หน้านี้ไม่มีโปรหลอมทอง
const PATH = `${NPW_BASE}/watches`;
const TITLE = "รับซื้อนาฬิกาทุกยี่ห้อ แบรนด์เนม เครื่องเงิน ซอยเนินพลับหวาน · เฮงศิริ สาขา 2";
const DESCRIPTION = `รับซื้อนาฬิกาทุกยี่ห้อ สินค้าแบรนด์เนม และเครื่องเงิน ที่เฮงศิริ สาขา 2 ซอยเนินพลับหวาน ไม่มีใบรับประกันก็รับซื้อ ส่งรูปให้ร้านประเมินทาง LINE ก่อนได้ ${NPW.hours}`;

export const metadata = semetMetadata({ path: PATH, title: TITLE, description: DESCRIPTION, site: NPW_SITE });

const VALUE_STEPS = [
  { title: "ส่งรูปทาง LINE หรือนำของมาที่ร้าน", text: "จะส่งรูปให้ร้านดูก่อน หรือถือของมาที่ร้านเลยก็ได้ ร้านเปิดทุกวัน" },
  { title: "ร้านดูของจริงต่อหน้า", text: "พนักงานดูยี่ห้อ รุ่น สภาพ และของที่มากับตัวสินค้า เช่น กล่องหรือใบรับประกัน" },
  { title: "ร้านแจ้งราคา", text: "ร้านบอกราคาที่รับซื้อได้ให้คุณตัดสินใจ ยังไม่ตกลงก็นำของกลับได้" },
  { title: "ตกลงราคาแล้วรับเงินที่ร้าน", text: "ผู้ขายแสดงบัตรประชาชนตัวจริง แล้วรับเงินที่ร้านได้เลย" },
];

const BRING = [
  "นาฬิกา สินค้าแบรนด์เนม หรือเครื่องเงินที่จะขาย",
  "กล่อง ใบรับประกัน หรือใบเสร็จ ถ้ามี (ไม่มีใบรับประกันก็รับซื้อ)",
  "สายหรือข้อสายที่ถอดเก็บไว้ ถ้ามี",
  "บัตรประชาชนตัวจริงของผู้ขาย",
];

const PHOTO_TIPS = [
  "นาฬิกา: หน้าปัดให้เห็นยี่ห้อและรุ่น ด้านหลังตัวเรือน สายและตัวล็อก",
  "สินค้าแบรนด์เนม: ถ่ายให้เห็นทั้งชิ้น และจุดที่มีตรายี่ห้อ",
  "เครื่องเงิน: ถ่ายให้เห็นทั้งชิ้น และตัวเลขที่ตอกไว้ เช่น 925 ถ้ามี",
  "กล่อง ใบรับประกัน หรือใบเสร็จ ถ้ามี",
];

export default function NoenPlapWanWatches() {
  return (
    <>
      <JsonLd data={npwJsonLd({ path: PATH, title: TITLE, description: DESCRIPTION, faq: NPW_FAQ_WATCHES })} />

      <section className={s.hero}>
        <H1 text="รับซื้อนาฬิกาทุกยี่ห้อ สินค้าแบรนด์เนม เครื่องเงิน ซอยเนินพลับหวาน" />
        <p className={s.lead}>
          เฮงศิริ สาขา 2 รับซื้อนาฬิกาทุกยี่ห้อ สินค้าแบรนด์เนม และเครื่องเงิน ไม่มีใบรับประกันก็รับซื้อ
          ส่งรูปให้ร้านประเมินทาง LINE ก่อนเดินทางมาได้
        </p>
        <Facts site={NPW_SITE} />
        <BigButtons track="สาขา 2 หัวหน้านาฬิกา" lineLabel="ส่งรูปประเมินทาง LINE" site={NPW_SITE} />
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>นาฬิกาที่รับซื้อ</h2>
        <p className={s.p}>
          ร้านรับซื้อนาฬิกาทุกยี่ห้อ กระจกหน้าร้านสาขา 2 เขียนไว้ว่ารับซื้อนาฬิกา มือ 2 ทุกรุ่น
          นาฬิกาที่ไม่มีใบรับประกันหรือไม่มีกล่องก็นำมาให้ร้านดูได้
        </p>
        <p className={s.p}>
          ราคานาฬิกามือ 2 ขึ้นกับยี่ห้อ รุ่น สภาพ และของที่มากับนาฬิกา นาฬิกาเรือนเดียวกันจึงได้ราคาไม่เท่ากันถ้าสภาพต่างกัน
          ร้านต้องเห็นของจริงก่อนจึงบอกราคาที่แน่นอนได้ ราคาที่ประเมินจากรูปเป็นราคาเบื้องต้น
        </p>
        <Photo photo={NPW_PHOTOS.watchSign} />
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>สินค้าแบรนด์เนม และเครื่องเงิน</h2>
        <p className={s.p}>
          นอกจากนาฬิกา เฮงศิริ สาขา 2 รับซื้อสินค้าแบรนด์เนม และเครื่องเงิน ถ้าไม่แน่ใจว่าของชิ้นไหนร้านรับ
          ส่งรูปถามทาง LINE {NPW.lineId} หรือโทร {NPW.phoneDisplay} ก่อนเดินทางมาได้
        </p>
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>ขั้นตอนประเมินราคา</h2>
        <ol className={s.steps}>
          {VALUE_STEPS.map((st) => (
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
        <h2 className={s.h2}>สิ่งที่ต้องเตรียมมา</h2>
        <ul className={s.ticks}>
          {BRING.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>ส่งรูปให้ประเมินทาง LINE ก่อนได้</h2>
        <p className={s.p}>ถ่ายรูปตามนี้ ร้านจะดูได้ง่ายขึ้น</p>
        <ul className={s.ticks}>
          {PHOTO_TIPS.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className={s.bigButtons} data-track="สาขา 2 ส่งรูปนาฬิกา">
          <a href={NPW.lineUrl} target="_blank" rel="noopener noreferrer" className={`${s.bigBtn} ${s.btnLine}`} data-ads="line">
            <LineIcon />
            ส่งรูปทาง LINE {NPW.lineId}
          </a>
        </div>
        <p className={s.p}>ร้านตอบ LINE ในเวลาเปิดร้าน {NPW.hoursRange} ทุกวัน</p>
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>คำถามเรื่องขายนาฬิกา</h2>
        <div className={s.faq}>
          {NPW_FAQ_WATCHES.map((f) => (
            <details key={f.q} className={s.faqItem}>
              <summary>{f.q}</summary>
              <p className={s.faqAnswer}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <OtherPages current={PATH} site={NPW_SITE} />
    </>
  );
}
