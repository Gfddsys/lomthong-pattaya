import { SITE_URL } from "@/data/site";
import MapEmbed from "@/components/MapEmbed";
import { TAI, TAI_BASE, TAI_LANDMARKS, TAI_PHOTOS, TAI_SITE } from "@/data/pattayaTaiAds";
import { Facts, JsonLd, LineIcon, OtherPages, PhoneIcon, Photo, PinIcon, pageJsonLd, semetMetadata } from "@/components/semet/parts";
import s from "@/components/semet/semet.module.css";

// หน้านี้ไม่มีโปรหลอมทอง (พี่เลือก 29 พ.ย. 2569: โปรอยู่หน้าแรกกับหน้าทองเท่านั้น)
const PATH = `${TAI_BASE}/contact`;
const TITLE = "ติดต่อ หลอมทองพัทยา สาขาพัทยาใต้ · โทร LINE นำทาง";
const DESCRIPTION =
  "ติดต่อหลอมทองพัทยา สาขาพัทยาใต้ โทร 092-883-9799 แชท LINE หรือกดนำทางด้วย Google Maps ที่อยู่ 225/136 ถ. พัทยาใต้ เมืองพัทยา อำเภอบางละมุง ชลบุรี 20150 เปิดทุกวัน จ.–ศ. 10:00–20:00 น. ส.–อา. 10:00–19:00 น.";

export const metadata = semetMetadata({ path: PATH, title: TITLE, description: DESCRIPTION, site: TAI_SITE });

export default function PattayaTaiContact() {
  return (
    <>
      <JsonLd data={pageJsonLd({ siteUrl: SITE_URL, path: PATH, title: TITLE, description: DESCRIPTION, site: TAI_SITE })} />

      <section className={s.hero}>
        <h1 className={s.h1}>ติดต่อ หลอมทองพัทยา สาขาพัทยาใต้</h1>
        <p className={s.lead}>โทร แชท LINE หรือกดนำทางมาที่ร้านได้ในคลิกเดียว {TAI.hours}</p>
        <Facts site={TAI_SITE} />
      </section>

      <section className={s.section} aria-labelledby="ch-line">
        <div className={s.channel}>
          <h2 id="ch-line" className={s.h2}>
            แชท LINE {TAI.lineId}
          </h2>
          <p className={s.p}>
            ส่งรูปนาฬิกา ทอง หรือเครื่องประดับให้ร้านประเมินก่อนเดินทางมาได้ หรือพิมพ์ถามว่าร้านรับของชิ้นไหน
            ร้านตอบ LINE ในเวลาเปิดร้าน
          </p>
          <div className={s.bigButtons} data-track="พัทยาใต้ หน้าติดต่อ">
            <a href={TAI.lineUrl} target="_blank" rel="noopener noreferrer" className={`${s.bigBtn} ${s.btnLine}`} data-ads="line">
              <LineIcon />
              เปิด LINE แชทกับร้าน
            </a>
          </div>
        </div>

        <div className={s.channel}>
          <h2 className={s.h2}>โทร {TAI.phoneDisplay}</h2>
          <p className={s.p}>โทรถามว่าร้านรับของชิ้นไหน ถามราคาเบื้องต้น หรือถามทางมาร้าน ร้านเปิดทุกวัน</p>
          <div className={s.bigButtons} data-track="พัทยาใต้ หน้าติดต่อ">
            <a href={TAI.phoneHref} className={`${s.bigBtn} ${s.btnCall}`} data-ads="call">
              <PhoneIcon />
              โทร {TAI.phoneDisplay}
            </a>
          </div>
        </div>

        <div className={s.channel}>
          <h2 className={s.h2}>นำทางมาร้าน</h2>
          <p className={s.p}>กดปุ่มนี้เพื่อเปิด Google Maps นำทางจากตำแหน่งของคุณมาที่ร้าน</p>
          <p className={s.p}>{TAI.address}</p>
          <Photo photo={TAI_PHOTOS.storefront} />
          <div className={s.bigButtons} data-track="พัทยาใต้ หน้าติดต่อ">
            <a href={TAI.directionsUrl} target="_blank" rel="noopener noreferrer" className={`${s.bigBtn} ${s.btnMap}`} data-ads="directions">
              <PinIcon />
              นำทางด้วย Google Maps
            </a>
          </div>
        </div>
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>แผนที่ร้าน</h2>
        <div className={s.mapBox}>
          <MapEmbed src={TAI.mapEmbedUrl} title="แผนที่หลอมทองพัทยา สาขาพัทยาใต้" />
        </div>
        <p className={s.p}>
          <a href={TAI.mapsUrl} target="_blank" rel="noopener noreferrer" className={s.textLink}>
            ดูร้านและรีวิวบน Google Maps
          </a>
        </p>
        <p className={s.p}>
          <b>จุดสังเกต:</b> {TAI_LANDMARKS}
        </p>
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>เวลาเปิดร้าน</h2>
        <p className={s.p}>เปิดทุกวัน วันจันทร์–ศุกร์ 10:00–20:00 น. · วันเสาร์–อาทิตย์ 10:00–19:00 น.</p>
      </section>

      <OtherPages current={PATH} site={TAI_SITE} />
    </>
  );
}
