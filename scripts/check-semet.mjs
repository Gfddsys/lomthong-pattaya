// ตรวจ 4 หน้าเฮงศิริ สาขา 3 ตามรายการ "ตรวจก่อนส่งงาน" ในคำสั่งงาน (28 พ.ย. 2569)
// ใช้: node scripts/check-semet.mjs [baseUrl]   (ค่าเริ่ม http://localhost:3003 · หลังขึ้นเว็บใช้ https://www.xn--72c5ab1amkp1ctc0co.com)
// เช็ก: สถานะ 200 ไม่เด้ง · คำต้องห้าม (ข้อความที่เห็น และในโค้ดทั้งหน้า) · ข้อความที่ต้องตรงกับโฆษณา · ชื่อ/ที่อยู่/เวลา/เบอร์ตรงกันทุกหน้า
//       title/description มี "เสม็ด ชลบุรี" · canonical · robots · ปุ่มโทร/LINE/นำทาง · ไม่มีลิงก์ไปหน้าบริการที่ใช้คำต้องห้าม · กรอบ [รอยืนยัน] ที่ค้าง
import { SEMET, SEMET_AD_PHRASES, SEMET_BANNED, SEMET_PAGES, SEMET_SHARE } from "../data/semetChonburi.js";

const base = (process.argv[2] || "http://localhost:3003").replace(/\/$/, "");
const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ");
const visibleText = (html) =>
  decode(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/<[^>]+>/g, " "),
  ).replace(/\s+/g, " ");
const meta = (html, attr, name) => {
  const re = new RegExp(`<meta[^>]*${attr}="${name}"[^>]*content="([^"]*)"`, "i");
  const re2 = new RegExp(`<meta[^>]*content="([^"]*)"[^>]*${attr}="${name}"`, "i");
  return decode((html.match(re) || html.match(re2) || [])[1] || "");
};

let fail = 0;
const bad = (msg) => {
  fail++;
  console.log("  ✗ " + msg);
};
const ok = (msg) => console.log("  ✓ " + msg);
const adSeen = new Set();

