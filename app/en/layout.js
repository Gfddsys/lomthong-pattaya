import { Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import FloatingContact from "@/components/FloatingContact";
import MobileContactBar from "@/components/MobileContactBar";
import { CONTACT } from "@/data/contact";
import { BRANCHES, hoursEnParts, shortNameEn } from "@/data/branches"; // ท้ายหน้าอังกฤษแสดงครบ 3 สาขา: 2 ในพัทยา + ชลบุรี (คำสั่งงาน SEO รอบ 2 ข้อ 4 · 8 ธ.ค. 2569)

/* หน้าภาษาอังกฤษ (/en) สำหรับชาวต่างชาติในพัทยา
   root layout ตั้ง <html lang="th"> ไว้ทั้งเว็บ จึงครอบเนื้อหาด้วย lang="en"
   ให้โปรแกรมอ่านหน้าจอและ Google รู้ว่าส่วนนี้เป็นภาษาอังกฤษ
   ใช้ header/footer ภาษาอังกฤษของตัวเอง เพราะ Navbar/Footer หลักเป็นภาษาไทย */
export default function EnLayout({ children }) {
  return (
    <div lang="en">
      <header className="en-header">
        <div className="container en-header-inner">
          <Link href="/en" className="en-header-brand" aria-label="Hengsiri, English home">
            <Image
              src="/images/uploads/logo/logo-nav.png"
              alt="Hengsiri logo"
              width={40}
              height={40}
              priority
              style={{ borderRadius: "8px" }}
            />
            <span>Hengsiri</span>
          </Link>
          {/* ชื่อส่วนตัวนับคลิก (8 ธ.ค. 2569 · พี่สั่ง): เดิมปุ่ม Call หัวหน้าอังกฤษนับเป็น "เนื้อหา" แยกไม่ออกว่ากดจากหัวเว็บ */}
          <nav className="en-header-actions" aria-label="Main" data-track="EN: เมนูด้านบน">
            <a href={CONTACT.phoneHref} className="btn btn-primary en-header-call">
              Call {CONTACT.phoneDisplay}
            </a>
            <Link href="/" hrefLang="th" className="en-header-lang">
              ภาษาไทย
            </Link>
          </nav>
        </div>
      </header>

      <main style={{ paddingTop: "80px" }}>{children}</main>

      <footer className="footer">
        <div className="container">
          <div className="en-footer-grid">
            <div>
              <p className="footer-title">Hengsiri (Lomthong Pattaya)</p>
              <p className="footer-brand-desc">
                Gold buyer and gold melting with 2 shops in Pattaya and 1 in Chonburi city. Free XRF purity testing in front of you,
                prices based on the Thai Gold Traders Association daily rate, cash paid on the spot.
              </p>
            </div>
            <div>
              <p className="footer-title">Branches</p>
              <ul className="footer-contact-list">
                {BRANCHES.map((b) => (
                  <li key={b.slug}>
                    <span aria-hidden="true">📍</span>
                    <a href={b.mapUrl} target="_blank" rel="noopener noreferrer">
                      {b.nameEn}: {b.addressEn}
                    </a>
                  </li>
                ))}
                <li>
                  <span aria-hidden="true">🕐</span>
                  {/* สาขาละบรรทัด · แต่ละช่วงเวลาไม่ตัดกลางบรรทัด (จอ 375px) */}
                  <span>
                    Open daily:
                    {BRANCHES.map((b) => (
                      <Fragment key={b.slug}>
                        <br />
                        {shortNameEn(b)}{" "}
                        {hoursEnParts(b).map((h, i) => (
                          <Fragment key={h}>
                            {i > 0 && ", "}
                            <span className="nowrap">{h}</span>
                          </Fragment>
                        ))}
                      </Fragment>
                    ))}
                  </span>
                </li>
              </ul>
            </div>
            <div>
              <p className="footer-title">Contact</p>
              <ul className="footer-contact-list">
                <li>
                  <span aria-hidden="true">📞</span>
                  <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
                </li>
                <li>
                  <span aria-hidden="true">💬</span>
                  <a href={CONTACT.lineUrl} target="_blank" rel="noopener noreferrer">LINE {CONTACT.lineId}</a>
                </li>
                <li>
                  <span aria-hidden="true">🇹🇭</span>
                  <Link href="/" hrefLang="th">เว็บไซต์ภาษาไทย</Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} Hengsiri</p>
          </div>
        </div>
      </footer>

      <FloatingContact label="Free quote on LINE" ariaLabel="Get a free gold quote on LINE" />
      <MobileContactBar lang="en" />
    </div>
  );
}
