/* 4 หน้าโฆษณาหลอมทองพัทยา สาขาพัทยาใต้ (/pattaya-tai · /gold · /watches · /contact) ไม่ใส่ JSON-LD ชุดใหญ่ของทั้งเว็บ (app/@schema/default.js)
   ชุดนั้นมีสาขาอื่น และชื่อบริการ "ขายฝากทอง · ไถ่ถอนตั๋วจำนำ" (คำต้องห้ามของโฆษณา) → หน้าเหล่านี้มีแค่ JSON-LD ของสาขาพัทยาใต้ที่หน้าใส่เอง
   (components/semet/parts.js → pageJsonLd) · หน้าใหม่ใต้ /pattaya-tai ต้องเพิ่มไฟล์แบบนี้ในโฟลเดอร์ชื่อเดียวกัน */
export default function NoSiteSchema() {
  return null;
}
