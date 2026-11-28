"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SEMET_PAGES } from "@/data/semetChonburi";
import s from "./semet.module.css";

// เมนู 4 หน้าของสาขา (บอกหน้าปัจจุบันด้วย aria-current) · ไม่ส่ง props = เมนูสาขา 3 · หน้าพัทยาใต้ส่ง pages/label ของตัวเอง
export default function SubNav({ pages = SEMET_PAGES, label = "หน้าของเฮงศิริ สาขา 3" }) {
  const pathname = (usePathname() || "").replace(/\/$/, "");
  return (
    <nav className={s.nav} aria-label={label}>
      {pages.map((p) => (
        <Link key={p.href} href={p.href} className={s.navLink} aria-current={pathname === p.href ? "page" : undefined}>
          {p.short}
        </Link>
      ))}
    </nav>
  );
}
