import Link from "next/link";
import Image from "next/image";
import { getUploadedImage } from "@/lib/getImage";
import { TAI, TAI_FLAGS, TAI_PAGES, TAI_SITE } from "@/data/pattayaTaiAds";
import SubNav from "@/components/semet/SubNav";
import AdsTag from "@/components/semet/AdsTag";
import { ActionBar } from "@/components/semet/parts";
import s from "@/components/semet/semet.module.css";

/* หลอมทองพัทยา สาขาพัทยาใต้ — หน้าปลายทางของโฆษณา Google Ads (พี่สั่ง 29 พ.ย. 2569 "ทำของสาขาพัทยาใต้ต่อด้วย")
   หน้าตาและชิ้นส่วนชุดเดียวกับหน้าเฮงศิริ สาขา 3 (app/semet-chonburi/) · ใช้หัวเว็บ/ท้ายเว็บของตัวเอง ไม่ใช้ Navbar/Footer ของเว็บหลัก
   เพราะท้ายเว็บหลักมีลิงก์บริการที่ใช้คำต้องห้ามของโฆษณา · ไม่แตะหน้าเดิมของเว็บ */
export const metadata = {
  // พี่เลือก 29 พ.ย. 2569: ไม่ให้ Google เก็บ ใช้กับโฆษณาอย่างเดียว (ไม่แย่งอันดับ /branch/pattaya-tai และหน้าแรก) · เปลี่ยนที่ TAI_FLAGS.indexable
  robots: TAI_FLAGS.indexable
    ? {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
      }
    : { index: false, follow: true },
};

export default function PattayaTaiLayout({ children }) {
  const logo = getUploadedImage("logo", "/images/logo.jpg");
  return (
    <div className={s.shell}>
      <header className={s.header}>
        <div className={s.wrap}>
          <Link href={TAI_PAGES[0].href} className={s.brand}>
            <Image src={logo} alt="โลโก้ร้านเฮงศิริ" width={44} height={44} className={s.logo} priority />
            <span>
              <span className={s.brandName}>{TAI.shortName}</span>
              <span className={s.brandSub}>
                {TAI_SITE.areaLabel} · {TAI.hours}
              </span>
            </span>
          </Link>
          <SubNav pages={TAI_PAGES} label={TAI_SITE.navLabel} />
        </div>
      </header>

      <main className={s.main}>
        <div className={s.wrap}>{children}</div>
      </main>

      <footer className={s.footer} data-track={`${TAI_SITE.trackPrefix} ท้ายเว็บ`}>
        <div className={s.wrap}>
          <p className={s.footerName}>{TAI.name}</p>
          <div>{TAI.address}</div>
          <div>{TAI.hours}</div>
          <div>
            โทร{" "}
            <a href={TAI.phoneHref} data-ads="call">
              {TAI.phoneDisplay}
            </a>
            {" · "}
            <a href={TAI.lineUrl} target="_blank" rel="noopener noreferrer" data-ads="line">
              LINE {TAI.lineId}
            </a>
          </div>
          <ul className={s.footerLinks}>
            {TAI_PAGES.map((p) => (
              <li key={p.href}>
                <Link href={p.href}>{p.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/privacy">นโยบายความเป็นส่วนตัว</Link>
            </li>
          </ul>
          <p className={s.copy}>© 2569 เฮงศิริ</p>
        </div>
      </footer>

      <ActionBar site={TAI_SITE} />
      <AdsTag ads={TAI_SITE.ads} storageKey={TAI_SITE.consentKey} />
    </div>
  );
}
