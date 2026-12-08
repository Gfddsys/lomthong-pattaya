'use client';

import { useEffect } from 'react';

/* นับคลิกปุ่มโทร / LINE / ขอเส้นทาง ทั้งเว็บ ด้วยตัวดักคลิกตัวเดียว (ไม่ต้องแก้ทีละปุ่ม)
   บอกได้เองว่ากดจากหน้าไหน ส่วนไหนของหน้า ปุ่มเขียนว่าอะไร และลูกค้ามาจากไหน → ดูยอดที่ /admin/clicks
   ปุ่มไหนอยากตั้งชื่อเอง ใส่ data-track="ชื่อ" ที่ปุ่มหรือกล่องที่ครอบ
   ไม่ใช้คุกกี้ ไม่เก็บข้อมูลส่วนตัว ส่งด้วย sendBeacon (ไม่หน่วงตอนเปิดแอปโทร/LINE) */

const PLACES = [
  ['[data-track]', null],
  ['.floating-cta', 'ปุ่มลอยมุมจอ'],
  ['.navbar', 'เมนูด้านบน'],
  ['footer', 'ท้ายเว็บ'],
  ['#hero', 'หัวหน้าแรก'],
  ['#contact', 'ส่วนติดต่อ/สาขา (หน้าแรก)'],
  ['#process', 'ขั้นตอน (หน้าแรก)'],
  ['.blog-article-cta', 'กล่องท้ายหน้า'],
  ['.page-header', 'หัวหน้าบริการ'],
  ['.blog-article-header', 'หัวหน้า'],
  ['section[id]', null],
];

function typeOf(href) {
  if (href.startsWith('tel:')) return 'call';
  if (/line\.me|lin\.ee/i.test(href)) return 'line';
  if (/google\.[a-z.]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps/i.test(href)) return 'map';
  return null;
}

function placeOf(a) {
  for (const [sel, name] of PLACES) {
    const el = a.closest(sel);
    if (!el) continue;
    if (sel === '[data-track]') return el.dataset.track;
    if (name) return name;
    return `ส่วน #${el.id}`;
  }
  return 'เนื้อหา';
}

/* แหล่งที่มา (คำสั่งงาน SEO รอบ 2 ข้อ 9 · 9 ธ.ค. 2569): ช่องทางที่พาลูกค้าเข้าเว็บครั้งแรกในแท็บนี้
   ลำดับ: ชื่อแคมเปญ UTM (เช่น gbp-pattaya-tai จากลิงก์หมุด Google) → utm_source → โฆษณา Google → เว็บที่พามา → แอปที่เปิดลิงก์ → direct
   จำไว้ใน sessionStorage = อยู่แค่แท็บนี้ ปิดแท็บก็หาย ไม่ใช่คุกกี้ · ส่งไปพร้อมทุกคลิกแม้ลูกค้าเปลี่ยนหน้าก่อนกด */
const SRC_KEY = 'lt_src';
const SOURCES = [
  [/gemini\.google\./, 'gemini'],
  [/google\./, 'google'],
  [/(^|\.)(facebook\.com|fb\.com|fb\.me)$/, 'facebook'],
  [/(^|\.)instagram\.com$/, 'instagram'],
  [/(^|\.)line\.me$/, 'line'],
  [/(^|\.)(youtube\.com|youtu\.be)$/, 'youtube'],
  [/(^|\.)tiktok\.com$/, 'tiktok'],
  [/(^|\.)(chatgpt\.com|openai\.com)$/, 'chatgpt'],
  [/(^|\.)perplexity\.ai$/, 'perplexity'],
  [/(^|\.)copilot\.microsoft\.com$/, 'copilot'],
  [/(^|\.)bing\.com$/, 'bing'],
];
// แอปที่เปิดลิงก์ในหน้าต่างของตัวเองมักไม่บอกเว็บที่พามา → ดูชื่อแอปในข้อมูลเบราว์เซอร์แทน
const APPS = [
  [/\bLine\//, 'line'],
  [/FBAN|FBAV|FB_IAB/, 'facebook'],
  [/Instagram/, 'instagram'],
  [/musical_ly|BytedanceWebview|TikTok/i, 'tiktok'],
];

const tidy = (v) => v.toLowerCase().replace(/[^a-z0-9._ก-๙-]/g, '').slice(0, 40);
const nameOf = (host) => SOURCES.find(([re]) => re.test(host))?.[1] ?? host.replace(/^www\./, '');

function landingSource() {
  const q = new URLSearchParams(location.search);
  const campaign = tidy(q.get('utm_campaign') || '');
  if (campaign) return campaign;
  const utmSource = tidy(q.get('utm_source') || '');
  if (utmSource) return tidy(nameOf(utmSource));
  if (q.has('gclid') || q.has('gbraid') || q.has('wbraid')) return 'google-ads';
  let host = '';
  try {
    host = new URL(document.referrer).hostname.toLowerCase();
  } catch {
    // ไม่มีเว็บที่พามา
  }
  if (host === location.hostname) return ''; // มาจากหน้าในเว็บเราเอง (เช่นเปิดแท็บใหม่) ไม่รู้ต้นทางจริง
  if (host) return tidy(nameOf(host));
  return APPS.find(([re]) => re.test(navigator.userAgent))?.[1] ?? 'direct';
}

function sourceOfTab() {
  try {
    let src = sessionStorage.getItem(SRC_KEY);
    if (src === null) {
      src = landingSource();
      sessionStorage.setItem(SRC_KEY, src);
    }
    return src;
  } catch {
    // เบราว์เซอร์ไม่ให้ใช้ sessionStorage → ใช้ช่องทางของหน้าที่เปิดอยู่
    try {
      return landingSource();
    } catch {
      return '';
    }
  }
}

export default function ClickTracker() {
  useEffect(() => {
    const src = sourceOfTab();
    const onClick = (e) => {
      const a = e.target.closest?.('a[href]');
      if (!a) return;
      const type = typeOf(a.getAttribute('href') || '');
      if (!type) return;
      const label = (a.getAttribute('aria-label') || a.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 60);
      const data = JSON.stringify({ type, page: location.pathname, place: placeOf(a), label, src });
      try {
        if (!navigator.sendBeacon?.('/api/track', new Blob([data], { type: 'application/json' }))) {
          fetch('/api/track', { method: 'POST', body: data, keepalive: true }).catch(() => {});
        }
      } catch {
        // นับไม่ได้ก็ไม่เป็นไร ปุ่มต้องทำงานตามปกติ
      }
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);
  return null;
}
