/* ============================================
   หน้าสาขาภาษาอังกฤษ /en/branch/<slug> คู่ภาษากับหน้าสาขาไทย /branch/<branch>
   (คำสั่งงาน SEO รอบ 2 ข้อ 4 · พี่เลือก "สร้างหน้าสาขา 3 หน้า" 8 ธ.ค. 2569)
   ============================================
   ⚠️ ข้อเท็จจริงทั้งหมดแปลจากหน้าสาขาไทย (app/branch/[slug]/page.js) และ data/branches.js ห้ามเพิ่มสิ่งที่ร้านไม่ได้ยืนยัน
   ที่อยู่ เวลาเปิด แผนที่ และระยะทาง ดึงจาก data/branches.js (ไม่พิมพ์ซ้ำที่นี่) → แก้ข้อมูลสาขาที่ไฟล์นั้นที่เดียว
   ไม่ใส่ในหน้าอังกฤษ: นาฬิกา (6 พ.ย. 2569 เว็บนาฬิกาของร้านเป็นหลักเรื่องนาฬิกา) · ขายฝาก/ไถ่ตั๋ว
   · โปรหลอมทองบวกเพิ่ม (หน้าอังกฤษทุกหน้าไม่มีโปรนี้)
   hreflang ทั้งสองฝั่ง: EN_FOR_TH ใน data/enPages.js อ่านรายการนี้ · sitemap ใน app/sitemap.js
   landmarks: [ชื่อไทยตรงกับ nearby ใน data/branches.js ทุกตัวอักษร, ชื่ออังกฤษ] → ระยะเส้นตรงดึงจาก data/branches.js
     (เลือกเฉพาะที่ชื่ออังกฤษแน่ใจ · ชื่อไทยไม่ตรง = build ไม่ผ่าน ตั้งใจให้รู้ทันที)
   fromAreas: ชื่อย่านไทยตรงกับ fromAreas.items[].area → ระยะขับรถดึงจาก data/branches.js
*/

// วันที่แก้เนื้อหาหน้าสาขาภาษาอังกฤษครั้งล่าสุด (โชว์บนหน้า + dateModified + lastmod ใน sitemap)
export const EN_BRANCH_UPDATED = "2026-12-08";

