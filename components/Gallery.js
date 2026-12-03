import { getUploadedImages } from '@/lib/getImage';
import GalleryTrack from './GalleryTrack';

/* คำอธิบายรูป (alt) ตามชื่อไฟล์ใน public/images/uploads/gallery/ เขียนจากสิ่งที่เห็นในรูปจริง
   (คำสั่งงาน SEO ข้อ 12, 4 ธ.ค. 2569 · เดิมวนชื่อ 9 ชื่อตามลำดับไฟล์ 6 รูปหลังไม่ตรงกับภาพ
   เช่น รูปกระเป๋าแบรนด์เนมได้ชื่อว่า "ตรวจสอบคุณภาพ")
   วางรูปใหม่ที่ยังไม่มีชื่อไฟล์ในรายการนี้ จะได้คำอธิบายกลาง ๆ (GALLERY_ALT_DEFAULT) ไปก่อน แล้วค่อยเพิ่มที่นี่ */
const GALLERY_ALTS = {
  '0-0-lomthong-to-na.webp': 'หลอมทองต่อหน้าลูกค้า',
  '0-a-jai-ngoen-sot.webp': 'จ่ายเงินสดทันทีหลังตกลงราคา',
  '0-b-rap-sue-nalika.webp': 'รับซื้อนาฬิกาแบรนด์เนม',
  '1 (1).webp': 'พระเครื่อง เครื่องเงิน เหรียญ และนาฬิกาเก่าหลายชิ้น วางบนถาดสีแดง',
  '1 (2).webp': 'แหวน สร้อย และจี้ไม้กางเขน ทั้งสีทองและสีเงิน วางบนถาดในร้าน',
  '1 (3).webp': 'สร้อยคอสีเงินหลายเส้นและกำไล วางเรียงบนถาดสีแดง',
  '1 (4).webp': 'กระเป๋าและกระเป๋าสตางค์แบรนด์เนม วางบนโต๊ะในร้าน',
  '1 (5).webp': 'นาฬิกา พระเครื่อง สร้อย และเครื่องประดับหลายชิ้น วางบนถาดสีแดงในร้าน',
  '1 (6).webp': 'พระเครื่องพร้อมบัตรรับรองพระ กำไล และจี้เขี้ยว วางบนถาดสีแดง',
};
const GALLERY_ALT_DEFAULT = 'ผลงานรับซื้อจากลูกค้าจริง ร้านหลอมทองพัทยา';

export default function Gallery() {
  // วางรูปผลงานจริงกี่รูปก็ได้ใน public/images/uploads/gallery/ แล้วจะแสดงครบทุกรูปอัตโนมัติ
  // ตอนนี้ตั้ง fallback ไว้ 6 รูป เพื่อให้ตารางเต็มพอดี ไม่มีช่องว่างมุมขวาล่าง
  const images = getUploadedImages('gallery', [
    '/images/gallery.png',
    '/images/gallery.png',
    '/images/gallery.png',
    '/images/gallery.png',
    '/images/gallery.png',
    '/images/gallery.png',
  ]);

  const galleryItems = images.map((image) => ({
    title: GALLERY_ALTS[image.split('/').pop()] || GALLERY_ALT_DEFAULT,
    image,
  }));

  return (
    <section id="gallery" className="section section-dark">
      <div className="container">
        <div className="section-header animate-on-scroll">
          <span className="section-label">ผลงานของเรา</span>
          <h2 className="section-title">
            <span className="gold process-title-shine">ขอบคุณ</span>ลูกค้าที่ไว้วางใจ
          </h2>
          <p className="section-subtitle">
            ผลงานรับซื้อทอง หลอมทอง นาฬิกาแบรนด์เนม เครื่องประดับ และพระเครื่อง{" "}
            <span style={{ whiteSpace: 'nowrap' }}>จากลูกค้าจริง</span>ทั่วพัทยา ชลบุรี บางละมุง ศรีราชา สัตหีบ ให้ราคาสูง จ่ายเงินสดทันที
          </p>
          <div className="gold-divider"></div>
        </div>

        {/* แถบเลื่อนวน: ชุดที่ 2 ต่อท้ายในเบราว์เซอร์ (components/GalleryTrack.js) */}
        <div className="gallery-marquee animate-on-scroll">
          <GalleryTrack items={galleryItems} />
        </div>
      </div>
    </section>
  );
}
