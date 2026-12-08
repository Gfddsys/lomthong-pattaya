import Link from "next/link";
import { CONTACT } from '@/data/contact';
import { BRANCHES, mapsAppUrl } from '@/data/branches';
import { REVIEWS, REVIEW_TOTALS } from '@/data/reviews';
import ReviewSlider from './ReviewSlider';
import BranchRatings from './BranchRatings';

/* โลโก้ Google 4 สี เพื่อสื่อว่าเป็นรีวิวจริงบน Google
   ใช้ไฟล์ /images/google-g.svg ไฟล์เดียว (เบราว์เซอร์โหลดครั้งเดียว) — เดิมเป็น SVG ฝังซ้ำในทุกการ์ด ~50 ชุด
   ทำให้หน้าแรกหนักขึ้น ~37KB ใน HTML และอีกเท่าตัวในข้อมูลที่ React ส่งไปฝั่งเบราว์เซอร์
   ตอนนี้ใช้แท็กนี้แค่ป้ายหัวส่วนกับปุ่มท้ายส่วน · ไอคอนในการ์ดรีวิวแต่ละใบมาจาก CSS (.review-slide .testimonial-source::before)
   ไฟล์เดียวกัน หน้าตาเหมือนเดิม ไม่มีแท็ก img ในการ์ด (คำสั่งงาน SEO รอบ 2 ข้อ 7 · 9 ธ.ค. 2569) */
const GoogleG = ({ size = 18 }) => (
  // eslint-disable-next-line @next/next/no-img-element -- ไอคอน SVG เล็ก next/image ไม่ช่วยอะไร
  <img src="/images/google-g.svg" width={size} height={size} alt="" aria-hidden="true" loading="lazy" style={{ display: 'block' }} />
);

const BRANCH_NAME = Object.fromEntries(BRANCHES.map((b) => [b.slug, b]));
const AVATAR_COLORS = ['#e57373', '#7986cb', '#4db6ac', '#f06292', '#9575cd', '#4fc3f7', '#ffb74d', '#81c784'];
// ตัวอักษรแรกที่ไม่ใช่สระหน้า (เ แ โ ใ ไ) และไม่ใช่เครื่องหมาย
const initialOf = (name) => (name.replace(/^[^\p{L}]+/u, '').replace(/^[เแโใไ]/, '')[0] || '?').toUpperCase();

export default function Testimonials() {
  return (
    <section id="testimonials" className="section section-darker">
      <div className="container">
        {/* Section Header */}
        <div className="section-header animate-on-scroll">
          <span className="section-label">รีวิวจากลูกค้าจริง</span>
          <h2 className="section-title">
            รีวิวร้าน<span className="gold">รับซื้อทอง <span className="nowrap">เฮงศิริ</span> พัทยา</span>{/* 8 ธ.ค. 2569 แบบ ก · เดิม "…รับซื้อทอง หลอมทองพัทยา" · nowrap: ชื่อร้านไม่ขาดกลางคำ */}
          </h2>
          <p className="section-subtitle">
            รีวิวจริงจาก Google Maps ทั้ง 3 สาขา <strong>พัทยาใต้</strong> <strong>เนินพลับหวาน</strong> และ <strong>ชลบุรี</strong>{" "}
            <span style={{ whiteSpace: 'nowrap' }}>★ {REVIEW_TOTALS.rating} จาก {REVIEW_TOTALS.count} รีวิว</span>{" "}
            ลูกค้าพูดถึงการหลอมทองให้ดูต่อหน้า เช็คเปอร์เซ็นต์ทองชัดเจน และให้ราคาสูง
          </p>
          <a
            href={CONTACT.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="reviews-google-chip"
          >
            <GoogleG size={20} />
            <span className="reviews-google-chip-stars" aria-hidden="true">★★★★★</span>
            <span>รีวิวจริงจากลูกค้าบน Google</span>
          </a>
          <BranchRatings />
          <div className="gold-divider"></div>
        </div>

        {/* สไลด์รีวิว — เลื่อนเอง ปัด/ลากดูเองได้ */}
        <ReviewSlider label="รีวิวจากลูกค้าบน Google เลื่อนดูได้">
          {REVIEWS.map((r, index) => {
            const b = BRANCH_NAME[r.branch];
            return (
              <a
                key={index}
                href={mapsAppUrl(b)}
                target="_blank"
                rel="noopener noreferrer"
                className="review-slide"
                aria-label={`รีวิวของ ${r.name} ${b.shortName} บน Google`}
              >
                <div className="testimonial-head">
                  <div
                    className="testimonial-avatar"
                    style={{ background: AVATAR_COLORS[index % AVATAR_COLORS.length], color: '#fff' }}
                    aria-hidden="true"
                  >
                    {initialOf(r.name)}
                  </div>
                  <div className="testimonial-head-info">
                    <div className="testimonial-author-name">{r.name}</div>
                    <div className="testimonial-source">
                      รีวิวบน Google · {b.shortName}
                    </div>
                  </div>
                </div>
                {/* ดาว 5 ดวงในแท็กเดียว (เดิม 5 แท็กต่อการ์ด) ระยะห่างเท่าเดิมด้วย letter-spacing ใน globals.css · ข้อ 7 รอบ 2 */}
                <div className="testimonial-stars" aria-label="5 ดาว">
                  <span className="testimonial-star" aria-hidden="true">★★★★★</span>
                </div>
                <p className="review-slide-text">{r.text}</p>
                <span className="testimonial-verified">✔ ยืนยันจาก Google</span>
              </a>
            );
          })}
        </ReviewSlider>

        {/* CTA to real Google reviews */}
        <div className="reviews-cta animate-on-scroll">
          <a
            href={CONTACT.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="reviews-cta-btn"
          >
            <GoogleG size={22} /> อ่านรีวิวจริงทั้งหมดบน Google
          </a>
          <span className="reviews-cta-note">
            ข้อมูลรีวิว ณ {REVIEW_TOTALS.checkedAt} · เคยใช้บริการแล้ว?{" "}
            <Link href="/reviews">เขียนรีวิวให้ร้าน</Link>
          </span>
        </div>
      </div>
    </section>
  );
}