export const EN_BRANCH_PAGES = [
  {
    slug: "south-pattaya",
    branch: "pattaya-tai",
    title: "Gold Shop in South Pattaya, near Jomtien | Hengsiri",
    descriptionLead: "Hengsiri South Pattaya Branch on South Pattaya Road, near Jomtien and Pratumnak.",
    h1: "Hengsiri South Pattaya Branch: Sell and Melt Gold near Jomtien",
    badge: "South Pattaya Road",
    keywords: [
      "gold shop South Pattaya",
      "sell gold South Pattaya",
      "gold buyer near Jomtien",
      "gold melting Pattaya",
      "gold shop Thepprasit Road",
    ],
    // ย่านที่ใกล้สาขานี้ ตรงกับหน้า /en/areas (ตารางระยะทางอยู่หน้านั้น ไม่ทำซ้ำที่นี่)
    intro: [
      "The South Pattaya Branch is the closest of our shops to **Jomtien, Pratumnak, Walking Street and Thepprasit Road**. Show the Thai address to your taxi or motorbike driver, or tap Get directions to open Google Maps.",
    ],
    landmarks: [
      ["บิ๊กซี เพลส พัทยาใต้", "Big C Place South Pattaya"],
      ["โรงพยาบาลจอมเทียน", "Jomtien Hospital"],
      ["ตลาดเทพประสิทธิ์", "Thepprasit Market"],
      ["เอาท์เล็ทมอลล์ พัทยา", "Outlet Mall Pattaya"],
      ["โรงพยาบาลเมืองพัทยา", "Pattaya City Hospital"],
      ["โลตัส พัทยาใต้", "Lotus's South Pattaya"],
      ["เซ็นทรัล พัทยา", "Central Pattaya"],
      ["วัดพระใหญ่ เขาพระตำหนัก", "Big Buddha Hill (Wat Phra Yai)"],
    ],
  },
  {
    slug: "noen-plap-wan",
    branch: "noen-plap-wan",
    title: "Gold Shop in Noen Plap Wan, North Pattaya | Hengsiri",
    descriptionLead: "Hengsiri Noen Plap Wan Branch, closest to North Pattaya, Terminal 21 and Naklua.",
    h1: "Hengsiri Noen Plap Wan Branch: Sell and Melt Gold near North Pattaya",
    badge: "Soi Noen Plap Wan",
    keywords: [
      "gold shop North Pattaya",
      "gold shop Noen Plap Wan",
      "sell gold near Terminal 21 Pattaya",
      "gold buyer Naklua",
      "gold melting Pattaya",
    ],
    // แปลจาก intro ของสาขาใน data/branches.js + ย่านที่ใกล้ตามหน้า /en/areas
    intro: [
      "The Noen Plap Wan Branch is the closest of our shops to **North Pattaya, Terminal 21, the bus station area, Naklua and Wongamat**. If you stay on this side of the city, you can sell or melt gold here without going over to South Pattaya.",
    ],
    landmarks: [
      ["เนินพลับหวานพลาซ่า", "Noen Plap Wan Plaza"],
      ["ตลาดสดเจ้าสัว", "Chao Sua Fresh Market"],
      ["บิ๊กซี เพลส พัทยากลาง", "Big C Place Central Pattaya"],
      ["โรงพยาบาลกรุงเทพพัทยา", "Bangkok Hospital Pattaya"],
    ],
  },
  {
    slug: "chonburi",
    branch: "chonburi",
    title: "Gold Shop in Chonburi City, Samet | Hengsiri",
    descriptionLead: "Hengsiri Chonburi Branch at Khiri Intersection, Samet, in Chonburi city.",
    h1: "Hengsiri Chonburi Branch: Sell and Melt Gold in Samet, Chonburi City",
    badge: "Khiri Intersection, Samet",
    keywords: [
      "gold shop Chonburi",
      "sell gold Chonburi",
      "gold buyer Bang Saen",
      "gold melting Chonburi",
      "gold shop Samet Chonburi",
    ],
    // แปลจาก intro ของสาขาใน data/branches.js (ข้อความที่สองใส่ระยะจากข้อมูลในหน้า)
    intro: [
      "The Chonburi Branch is our third shop and the first outside Pattaya. If you live in **Chonburi city, Samet, Ang Sila or Bang Saen**, you can sell or melt gold here without driving to Pattaya. Every service is the same as at our two Pattaya shops.",
    ],
    landmarks: [
      ["ตลาดนัดเสม็ด", "Samet market"],
      ["แม็คโคร ชลบุรี", "Makro Chonburi"],
      ["บิ๊กซี ชลบุรี แยกคีรี", "Big C Chonburi (Khiri Intersection)"],
      ["วัดเสม็ด ชลบุรี", "Wat Samet"],
      ["ไปรษณีย์จังหวัดชลบุรี", "Chonburi Provincial Post Office"],
      ["เซ็นทรัล ชลบุรี", "Central Chonburi"],
    ],
    // ขั้นตอนและรายการรับซื้อ แปลจาก steps / buys ของสาขาใน data/branches.js (ตามคำอธิบายหมุด Google ของสาขา)
    // ไม่ใส่ "นาฬิกามือสองทุกรุ่น" (หน้าอังกฤษไม่เขียนเรื่องนาฬิกาเพิ่ม)
    steps: [
      "Bring your gold or the items you want to sell to the shop.",
      "We test the purity for free on the XRF machine in front of you. Results in a few minutes.",
      "We tell you the price based on the grade and the actual weight.",
      "If you agree, you are paid in cash on the spot, or by bank transfer if you prefer.",
    ],
    buys: [
      "Thai gold jewelry, gold bars, old and damaged gold",
      "9K, 14K, 18K, 22K and 24K gold",
      "Gold coins and gold amulet cases",
      "Diamonds, gemstones, platinum and pink gold",
      "Sterling silver and silverware",
      "Designer bags and branded goods",
    ],
    // ย่านรอบเมืองชลบุรี: ชื่อไทยตรงกับ fromAreas.items[].area ใน data/branches.js (ระยะและวันที่วัดดึงจากไฟล์นั้น)
    fromAreas: {
      บางแสน: { area: "Bang Saen", from: "Burapha University" },
      หนองมน: { area: "Nong Mon", from: "Nong Mon Market" },
      บ้านสวน: { area: "Ban Suan", from: "the Ban Suan City Municipality office" },
      บางพระ: { area: "Bang Phra", from: "Bang Phra Market" },
    },
  },
];

// ชื่อถนนในเส้นทาง (fromAreas.items[].via ใน data/branches.js) → ภาษาอังกฤษ
export const VIA_EN = {
  "ถนนสุขุมวิท (ทางหลวงหมายเลข 3)": "Sukhumvit Road (Highway 3)",
  "ถนนพระยาสัจจา และถนนพระยาสัจจา-คีรี": "Phraya Satcha Road and Phraya Satcha-Khiri Road",
};

export function getEnBranchPage(slug) {
  return EN_BRANCH_PAGES.find((p) => p.slug === slug);
}

// ที่อยู่หน้าอังกฤษของสาขา (ใช้ลิงก์จากหน้า /en และ /en/areas) · ไม่มีหน้าอังกฤษ = null
export function enBranchPath(branchSlug) {
  const p = EN_BRANCH_PAGES.find((x) => x.branch === branchSlug);
  return p ? `/en/branch/${p.slug}` : null;
}
