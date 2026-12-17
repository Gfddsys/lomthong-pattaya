import MapEmbed from "@/components/MapEmbed";
import { MELT_BONUS_LINE } from "@/data/meltBonus";
import {
  NPW,
  NPW_BASE,
  NPW_FAQ,
  NPW_HIGHLIGHTS,
  NPW_LANDMARK,
  NPW_PHOTOS,
  NPW_PROMO,
  NPW_SERVICES,
  NPW_SITE,
  NPW_STEPS,
} from "@/data/noenPlapWanAds";
import { BigButtons, Facts, JsonLd, MeltPromo, OtherPages, Photo, semetMetadata } from "@/components/semet/parts";
import { H1, npwJsonLd } from "@/components/noenPlapWan/parts";
import s from "@/components/semet/semet.module.css";

// หน้า A: หน้าหลักของสาขา 2 — แนะนำสาขา บริการ จุดเด่น แผนที่ เวลาเปิด · โปรหลอมทองเด่นในหน้านี้และหน้าทอง
const PATH = NPW_BASE;
const TITLE = "เฮงศิริ สาขา 2 ซอยเนินพลับหวาน รับซื้อทอง รับหลอมทอง นาฬิกา";
const DESCRIPTION = `${MELT_BONUS_LINE} · เฮงศิริ สาขา 2 ซอยเนินพลับหวาน รับซื้อทอง รับหลอมทอง ทองคำแท่ง ทองรูปพรรณ ทองเค รับซื้อนาฬิกาทุกยี่ห้อ สินค้าแบรนด์เนม เครื่องเงิน ตรวจเปอร์เซ็นต์ทองฟรี ${NPW.hours} โทร ${NPW.phoneDisplay}`;

export const metadata = semetMetadata({ path: PATH, title: TITLE, description: DESCRIPTION, site: NPW_SITE });

export default function NoenPlapWanHome() {
  return (
    <>
      <JsonLd data={npwJsonLd({ path: PATH, title: TITLE, description: DESCRIPTION, faq: NPW_FAQ })} />

      <section className={s.hero}>
        <H1 text={TITLE} />
        <p className={s.lead}>
          รับซื้อทองรูปพรรณ ทองคำแท่ง และทองเค รับหลอมทอง รับซื้อนาฬิกาทุกยี่ห้อ สินค้าแบรนด์เนม และเครื่องเงิน
          ตรวจเปอร์เซ็นต์ทองฟรีด้วยเครื่อง XRF รู้ผลภายใน 3 นาที ให้ราคาสูง
        </p>
        <MeltPromo promo={NPW_PROMO} />
        <Facts site={NPW_SITE} />
        <BigButtons track="สาขา 2 หัวหน้าหลัก" site={NPW_SITE} />
      </section>

      <Photo photo={NPW_PHOTOS.storefront} />

      <section className={s.section}>
        <h2 className={s.h2}>รู้จักเฮงศิริ สาขา 2 ซอยเนินพลับหวาน</h2>
        <p className={s.p}>
          เฮงศิริ สาขา 2 อยู่ในซอยเนินพลับหวาน ต.หนองปรือ อ.บางละมุง จ.ชลบุรี จุดสังเกตคือ{NPW_LANDMARK} {NPW.hours}{" "}
          รวมวันเสาร์และวันอาทิตย์
        </p>
        <p className={s.p}>
          สาขานี้รับซื้อทองและรับหลอมทอง ทั้งทองรูปพรรณ ทองคำแท่ง และทองเค รับซื้อนาฬิกาทุกยี่ห้อ สินค้าแบรนด์เนม
          และเครื่องเงิน ของที่ไม่มีใบรับประกันก็รับซื้อ
        </p>
        <p className={s.p}>
          ก่อนตัดสินใจขาย ร้านตรวจเปอร์เซ็นต์ทองให้ฟรีด้วยเครื่อง XRF ต่อหน้า รู้ผลภายใน 3 นาที
          คุณเห็นผลตรวจและราคาที่ร้านเสนอก่อน ถ้ายังไม่อยากขายก็นำของกลับได้ ไม่มีค่าตรวจ
        </p>
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>บริการของสาขา 2</h2>
        <div className={s.cards}>
          {NPW_SERVICES.map((sv) => (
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
          {NPW_HIGHLIGHTS.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <Photo photo={NPW_PHOTOS.inside} />
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>ขายที่สาขา 2 ใน 3 ขั้นตอน</h2>
        <ol className={s.steps}>
          {NPW_STEPS.map((st) => (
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
        <h2 className={s.h2}>แผนที่และเวลาเปิดร้าน</h2>
        <p className={s.p}>{NPW.address}</p>
        <p className={s.p}>
          <b>จุดสังเกต:</b> {NPW_LANDMARK}
        </p>
        <div className={s.mapBox}>
          <MapEmbed src={NPW.mapEmbedUrl} title="แผนที่เฮงศิริ สาขา 2 ซอยเนินพลับหวาน" />
        </div>
        <p className={s.p}>
          <a href={NPW.directionsUrl} target="_blank" rel="noopener noreferrer" className={s.textLink} data-ads="directions" data-track="สาขา 2 แผนที่">
            เปิดเส้นทางใน Google Maps
          </a>
        </p>
        <p className={s.p}>
          <b>เวลาเปิดร้าน:</b> {NPW.hours}
        </p>
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>คำถามที่พบบ่อย</h2>
        <div className={s.faq}>
          {NPW_FAQ.map((f) => (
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
