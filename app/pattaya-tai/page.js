import { SITE_URL } from "@/data/site";
import MapEmbed from "@/components/MapEmbed";
import { MELT_BONUS_LINE } from "@/data/meltBonus";
import {
  TAI,
  TAI_BASE,
  TAI_FAQ,
  TAI_HIGHLIGHTS,
  TAI_LANDMARKS,
  TAI_PHOTOS,
  TAI_PROMO,
  TAI_SERVICES,
  TAI_SITE,
  TAI_STEPS,
} from "@/data/pattayaTaiAds";
import { BigButtons, Facts, JsonLd, MeltPromo, OtherPages, Photo, pageJsonLd, semetMetadata } from "@/components/semet/parts";
import s from "@/components/semet/semet.module.css";

const PATH = TAI_BASE;
const TITLE = "เฮงศิริ สาขาพัทยาใต้ รับหลอมทอง รับซื้อทอง นาฬิกา";
const DESCRIPTION = `${MELT_BONUS_LINE} · เฮงศิริ สาขาพัทยาใต้ รับซื้อทองเก่า ทองหัก ทองเค เงิน เครื่องประดับ รับซื้อนาฬิกาทุกยี่ห้อ ของแบรนด์เนม ตรวจเปอร์เซ็นต์ทองฟรี จ่ายเงินสดทันที โทร 092-883-9799`;

export const metadata = semetMetadata({ path: PATH, title: TITLE, description: DESCRIPTION, site: TAI_SITE });

export default function PattayaTaiHome() {
  return (
    <>
      <JsonLd data={pageJsonLd({ siteUrl: SITE_URL, path: PATH, title: TITLE, description: DESCRIPTION, faq: TAI_FAQ, site: TAI_SITE })} />

      <section className={s.hero}>
        {/* 8 ธ.ค. 2569: ข้อความเท่ากับ TITLE แต่ตัดบรรทัดเฉพาะตรงช่องว่าง (ชื่อร้านสั้นลงแล้วบนจอ 375px เคยขาดเป็น "รับหลอม / ทอง") */}
        <h1 className={s.h1}>
          {TITLE.split(" ").map((w, i) => (
            <span key={i}>
              {i > 0 && " "}
              <span style={{ whiteSpace: "nowrap" }}>{w}</span>
            </span>
          ))}
        </h1>
        <p className={s.lead}>
          รับซื้อทองเก่า ทองหัก ทองรูปพรรณ เศษทอง ทองเค เงิน เครื่องประดับ เพชร พลอย ของแบรนด์เนม
          และรับซื้อนาฬิกาทุกยี่ห้อ มือสอง ทุกรุ่น ทุกสภาพ ตรวจเปอร์เซ็นต์ทองฟรีด้วยเครื่อง XRF ให้ราคาสูง จ่ายเงินสดทันที
        </p>
        <MeltPromo promo={TAI_PROMO} />
        <Facts site={TAI_SITE} />
        <BigButtons track="พัทยาใต้ หัวหน้าหลัก" site={TAI_SITE} />
      </section>

      <Photo photo={TAI_PHOTOS.storefront} />

      <section className={s.section}>
        <h2 className={s.h2}>รู้จักเฮงศิริ สาขาพัทยาใต้</h2>
        <p className={s.p}>
          เฮงศิริ สาขาพัทยาใต้ อยู่บนถนนพัทยาใต้ ใกล้บิ๊กซี เพลส พัทยาใต้ หน้าร้านมีป้าย หลอมทองพัทยา และ เฮงศิริ สาขา 1
          เปิดทุกวัน วันจันทร์–ศุกร์ 10:00–20:00 น. วันเสาร์–อาทิตย์ 10:00–19:00 น. ไม่ต้องจองคิว
        </p>
        <p className={s.p}>
          ร้านรับหลอมทองและรับซื้อทอง ทั้งทองรูปพรรณ ทองเก่า ทองหัก เศษทอง และทองเค รับซื้อเงิน เครื่องประดับ เพชร พลอย
          ของแบรนด์เนม และรับซื้อนาฬิกาทุกยี่ห้อ มือสอง ทุกรุ่น ทุกสภาพ ไม่มีใบรับประกันก็รับซื้อ
        </p>
        <p className={s.p}>
          ก่อนตัดสินใจขาย ร้านตรวจเปอร์เซ็นต์ทองให้ฟรีด้วยเครื่อง XRF ต่อหน้า รู้ผลในไม่กี่นาที คุณเห็นผลตรวจและราคาที่ร้านเสนอก่อน
          ถ้าตกลงก็รับเงินสดได้ทันที ถ้ายังไม่อยากขายก็ไม่มีค่าตรวจ
        </p>
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>บริการของสาขาพัทยาใต้</h2>
        <div className={s.cards}>
          {TAI_SERVICES.map((sv) => (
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
          {TAI_HIGHLIGHTS.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <Photo photo={TAI_PHOTOS.windowSigns} />
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>ขายที่สาขาพัทยาใต้ ใน 3 ขั้นตอน</h2>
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
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>แผนที่และการเดินทาง</h2>
        <p className={s.p}>{TAI.address}</p>
        <div className={s.mapBox}>
          <MapEmbed src={TAI.mapEmbedUrl} title="แผนที่เฮงศิริ สาขาพัทยาใต้" />
        </div>
        <p className={s.p}>
          <a href={TAI.directionsUrl} target="_blank" rel="noopener noreferrer" className={s.textLink} data-ads="directions" data-track="พัทยาใต้ แผนที่">
            เปิดเส้นทางใน Google Maps
          </a>
        </p>
        <p className={s.p}>
          <b>จุดสังเกต:</b> {TAI_LANDMARKS}
        </p>
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>คำถามที่พบบ่อย</h2>
        <div className={s.faq}>
          {TAI_FAQ.map((f) => (
            <details key={f.q} className={s.faqItem}>
              <summary>{f.q}</summary>
              <p className={s.faqAnswer}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <OtherPages current={PATH} site={TAI_SITE} />
    </>
  );
}
