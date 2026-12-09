// ตรวจ 4 หน้าโฆษณาหลอมทองพัทยา สาขาพัทยาใต้ (/pattaya-tai) ก่อนส่งงาน — ชุดเดียวกับ scripts/check-semet.mjs ของสาขา 3
// ต่างจากสาขา 3 ตามที่พี่เลือก 29 พ.ย. 2569: ต้องเป็น noindex และไม่อยู่ใน sitemap · โปรหลอมทองต้องมีในหน้าแรกกับหน้าทองเท่านั้น
// ใช้: node scripts/check-pattaya-tai.mjs [baseUrl]   (หลังขึ้นเว็บใช้ https://www.xn--72c5ab1amkp1ctc0co.com)
import { MELT_BONUS } from "../data/meltBonus.js";
import { TAI, TAI_AD_PHRASES, TAI_BANNED, TAI_OTHER_BRANCH, TAI_PAGES, TAI_SHARE } from "../data/pattayaTaiAds.js";

const base = (process.argv[2] || "http://localhost:3002").replace(/\/$/, "");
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
const PROMO = `บวกเพิ่มบาทละ ${MELT_BONUS}`;
const PROMO_PAGES = [TAI_PAGES[0].href, TAI_PAGES[1].href]; // หน้าแรก + หน้าทอง