for (const p of SEMET_PAGES) {
  const url = base + p.href;
  const res = await fetch(url, { redirect: "manual" });
  console.log(`\n${p.href}  →  ${res.status}`);
  if (res.status !== 200) {
    bad(`สถานะ ${res.status} (ต้องเป็น 200 ไม่เด้ง) ${res.headers.get("location") || ""}`);
    continue;
  }
  const html = await res.text();
  const text = visibleText(html);

  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || "");
  const desc = meta(html, "name", "description");
  /เสม็ด ชลบุรี/.test(title) ? ok(`title: ${title}`) : bad(`title ไม่มี "เสม็ด ชลบุรี": ${title}`);
  /เสม็ด ชลบุรี/.test(desc) ? ok(`description มีเสม็ด ชลบุรี (${desc.length} ตัวอักษร)`) : bad("description ไม่มี เสม็ด ชลบุรี");
  const canonical = (html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/) || [])[1] || "";
  canonical.endsWith(p.href) ? ok(`canonical ${canonical}`) : bad(`canonical ผิด: ${canonical || "ไม่มี"}`);
  const robots = meta(html, "name", "robots");
  /noindex/i.test(robots) ? bad(`robots: ${robots}`) : ok(`robots: ${robots || "(ไม่มีแท็ก = index)"}`);
  // meta สำหรับแชร์ (คำสั่งงาน 29 พ.ย.): title/description ตรงกับหน้า · og:url = canonical · รูปหน้าร้านสาขา 3 · ชื่อสาขา 3
  const og = (p) => meta(html, "property", p);
  const tw = (n) => meta(html, "name", n);
  for (const [k, got, want] of [
    ["og:title", og("og:title"), title],
    ["twitter:title", tw("twitter:title"), title],
    ["og:description", og("og:description"), desc],
    ["twitter:description", tw("twitter:description"), desc],
    ["og:url", og("og:url"), canonical],
    ["og:site_name", og("og:site_name"), SEMET_SHARE.siteName],
    ["twitter:card", tw("twitter:card"), "summary_large_image"],
  ]) {
    got === want ? ok(`${k} ตรง`) : bad(`${k} = "${got.slice(0, 60)}" (ต้องเป็น "${want.slice(0, 60)}")`);
  }
  for (const [k, got] of [["og:image", og("og:image")], ["twitter:image", tw("twitter:image")]]) {
    got.endsWith(SEMET_SHARE.image.url) ? ok(`${k} = รูปหน้าร้านสาขา 3`) : bad(`${k} = ${got || "(ไม่มี)"}`);
  }

  const hitsText = SEMET_BANNED.filter((w) => text.includes(w));
  hitsText.length ? bad(`คำต้องห้ามในข้อความที่เห็น: ${hitsText.join(", ")}`) : ok("ไม่มีคำต้องห้ามในข้อความที่เห็น");
  // ข้อมูลร้านชุดใหญ่ของทั้งเว็บ (JSON-LD ที่มี /#website จาก app/layout.js) มีชื่อบริการ "ขายฝากทอง · ไถ่ถอนตั๋วจำนำ"
  // พี่ตัดสิน 28 พ.ย. 2569: ไม่แก้ไฟล์กลาง ปล่อยไว้ → แจ้งเป็นข้อสังเกต ไม่นับว่าไม่ผ่าน
  // ส่วนอื่นของหน้า (ข้อความ ลิงก์ และข้อมูลร้านของหน้าสาขา 3 เอง) ต้องไม่มีคำต้องห้ามเลย
  // ชุดเดียวกันนี้ Next.js ฝังซ้ำอีกครั้งในข้อมูลหน้า (self.__next_f.push) → ตัดทุก <script> ที่มี /#website
  const siteSchema = [...html.matchAll(/<script[^>]*>[\s\S]*?<\/script>/g)]
    .map((m) => m[0])
    .filter((x) => x.includes("/#website"));
  let rest = html;
  for (const x of siteSchema) rest = rest.replace(x, "");
  const hitsRest = SEMET_BANNED.filter((w) => rest.includes(w));
  if (hitsRest.length) {
    const where = [...rest.matchAll(new RegExp(`.{0,40}(${hitsRest.join("|")}).{0,20}`, "g"))].slice(0, 2).map((m) => m[0]);
    bad(`คำต้องห้ามในโค้ดของหน้า: ${hitsRest.join(", ")} เช่น ${JSON.stringify(where)}`);
  } else ok("ไม่มีคำต้องห้ามในโค้ดของหน้า (นอกจากข้อมูลร้านชุดใหญ่ของทั้งเว็บ)");
  const hitsSite = SEMET_BANNED.filter((w) => siteSchema.join(" ").includes(w));
  if (hitsSite.length) console.log(`  · ข้อสังเกต: ข้อมูลร้านชุดใหญ่ของทั้งเว็บมีคำ ${hitsSite.join(", ")} (พี่ตัดสิน 28 พ.ย. ไม่แก้)`);
  // view-source ตามคำสั่งงาน 29 พ.ย.: ไม่มี noindex พัทยาใต้ เนินพลับหวาน 1,500
  const VS = ["noindex", "พัทยาใต้", "เนินพลับหวาน", "1,500"];
  const vsRest = VS.filter((w) => rest.includes(w));
  vsRest.length
    ? bad(`view-source มี ${vsRest.join(", ")} (นอกข้อมูลร้านชุดใหญ่ของทั้งเว็บ)`)
    : ok("view-source ของหน้าเอง ไม่มี noindex พัทยาใต้ เนินพลับหวาน 1,500");
  const vsSite = VS.map((w) => [w, siteSchema.join(" ").split(w).length - 1]).filter(([, n]) => n);
  if (vsSite.length) console.log(`  · ข้อสังเกต: ข้อมูลร้านชุดใหญ่ของทั้งเว็บ (JSON-LD จาก app/layout.js ไฟล์กลาง) ยังมี ${vsSite.map(([w, n]) => `${w} ${n} ครั้ง`).join(" · ")}`);
  // JSON-LD ของหน้าสาขา 3 เอง: ข้อมูลสาขา 3 ครบ และไม่มีข้อมูลพัทยา
  const store = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map((m) => m[1])
    .filter((x) => !x.includes("/#website"))
    .map((x) => { try { return JSON.parse(x); } catch { return null; } })
    .filter(Boolean)
    .flatMap((j) => j["@graph"] || [j])
    .find((n) => n["@type"] === "JewelryStore");
  if (!store) bad("ไม่พบ JSON-LD ร้านของหน้าสาขา 3");
  else {
    const h = store.openingHoursSpecification || {};
    ok(`JSON-LD ของหน้า: ${store.name} · ${store.address?.streetAddress} ${store.address?.postalCode} · ${store.telephone} · ทุกวัน ${h.opens}-${h.closes} · ${store.geo?.latitude},${store.geo?.longitude}`);
    /พัทยา/.test(JSON.stringify(store)) ? bad("JSON-LD ของหน้ามีข้อมูลพัทยา") : ok("JSON-LD ของหน้าไม่มีข้อมูลสาขาพัทยา");
  }

  for (const [label, v] of [
    ["ชื่อร้าน", SEMET.name],
    ["ที่อยู่", SEMET.address],
    ["เวลาเปิด", SEMET.hours],
    ["เบอร์โทร", SEMET.phoneDisplay],
  ]) {
    text.includes(v) ? ok(`${label} ตรง`) : bad(`${label} ไม่พบ: ${v}`);
  }
  for (const [label, href] of [
    ["ปุ่มโทร", SEMET.phoneHref],
    ["ปุ่ม LINE", SEMET.lineUrl],
    ["ปุ่มนำทาง", SEMET.directionsUrl.replace(/&/g, "&amp;")],
  ]) {
    html.includes(`href="${href}"`) ? ok(`${label} ${href.slice(0, 60)}`) : bad(`${label} ไม่พบ`);
  }
  const badLinks = [...html.matchAll(/href="([^"]*)"/g)].map((m) => m[1]).filter((h) => /khai-fak|jamnam|pawn|loan|ไถ่|จำนำ/i.test(h));
  badLinks.length ? bad(`ลิงก์ไปหน้าที่มีคำต้องห้าม: ${badLinks.join(" ")}`) : ok("ไม่มีลิงก์ไปหน้าบริการที่ใช้คำต้องห้าม");
  for (const ph of SEMET_AD_PHRASES) if (text.includes(ph)) adSeen.add(`${ph}@${p.href}`);
  const pendingLeft = (text.match(/\[รอยืนยัน\]/g) || []).length;
  pendingLeft ? bad(`ยังมีกรอบ [รอยืนยัน] ${pendingLeft} จุด (ห้ามขึ้นเว็บ)`) : ok("ไม่มีกรอบ [รอยืนยัน] ค้าง");
}

