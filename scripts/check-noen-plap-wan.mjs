// ตรวจ 4 หน้าโฆษณาเฮงศิริ สาขา 2 ซอยเนินพลับหวาน (/noen-plap-wan) ตามรายการ "ตรวจก่อนส่งงาน" ในคำสั่งงาน 18 ธ.ค. 2569
// ชุดเดียวกับ scripts/check-semet.mjs และ check-pattaya-tai.mjs · ที่เพิ่มสำหรับชุดนี้:
//   - ตารางนับคำต้องห้าม 8 คำ แยกรายหน้า ทั้งข้อความที่เห็นและ HTML ดิบทั้งไฟล์ (ต้องเป็น 0 ทุกช่อง)
//   - นับคำของเนื้อหาแต่ละหน้า (ต้องไม่ต่ำกว่า 300 คำ) · H1 / title / description ไม่ซ้ำกันทั้ง 4 หน้า
//   - ปุ่ม Messenger ในหน้าติดต่อ · ลิงก์ภายในมีแค่ 4 หน้าของชุดนี้ (ไม่มี /privacy และไม่มีลิงก์เข้าเว็บหลัก)
//   - JSON-LD: @id ลงท้าย /noen-plap-wan#business · url = /noen-plap-wan · พิกัดตามคำสั่งงาน · ไม่มีคะแนนรีวิว
//   - robots / canonical / sitemap ตรวจตาม NPW_FLAGS (indexable: true = ต้องไม่มี noindex และต้องอยู่ใน sitemap · false = ต้องเป็น noindex และไม่อยู่ใน sitemap)
// ใช้: node scripts/check-noen-plap-wan.mjs [baseUrl]   (หลังขึ้นเว็บใช้ https://www.xn--72c5ab1amkp1ctc0co.com)
import { MELT_BONUS } from "../data/meltBonus.js";
import { NPW, NPW_AD_PHRASES, NPW_BANNED, NPW_FLAGS, NPW_OTHER_BRANCH, NPW_PAGES, NPW_SHARE } from "../data/noenPlapWanAds.js";

const SITE = "https://www.xn--72c5ab1amkp1ctc0co.com";
const MIN_WORDS = 300;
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
const count = (hay, needle) => hay.split(needle).length - 1;
const segmenter = new Intl.Segmenter("th", { granularity: "word" });
const wordCount = (text) => [...segmenter.segment(text)].filter((x) => x.isWordLike).length;

let fail = 0;
const bad = (msg) => {
  fail++;
  console.log("  ✗ " + msg);
};
const ok = (msg) => console.log("  ✓ " + msg);
const adSeen = new Set();
const PROMO = `บวกเพิ่มบาทละ ${MELT_BONUS}`;
const PROMO_PAGES = [NPW_PAGES[0].href, NPW_PAGES[1].href]; // หน้าหลัก + หน้าทอง
const CONTACT_PAGE = NPW_PAGES[3].href;
const SET_PATHS = NPW_PAGES.map((p) => p.href);
const banTable = []; // [หน้า, {คำ: [ข้อความที่เห็น, HTML ดิบ]}]
const seen = { title: new Map(), h1: new Map(), description: new Map() };
const words = [];

