import Link from "next/link";
import { CONTACT } from "@/data/contact";
import { SEMET_BASE } from "@/data/semetChonburi";
import { TAI_BASE } from "@/data/pattayaTaiAds";
import { pageOpenGraph } from "@/lib/seoMeta";
import s from "@/components/semet/semet.module.css";

/* นโยบายความเป็นส่วนตัว (คำสั่งงานสาขา 3 · 28 พ.ย. 2569) — หน้าใหม่ ไม่ลิงก์จากหน้าเดิมของเว็บ
   เขียนตามระบบจริงของเว็บ: ตัวนับคลิก (lib/clickStore.js · ไม่เก็บ IP เก็บ 400 วัน) · Vercel · Google tag เฉพาะหน้าโฆษณาของสาขา
   29 พ.ย. 2569: เพิ่มหน้าโฆษณาสาขาพัทยาใต้ (/pattaya-tai) ในลิงก์กลับและข้อ 3
   9 ธ.ค. 2569 (คำสั่งงาน SEO รอบ 2 ข้อ 9): ข้อ 1 เพิ่มช่องทางที่พามา (components/ClickTracker.js จำไว้ใน sessionStorage ของแท็บ ไม่ใช่คุกกี้)
   พี่ยืนยันร่างทั้งหน้า 28 พ.ย. 2569 (ไม่มีชื่อนิติบุคคล ใช้ชื่อร้าน + ช่องทางติดต่อ) */
const TITLE = "นโยบายความเป็นส่วนตัว";
const DESCRIPTION = "นโยบายความเป็นส่วนตัวของเว็บไซต์หลอมทองพัทยา.com (เฮงศิริ) เว็บไซต์เก็บข้อมูลอะไร ใช้ทำอะไร และติดต่อร้านเรื่องข้อมูลได้อย่างไร";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/privacy" },
  // ไม่ตั้ง openGraph = ตอนแชร์ลิงก์ได้ชื่อ คำอธิบาย ลิงก์ของหน้าแรก (เจอ 4 ธ.ค. 2569)
  openGraph: pageOpenGraph({ path: "/privacy", title: TITLE, description: DESCRIPTION }),
};

