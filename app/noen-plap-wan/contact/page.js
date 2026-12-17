import MapEmbed from "@/components/MapEmbed";
import { NPW, NPW_BASE, NPW_FAQ_CONTACT, NPW_LANDMARK, NPW_NEARBY, NPW_PHOTOS, NPW_SITE } from "@/data/noenPlapWanAds";
import { Facts, JsonLd, LineIcon, OtherPages, PhoneIcon, Photo, PinIcon, semetMetadata } from "@/components/semet/parts";
import { H1, MessengerButton, npwJsonLd } from "@/components/noenPlapWan/parts";
import s from "@/components/semet/semet.module.css";

// หน้า D: ติดต่อ — ที่อยู่ แผนที่ เวลาเปิด ปุ่มโทร ปุ่ม LINE ปุ่ม Messenger วิธีเดินทางและจุดสังเกต · หน้านี้ไม่มีโปรหลอมทอง
const PATH = `${NPW_BASE}/contact`;
const TITLE = "ติดต่อ เฮงศิริ สาขา 2 ซอยเนินพลับหวาน · โทร LINE Messenger แผนที่";
const DESCRIPTION = `ติดต่อเฮงศิริ สาขา 2 ซอยเนินพลับหวาน โทร ${NPW.phoneDisplay} แชท LINE ${NPW.lineId} หรือ Messenger ที่อยู่ ${NPW.address} ${NPW_LANDMARK} ${NPW.hours}`;

export const metadata = semetMetadata({ path: PATH, title: TITLE, description: DESCRIPTION, site: NPW_SITE });

export default function NoenPlapWanContact() {
  return (
    <>
      <JsonLd data={npwJsonLd({ path: PATH, title: TITLE, description: DESCRIPTION, faq: NPW_FAQ_CONTACT })} />

      <section className={s.hero}>
        <H1 text="ติดต่อ เฮงศิริ สาขา 2 ซอยเนินพลับหวาน" />
        <p className={s.lead}>เลือกช่องทางที่สะดวก: โทร แชท LINE แชท Messenger หรือกดนำทางมาที่ร้าน {NPW.hours}</p>
        <Facts site={NPW_SITE} />
      </section>

      <section className={s.section} aria-labelledby="npw-channels">
        <h2 id="npw-channels" className={s.h2}>
          ช่องทางติดต่อ
        </h2>

        <div className={s.channel}>
          <h3 className={s.h3}>โทร {NPW.phoneDisplay}</h3>
          <p className={s.p}>เหมาะกับเรื่องที่อยากได้คำตอบเร็ว เช่น ร้านรับของชิ้นนี้ไหม หรือถามทางมาร้าน</p>
          <div className={s.bigButtons} data-track="สาขา 2 หน้าติดต่อ">
            <a href={NPW.phoneHref} className={`${s.bigBtn} ${s.btnCall}`} data-ads="call">
              <PhoneIcon />
              โทร {NPW.phoneDisplay}
            </a>
          </div>
        </div>

        <div className={s.channel}>
          <h3 className={s.h3}>แชท LINE {NPW.lineId}</h3>
          <p className={s.p}>เหมาะกับการส่งรูปทอง นาฬิกา หรือของที่จะขาย ให้ร้านดูก่อนเดินทางมา</p>
          <div className={s.bigButtons} data-track="สาขา 2 หน้าติดต่อ">
            <a href={NPW.lineUrl} target="_blank" rel="noopener noreferrer" className={`${s.bigBtn} ${s.btnLine}`} data-ads="line">
              <LineIcon />
              เปิด LINE แชทกับร้าน
            </a>
          </div>
        </div>

        <div className={s.channel}>
          <h3 className={s.h3}>แชท Messenger</h3>
          <p className={s.p}>ใช้ Facebook อยู่แล้ว ส่งข้อความหาเพจของสาขา 2 ทาง Messenger ได้เช่นกัน</p>
          <MessengerButton track="สาขา 2 หน้าติดต่อ" label="เปิด Messenger แชทกับร้าน" />
        </div>

        <p className={s.p}>ร้านตอบแชทในเวลาเปิดร้าน {NPW.hoursRange} ทุกวัน นอกเวลานี้ฝากข้อความไว้ได้</p>
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>ที่อยู่และแผนที่ร้าน</h2>
        <p className={s.p}>{NPW.address}</p>
        <div className={s.mapBox}>
          <MapEmbed src={NPW.mapEmbedUrl} title="แผนที่เฮงศิริ สาขา 2 ซอยเนินพลับหวาน" />
        </div>
        <div className={s.bigButtons} data-track="สาขา 2 หน้าติดต่อ">
          <a href={NPW.directionsUrl} target="_blank" rel="noopener noreferrer" className={`${s.bigBtn} ${s.btnMap}`} data-ads="directions">
            <PinIcon />
            นำทางด้วย Google Maps
          </a>
        </div>
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>วิธีเดินทางและจุดสังเกต</h2>
        <p className={s.p}>
          <b>จุดสังเกต:</b> {NPW_LANDMARK}
        </p>
        <p className={s.p}>
          กดปุ่มนำทางด้านบนเพื่อเปิดหมุดร้านใน Google Maps แล้วกด เส้นทาง เมื่อเข้าซอยเนินพลับหวานแล้ว
          ให้มองหาป้ายซอยสีน้ำเงินที่เขียนว่า สุขุมวิท พัทยา 53 ซอย 2 ป้ายนี้ตั้งอยู่หน้าร้าน และฝั่งตรงข้ามร้านคือ 7-Eleven
        </p>
        <Photo photo={NPW_PHOTOS.soiSign} />
        <p className={s.p}>
          ตัวร้านมีป้ายสีแดงเหนือร้านเขียนว่า เช็คเปอร์เซ็นต์ทองฟรี และกระจกหน้าร้านมีป้ายรับซื้อทอง ให้ราคาสูง
        </p>
        <Photo photo={NPW_PHOTOS.opposite} />
        {NPW_NEARBY.length ? (
          <>
            <h3 className={s.h3}>สถานที่ใกล้ร้าน</h3>
            <ul className={s.ticks}>
              {NPW_NEARBY.map((n) => (
                <li key={n.name}>
                  {n.name} ราว {n.meters} เมตร (ระยะเส้นตรง)
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>เวลาเปิดร้าน</h2>
        <p className={s.p}>{NPW.hours} รวมวันเสาร์และวันอาทิตย์</p>
      </section>

      <section className={s.section}>
        <h2 className={s.h2}>คำถามเรื่องการติดต่อและการเดินทาง</h2>
        <div className={s.faq}>
          {NPW_FAQ_CONTACT.map((f) => (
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
