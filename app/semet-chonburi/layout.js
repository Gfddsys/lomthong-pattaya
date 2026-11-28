import Link from "next/link";
import Image from "next/image";
import { getUploadedImage } from "@/lib/getImage";
import { SEMET, SEMET_FLAGS, SEMET_PAGES } from "@/data/semetChonburi";
import SubNav from "@/components/semet/SubNav";
import AdsTag from "@/components/semet/AdsTag";
import { ActionBar } from "@/components/semet/parts";
import s from "@/components/semet/semet.module.css";

/* เฮงศิริ สาขา 3 (เสม็ด ชลบุรี) — หน้าปลายทางของโฆษณา Google Ads (คำสั่งงานพี่ 28 พ.ย. 2569)
   ใช้หัวเว็บ/ท้ายเว็บของตัวเอง ไม่ใช้ Navbar/Footer ของเว็บหลัก
   เพราะท้ายเว็บหลักมีลิงก์บริการที่ใช้คำต้องห้ามของโฆษณา และหน้านี้ห้ามลิงก์ไปหน้าแบบนั้น
   ไม่แตะหน้าเดิมของเว็บ */
export const metadata = {
  // ให้ Google เก็บหน้า (คำสั่งงาน 29 พ.ย. 2569) · googleBot ชุดเดียวกับเว็บหลัก · ปิดได้ที่ SEMET_FLAGS.indexable
  robots: SEMET_FLAGS.indexable
    ? {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
      }
    : { index: false, follow: true },
};

export default function SemetLayout({ children }) {
  const logo = getUploadedImage("logo", "/images/logo.jpg");
  return (
    <div className={s.shell}>
      <header className={s.header}>
        <div className={s.wrap}>
          <Link href={SEMET_PAGES[0].href} className={s.brand}>
            <Image src={logo} alt="โลโก้ร้านเฮงศิริ" width={44} height={44} className={s.logo} priority />
            <span>
              <span className={s.brandName}>{SEMET.shortName}</span>
              <span className={s.brandSub}>เสม็ด ชลบุรี · {SEMET.hours}</span>
            </span>
          </Link>
          <SubNav />
        </div>
      </header>

      <main className={s.main}>
        <div className={s.wrap}>{children}</div>
      </main>

      <footer className={s.footer} data-track="สาขา 3 ท้ายเว็บ">
        <div className={s.wrap}>
          <p className={s.footerName}>{SEMET.name}</p>
          <div>{SEMET.address}</div>
          <div>{SEMET.hours}</div>
          <div>
            โทร{" "}
            <a href={SEMET.phoneHref} data-ads="call">
              {SEMET.phoneDisplay}
            </a>
            {" · "}
            <a href={SEMET.lineUrl} target="_blank" rel="noopener noreferrer" data-ads="line">
              LINE {SEMET.lineId}
            </a>
          </div>
          <ul className={s.footerLinks}>
            {SEMET_PAGES.map((p) => (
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

      <ActionBar />
      <AdsTag />
    </div>
  );
}
