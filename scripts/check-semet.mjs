// ตรวจ 4 หน้าเฮงศิริ สาขา 3 ตามรายการ "ตรวจก่อนส่งงาน" ในคำสั่งงาน (28 พ.ย. 2569)
// ใช้: node scripts/check-semet.mjs [baseUrl]   (ค่าเริ่ม http://localhost:3003 · หลังขึ้นเว็บใช้ https://www.xn--72c5ab1amkp1ctc0co.com)
// เช็ก: สถานะ 200 ไม่เด้ง · คำต้องห้าม (ข้อความที่เห็น และในโค้ดทั้งหน้า) · ข้อความที่ต้องตรงกับโฆษณา · ชื่อ/ที่อยู่/เวลา/เบอร์ตรงกันทุกหน้า
//       title/description มี "เสม็ด ชลบุรี" · canonical · robots · ปุ่มโทร/LINE/นำทาง · ไม่มีลิงก์ไปหน้าบริการที่ใช้คำต้องห้าม · กรอบ [รอยืนยัน] ที่ค้าง
//       8 ธ.ค. 2569 (คำสั่งงาน SEO รอบ 2 ข้อ 5 พี่เลือกแบบ ข): ถ้าตั้ง SEMET_FLAGS.canonical → canonical ต้องชี้หน้านั้น · ไม่อยู่ใน sitemap · หน้านั้นเปิดได้และไม่ noindex
import { SEMET, SEMET_AD_PHRASES, SEMET_BANNED, SEMET_FLAGS, SEMET_PAGES, SEMET_SHARE } from "../data/semetChonburi.js";
import { MELT_BONUS } from "../data/meltBonus.js";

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
  // canonical = หน้าหลักที่ตั้งไว้ (SEMET_FLAGS.canonical) ถ้าไม่ได้ตั้ง = หน้าตัวเอง
  const wantCanonical = SEMET_FLAGS.canonical || p.href;
  canonical.endsWith(wantCanonical)
    ? ok(`canonical ${canonical}`)
    : bad(`canonical ผิด: ${canonical || "ไม่มี"} (ต้องลงท้าย ${wantCanonical})`);
  const robots = meta(html, "name", "robots");
  /noindex/i.test(robots) ? bad(`robots: ${robots}`) : ok(`robots: ${robots || "(ไม่มีแท็ก = index)"}`);
  // meta สำหรับแชร์ (คำสั่งงาน 29 พ.ย.): title/description ตรงกับหน้า · og:url = ที่อยู่หน้าตัวเอง · รูปหน้าร้านสาขา 3 · ชื่อสาขา 3
  // (canonical ชี้หน้าหลักได้ แต่การ์ดแชร์ยังลิงก์หน้าตัวเองเสมอ)
  const ownUrl = `${(canonical.match(/^https?:\/\/[^/]+/) || [""])[0]}${p.href}`;
  const og = (p) => meta(html, "property", p);
  const tw = (n) => meta(html, "name", n);
  for (const [k, got, want] of [
    ["og:title", og("og:title"), title],
    ["twitter:title", tw("twitter:title"), title],
    ["og:description", og("og:description"), desc],
    ["twitter:description", tw("twitter:description"), desc],
    ["og:url", og("og:url"), ownUrl],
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
  // JSON-LD ชุดใหญ่ของทั้งเว็บ (/#website: สาขาพัทยาใต้ เนินพลับหวาน โปรหลอมทอง และชื่อบริการ "ขายฝากทอง · ไถ่ถอนตั๋วจำนำ")
  // 29 พ.ย. 2569 พี่ให้แก้ไฟล์กลาง: 4 หน้านี้ไม่ใส่ชุดนั้นแล้ว (app/@schema/semet-chonburi/) → เจอเมื่อไร = ไม่ผ่าน
  // ตรวจทั้ง HTML รวมข้อมูลที่ Next.js ฝังซ้ำใน self.__next_f.push ไม่ตัดส่วนไหนออก
  html.includes("/#website") ? bad("ยังมี JSON-LD ชุดใหญ่ของทั้งเว็บ (/#website)") : ok("ไม่มี JSON-LD ชุดใหญ่ของทั้งเว็บ");
  const hitsCode = SEMET_BANNED.filter((w) => html.includes(w));
  if (hitsCode.length) {
    const where = [...html.matchAll(new RegExp(`.{0,40}(${hitsCode.join("|")}).{0,20}`, "g"))].slice(0, 2).map((m) => m[0]);
    bad(`คำต้องห้ามในโค้ดของหน้า: ${hitsCode.join(", ")} เช่น ${JSON.stringify(where)}`);
  } else ok("ไม่มีคำต้องห้ามในโค้ดทั้งหน้า");
  // view-source ตามคำสั่งงาน 29 พ.ย.: ทั้งหน้าไม่มี noindex พัทยาใต้ เนินพลับหวาน และตัวเลขโปรหลอมทอง
  // (ตอนสั่งงานโปรคือ 1,500 · 8 ธ.ค. 2569 พี่สั่งเปลี่ยนเป็น 1,000 → ดึงตัวเลขปัจจุบันจาก data/meltBonus.js)
  const VS = ["noindex", "พัทยาใต้", "เนินพลับหวาน", MELT_BONUS];
  const vsHits = VS.map((w) => [w, html.split(w).length - 1]).filter(([, c]) => c);
  vsHits.length
    ? bad(`view-source มี ${vsHits.map(([w, c]) => `${w} ${c} ครั้ง`).join(" · ")}`)
    : ok(`view-source ทั้งหน้า ไม่มี noindex พัทยาใต้ เนินพลับหวาน ${MELT_BONUS}`);
  // JSON-LD ทั้งหน้า: มีร้านเดียวคือสาขา 3 · ค่าตรงคำสั่งงาน · ไม่มีคำว่าพัทยา
  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map((m) => { try { return JSON.parse(m[1]); } catch { bad("มี JSON-LD ที่อ่านไม่ได้"); return null; } })
    .filter(Boolean);
  const nodes = ld.flatMap((j) => j["@graph"] || [j]);
  const shops = nodes.filter((x) => /Store|Business|Organization/.test([].concat(x["@type"]).join(" ")));
  shops.length === 1
    ? ok(`JSON-LD มีร้านเดียว: ${shops[0].name}`)
    : bad(`JSON-LD มีร้าน/องค์กร ${shops.length} ตัว: ${shops.map((x) => x.name).join(" · ")}`);
  const store = shops.find((x) => x["@type"] === "JewelryStore");
  if (!store) bad("ไม่พบ JSON-LD ร้านของหน้าสาขา 3");
  else {
    const h = store.openingHoursSpecification || {};
    for (const [k, got, want] of [
      ["ชื่อร้าน = ชื่อหมุด Google", store.name, SEMET.gbpName],
      ["ชื่อรอง = ชื่อที่หน้าใช้", store.alternateName, SEMET.name],
      ["ที่อยู่", `${store.address?.streetAddress} ${store.address?.postalCode}`, `${SEMET.streetAddress} ${SEMET.postalCode}`],
      ["เบอร์ 092-883-9799", store.telephone, "+66928839799"],
      ["เปิด 10:00", h.opens, "10:00"],
      ["ปิด 22:00", h.closes, "22:00"],
      ["เปิดทุกวัน", (h.dayOfWeek || []).length, 7],
      ["ละติจูด 13.324891", store.geo?.latitude, 13.324891],
      ["ลองจิจูด 100.95701", store.geo?.longitude, 100.95701],
    ]) {
      got === want ? ok(`JSON-LD ${k}`) : bad(`JSON-LD ${k}: ได้ ${JSON.stringify(got)}`);
    }
  }
  /พัทยา/.test(JSON.stringify(ld)) ? bad("JSON-LD มีคำว่าพัทยา") : ok("JSON-LD ทั้งหน้าไม่มีข้อมูลสาขาพัทยา");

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

// sitemap: คำสั่งงาน 29 พ.ย. ให้มีทั้ง 4 หน้า · ตั้งแต่ 8 ธ.ค. 2569 ชี้ canonical ไปหน้าหลัก → ต้องไม่มี 4 หน้านี้ แต่ต้องมีหน้าหลัก
{
  const sm = await (await fetch(`${base}/sitemap.xml`)).text();
  const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/^https?:\/\/[^/]+/, "") || "/");
  const inSitemap = SEMET_PAGES.filter((p) => locs.includes(p.href)).map((p) => p.href);
  console.log("\nsitemap.xml");
  if (SEMET_FLAGS.canonical) {
    inSitemap.length
      ? bad(`ยังมีใน sitemap: ${inSitemap.join(" ")} (ชี้ canonical ไป ${SEMET_FLAGS.canonical} แล้ว ต้องไม่มี)`)
      : ok(`ไม่มี 4 หน้านี้ (ชี้ canonical ไป ${SEMET_FLAGS.canonical})`);
    locs.includes(SEMET_FLAGS.canonical) ? ok(`มีหน้าหลัก ${SEMET_FLAGS.canonical}`) : bad(`ไม่มีหน้าหลัก ${SEMET_FLAGS.canonical}`);
  } else {
    const miss = SEMET_PAGES.filter((p) => !locs.includes(p.href)).map((p) => p.href);
    miss.length ? bad(`ไม่มีใน sitemap: ${miss.join(" ")}`) : ok("มีครบทั้ง 4 หน้า");
  }
}

