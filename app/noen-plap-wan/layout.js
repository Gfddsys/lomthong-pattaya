import Link from "next/link";
import Image from "next/image";
import { getUploadedImage } from "@/lib/getImage";
import { NPW, NPW_FLAGS, NPW_PAGES, NPW_SITE } from "@/data/noenPlapWanAds";
import SubNav from "@/components/semet/SubNav";
import AdsTag from "@/components/semet/AdsTag";
import { ActionBar } from "@/components/semet/parts";
import s from "@/components/semet/semet.module.css";

/* เฮงศิริ สาขา 2 ซอยเนินพลับหวาน — หน้าปลายทางของโฆษณา Google Ads (คำสั่งงานของพี่ 18 ธ.ค. 2569)
   หน้าตาและชิ้นส่วนชุดเดียวกับหน้าเฮงศิริ สาขา 3 (app/semet-chonburi/) · ใช้หัวเว็บ/ท้ายเว็บของตัวเอง ไม่ใช้ Navbar/Footer ของเว็บหลัก
   กฎเหล็กข้อ 2 ของคำสั่งงาน: เมนูและท้ายเว็บลิงก์ได้เฉพาะ 4 หน้าของชุดนี้ กับปุ่มโทร / LINE / นำทาง
   → ท้ายเว็บของชุดนี้ไม่มีลิงก์ /privacy (ต่างจากสาขา 3 และพัทยาใต้) และไม่ได้แก้หน้า /privacy
   ไม่แตะหน้าเดิมของเว็บ (รวม /branch/noen-plap-wan) */
export const metadata = {
  // เปลี่ยนที่ NPW_FLAGS.indexable (data/noenPlapWanAds.js) · เหตุผลที่ตั้ง noindex ไว้ก่อนอยู่ในไฟล์นั้น
  robots: NPW_FLAGS.indexable
    ? {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
      }
    : { index: false, follow: true },
};

export default function NoenPlapWanLayout({ children }) {
  const logo = getUploadedImage("logo", "/images/logo.jpg");
  return (
    <div className={s.shell}>
      <header className={s.header}>
        <div className={s.wrap}>
          <Link href={NPW_PAGES[0].href} className={s.brand}>
            <Image src={logo} alt="โลโก้ร้านเฮงศิริ" width={44} height={44} className={s.logo} priority />
            <span>
              <span className={s.brandName}>{NPW.shortName}</span>
              <span className={s.brandSub}>
                {NPW_SITE.areaLabel} · {NPW.hours}
              </span>
            </span>
          </Link>
          <SubNav pages={NPW_PAGES} label={NPW_SITE.navLabel} />
        </div>
      </header>

      <main className={s.main}>
        <div className={s.wrap}>{children}</div>
      </main>

      <footer className={s.footer} data-track={`${NPW_SITE.trackPrefix} ท้ายเว็บ`}>
        <div className={s.wrap}>
          <p className={s.footerName}>{NPW.name}</p>
          <div>{NPW.address}</div>
          <div>{NPW.hours}</div>
          <div>
            โทร{" "}
            <a href={NPW.phoneHref} data-ads="call">
              {NPW.phoneDisplay}
            </a>
            {" · "}
            <a href={NPW.lineUrl} target="_blank" rel="noopener noreferrer" data-ads="line">
              LINE {NPW.lineId}
            </a>
            {" · "}
            <a href={NPW.directionsUrl} target="_blank" rel="noopener noreferrer" data-ads="directions">
              นำทางมาร้าน
            </a>
          </div>
          <ul className={s.footerLinks}>
            {NPW_PAGES.map((p) => (
              <li key={p.href}>
                <Link href={p.href}>{p.label}</Link>
              </li>
            ))}
          </ul>
          <p className={s.copy}>© 2569 เฮงศิริ</p>
        </div>
      </footer>

      <ActionBar site={NPW_SITE} />
      <AdsTag ads={NPW_SITE.ads} storageKey={NPW_SITE.consentKey} />
    </div>
  );
}