// หน้านโยบายความเป็นส่วนตัว (ลิงก์จากท้ายเว็บของ 4 หน้า)
{
  const res = await fetch(`${base}/privacy`, { redirect: "manual" });
  const text = res.status === 200 ? visibleText(await res.text()) : "";
  console.log(`\n/privacy  →  ${res.status}`);
  res.status === 200 ? ok("เปิดได้") : bad(`สถานะ ${res.status}`);
  text.includes("[รอยืนยัน]") ? bad("ยังมีกรอบ [รอยืนยัน]") : ok("ไม่มีกรอบ [รอยืนยัน] ค้าง");
  const hits = SEMET_BANNED.filter((w) => text.includes(w));
  hits.length ? bad(`คำต้องห้ามในข้อความ: ${hits.join(", ")}`) : ok("ไม่มีคำต้องห้ามในข้อความ");
}

console.log("\nข้อความที่ต้องตรงกับโฆษณา (อยู่หน้าไหนบ้าง):");
for (const ph of SEMET_AD_PHRASES) {
  const pages = [...adSeen].filter((x) => x.startsWith(ph + "@")).map((x) => x.split("@")[1]);
  pages.length ? ok(`${ph} → ${pages.join(" ")}`) : bad(`${ph} → ไม่พบในหน้าไหนเลย`);
}

// sitemap: ต้องมีทั้ง 4 หน้า (คำสั่งงาน 29 พ.ย.)
{
  const sm = await (await fetch(`${base}/sitemap.xml`)).text();
  const miss = SEMET_PAGES.filter((p) => !sm.includes(`${p.href}</loc>`)).map((p) => p.href);
  console.log("\nsitemap.xml");
  miss.length ? bad(`ไม่มีใน sitemap: ${miss.join(" ")}`) : ok("มีครบทั้ง 4 หน้า");
}

// URL ที่มี / ท้าย (แบบในคำสั่งงาน) — Next.js เด้งไปแบบไม่มี / → ในโฆษณาให้ใช้แบบไม่มี / ท้าย
const slash = await fetch(`${base}${SEMET_PAGES[1].href}/`, { redirect: "manual" });
console.log(`\nแบบมี / ท้าย ${SEMET_PAGES[1].href}/ → ${slash.status} ${slash.headers.get("location") || ""}`);

console.log(fail ? `\nไม่ผ่าน ${fail} ข้อ` : "\nผ่านทุกข้อ");
process.exitCode = fail ? 1 : 0;
