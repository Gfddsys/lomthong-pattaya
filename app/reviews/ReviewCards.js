import Link from "next/link";
import { REVIEW_BRANCHES, mapsAppUrl, reviewUrl, directionsUrl, hoursShort } from "@/data/branches";
import { CONTACT } from "@/data/contact";
import { reviewRating } from "@/data/reviewStats";
import styles from "./reviews.module.css";

/* หน้ารีวิว: /reviews = เลือกสาขา (ปุ่มใหญ่) · /reviews/<slug> = การ์ดรีวิวของสาขาเดียว
   แต่ละสาขามี 2 ทาง:
   1. เขียนรีวิวบน Google — เปิดหน้าให้ดาว/พิมพ์รีวิวตรง (ลิงก์ g.page/r/.../review ของหมุด ที่เจ้าของร้านให้มา 8 ธ.ค. 2569 · data/branches.js gbpReviewUrl)
      ถ้าเบราว์เซอร์ล็อกอิน Google อยู่ (Android ส่วนใหญ่) จะเข้าหน้าพิมพ์รีวิวทันที
   2. เปิดในแอป Google Maps — สำรองสำหรับคนที่เบราว์เซอร์ไม่ได้ล็อกอิน (iPhone/Safari)
      Google ไม่มีลิงก์ที่เปิดหน้าพิมพ์รีวิวในแอปตรง ๆ จึงมีขั้นตอนบอกให้กดต่ออีก 2 ครั้ง
   ทุกปุ่มส่งลูกค้าไป Google โดยตรง ไม่มีการคัดกรองว่าพอใจหรือไม่
   (Google ห้าม "review gating" คือถามความพอใจก่อนแล้วส่งเฉพาะคนที่พอใจไปรีวิว)

   คำสั่งงาน SEO รอบ 2 ข้อ 3 (พี่เลือกแบบ ก · 8 ธ.ค. 2569): คง noindex แต่
   - H1 บอกว่าเป็นหน้ารีวิวของสาขาไหน (ข้อความเดียวกับ title)
   - ใต้การ์ดรีวิวมีกล่อง "มาที่ร้าน / ติดต่อร้าน" ปุ่มนำทาง + LINE เป็นปุ่มรอง ปุ่มรีวิวต้องอยู่ในจอแรกเสมอ
   - ตัวนับคลิก (components/ClickTracker.js) นับลิงก์ Google Maps ทุกแบบเป็น "ขอเส้นทาง"
     → ใส่ data-track แยกชื่อส่วน ให้ /admin/clicks แยกปุ่มเปิดแอปเพื่อรีวิว ออกจากปุ่มนำทางจริง */
export default function ReviewCards({ slug }) {
  const branch = slug ? REVIEW_BRANCHES.find((b) => b.slug === slug) : null;
  const others = slug ? REVIEW_BRANCHES.filter((b) => b.slug !== slug) : [];

  return (
    <>
      <section className={styles.hero}>
        {/* H1 = ชื่อร้าน (ตัวใหญ่ไล่สีทอง) + บรรทัดเล็กบอกว่ารีวิวอะไร */}
        <h1 className={styles.title}>
          <span className={`${styles.brand} nowrap`}>เฮงศิริ</span>{" "}
          <span className={styles.titleSub}>{branch ? `รีวิว${branch.menuName}บน Google` : "รีวิวร้านบน Google"}</span>
        </h1>
        <p className={styles.tagline}>รับซื้อทอง · หลอมทอง · รับซื้อนาฬิกา พัทยา ชลบุรี</p>
        <p className={styles.thanks}>ขอบคุณที่ไว้วางใจเฮงศิริครับ 🙏</p>
        <div className={styles.stars} aria-hidden="true">★★★★★</div>
      </section>

      {/* /reviews = หน้าเลือกสาขา (ลิงก์ใน LINE / เพจ) · /reviews/<slug> = การ์ดรีวิวของสาขานั้น (QR บนเคาน์เตอร์) */}
      {branch ? (
        <div className={styles.single}>
          {branch.upcoming ? <UpcomingCard b={branch} /> : <BranchCard b={branch} />}
          {!branch.upcoming && <VisitCard b={branch} />}
        </div>
      ) : (
        <>
          <nav className={styles.chooser} aria-label="เลือกสาขาที่จะรีวิว">
            <p className={styles.chooserLabel}>เลือกสาขาที่ใช้บริการ</p>
            {REVIEW_BRANCHES.map((b) => (
              <Link key={b.slug} href={`/reviews/${b.slug}`} className={`${styles.choice} ${b.upcoming ? styles.choiceSoon : ""}`}>
                <span>รีวิว{b.menuName}</span>
                {b.upcoming ? <span className={styles.soonBadge}>เร็วๆ นี้</span> : <span aria-hidden="true">→</span>}
              </Link>
            ))}
          </nav>
          {/* หน้าเลือกสาขายังไม่รู้ว่าลูกค้ามาสาขาไหน → มีแค่ LINE (กดเลือกสาขาแล้วจะเจอปุ่มนำทาง) */}
          <div className={styles.hubLine} data-track="หน้ารีวิว">
            <a href={CONTACT.lineUrl} className={`${styles.visitBtn} ${styles.lineBtn}`} rel="noopener">
              <LineIcon />
              ทัก LINE ร้าน
            </a>
          </div>
        </>
      )}

      {others.length > 0 && (
        <p className={styles.switch}>
          ไม่ใช่สาขานี้?{" "}
          {others.map((b, i) => (
            <span key={b.slug}>
              {i > 0 && " · "}
              <Link href={`/reviews/${b.slug}`}>รีวิว{b.menuName}</Link>
            </span>
          ))}
        </p>
      )}

    </>
  );
}

