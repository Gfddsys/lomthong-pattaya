'use client';

import { useSyncExternalStore } from 'react';
import Image from 'next/image';

/* แถบผลงานหน้าแรก (เลื่อนวนต่อเนื่อง)
   - HTML ที่ส่งจากเซิร์ฟเวอร์มีรูปชุดเดียว · ชุดที่ 2 ที่ต่อท้ายให้แถบวนไร้รอยต่อ สร้างในเบราว์เซอร์หลังหน้าพร้อมใช้งาน
     เดิมเซิร์ฟเวอร์ส่งรูปมา 2 ชุด HTML หน้าแรกหนักขึ้นราว 18 KB (คำสั่งงาน SEO ข้อ 12, 4 ธ.ค. 2569)
   - แถบเริ่มเลื่อนเมื่อมีครบ 2 ชุดแล้ว (class is-looping ใน globals.css) ตำแหน่งจึงไม่กระโดดตอนชุดที่ 2 ต่อเข้ามา
   - ชุดที่ 2 ซ่อนจากโปรแกรมอ่านหน้าจอ (aria-hidden) เหมือนเดิม */
const noopSubscribe = () => () => {};

export default function GalleryTrack({ items }) {
  // บนเซิร์ฟเวอร์และตอนเชื่อมหน้า (hydration) ได้ false · หลังจากนั้นในเบราว์เซอร์ได้ true
  const inBrowser = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const slides = inBrowser ? [...items, ...items] : items;

  return (
    <div
      className={inBrowser ? 'gallery-track is-looping' : 'gallery-track'}
      style={{ animationDuration: `${items.length * 5}s` }}
    >
      {slides.map((item, index) => (
        <div
          key={index}
          className="gallery-slide"
          aria-hidden={index >= items.length ? true : undefined}
        >
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="320px"
            style={{ objectFit: 'cover' }}
          />
        </div>
      ))}
    </div>
  );
}
