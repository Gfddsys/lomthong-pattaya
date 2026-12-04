"use client";

/* Google tag ของบัญชีโฆษณา (เฉพาะหน้าโฆษณาของสาขา: สาขา 3 = ค่าเริ่มต้น · พัทยาใต้ส่ง ads/storageKey ของตัวเอง)
   - ยังไม่มีรหัส → SEMET_ADS.id ว่าง → component นี้ไม่โหลดอะไรเลย ไม่มีคุกกี้ ไม่มีแถบแจ้ง
   - ใส่รหัสแล้ว: โหลด gtag.js · Consent Mode เริ่มที่ "ไม่ยินยอม" (Google ยังนับ conversion แบบไม่ใช้คุกกี้ได้)
     ลูกค้ากด "ยอมรับ" ที่แถบล่างจอ → เปิดคุกกี้โฆษณา · จำคำตอบไว้ในเครื่อง (ถ้าเก็บได้)
   - ยิง conversion 3 อย่างเมื่อกดลิงก์ที่มี data-ads="call" | "line" | "directions" (ปุ่มลอย ปุ่มใหญ่ เบอร์โทร) */
import { useEffect, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { SEMET_ADS } from "@/data/semetChonburi";
import s from "./semet.module.css";

function readChoice(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function saveChoice(key, v) {
  try {
    window.localStorage.setItem(key, v);
  } catch {
    /* เก็บไม่ได้ (โหมดส่วนตัว) — ถามใหม่ครั้งหน้า */
  }
}

export default function AdsTag({ ads = SEMET_ADS, storageKey = "semet-consent" }) {
  const id = ads.id;
  const [choice, setChoice] = useState("unknown");

  useEffect(() => {
    if (!id) return;
    const saved = readChoice(storageKey);
    // คำตอบที่เก็บในเครื่อง (localStorage) อ่านได้หลังหน้าโหลดเสร็จเท่านั้น ฝั่งเซิร์ฟเวอร์ไม่มี จึงตั้งค่าใน effect โดยตั้งใจ
    // (render เพิ่ม 1 ครั้งหลังโหลด ไม่วนซ้ำ) · ถ้า lint ล้ม งานเขียนบทความอัตโนมัติจะไม่ push บทความ
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setChoice(saved || "ask");
    if (saved === "granted") updateConsent(true);

    const onClick = (e) => {
      const a = e.target.closest?.("a[data-ads]");
      if (!a || typeof window.gtag !== "function") return;
      const label = ads.labels[a.dataset.ads];
      if (label) window.gtag("event", "conversion", { send_to: `${id}/${label}` });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [id, ads, storageKey]);

  if (!id) return null;

  const decide = (granted) => {
    saveChoice(storageKey, granted ? "granted" : "denied");
    updateConsent(granted);
    setChoice(granted ? "granted" : "denied");
  };

  return (
    <>
      <Script id="semet-gtag-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
gtag('js',new Date());gtag('config','${id}');`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      {choice === "ask" ? (
        <div className={s.consent} role="region" aria-label="แจ้งการใช้คุกกี้">
          <p className={s.consentText}>
            หน้านี้ใช้คุกกี้ของ Google เพื่อวัดผลโฆษณา{" "}
            <Link href="/privacy">นโยบายความเป็นส่วนตัว</Link>
          </p>
          <div className={s.consentBtns}>
            <button type="button" className={`${s.consentBtn} ${s.consentNo}`} onClick={() => decide(false)}>
              ไม่ยอมรับ
            </button>
            <button type="button" className={`${s.consentBtn} ${s.consentYes}`} onClick={() => decide(true)}>
              ยอมรับ
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}

function updateConsent(granted) {
  if (typeof window.gtag !== "function") return;
  const v = granted ? "granted" : "denied";
  window.gtag("consent", "update", { ad_storage: v, ad_user_data: v, ad_personalization: v });
}