for (const p of NPW_PAGES) {
  const res = await fetch(base + p.href, { redirect: "manual" });
  console.log(`\n${p.href}  →  ${res.status}`);
  if (res.status !== 200) {
    bad(`สถานะ ${res.status} (ต้องเป็น 200 ไม่เด้ง) ${res.headers.get("location") || ""}`);
    continue;
  }
  ok("สถานะ 200 ไม่เด้งไปหน้าอื่น");
  const html = await res.text();
  const text = visibleText(html);
  /http-equiv="refresh"/i.test(html) ? bad("มี meta refresh (หน้าเด้งเอง)") : ok("ไม่มี meta refresh");

  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || "");
  const desc = meta(html, "name", "description");
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => visibleText(m[1]).trim());
  /สาขา 2/.test(title) ? ok(`title: ${title}`) : bad(`title ไม่มี "สาขา 2": ${title}`);
  /สาขา 2/.test(desc) ? ok(`description มี สาขา 2 (${desc.length} ตัวอักษร)`) : bad("description ไม่มี สาขา 2");
  h1s.length === 1 ? ok(`H1 (1 ตัว): ${h1s[0]}`) : bad(`H1 มี ${h1s.length} ตัว`);
  for (const [k, v] of [["title", title], ["h1", h1s[0] || ""], ["description", desc]]) {
    if (seen[k].has(v)) bad(`${k} ซ้ำกับหน้า ${seen[k].get(v)}`);
    else seen[k].set(v, p.href);
  }

  // canonical ชี้หน้าตัวเอง · robots ตาม NPW_FLAGS
  const canonical = (html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/) || [])[1] || "";
  canonical === `${SITE}${p.href}` ? ok(`canonical ชี้หน้าตัวเอง ${canonical}`) : bad(`canonical ผิด: ${canonical || "ไม่มี"}`);
  const robots = meta(html, "name", "robots");
  if (NPW_FLAGS.indexable) /noindex/i.test(robots) ? bad(`robots มี noindex: ${robots}`) : ok(`robots: ${robots || "(ไม่มีแท็ก = เก็บได้)"} ไม่มี noindex`);
  else /noindex/i.test(robots) ? ok(`robots: ${robots} (NPW_FLAGS.indexable = false)`) : bad(`robots ต้องเป็น noindex ตาม NPW_FLAGS: ${robots || "(ไม่มีแท็ก)"}`);

  // meta สำหรับแชร์: ของสาขา 2 ล้วน
  const og = (n) => meta(html, "property", n);
  const tw = (n) => meta(html, "name", n);
  for (const [k, got, want] of [
    ["og:title", og("og:title"), title],
    ["twitter:title", tw("twitter:title"), title],
    ["og:description", og("og:description"), desc],
    ["twitter:description", tw("twitter:description"), desc],
    ["og:url", og("og:url"), canonical],
    ["og:site_name", og("og:site_name"), NPW_SHARE.siteName],
    ["twitter:card", tw("twitter:card"), "summary_large_image"],
  ]) {
    got === want ? ok(`${k} ตรง`) : bad(`${k} = "${got.slice(0, 60)}" (ต้องเป็น "${want.slice(0, 60)}")`);
  }
  for (const [k, got] of [["og:image", og("og:image")], ["twitter:image", tw("twitter:image")]]) {
    got.endsWith(NPW_SHARE.image.url) ? ok(`${k} = รูปหน้าร้านสาขา 2`) : bad(`${k} = ${got || "(ไม่มี)"}`);
  }

  // คำต้องห้าม 8 คำ: นับทั้งข้อความที่เห็น และ HTML ดิบทั้งไฟล์ (รวม alt, meta, JSON-LD, ข้อมูลที่ Next.js ฝังไว้)
  const row = {};
  for (const w of NPW_BANNED) row[w] = [count(text, w), count(html, w)];
  banTable.push([p.href, row]);
  const hits = NPW_BANNED.filter((w) => row[w][0] || row[w][1]);
  if (hits.length) {
    const where = [...html.matchAll(new RegExp(`.{0,40}(${hits.join("|")}).{0,20}`, "g"))].slice(0, 3).map((m) => m[0]);
    bad(`พบคำต้องห้าม: ${hits.map((w) => `${w} (เห็น ${row[w][0]} · HTML ${row[w][1]})`).join(" · ")} เช่น ${JSON.stringify(where)}`);
  } else ok(`คำต้องห้าม ${NPW_BANNED.length} คำ = 0 ทั้งข้อความที่เห็นและ HTML ดิบ`);
  // ข้อมูลสาขาอื่น + JSON-LD ชุดใหญ่ของทั้งเว็บ ห้ามมีที่ใดเลย
  const other = NPW_OTHER_BRANCH.map((w) => [w, count(html, w)]).filter(([, c]) => c);
  other.length
    ? bad(`มีข้อมูลสาขาอื่น/ชุดใหญ่: ${other.map(([w, c]) => `${w} ${c} ครั้ง`).join(" · ")}`)
    : ok(`ไม่มีข้อมูลสาขาอื่น (${NPW_OTHER_BRANCH.join(" ")})`);

  // เนื้อหาจริงของหน้า (ใน <main>) ต้องไม่ต่ำกว่า 300 คำ
  const main = (html.match(/<main[^>]*>([\s\S]*?)<\/main>/) || [])[1] || "";
  const n = wordCount(visibleText(main));
  words.push([p.href, n]);
  n >= MIN_WORDS ? ok(`เนื้อหา ${n} คำ (ขั้นต่ำ ${MIN_WORDS})`) : bad(`เนื้อหา ${n} คำ น้อยกว่า ${MIN_WORDS}`);

  // โปรหลอมทอง: หน้าหลัก + หน้าทองต้องมี · หน้านาฬิกา + หน้าติดต่อต้องไม่มี
  const hasPromo = text.includes(PROMO);
  if (PROMO_PAGES.includes(p.href)) hasPromo ? ok(`มีโปร "${PROMO}"`) : bad(`ไม่มีโปร "${PROMO}"`);
  else !html.includes(MELT_BONUS) ? ok("ไม่มีโปรหลอมทอง (หน้านี้ไม่ใส่)") : bad(`มีตัวเลขโปร ${MELT_BONUS} ในหน้าที่ไม่ควรมี`);

  // JSON-LD ทั้งหน้า: ร้านเดียวคือสาขา 2 ค่าตามคำสั่งงาน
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
  const nodes = ld.flatMap((j) => j["@graph"] || [j]);
  const shops = nodes.filter((x) => /Store|Business|Organization/.test([].concat(x["@type"]).join(" ")));
  shops.length === 1 ? ok(`JSON-LD มีร้านเดียว: ${shops[0].name}`) : bad(`JSON-LD มีร้าน/องค์กร ${shops.length} ตัว: ${shops.map((x) => x.name).join(" · ")}`);
  const store = shops[0];
  if (!store) bad("ไม่พบ JSON-LD ร้านของสาขา 2");
  else {
    const spec = [].concat(store.openingHoursSpecification || []);
    const h = spec[0] || {};
    for (const [k, got, want] of [
      ["ชนิด (JewelryStore = ชนิดย่อยของ LocalBusiness)", store["@type"], "JewelryStore"],
      ["ชื่อร้าน", store.name, NPW.gbpName],
      ["@id ลงท้าย #business", store["@id"], `${SITE}/noen-plap-wan#business`],
      ["url = /noen-plap-wan", store.url, `${SITE}/noen-plap-wan`],
      ["ที่อยู่", `${store.address?.streetAddress} ${store.address?.addressLocality} ${store.address?.addressRegion} ${store.address?.postalCode}`, `${NPW.streetAddress} ${NPW.locality} ${NPW.region} ${NPW.postalCode}`],
      ["เบอร์ 092-883-9799", store.telephone, "+66928839799"],
      ["เปิดทุกวัน 10:00–20:00", `${spec.length}ช่วง ${(h.dayOfWeek || []).length}วัน ${h.opens}-${h.closes}`, "1ช่วง 7วัน 10:00-20:00"],
      ["ละติจูด 12.9316976", store.geo?.latitude, 12.9316976],
      ["ลองจิจูด 100.9065338", store.geo?.longitude, 100.9065338],
    ]) {
      got === want ? ok(`JSON-LD ${k}`) : bad(`JSON-LD ${k}: ได้ ${JSON.stringify(got)}`);
    }
  }
  /aggregateRating|ratingValue|reviewCount|"review"/.test(ld.map((j) => JSON.stringify(j)).join(" "))
    ? bad("JSON-LD มีคะแนนรีวิว (คำสั่งงานห้ามใส่ตัวเลขตายตัว)")
    : ok("JSON-LD ไม่มีคะแนนรีวิว");

  // ชื่อ ที่อยู่ เวลา เบอร์ ตรงกันทุกหน้า
  for (const [label, v] of [
    ["ชื่อร้าน", NPW.name],
    ["ที่อยู่", NPW.address],
    ["เวลาเปิด", NPW.hours],
    ["เบอร์โทร", NPW.phoneDisplay],
  ]) {
    text.includes(v) ? ok(`${label} ตรง`) : bad(`${label} ไม่พบ: ${v}`);
  }
  // ปุ่ม: โทร / LINE / นำทาง ทุกหน้า · Messenger ในหน้าติดต่อ · LINE ต้องเป็นปุ่มในหน้า (ลิงก์ <a> ตรงไป LINE)
  const buttons = [
    ["ปุ่มโทร", NPW.phoneHref],
    ["ปุ่ม LINE", NPW.lineUrl],
    ["ปุ่มนำทาง", NPW.directionsUrl.replace(/&/g, "&amp;")],
  ];
  if (p.href === CONTACT_PAGE) buttons.push(["ปุ่ม Messenger", NPW.messengerUrl]);
  for (const [label, href] of buttons) {
    const n2 = count(html, `href="${href}"`);
    n2 ? ok(`${label} ${href} (${n2} จุด)`) : bad(`${label} ไม่พบ`);
  }
  const badLinks = [...html.matchAll(/href="([^"]*)"/g)].map((m) => m[1]).filter((h) => /khai-fak|jamnam|pawn|loan|ไถ่|จำนำ/i.test(h));
  badLinks.length ? bad(`ลิงก์ไปหน้าที่มีคำต้องห้าม: ${badLinks.join(" ")}`) : ok("ไม่มีลิงก์ไปหน้าบริการที่ใช้คำต้องห้าม");
  // ลิงก์ภายในเว็บ (<a>): ต้องเป็น 4 หน้าของชุดนี้เท่านั้น · ลิงก์ออกนอกเว็บ: โทร LINE Messenger Google Maps เท่านั้น
  const anchors = [...html.matchAll(/<a\b[^>]*href="([^"]*)"/g)].map((m) => decode(m[1]));
  const internal = anchors.filter((h) => h.startsWith("/"));
  const outside = [...new Set(internal.filter((h) => !SET_PATHS.includes(h.replace(/[#?].*$/, ""))))];
  outside.length ? bad(`ลิงก์ไปหน้าอื่นของเว็บ: ${outside.join(" ")}`) : ok(`ลิงก์ภายในมีแค่ 4 หน้าของชุดนี้ (${new Set(internal).size} ปลายทาง)`);
  const allowed = [NPW.phoneHref, NPW.lineUrl, NPW.messengerUrl, NPW.directionsUrl, NPW.mapsUrl];
  const external = [...new Set(anchors.filter((h) => !h.startsWith("/") && !h.startsWith("#") && !allowed.includes(h)))];
  external.length ? bad(`ลิงก์ออกนอกเว็บที่ไม่อยู่ในรายการ: ${external.join(" ")}`) : ok("ลิงก์ออกนอกเว็บมีแค่ โทร / LINE / Messenger / Google Maps");
  for (const ph of NPW_AD_PHRASES) if (text.includes(ph)) adSeen.add(`${ph}@${p.href}`);
  const pendingLeft = (text.match(/\[รอยืนยัน\]/g) || []).length;
  pendingLeft ? bad(`ยังมีกรอบ [รอยืนยัน] ${pendingLeft} จุด (ห้ามขึ้นเว็บ)`) : ok("ไม่มีกรอบ [รอยืนยัน] ค้าง");
}

console.log("\nข้อความที่ต้องมีบนหน้า (อยู่หน้าไหนบ้าง):");
for (const ph of NPW_AD_PHRASES) {
  const pages = [...adSeen].filter((x) => x.startsWith(ph + "@")).map((x) => x.split("@")[1]);
  pages.length ? ok(`${ph} → ${pages.join(" ")}`) : bad(`${ph} → ไม่พบในหน้าไหนเลย`);
}

// sitemap ตาม NPW_FLAGS
{
  const sm = await (await fetch(`${base}/sitemap.xml`)).text();
  // เทียบทั้ง URL (/branch/noen-plap-wan กับ /reviews/noen-plap-wan ของเว็บหลักลงท้ายเหมือนกัน)
  const locs = [...sm.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map((m) => m[1]);
  const inMap = NPW_PAGES.filter((p) => locs.includes(p.href)).map((p) => p.href);
  console.log("\nsitemap.xml");
  if (NPW_FLAGS.indexable) inMap.length === NPW_PAGES.length ? ok("4 หน้าอยู่ใน sitemap ครบ") : bad(`อยู่ใน sitemap ${inMap.length}/4 หน้า`);
  else inMap.length ? bad(`ไม่ควรอยู่ใน sitemap (NPW_FLAGS.indexable = false): ${inMap.join(" ")}`) : ok("ไม่มีหน้าสาขา 2 ชุดนี้ใน sitemap (NPW_FLAGS.indexable = false)");
}

const slash = await fetch(`${base}${NPW_PAGES[1].href}/`, { redirect: "manual" });
console.log(`\nแบบมี / ท้าย ${NPW_PAGES[1].href}/ → ${slash.status} ${slash.headers.get("location") || ""} (ที่อยู่ในโฆษณาต้องไม่มี / ท้าย)`);

console.log("\nจำนวนคำของเนื้อหาแต่ละหน้า:");
for (const [href, n] of words) console.log(`  ${href.padEnd(26)} ${n} คำ`);

console.log("\nตารางคำต้องห้าม (ข้อความที่เห็น / HTML ดิบ):");
console.log("  " + "หน้า".padEnd(26) + NPW_BANNED.map((w) => w.padEnd(12)).join(""));
for (const [href, row] of banTable) console.log("  " + href.padEnd(26) + NPW_BANNED.map((w) => `${row[w][0]} / ${row[w][1]}`.padEnd(12)).join(""));

console.log(fail ? `\nไม่ผ่าน ${fail} ข้อ` : "\nผ่านทุกข้อ");
process.exitCode = fail ? 1 : 0;
