'use client';

import { Children, useEffect, useRef, useSyncExternalStore } from 'react';

/* ============================================
   สไลด์รีวิวลูกค้า — เลื่อนเองต่อเนื่องแบบแถบผลงาน (Gallery) แต่ลูกค้าปัด/ลากดูเองได้
   ============================================
   - ต่อท้ายด้วยสำเนารีวิว 6 ใบแรก แล้วเลื่อน scrollLeft ทีละนิด พอถึงจุดเริ่มสำเนากระโดดกลับไปต้นแถบ → วนไม่มีรอยต่อ
     (เดิมทำสำเนาครบทุกใบ = การ์ดในหน้าเพิ่มอีก 24 ใบหลังโหลด · 6 ใบกว้างพอเต็มแถบบนจอกว้างสุดแล้ว · ข้อ 7 รอบ 2 · 9 ธ.ค. 2569)
   - หยุดเมื่อชี้เมาส์/แตะ/ลาก แล้วเลื่อนต่อเองหลังปล่อย 3 วินาที
   - ไม่มีขอบจางสีขาวซ้าย-ขวา และไม่มีเงาการ์ด (ตามบรีฟ)
   - เลื่อนเฉพาะตอนสไลด์อยู่บนจอ (IntersectionObserver) — เดิมวนทุกเฟรมตั้งแต่เปิดหน้า แม้อยู่ล่างสุด
     ทำให้มือถือคำนวณหน้าเว็บตลอดเวลาตอนโหลด (PageSpeed: เวลาประมวลผลหน้าแรกสูง) · ความกว้างคำนวณใหม่เฉพาะตอนขนาดเปลี่ยน
*/

// true เฉพาะในเบราว์เซอร์หลัง hydrate (server/ตอน hydrate = false) — ใช้เพิ่มชุดรีวิวที่ 2 ทีหลัง
const noopSubscribe = () => () => {};
const useMounted = () => useSyncExternalStore(noopSubscribe, () => true, () => false);

const SPEED = 28; // พิกเซลต่อวินาที (คิดตามเวลาจริง ไม่ขึ้นกับจำนวนเฟรมของเครื่อง) ช้าพอให้อ่านทัน
// จำนวนการ์ดที่ทำสำเนาต่อท้าย: ต้องกว้างกว่าแถบที่เห็นบนจอ (จอกว้างสุด 1,136px · การ์ด 320px + ระยะ 24px → 6 ใบ = 2,064px)
const COPIES = 6;
const RESUME_MS = 3000;

export default function ReviewSlider({ children, label }) {
  const ref = useRef(null);
  // สำเนาต่อท้าย (สำหรับวนไม่มีรอยต่อ) ใส่เฉพาะฝั่งเบราว์เซอร์ → HTML ที่ส่งมาตอนแรกมีรีวิวชุดเดียว
  const mounted = useMounted();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let paused = false;
    let resumeTimer = 0;
    let pos = el.scrollLeft;
    let last = 0;
    let visible = false;
    // ความกว้างของรีวิวชุดจริง = ระยะจากการ์ดใบแรกถึงสำเนาใบแรก (ยังไม่มีสำเนา = 0 → ยังไม่กระโดดกลับ)
    let loopW = 0;
    const measure = () => {
      const track = el.firstElementChild;
      const first = track?.firstElementChild;
      const copy = track?.querySelector('.review-track-dup > *');
      loopW = first && copy ? copy.getBoundingClientRect().left - first.getBoundingClientRect().left : 0;
    };
    measure();

    const tick = (now) => {
      if (!visible) {
        raf = 0; // ออกนอกจอ → หยุดวน จนกว่าจะกลับมาบนจอ
        return;
      }
      const dt = last ? Math.min(now - last, 100) : 0; // กันกระโดดไกลตอนสลับแท็บกลับมา
      last = now;
      if (!paused) {
        pos += (SPEED * dt) / 1000;
        if (loopW > 0 && pos >= loopW) pos -= loopW;
        el.scrollLeft = pos;
      }
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) {
        last = 0;
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(el);
    const ro = new ResizeObserver(measure);
    ro.observe(el.firstElementChild); // แถบรีวิว — กว้างขึ้นตอนเพิ่มสำเนาหลังโหลด และตอนขนาดจอเปลี่ยน
    const pause = () => {
      paused = true;
      clearTimeout(resumeTimer);
    };
    const resumeLater = () => {
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => {
        // ถ้าลูกค้าเลื่อนเข้าไปในส่วนสำเนาแล้ว ดึงกลับมาตำแหน่งเดียวกันในชุดจริงก่อนเลื่อนต่อ
        pos = loopW > 0 ? el.scrollLeft % loopW : el.scrollLeft;
        el.scrollLeft = pos;
        paused = false;
      }, RESUME_MS);
    };

    el.addEventListener('pointerenter', pause);
    el.addEventListener('pointerleave', resumeLater);
    el.addEventListener('touchstart', pause, { passive: true });
    el.addEventListener('touchend', resumeLater, { passive: true });
    el.addEventListener('focusin', pause);
    el.addEventListener('focusout', resumeLater);
    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
      clearTimeout(resumeTimer);
      el.removeEventListener('pointerenter', pause);
      el.removeEventListener('pointerleave', resumeLater);
      el.removeEventListener('touchstart', pause);
      el.removeEventListener('touchend', resumeLater);
      el.removeEventListener('focusin', pause);
      el.removeEventListener('focusout', resumeLater);
    };
  }, []);

  return (
    <div className="review-slider" ref={ref} role="region" aria-label={label} tabIndex={0}>
      <div className="review-track">
        {children}
        {/* สำเนา 6 ใบแรกสำหรับวนต่อเนื่อง ซ่อนจากโปรแกรมอ่านหน้าจอและกดไม่ได้ (inert) — ใส่หลังโหลดเท่านั้น */}
        {mounted && (
          <div className="review-track-dup" aria-hidden="true" inert>
            {Children.toArray(children).slice(0, COPIES)}
          </div>
        )}
      </div>
    </div>
  );
}
