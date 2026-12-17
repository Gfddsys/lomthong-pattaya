/* ============================================
   รอบที่แก้เว็บ → ปุ่มลัดในหลังบ้าน /admin/clicks หัวข้อ "เทียบก่อน/หลังวันที่แก้"
   ============================================
   - date = วันที่ขึ้นเว็บ (เวลาไทย) · label = ชื่อสั้นบนปุ่ม · title = แก้อะไร
   - pages = หน้าที่แก้ (ใส่เฉพาะที่รู้แน่ · ลงท้าย * = ทุกหน้าที่ขึ้นต้นแบบนั้น · ไม่ใส่ = แก้หลายหน้าทั่วเว็บ)
     หลังบ้านจะติดดาวหน้าที่แก้ และเทียบกับหน้าที่ไม่ได้แก้ให้
   - เพิ่มรายการใหม่ไว้บนสุดทุกครั้งที่ขึ้นเว็บ · ไม่ใส่หน้าใหม่ (ช่วงก่อนไม่มียอด เทียบไม่ได้)
   - วันเดียวกันขึ้นหลายรอบ ให้รวมเป็นรายการเดียว (ปุ่มลัดใช้วันที่เป็นตัวระบุ)
   - ตัวนับเริ่มนับครบวัน 30 ต.ค. 2569 จึงเริ่มรายการหลังจากนั้น
   ============================================ */

