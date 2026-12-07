/* กันช่วงเวลาเปิดขาดกลางบรรทัดบนมือถือ เช่น "10:00-20:00" แล้ว "น." ตกไปขึ้นบรรทัดใหม่
   (คำสั่งงาน SEO ข้อ 14 · 8 ธ.ค. 2569 · เจอจากภาพมือถือ 375px) ข้อความเหมือนเดิมทุกตัวอักษร แค่ห่อช่วงเวลาไว้ไม่ให้ตัดบรรทัด */
const TIME_RANGE = /(\d{1,2}:\d{2}-\d{1,2}:\d{2} น\.)/;

export default function NoWrapTimes({ text }) {
  return String(text)
    .split(TIME_RANGE)
    .map((part, i) => (i % 2 ? <span key={i} className="nowrap">{part}</span> : part));
}
