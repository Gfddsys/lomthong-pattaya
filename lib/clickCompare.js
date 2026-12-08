/* ============================================
   ตาราง "เทียบก่อน/หลังวันที่แก้" ในหลังบ้าน /admin/clicks (คำสั่งงาน SEO รอบ 2 ข้อ 9 · 9 ธ.ค. 2569)
   ============================================
   - ไม่นับวันที่แก้ (ขึ้นเว็บกลางวัน ยอดวันนั้นปนกันทั้งก่อนและหลัง)
   - ก่อน = win วันก่อนวันที่แก้ (ไม่ย้อนเกินวันแรกที่ตัวนับนับครบวัน)
   - หลัง = win วันหลังวันที่แก้ แต่ไม่เกินเมื่อวาน (วันนี้ยังไม่จบ)
   - เทียบเป็นค่าเฉลี่ยต่อวัน เพราะช่วงหลังอาจยังไม่ครบ
   - ฟังก์ชันล้วน ไม่อ่านที่เก็บเอง (ข้อมูลมาจาก getClicksBetween ใน lib/clickStore.js)
   ============================================ */

// ตัวนับขึ้นเว็บกลางวันที่ 29 ต.ค. 2569 → วันแรกที่นับครบทั้งวันคือ 30 ต.ค.
export const FIRST_FULL_DAY = "2026-10-30";
export const WINDOWS = [7, 14, 28];

const DAY_MS = 86400000;
export const addDays = (day, n) => new Date(Date.parse(`${day}T00:00:00Z`) + n * DAY_MS).toISOString().slice(0, 10);
export const isDay = (v) =>
  typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(`${v}T00:00:00Z`)) && addDays(v, 0) === v;
const daysBetween = (from, to) => Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / DAY_MS) + 1;

// ช่วงก่อน/หลังของวันที่แก้ at · today = วันนี้ตามเวลาไทย
// before.cut = ช่วงก่อนสั้นกว่าที่เลือกเพราะชนวันแรกที่นับ · after.full = ช่วงหลังครบตามที่เลือกแล้ว
export function windowsOf(at, win, today) {
  const yesterday = addDays(today, -1);
  const wantFrom = addDays(at, -win);
  const bFrom = wantFrom < FIRST_FULL_DAY ? FIRST_FULL_DAY : wantFrom;
  const bTo = addDays(at, -1);
  const aFrom = addDays(at, 1);
  const wantTo = addDays(at, win);
  const aTo = wantTo < yesterday ? wantTo : yesterday;
  return {
    before: { from: bFrom, to: bTo, days: bTo >= bFrom ? daysBetween(bFrom, bTo) : 0, cut: bFrom !== wantFrom },
    after: { from: aFrom, to: aTo, days: aTo >= aFrom ? daysBetween(aFrom, aTo) : 0, full: aTo === wantTo },
  };
}

// หน้าที่แก้: ใส่ที่อยู่หน้าตรงตัว หรือลงท้ายด้วย * = ทุกหน้าที่ขึ้นต้นแบบนั้น เช่น "/blog/*"
export function matchesPages(page, pages) {
  return pages.some((p) => (p.endsWith("*") ? page.startsWith(p.slice(0, -1)) : page === p));
}

// rows จาก getClicksBetween → { before, after, list: รายหน้า, summary: แถวสรุป }
// type = "all" | "call" | "line" | "map" · pages = หน้าที่แก้ในรอบนั้น (null = ไม่รู้ / แก้ทั้งเว็บ)
export function compareByPage(rows, { at, win, today, type = "all", pages = null }) {
  const w = windowsOf(at, win, today);
  const per = new Map();
  const slot = (page) => {
    if (!per.has(page)) per.set(page, { before: 0, after: 0 });
    return per.get(page);
  };
  for (const p of pages ?? []) if (!p.endsWith("*")) slot(p); // หน้าที่แก้โชว์เสมอ แม้ไม่มีคนกด
  for (const r of rows) {
    if (type !== "all" && r.type !== type) continue;
    if (w.before.days && r.day >= w.before.from && r.day <= w.before.to) slot(r.page).before += r.count;
    else if (w.after.days && r.day >= w.after.from && r.day <= w.after.to) slot(r.page).after += r.count;
  }
  const withAvg = (v) => ({
    ...v,
    beforeAvg: w.before.days ? v.before / w.before.days : null,
    afterAvg: w.after.days ? v.after / w.after.days : null,
  });
  const list = [...per.entries()]
    .map(([page, v]) => ({ page, edited: pages ? matchesPages(page, pages) : false, ...withAvg(v) }))
    .sort((a, b) => b.edited - a.edited || b.before + b.after - (a.before + a.after) || (a.page < b.page ? -1 : 1));
  const total = (keep) =>
    withAvg(list.filter(keep).reduce((s, x) => ({ before: s.before + x.before, after: s.after + x.after }), { before: 0, after: 0 }));
  const summary = [
    ...(pages
      ? [
          { name: "หน้าที่แก้ (รวม)", ...total((x) => x.edited) },
          { name: "หน้าที่ไม่ได้แก้ (รวม)", ...total((x) => !x.edited) },
        ]
      : []),
    { name: "ทั้งเว็บ", ...total(() => true) },
  ];
  return { ...w, list, summary };
}

// เปลี่ยนกี่ส่วน (0.26 = +26%) · null = ยังเทียบไม่ได้ · Infinity = ช่วงก่อนไม่มีเลย
export function changeOf(beforeAvg, afterAvg) {
  if (beforeAvg == null || afterAvg == null) return null;
  if (beforeAvg === 0) return afterAvg === 0 ? 0 : Infinity;
  return (afterAvg - beforeAvg) / beforeAvg;
}