for (const p of TAI_PAGES) {
  const res = await fetch(base + p.href, { redirect: "manual" });
  console.log(`\n${p.href}  →  ${res.status}`);
  if (res.status !== 200) {
    bad(`สถานะ ${res.status} (ต้องเป็น 200 ไม่เด้ง) ${res.headers.get("location") || ""}`);
    continue;
  }
  const html = await res.text();
  const text = visibleText(html);

  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || "");
  const desc = meta(html, "name", "description");
  /พัทยาใต้/.test(title) ? ok(`title: ${title}`) : bad(`title ไม่มี "พัทยาใต้": ${title}`);
  /พัทยาใต้/.test(desc) ? ok(`description มีพัทยาใต้ (${desc.length} ตัวอักษร)`) : bad("description ไม่มี พัทยาใต้");
  const canonical = (html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/) || [])[1] || "";
  canonical.endsWith(p.href) ? ok(`canonical ${canonical}`) : bad(`canonical ผิด: ${canonical || "ไม่มี"}`);
  // พี่เลือก 29 พ.ย.: ไม่ให้ Google เก็บ → ต้องมี noindex
  const robots = meta(html, "name", "robots");
  /noindex/i.test(robots) ? ok(`robots: ${robots} (ไม่ให้ Google เก็บ ตามที่พี่เลือก)`) : bad(`robots ต้องเป็น noindex: ${robots || "(ไม่มีแท็ก)"}`);

  // meta สำหรับแชร์: ของสาขาพัทยาใต้ล้วน
  const og = (n) => meta(html, "property", n);
  const tw = (n) => meta(html, "name", n);
  for (const [k, got, want] of [
    ["og:title", og("og:title"), title],
    ["twitter:title", tw("twitter:title"), title],
    ["og:description", og("og:description"), desc],
    ["twitter:description", tw("twitter:description"), desc],
    ["og:url", og("og:url"), canonical],
    ["og:site_name", og("og:site_name"), TAI_SHARE.siteName],
    ["twitter:card", tw("twitter:card"), "summary_large_image"],
  ]) {
    got === want ? ok(`${k} ตรง`) : bad(`${k} = "${got.slice(0, 60)}" (ต้องเป็น "${want.slice(0, 60)}")`);
  }
  for (const [k, got] of [["og:image", og("og:image")], ["twitter:image", tw("twitter:image")]]) {
    got.endsWith(TAI_SHARE.image.url) ? ok(`${k} = รูปหน้าร้านพัทยาใต้`) : bad(`${k} = ${got || "(ไม่มี)"}`);
  }

  // คำต้องห้ามของโฆษณา: ข้อความที่เห็น + ทั้งหน้า (รวมข้อมูลซ่อนของ Next.js)
  const hitsText = TAI_BANNED.filter((w) => text.includes(w));
  hitsText.length ? bad(`คำต้องห้ามในข้อความที่เห็น: ${hitsText.join(", ")}`) : ok("ไม่มีคำต้องห้ามในข้อความที่เห็น");
  const hitsCode = TAI_BANNED.filter((w) => html.includes(w));
  if (hitsCode.length) {
    const where = [...html.matchAll(new RegExp(`.{0,40}(${hitsCode.join("|")}).{0,20}`, "g"))].slice(0, 2).map((m) => m[0]);
    bad(`คำต้องห้ามในโค้ดของหน้า: ${hitsCode.join(", ")} เช่น ${JSON.stringify(where)}`);
  } else ok("ไม่มีคำต้องห้ามในโค้ดทั้งหน้า");
  // ข้อมูลสาขาอื่น + JSON-LD ชุดใหญ่ของทั้งเว็บ ห้ามมีที่ใดเลย
  const other = TAI_OTHER_BRANCH.map((w) => [w, html.split(w).length - 1]).filter(([, c]) => c);
  other.length
    ? bad(`มีข้อมูลสาขาอื่น/ชุดใหญ่: ${other.map(([w, c]) => `${w} ${c} ครั้ง`).join(" · ")}`)
    : ok(`ไม่มีข้อมูลสาขาอื่น (${TAI_OTHER_BRANCH.join(" ")})`);

  // โปรหลอมทอง: หน้าแรก + หน้าทองต้องมี · หน้านาฬิกา + หน้าติดต่อต้องไม่มี
  const hasPromo = text.includes(PROMO);
  if (PROMO_PAGES.includes(p.href)) hasPromo ? ok(`มีโปร "${PROMO}"`) : bad(`ไม่มีโปร "${PROMO}"`);
  else !html.includes(MELT_BONUS) ? ok("ไม่มีโปร (หน้านี้ไม่ใส่ตามที่พี่เลือก)") : bad(`มีตัวเลขโปร ${MELT_BONUS} ในหน้าที่ไม่ควรมี`);

  // JSON-LD ทั้งหน้า: ร้านเดียวคือสาขาพัทยาใต้ ค่าตรงกับ Google Maps / เว็บหลัก
  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map((m) => {
      try {
        return JSON.parse(m[1]);
      } catch {
        bad("มี JSON-LD ที่อ่านไม่ได้");
        return null;
      }
    })
    .filter(Boolean);
  const shops = ld.flatMap((j) => j["@graph"] || [j]).filter((x) => /Store|Business|Organization/.test([].concat(x["@type"]).join(" ")));
  shops.length === 1 ? ok(`JSON-LD มีร้านเดียว: ${shops[0].name}`) : bad(`JSON-LD มีร้าน/องค์กร ${shops.length} ตัว: ${shops.map((x) => x.name).join(" · ")}`);
  const store = shops.find((x) => x["@type"] === "JewelryStore");
  if (!store) bad("ไม่พบ JSON-LD ร้านของสาขาพัทยาใต้");
  else {
    const spec = [].concat(store.openingHoursSpecification || []);
    const wk = spec.find((h) => (h.dayOfWeek || []).includes("Monday")) || {};
    const we = spec.find((h) => (h.dayOfWeek || []).includes("Sunday")) || {};
    for (const [k, got, want] of [
      ["ชื่อร้าน = ชื่อหมุด Google", store.name, TAI.gbpName],
      ["ชื่อรอง = ชื่อที่หน้าใช้", store.alternateName, TAI.name],
      ["@id", store["@id"], `https://www.xn--72c5ab1amkp1ctc0co.com${TAI.schemaId}`],
      ["ที่อยู่", `${store.address?.streetAddress} ${store.address?.postalCode}`, `${TAI.streetAddress} ${TAI.postalCode}`],
      ["เบอร์ 092-883-9799", store.telephone, "+66928839799"],
      ["จ.–ศ. 10:00–20:00", `${(wk.dayOfWeek || []).length}วัน ${wk.opens}-${wk.closes}`, "5วัน 10:00-20:00"],
      ["ส.–อา. 10:00–19:00", `${(we.dayOfWeek || []).length}วัน ${we.opens}-${we.closes}`, "2วัน 10:00-19:00"],
      ["ละติจูด", store.geo?.latitude, TAI.lat],
      ["ลองจิจูด", store.geo?.longitude, TAI.lng],
    ]) {
      got === want ? ok(`JSON-LD ${k}`) : bad(`JSON-LD ${k}: ได้ ${JSON.stringify(got)}`);
    }
  }

  // ชื่อ ที่อยู่ เวลา เบอร์ ตรงกันทุกหน้า
  for (const [label, v] of [
    ["ชื่อร้าน", TAI.name],
    ["ที่อยู่", TAI.address],
    ["เวลาเปิด", TAI.hours],
    ["เบอร์โทร", TAI.phoneDisplay],
  ]) {
    text.includes(v) ? ok(`${label} ตรง`) : bad(`${label} ไม่พบ: ${v}`);
  }
  for (const [label, href] of [
    ["ปุ่มโทร", TAI.phoneHref],
    ["ปุ่ม LINE", TAI.lineUrl],
    ["ปุ่มนำทาง", TAI.directionsUrl.replace(/&/g, "&amp;")],
  ]) {
    html.includes(`href="${href}"`) ? ok(`${label} ${href.slice(0, 60)}`) : bad(`${label} ไม่พบ`);
  }
  const badLinks = [...html.matchAll(/href="([^"]*)"/g)].map((m) => m[1]).filter((h) => /khai-fak|jamnam|pawn|loan|ไถ่|จำนำ/i.test(h));
  badLinks.length ? bad(`ลิงก์ไปหน้าที่มีคำต้องห้าม: ${badLinks.join(" ")}`) : ok("ไม่มีลิงก์ไปหน้าบริการที่ใช้คำต้องห้าม");
  // ลิงก์ภายในเว็บ: ต้องเป็นหน้าพัทยาใต้หรือ /privacy เท่านั้น (ไม่ลิงก์เข้าเว็บหลัก)
  const internal = [...html.matchAll(/<a[^>]*href="(\/[^"#?]*)"/g)].map((m) => m[1]).filter((h) => !h.startsWith("/_next"));
  const outside = [...new Set(internal.filter((h) => !h.startsWith("/pattaya-tai") && h !== "/privacy"))];
  outside.length ? bad(`ลิงก์ออกไปหน้าอื่นของเว็บ: ${outside.join(" ")}`) : ok("ลิงก์ภายในมีแค่หน้าพัทยาใต้กับ /privacy");
  for (const ph of TAI_AD_PHRASES) if (text.includes(ph)) adSeen.add(`${ph}@${p.href}`);
  const pendingLeft = (text.match(/\[รอยืนยัน\]/g) || []).length;
  pendingLeft ? bad(`ยังมีกรอบ [รอยืนยัน] ${pendingLeft} จุด (ห้ามขึ้นเว็บ)`) : ok("ไม่มีกรอบ [รอยืนยัน] ค้าง");
}

// หน้านโยบายความเป็นส่วนตัว (ลิงก์จากท้ายเว็บ)
{
  const res = await fetch(`${base}/privacy`, { redirect: "manual" });
  const html = res.status === 200 ? await res.text() : "";
  const text = visibleText(html);
  console.log(`\n/privacy  →  ${res.status}`);
  res.status === 200 ? ok("เปิดได้") : bad(`สถานะ ${res.status}`);
  const hits = TAI_BANNED.filter((w) => text.includes(w));
  hits.length ? bad(`คำต้องห้ามในข้อความ: ${hits.join(", ")}`) : ok("ไม่มีคำต้องห้ามในข้อความ");
  html.includes('href="/pattaya-tai"') ? ok("มีลิงก์กลับหน้าพัทยาใต้") : bad("ไม่มีลิงก์กลับหน้าพัทยาใต้");
}

console.log("\nข้อความที่ต้องมีบนหน้า (อยู่หน้าไหนบ้าง):");
for (const ph of TAI_AD_PHRASES) {
  const pages = [...adSeen].filter((x) => x.startsWith(ph + "@")).map((x) => x.split("@")[1]);
  pages.length ? ok(`${ph} → ${pages.join(" ")}`) : bad(`${ph} → ไม่พบในหน้าไหนเลย`);
}

// sitemap: ต้องไม่มีหน้าพัทยาใต้ (ไม่ให้ Google เก็บ)
{
  const sm = await (await fetch(`${base}/sitemap.xml`)).text();
  // เทียบทั้ง URL (/branch/pattaya-tai กับ /reviews/pattaya-tai ของเว็บหลักลงท้ายด้วย /pattaya-tai เหมือนกัน)
  const locs = [...sm.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map((m) => m[1]);
  const inMap = TAI_PAGES.filter((p) => locs.includes(p.href)).map((p) => p.href);
  console.log("\nsitemap.xml");
  inMap.length ? bad(`ไม่ควรอยู่ใน sitemap: ${inMap.join(" ")}`) : ok("ไม่มีหน้าพัทยาใต้ใน sitemap (ตามที่พี่เลือก)");
}

const slash = await fetch(`${base}${TAI_PAGES[1].href}/`, { redirect: "manual" });
console.log(`\nแบบมี / ท้าย ${TAI_PAGES[1].href}/ → ${slash.status} ${slash.headers.get("location") || ""}`);

console.log(fail ? `\nไม่ผ่าน ${fail} ข้อ` : "\nผ่านทุกข้อ");
process.exitCode = fail ? 1 : 0;
