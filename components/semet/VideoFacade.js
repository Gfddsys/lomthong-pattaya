"use client";

/* คลิป YouTube แบบกดเล่นเอง (ไม่เล่นอัตโนมัติ ไม่โหลด YouTube จนกว่าจะกด → หน้าเบา และไม่มีคุกกี้ YouTube ก่อนกด)
   ใช้ youtube-nocookie แบบเดียวกับ components/ShortsGrid.js ของเว็บหลัก */
import { useState } from "react";
import s from "./semet.module.css";

export default function VideoFacade({ video }) {
  const [play, setPlay] = useState(false);
  return (
    <figure className={s.videoWrap}>
      <div className={s.video}>
        {play ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&playsinline=1`}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button type="button" className={s.videoBtn} onClick={() => setPlay(true)} aria-label={`เล่นคลิป ${video.title}`}>
            {/* eslint-disable-next-line @next/next/no-img-element -- รูปปกจาก YouTube โหลดตอนเลื่อนถึง ไม่ต้องผ่านตัวย่อรูปของเว็บ */}
            {/* oar2 = รูปปกแนวตั้งของคลิปสั้น แบบเดียวกับ ShortsGrid (hqdefault ของคลิปแนวตั้งเป็นขอบดำเกือบทั้งรูป) */}
            <img src={`https://i.ytimg.com/vi/${video.id}/oar2.jpg`} alt="" loading="lazy" width={405} height={720} />
            <span className={s.videoPlay} aria-hidden="true">▶</span>
          </button>
        )}
      </div>
      <figcaption className={s.caption}>{video.caption}</figcaption>
    </figure>
  );
}
