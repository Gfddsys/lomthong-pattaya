import { SITE_URL } from "@/data/site";
import MapEmbed from "@/components/MapEmbed";
import { SEMET, SEMET_BASE, SEMET_FAQ_CONTACT, SEMET_LANDMARKS, SEMET_PHOTOS } from "@/data/semetChonburi";
import { Facts, JsonLd, LineIcon, OtherPages, PhoneIcon, Photo, PinIcon, pageJsonLd, semetMetadata } from "@/components/semet/parts";
import s from "@/components/semet/semet.module.css";

const PATH = `${SEMET_BASE}/contact`;
const TITLE = "ติดต่อ เฮงศิริ สาขา 3 เสม็ด ชลบุรี · โทร LINE นำทาง";
// ที่อยู่ตามที่ Google Maps แสดง (คำสั่งงาน SEO ข้อ 15 · พี่อนุมัติ 8 ธ.ค. 2569 · เดิม "99/221 หมู่ 2 แยกคีรี ตำบลเสม็ด ชลบุรี 20000")
const DESCRIPTION =
  "ติดต่อเฮงศิริ สาขา 3 เสม็ด ชลบุรี โทร 092-883-9799 แชท LINE หรือกดนำทางด้วย Google Maps ที่อยู่ 99/221 หมู่ 2, แยกคีรี, ตำบล เสม็ด ชลบุรี, 20000 เปิดทุกวัน 10:00–22:00 น.";

export const metadata = semetMetadata({ path: PATH, title: TITLE, description: DESCRIPTION });

export default function SemetContact() {
  return (
    <>
      <JsonLd data={pageJsonLd({ siteUrl: SITE_URL, path: PATH, title: TITLE, description: DESCRIPTION, faq: SEMET_FAQ_CONTACT })} />

      <section className={s.hero}>
        <h1 className={s.h1}>ติดต่อ เฮงศิริ สาขา 3 เสม็ด ชลบุรี</h1>
        <p className={s.lead}>โทร แชท LINE หรือกดนำทางมาที่ร้านได้ในคลิกเดียว เปิดทุกวัน 10:00–22:00 น.</p>
        <Facts />
      </section>

      <section className={s.section} aria-labelledby="ch-line">
        <div className={s.channel}>
          <h2 id="ch-line" className={s.h2}>
            แชท LINE {SEMET.lineId}
          </h2>
          <p className={s.p}>
            ส่งรูปนาฬิกา ทอง หรือเครื่องประดับให้ร้านประเมินก่อนเดินทางมาได้ หรือพิมพ์ถามว่าร้านรับของชิ้นไหน
            ร้านตอบ LINE ในเวลาเปิดร้าน 10:00–22:00 น.
          </p>
          <div className={s.bigButtons} data-track="สาขา 3 หน้าติดต่อ">
            <a href={SEMET.lineUrl} target="_blank" rel="noopener noreferrer" className={`${s.bigBtn} ${s.btnLine}`} data-ads="line">
              <LineIcon />
              เปิด LINE แชทกับร้าน
            </a>
          </div>
        </div>

        <div className={s.channel}>
          <h2 className={s.h2}>โทร {SEMET.phoneDisplay}</h2>
          <p className={s.p}>โทรถามว่าร้านรับของชิ้นไหน ถามราคาเบื้องต้น หรือถามทางมาร้าน ร้านเปิดทุกวัน 10:00–22:00 น.</p>
          <div className={s.bigButtons} data-track="สาขา 3 หน้าติดต่อ">
            <a href={SEMET.phoneHref} className={`${s.bigBtn} ${s.btnCall}`} data-ads="call">
              <PhoneIcon />
              โทร {SEMET.phoneDisplay}
            </a>
            {SEMET.showPhone2 ? (
              <a href={SEMET.phone2Href} className={`${s.bigBtn} ${s.btnCall}`} data-ads="call">
                <PhoneIcon />
                โทร {SEMET.phone2Display}
              </a>
            ) : null}
          </div>
        </div>

        <div className={s.channel}>
          <h2 className={s.h2}>นำทางมาร้าน</h2>
          <p className={s.p}>กดปุ่มนี้เพื่อเปิด Google Maps นำทางจากตำแหน่งของคุณมาที่ร้าน</p>
          <p className={s.p}>{SEMET.address}</p>
          <Photo photo={SEMET_PHOTOS.storefront} />
          <div className={s.bigButtons} data-track="สาขา 3 หน้าติดต่อ">
            <a href={SEMET.directionsUrl} target="_blank" rel="noopener noreferrer" className={`${s.bigBtn} ${s.btnMap}`} data-ads="directions">
              <PinIcon />
              นำทางด้วย Google Maps
            </a>
          </div>
        </div>
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>แผนที่ร้าน</h2>
        <div className={s.mapBox}>
          <MapEmbed src={SEMET.mapEmbedUrl} title="แผนที่เฮงศิริ สาขา 3 เสม็ด ชลบุรี" />
        </div>
        <p className={s.p}>
          <a href={SEMET.mapsUrl} target="_blank" rel="noopener noreferrer" className={s.textLink}>
            ดูร้านและรีวิวบน Google Maps
          </a>
        </p>
        <p className={s.p}>
          <b>จุดสังเกต:</b> {SEMET_LANDMARKS}
        </p>
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>เวลาเปิดร้าน</h2>
        <p className={s.p}>{SEMET.hours} รวมวันเสาร์ วันอาทิตย์ และวันหยุดนักขัตฤกษ์</p>
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>คำถามที่พบบ่อย</h2>
        <div className={s.faq}>
          {SEMET_FAQ_CONTACT.map((f) => (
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