function BranchCard({ b }) {
  return (
    <section className={`${styles.branch} ${styles[b.slug] ?? ""}`}>
      <h2 className={styles.branchName}>{b.shortName}</h2>
      <p className={styles.address}>{b.address}</p>
      {/* ดาวอย่างเดียว ไม่โชว์จำนวนรีวิว (ตามบรีฟ: จำนวนดูที่หน้าแรก) */}
      {reviewRating(b.slug) && (
        <p className={styles.rating}>
          <span className={styles.ratingStars} aria-hidden="true">★★★★★</span>
          <b>{reviewRating(b.slug)}</b>
        </p>
      )}

      <div className={styles.option}>
        <a href={reviewUrl(b)} className={styles.primary} rel="noopener">
          <GoogleIcon />
          เขียนรีวิวบน Google
        </a>
      </div>

      <div className={styles.option}>
        <p className={styles.optionLabel}>ถ้าระบบให้ล็อกอิน Gmail ใช้แอป Google Maps แทน</p>
        {/* ลิงก์นี้เปิดหมุดร้านเพื่อเขียนรีวิว ไม่ใช่ขอเส้นทาง → ตั้งชื่อส่วนแยกให้ตัวนับคลิก */}
        <a href={mapsAppUrl(b)} className={styles.secondary} rel="noopener" data-track="หน้ารีวิว: เปิดแอปเพื่อรีวิว">
          <MapsPin />
          เปิดในแอป Google Maps
        </a>
        <ol className={styles.steps}>
          <li>
            เลื่อนลง กดแท็บ <strong>รีวิว</strong>
          </li>
          <li>
            กด <strong>เขียนรีวิว</strong> แล้วให้ดาวได้เลย
          </li>
        </ol>
      </div>
    </section>
  );
}

// กล่องมาที่ร้าน / ติดต่อร้าน ใต้การ์ดรีวิว: เวลาเปิดของสาขา (data/branches.js) + นำทางไปหมุดร้าน + LINE ร้าน (data/contact.js)
// data-track="หน้ารีวิว" → /admin/clicks แยกแถวตามข้อความปุ่ม (ปุ่มนำทางมีชื่อสาขาในข้อความอยู่แล้ว)
function VisitCard({ b }) {
  const hours = hoursShort(b).split(" · ");
  return (
    <section className={styles.visit} data-track="หน้ารีวิว" aria-labelledby="visit-title">
      <h2 id="visit-title" className={styles.visitTitle}>มาที่ร้าน / ติดต่อร้าน</h2>
      <p className={styles.visitHours}>
        {b.shortName} เปิด{" "}
        {hours.map((h, i) => (
          <span key={h}>
            {i > 0 && " · "}
            <span className="nowrap">{i === hours.length - 1 ? `${h} น.` : h}</span>
          </span>
        ))}
      </p>
      <div className={styles.visitButtons}>
        <a href={directionsUrl(b)} className={`${styles.visitBtn} ${styles.navBtn}`} rel="noopener">
          <MapsPin />
          นำทางไป{b.shortName}
        </a>
        <a href={CONTACT.lineUrl} className={`${styles.visitBtn} ${styles.lineBtn}`} rel="noopener">
          <LineIcon />
          ทัก LINE ร้าน
        </a>
      </div>
    </section>
  );
}

// สาขาที่ยังไม่มีหมุด Google Maps — เพิ่มปุ่มรีวิวเมื่อเปิดสาขาและได้หมุดแล้ว
function UpcomingCard({ b }) {
  return (
    <section className={styles.branch}>
      <h2 className={styles.branchName}>{b.shortName}</h2>
      <p className={styles.soonText}>สาขานี้กำลังจะเปิดเร็วๆ นี้</p>
      <p className={styles.hint}>ปุ่มรีวิวบน Google Maps จะมาเมื่อเปิดสาขา ขอบคุณที่รอครับ 🙏</p>
    </section>
  );
}

function MapsPin() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path fill="#EA4335" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7z" />
      <circle cx="12" cy="9" r="2.6" fill="#fff" />
    </svg>
  );
}

// ไอคอน LINE สีขาว ไฟล์เดียวกับปุ่ม LINE ในหน้าโฆษณาสาขา (components/semet/parts.js)
function LineIcon() {
  // eslint-disable-next-line @next/next/no-img-element -- ไอคอน SVG เล็กในเว็บเอง next/image ไม่ช่วยอะไร
  return <img src="/images/icons/line.svg" alt="" width={22} height={22} />;
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path fill="#4285F4" d="M22.6 12.3c0-.8-.1-1.5-.2-2.3H12v4.3h5.9a5 5 0 0 1-2.2 3.3v2.8h3.6c2.1-1.9 3.3-4.8 3.3-8.1z" />
      <path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.8c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.9A11 11 0 0 0 12 23z" />
      <path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7H2.1a11 11 0 0 0 0 10l3.7-2.9z" />
      <path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2A11 11 0 0 0 2.1 7l3.7 2.9C6.7 7.3 9.1 5.4 12 5.4z" />
    </svg>
  );
}
