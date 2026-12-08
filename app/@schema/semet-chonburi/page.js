/* 4 หน้าเฮงศิริ สาขา 3 (/semet-chonburi · /gold · /watches · /contact) ไม่ใส่ JSON-LD ชุดใหญ่ของทั้งเว็บ (app/@schema/default.js)
   ชุดนั้นมีสาขาพัทยาใต้ เนินพลับหวาน และโปรหลอมทอง → คำสั่งงานพี่ 29 พ.ย. 2569: หน้าเหล่านี้ต้องมีข้อมูลสาขา 3 ล้วน
   JSON-LD ของหน้าเหล่านี้มีแค่ชุดที่หน้าใส่เอง (components/semet/parts.js → pageJsonLd)
   หน้าใหม่ใต้ /semet-chonburi ต้องเพิ่มไฟล์แบบนี้ในโฟลเดอร์ชื่อเดียวกัน ไม่งั้นจะได้ชุดใหญ่ของทั้งเว็บ */
export default function NoSiteSchema() {
  return null;
}