export const CHANGE_LOG = [
  {
    date: "2026-12-17",
    label: "บทความทอง 1 สลึง + เอกสารขายทอง",
    title:
      "บทความทอง 1 สลึง กี่กรัม: เพิ่มตารางแปลงกรัมเป็นสลึง (เช่น 3.8 กรัม 7.5 กรัม กี่สลึง) · เคสจริงจากตาชั่งร้าน 1.93 กรัม และคลิปหลอมทอง 29.90 กรัม · รูปปกเป็นตาชั่งจริงของร้าน · เพิ่มสาขาชลบุรี · คำอธิบายหน้าใหม่ (ชื่อหน้า หัวข้อใหญ่ และที่อยู่หน้าคงเดิม) · บทความขายทองต้องใช้บัตรประชาชนไหม: เพิ่มหัวข้อลืมบัตร บัตรหมดอายุ และฝากคนอื่นไปขายแทน · ตารางเอกสารเพิ่ม 2 แถว · รูปปกเป็นใบผลตรวจ XRF จริงของร้าน · กล่องคลิป · สาขาชลบุรี · คำอธิบายหน้าใหม่ (ชื่อหน้า หัวข้อใหญ่ และที่อยู่หน้าคงเดิม)",
    pages: ["/blog/gold-salung-gram-converter-pattaya", "/blog/khai-thong-tong-chai-ekasan-arai-pattaya"],
  },
  {
    date: "2026-12-16",
    label: "ชื่อหน้าแรก + เคสจริงในบทความ + ทองชุบ",
    title:
      "หน้าแรก: ชื่อบน Google ขึ้นต้นด้วย “หลอมทองพัทยา (เฮงศิริ)” อีกครั้ง ตามด้วยโปรหลอมทองและ “รับซื้อทอง ขายทอง” (เดิม 2 ธ.ค. “รับซื้อทอง ขายทอง พัทยา … · เฮงศิริ”) เพราะหลัง 2 ธ.ค. หน้าแรกหลุดจากคำค้นชื่อเว็บ · บทความวิธีคิดราคาทองตามเปอร์เซ็นต์ ทองเค และเช็คทองแท้ เพิ่มตัวอย่างจริงจากคลิปร้าน (ทอง 75.21% หนัก 12.41 กรัม · ทองเก่า 95% หนัก 29.90 กรัม · แหวนทองขาว 18K ฝังเพชร) · กล่องคลิปท้าย 4 บทความ · รอบสอง (เช้า 16 ธ.ค.): บทความทองชุบเพิ่มหัวข้อหน้าจอเครื่อง XRF ของร้าน รูปปกเป็นรูปเครื่องจริง และกล่องคลิปเคสจริง · หน้าอังกฤษ /en/sell-k-gold เพิ่มเคสจริง 2 ชิ้น · เช็คทองแท้ย่อหน้าแรกเพิ่ม “ทองเคดูยังไงว่าแท้”",
    pages: ["/", "/blog/wi-thi-kamnuan-rakha-khai-thong-kao", "/blog/ran-rub-sue-thong-k-pattaya-18k-14k-9k", "/blog/check-real-gold", "/blog/wi-thi-khit-rakha-lomthong-pattaya", "/blog/pattaya-gold-chub-hum-plated-rap-sue-mai", "/en/sell-k-gold"],
  },
  {
    date: "2026-12-12",
    label: "หัวข้อหน้าแรก + ชลบุรี",
    title:
      "หน้าแรก: หัวข้อใหญ่ (H1) เพิ่ม “พัทยา - ชลบุรี” (เดิม “เฮงศิริ รับซื้อทอง ขายทอง พัทยา”) · ปุ่มใต้ป้ายราคาทองเหลือ “ดูราคาทองวันนี้ทั้งหมด” (เดิมต่อด้วย “+ คำนวณราคาขายทองของคุณ →”) · จอมือถือเล็กหัวข้อไม่ตัดคำ “ขาย / ทอง” แล้ว",
    pages: ["/"],
  },
  {
    date: "2026-12-09",
    label: "รอบ 2 ข้อ 6–9 + ข้อมูลร้าน + ชื่อหน้า",
    title:
      "คำสั่งงาน SEO รอบ 2 ข้อ 6–8: ชื่อบทความร้านทองพัทยา · หน้าแรกเร็วขึ้น · ป้ายราคาทอง · หน้าคลิป 3 หน้า · ลิงก์ภายใน 7 หน้า · บทความวิธีคิดราคาทองตามเปอร์เซ็นต์ · ข้อ 9: ตัวนับเริ่มจำว่าลูกค้ามาจากไหน + หน้า privacy ข้อ 1 · ข้อมูลร้าน 8 ธ.ค. (ขึ้นค่ำ 9 ธ.ค.): ปุ่ม LINE ทุกจุดใช้ลิงก์ lin.ee · ท้ายเว็บ ประสบการณ์ 30 ปี · หน้าสาขา: วิธีชำระเงิน ลิงก์เขียนรีวิว วันหยุดนักขัตฤกษ์เปิดตามเวลาปกติ · ข้อ 1 ต่อ (ขึ้นดึก 9 ธ.ค.): ชื่อหน้าบน Google มีชื่อร้านเฮงศิริต่อท้ายครบอีก 35 หน้า (บทความ 15 · บริการ 5 · นาฬิกา 3 · หน้าอังกฤษ 8 · สาขาชลบุรี · คลิป 1 · /blog · /ran-lomthong-klai-chan)",
    // ไม่ใส่ pages = เทียบทั้งเว็บ: รอบค่ำ 9 ธ.ค. เปลี่ยนทุกหน้า (ปุ่ม LINE + ท้ายเว็บ) และวันเดียวกันต้องรวมเป็นรายการเดียว
    // หน้าที่แก้ในข้อ 6–9 (รอบเช้า 9 ธ.ค.) เผื่อดูย้อนหลัง:
    //   /
    //   /rakha-thong-wan-nee
    //   /services/gold-buying
    //   /blog/ran-thong-pattaya-nai-di
    //   /blog/wi-thi-kamnuan-rakha-khai-thong-kao
    //   /blog/pattaya-gold-chub-hum-plated-rap-sue-mai
    //   /blog/pattaya-gold-melting-service-time
    //   /blog/ran-rub-sue-thong-k-pattaya-18k-14k-9k
    //   /blog/sell-inherited-gold-pattaya
    //   /blog/sell-melted-gold-bar-chonburi
    //   /blog/silver-925-buying-price-calculation-pattaya
    //   /khlip/lomthong-khai-124922-baht
    //   /khlip/khai-waen-thong-khao-18k-fang-phet
    //   /khlip/lom-krop-phra-ngoen-kao
    //   /privacy
    // หน้าที่เปลี่ยนชื่อหน้า (title) ในข้อ 1 รอบดึก 9 ธ.ค. 35 หน้า เผื่อเทียบคลิกและอันดับย้อนหลัง:
    //   /blog/wi-thi-kamnuan-rakha-khai-thong-kao
    //   /blog/gold-salung-gram-converter-pattaya
    //   /blog/check-real-gold
    //   /blog/ran-rub-sue-thong-k-pattaya-18k-14k-9k
    //   /services/silver-buying
    //   /services/watch-buying
    //   /en/gold-price-today
    //   /blog/khai-thong-tong-chai-ekasan-arai-pattaya
    //   /blog/wi-thi-khit-rakha-lomthong-pattaya
    //   /en
    //   /blog/khai-fak-thong-kap-jamnam-thong-tang-kan-yang-ngai
    //   /services/gold-melting
    //   /en/faq
    //   /ran-lomthong-klai-chan
    //   /en/sell-k-gold
    //   /services/gold-checking
    //   /blog/sell-brand-name-watch-pattaya-cash
    //   /branch/chonburi
    //   /blog
    //   /rap-sue-nalika/casio-g-shock
    //   /en/areas
    //   /en/sell-luxury-watch
    //   /en/gold-melting
    //   /blog/sell-gold-amulet-frame-pattaya
    //   /rap-sue-nalika/seiko
    //   /blog/gold-weight-not-match-receipt-pattaya
    //   /blog/sell-gold-earring-pattaya
    //   /blog/sell-gold-scraps-powder-pattaya
    //   /services/online-valuation
    //   /blog/estimate-gold-price-line-pattaya
    //   /blog/xrf-gold-testing-pattaya-free
    //   /en/xrf-gold-test
    //   /rap-sue-nalika/cartier
    //   /khlip/khrueang-ngoen-kao-mi-kha
    //   /blog/sell-gold-90-percent-pattaya
  },
  {
    date: "2026-12-08",
    label: "รอบ 2 ข้อ 1–5 + โปร 1,000",
    title:
      "คำสั่งงาน SEO รอบ 2 ข้อ 1–5 (ชื่อร้านเฮงศิริ ปุ่มติดต่อหน้ารับซื้อทอง หน้ารีวิว หน้าภาษาอังกฤษ) · โปรหลอมทองบวกเพิ่ม 1,500 → 1,000 · คำสั่งงาน 2 ธ.ค. ข้อ 11, 14, 15 · แก้ทั่วเว็บ",
  },
  {
    date: "2026-12-07",
    label: "ลิงก์หมุด Google",
    title:
      "ลิงก์เว็บในหมุด Google ทั้ง 3 สาขาเปลี่ยนเป็นหน้าสาขาพร้อม UTM (เปลี่ยนช่วง 6–8 ธ.ค. ไม่ทราบวันแน่ · Search Console เห็นครั้งแรก 7 ธ.ค.)",
    pages: ["/branch/pattaya-tai", "/branch/noen-plap-wan", "/branch/chonburi"],
  },
  {
    date: "2026-12-04",
    label: "ชื่อหน้า สี ความเร็ว",
    title: "คำสั่งงาน 2 ธ.ค. ข้อ 9, 10, 12: ชื่อหน้าและคำอธิบาย · สีตัวหนังสือ · breadcrumb · ความเร็วหน้าแรก · แก้ทั่วเว็บ",
  },
  {
    date: "2026-12-03",
    label: "แถบติดต่อจอล่าง",
    title: "คำสั่งงาน 2 ธ.ค. ข้อ 6, 8: แถบโทร/LINE ติดจอล่างบนมือถือ + ปุ่มและลิงก์สูงอย่างน้อย 40px · แก้ทั่วเว็บ",
  },
  {
    date: "2026-12-02",
    label: "รอบ 1 ข้อ 1–5",
    title: "คำสั่งงาน 2 ธ.ค. ข้อ 1–5 + เว็บชุดที่ 1 แผนคีย์เวิร์ด 3 สาขา (หน้าแรก FAQ หน้ารับซื้อทอง บทความ 4 เรื่อง) · แก้หลายหน้า",
  },
  {
    date: "2026-11-22",
    label: "ปิดป๊อปอัป",
    title: "ปิดป๊อปอัปตอนเข้าเว็บชั่วคราว · ทั่วเว็บ",
  },
  {
    date: "2026-11-10",
    label: "ปุ่มลอย LINE ใหญ่ขึ้น",
    title: "ปุ่มลอย LINE มุมจอใหญ่ขึ้น · โปรหลอมทองบวกเพิ่มบาทละ 1,500 · หน้าสาขาให้คำหลอมทองนำ · ทั่วเว็บ",
  },
  {
    date: "2026-11-07",
    label: "กล่อง LINE ในบทความ",
    title: "บทความทุกเรื่องมีกล่อง \"ส่งรูปประเมินทาง LINE\" ใต้สรุป + ปุ่มหลักท้ายบทความเปิด LINE ตรง",
    pages: ["/blog/*"],
  },
];
