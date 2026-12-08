/* ============================================
   ที่เก็บยอดคลิกปุ่มโทร / LINE / ขอเส้นทาง (หลังบ้าน /admin/clicks)
   ============================================
   - เก็บใน Upstash Redis (เชื่อมผ่าน Vercel → Storage) ด้วย REST API ไม่ต้องลง library เพิ่ม
     ตัวแปรที่ Vercel ใส่ให้เอง: KV_REST_API_URL + KV_REST_API_TOKEN (หรือ UPSTASH_REDIS_REST_URL/TOKEN)
   - นับเป็นยอดรวมรายวัน: hash "clicks:YYYY-MM-DD" field = "ชนิด|หน้า|ส่วนของหน้า|ข้อความปุ่ม|แหล่งที่มา"
     ช่องแหล่งที่มาเริ่มเก็บตามคำสั่งงาน SEO รอบ 2 ข้อ 9 (ธ.ค. 2569) ยอดก่อนหน้านั้นมี 4 ช่อง
     ไม่เก็บข้อมูลส่วนตัว ไม่ใช้คุกกี้ (ไม่ต้องขอความยินยอมตาม PDPA)
   - ยังไม่เชื่อมที่เก็บ: บนเว็บจริงไม่ทำอะไร · ตอนทดสอบในเครื่องเก็บในหน่วยความจำแทน
   ============================================ */
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
export const STORE_READY = Boolean(URL_ && TOKEN);
const DEV_MEMORY = !STORE_READY && process.env.NODE_ENV !== "production";
const mem = (globalThis.__clickMem ??= new Map());

const KEEP_DAYS = 400;
const MAX_RANGE_DAYS = 120;

async function pipeline(commands) {
  const res = await fetch(`${URL_}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(commands),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Redis ${res.status}`);
  // pipeline ตอบ 200 แม้บางคำสั่งพัง (เช่นใช้ token แบบอ่านอย่างเดียว) → เช็กทีละคำสั่ง
  const out = await res.json();
  const bad = out.find((r) => r.error);
  if (bad) throw new Error(`Redis ${bad.error}`);
  return out;
}

// วันที่ตามเวลาไทย เช่น "2026-10-29"
export function bangkokDay(d = new Date()) {
  return new Date(d.getTime() + 7 * 3600 * 1000).toISOString().slice(0, 10);
}

export async function addClick(field) {
  const key = `clicks:${bangkokDay()}`;
  if (STORE_READY) {
    await pipeline([
      ["HINCRBY", key, field, 1],
      ["EXPIRE", key, KEEP_DAYS * 86400],
    ]);
  } else if (DEV_MEMORY) {
    const day = mem.get(key) ?? new Map();
    day.set(field, (day.get(field) ?? 0) + 1);
    mem.set(key, day);
  }
}

// ทดสอบว่าเขียนลงที่เก็บได้จริง โดยไม่ปนยอดคลิก (POST /api/track {"type":"ping"}) · false = ยังไม่เชื่อมที่เก็บ
export async function pingStore() {
  if (!STORE_READY) return false;
  await pipeline([["SET", "clicks:ping", new Date().toISOString(), "EX", 7 * 86400]]);
  return true;
}

// อ่านยอดของวันที่ระบุ → [{ day, type, page, place, label, src, count }]
// src: undefined = ยอดก่อนเริ่มเก็บแหล่งที่มา (field มี 4 ช่อง) · "" = ไม่ทราบ
async function readDays(dayList) {
  let hashes;
  if (STORE_READY) {
    const res = await pipeline(dayList.map((d) => ["HGETALL", `clicks:${d}`]));
    hashes = res.map((r) => {
      const flat = r.result ?? [];
      const out = {};
      for (let i = 0; i < flat.length; i += 2) out[flat[i]] = Number(flat[i + 1]);
      return out;
    });
  } else {
    hashes = dayList.map((d) => Object.fromEntries(mem.get(`clicks:${d}`) ?? []));
  }
  const rows = [];
  dayList.forEach((day, i) => {
    for (const [field, count] of Object.entries(hashes[i])) {
      const [type, page, place, label, src] = field.split("|");
      rows.push({ day, type, page, place, label, src, count });
    }
  });
  return rows;
}

// ยอดคลิกย้อนหลัง n วัน (รวมวันนี้)
export async function getClicks(days) {
  const dayList = Array.from({ length: days }, (_, i) => bangkokDay(new Date(Date.now() - i * 86400000)));
  return readDays(dayList);
}

// ยอดคลิกช่วงวันที่ fromDay ถึง toDay (รวมทั้งสองวัน "YYYY-MM-DD" เวลาไทย ไม่เกิน 120 วัน) · ใช้ในตารางก่อน/หลังวันที่แก้
export async function getClicksBetween(fromDay, toDay) {
  const dayList = [];
  const end = Date.parse(`${toDay}T00:00:00Z`);
  for (let t = Date.parse(`${fromDay}T00:00:00Z`); t <= end && dayList.length < MAX_RANGE_DAYS; t += 86400000) {
    dayList.push(new Date(t).toISOString().slice(0, 10));
  }
  return dayList.length ? readDays(dayList) : [];
}