export default function PrivacyPage() {
  return (
    <div className={s.shell} style={{ paddingBottom: 24 }}>
      <header className={s.header}>
        <div className={s.wrap} style={{ padding: "14px 16px" }}>
          <Link href={SEMET_BASE} className={s.textLink}>
            ← เฮงศิริ สาขา 3 เสม็ด ชลบุรี
          </Link>
          {" · "}
          <Link href={TAI_BASE} className={s.textLink}>
            เฮงศิริ สาขาพัทยาใต้
          </Link>
        </div>
      </header>
      <main className={s.main}>
        <div className={s.wrap}>
          <h1 className={s.h1} style={{ marginTop: 16 }}>
            {TITLE}
          </h1>
          <p className={s.p}>
            เว็บไซต์ หลอมทองพัทยา.com ดำเนินการโดยร้านเฮงศิริ (หลอมทองพัทยา)
            นโยบายนี้อธิบายว่าเว็บไซต์เก็บข้อมูลอะไร ใช้ทำอะไร และคุณติดต่อร้านเรื่องข้อมูลของคุณได้อย่างไร
          </p>

          <h2 className={s.h2}>1. ข้อมูลที่เว็บไซต์เก็บเอง</h2>
          <p className={s.p}>
            เมื่อคุณกดปุ่มโทร LINE หรือนำทาง เว็บไซต์นับจำนวนครั้งที่กดแต่ละปุ่ม โดยบันทึกเพียงชนิดปุ่ม หน้าที่กด
            ตำแหน่งของปุ่มบนหน้า ข้อความบนปุ่ม และช่องทางที่พาคุณมาที่เว็บไซต์ (เช่น ค้นหาใน Google ลิงก์ในหมุด Google Maps ของร้าน
            แอป LINE หรือพิมพ์ชื่อเว็บเข้ามาเอง) รวมเป็นยอดรายวัน ไม่บันทึกชื่อ เบอร์โทร หรือหมายเลข IP ของคุณ
            ยอดนี้เก็บไว้ไม่เกิน 400 วัน เพื่อดูว่าลูกค้าใช้ช่องทางไหนติดต่อร้านมากที่สุด และมาจากช่องทางไหน
          </p>
          <p className={s.p}>
            เพื่อนับช่องทางที่พามา เบราว์เซอร์ของคุณจะจำชื่อช่องทางนั้นไว้เฉพาะในแท็บที่เปิดอยู่ ปิดแท็บแล้วหายไป ไม่ใช้คุกกี้
          </p>

          <h2 className={s.h2}>2. ผู้ให้บริการระบบเว็บไซต์</h2>
          <p className={s.p}>
            เว็บไซต์ตั้งอยู่บนระบบของ Vercel ซึ่งอาจบันทึกข้อมูลการเข้าใช้งานทั่วไป เช่น หมายเลข IP และชนิดเบราว์เซอร์
            เพื่อความปลอดภัยและการทำงานของระบบ ตามนโยบายของผู้ให้บริการ ส่วนยอดนับการกดปุ่มในข้อ 1 เก็บที่ผู้ให้บริการฐานข้อมูล Upstash
          </p>

          <h2 className={s.h2}>3. Google tag และคุกกี้ (เฉพาะหน้าโฆษณาของสาขา)</h2>
          <p className={s.p}>
            หน้าเฮงศิริ สาขา 3 และหน้าเฮงศิริ สาขาพัทยาใต้ ที่ใช้กับโฆษณา อาจใช้ Google tag เพื่อวัดผลโฆษณา เช่น นับว่ามีคนกดโทร กด LINE หรือกดนำทางหลังจากเห็นโฆษณา
            เมื่อเปิดใช้ หน้าจะมีแถบให้คุณเลือก ถ้าเลือก &quot;ไม่ยอมรับ&quot; หน้าจะไม่เปิดคุกกี้โฆษณา
            อ่านวิธีที่ Google ใช้ข้อมูลได้ที่{" "}
            <a href="https://policies.google.com/technologies/partner-sites?hl=th" className={s.textLink} target="_blank" rel="noopener noreferrer">
              policies.google.com
            </a>
          </p>

          <h2 className={s.h2}>4. แผนที่และวิดีโอจาก Google</h2>
          <p className={s.p}>
            เว็บไซต์ฝังแผนที่ Google Maps และคลิป YouTube ในบางหน้า เมื่อโหลดแผนที่หรือคลิปแล้ว Google อาจเก็บข้อมูลตามนโยบายของ Google
          </p>

          <h2 className={s.h2}>5. เมื่อคุณติดต่อร้าน</h2>
          <p className={s.p}>
            ข้อมูลที่คุณส่งให้ร้านทางโทรศัพท์หรือ LINE เช่น ข้อความหรือรูปสินค้า ร้านใช้เพื่อประเมินราคาและตอบคำถามของคุณ
            ร้านไม่ขายหรือส่งต่อข้อมูลของคุณให้ผู้อื่น
          </p>

          <h2 className={s.h2}>6. สิทธิ์ของคุณ</h2>
          <p className={s.p}>
            ตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล คุณขอดู ขอแก้ไข หรือขอให้ลบข้อมูลของคุณที่ร้านมีได้
            ติดต่อร้านที่โทร{" "}
            <a href={CONTACT.phoneHref} className={s.textLink}>
              {CONTACT.phoneDisplay}
            </a>{" "}
            หรือ LINE {CONTACT.lineId}
          </p>

          <h2 className={s.h2}>7. การแก้ไขนโยบาย</h2>
          <p className={s.p}>ร้านอาจปรับนโยบายนี้เมื่อระบบของเว็บไซต์เปลี่ยน ปรับปรุงล่าสุด 9 ธันวาคม 2569</p>
        </div>
      </main>
    </div>
  );
}
