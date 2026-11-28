import { SITE_URL } from "@/data/site";
import MapEmbed from "@/components/MapEmbed";
import {
  SEMET,
  SEMET_BASE,
  SEMET_FAQ,
  SEMET_HIGHLIGHTS,
  SEMET_LANDMARKS,
  SEMET_PHOTOS,
  SEMET_SERVICES,
  SEMET_STEPS,
} from "@/data/semetChonburi";
import { BigButtons, Facts, JsonLd, OtherPages, Photo, pageJsonLd } from "@/components/semet/parts";
import s from "@/components/semet/semet.module.css";

const PATH = SEMET_BASE;
const TITLE = "เฮงศิริ สาขา 3 รับหลอมทอง รับซื้อทอง นาฬิกา เสม็ด ชลบุรี";
const DESCRIPTION =
  "เฮงศิริ สาขา 3 เสม็ด ชลบุรี รับหลอมทอง รับซื้อทองเก่า ทองหัก เงิน นาก เพชร พลอย ของแบรนด์เนม รับซื้อนาฬิกาทุกยี่ห้อ ตรวจเปอร์เซ็นต์ทองฟรี รู้ผลภายใน 3 นาที เปิดทุกวัน 10:00–22:00 น. โทร 092-883-9799";

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH, type: "website" },
};

export default function SemetHome() {
  return (
    <>
      <JsonLd data={pageJsonLd({ siteUrl: SITE_URL, path: PATH, title: TITLE, description: DESCRIPTION, faq: SEMET_FAQ })} />

      <section className={s.hero}>
        <h1 className={s.h1}>{TITLE}</h1>
        <p className={s.lead}>
          รับซื้อทองเก่า ทองหัก ทองรูปพรรณ เงิน นาก เข็มขัด โลหะมีค่า เพชร พลอย เครื่องประดับ ของแบรนด์เนม
          และรับซื้อนาฬิกาทุกยี่ห้อ มือ 2 ทุกรุ่น ตรวจเปอร์เซ็นต์ทองฟรี รู้ผลภายใน 3 นาที ให้ราคาสูง
        </p>
        <Facts />
        <BigButtons track="สาขา 3 หัวหน้าหลัก" />
      </section>

      <Photo photo={SEMET_PHOTOS.storefront} />

      <section className={s.section}>
        <h2 className={s.h2}>รู้จักเฮงศิริ สาขา 3</h2>
        <p className={s.p}>
          เฮงศิริ สาขา 3 ตั้งอยู่ที่แยกคีรี ตำบลเสม็ด ชลบุรี เปิดทุกวัน 10:00–22:00 น. ใครมีทองเก่า ทองหัก
          เครื่องประดับ หรือนาฬิกาที่ไม่ได้ใช้แล้ว นำมาให้ร้านตรวจและประเมินราคาต่อหน้าได้ทุกวัน
          ไม่ต้องรอวันธรรมดา
        </p>
        <p className={s.p}>
          ร้านรับหลอมทองและรับซื้อทอง ทั้งทองรูปพรรณ ทองเก่า ทองหัก รวมถึงเงิน นาก เข็มขัด และโลหะมีค่าอื่น
          รับซื้อเพชร พลอย เครื่องประดับ ของแบรนด์เนม และรับซื้อนาฬิกาทุกยี่ห้อ มือ 2 ทุกรุ่น
          ไม่มีใบรับประกันก็รับซื้อ
        </p>
        <p className={s.p}>
          ก่อนตัดสินใจขาย ร้านตรวจเปอร์เซ็นต์ทองให้ฟรี รู้ผลภายใน 3 นาที คุณเห็นผลตรวจและราคาที่ร้านเสนอก่อน
          ถ้าตกลงก็รับเงินสดได้ทันที ถ้ายังไม่อยากขายก็ไม่มีค่าตรวจ
        </p>
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>บริการของสาขา 3</h2>
        <div className={s.cards}>
          {SEMET_SERVICES.map((sv) => (
            <div key={sv.title} className={s.card}>
              <h3 className={s.h3}>{sv.title}</h3>
              <p className={s.cardText}>{sv.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>จุดเด่นของร้าน</h2>
        <ul className={s.ticks}>
          {SEMET_HIGHLIGHTS.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <Photo photo={SEMET_PHOTOS.window} />
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>ขายที่สาขา 3 ใน 3 ขั้นตอน</h2>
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
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>แผนที่และการเดินทาง</h2>
        <p className={s.p}>{SEMET.address}</p>
        <div className={s.mapBox}>
          <MapEmbed src={SEMET.mapEmbedUrl} title="แผนที่เฮงศิริ สาขา 3 เสม็ด ชลบุรี" />
        </div>
        <p className={s.p}>
          <a href={SEMET.directionsUrl} target="_blank" rel="noopener noreferrer" className={s.textLink} data-ads="directions" data-track="สาขา 3 แผนที่">
            เปิดเส้นทางใน Google Maps
          </a>
        </p>
        <p className={s.p}>
          <b>จุดสังเกต:</b> {SEMET_LANDMARKS}
        </p>
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>คำถามที่พบบ่อย</h2>
        <div className={s.faq}>
          {SEMET_FAQ.map((f) => (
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