// หน้าหลักที่ 4 หน้าชี้ canonical ไปหา: ต้องเปิดได้ 200 · canonical ของหน้านั้นชี้ตัวเอง · ไม่ noindex (ไม่อย่างนั้น Google ไม่ใช้ canonical นี้)
if (SEMET_FLAGS.canonical) {
  const res = await fetch(base + SEMET_FLAGS.canonical, { redirect: "manual" });
  const html = res.status === 200 ? await res.text() : "";
  console.log(`\n${SEMET_FLAGS.canonical} (หน้าหลักที่ canonical ชี้ไป)  →  ${res.status}`);
  res.status === 200 ? ok("เปิดได้") : bad(`สถานะ ${res.status}`);
  const c = (html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/) || [])[1] || "";
  c.endsWith(SEMET_FLAGS.canonical) ? ok(`canonical ชี้ตัวเอง ${c}`) : bad(`canonical ของหน้าหลักเป็น ${c || "ไม่มี"}`);
  /noindex/i.test(meta(html, "name", "robots")) ? bad("หน้าหลักเป็น noindex") : ok("หน้าหลักไม่ noindex");
}

// URL ที่มี / ท้าย (แบบในคำสั่งงาน) — Next.js เด้งไปแบบไม่มี / → ในโฆษณาให้ใช้แบบไม่มี / ท้าย
const slash = await fetch(`${base}${SEMET_PAGES[1].href}/`, { redirect: "manual" });
console.log(`\nแบบมี / ท้าย ${SEMET_PAGES[1].href}/ → ${slash.status} ${slash.headers.get("location") || ""}`);

console.log(fail ? `\nไม่ผ่าน ${fail} ข้อ` : "\nผ่านทุกข้อ");
process.exitCode = fail ? 1 : 0;
