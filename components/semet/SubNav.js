"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SEMET_PAGES } from "@/data/semetChonburi";
import s from "./semet.module.css";

// เมนู 4 หน้าของสาขา 3 (บอกหน้าปัจจุบันด้วย aria-current)
export default function SubNav() {
  const pathname = (usePathname() || "").replace(/\/$/, "");
  return (
    <nav className={s.nav} aria-label="หน้าของเฮงศิริ สาขา 3">
      {SEMET_PAGES.map((p) => (
        <Link key={p.href} href={p.href} className={s.navLink} aria-current={pathname === p.href ? "page" : undefined}>
          {p.short}
        </Link>
      ))}
    </nav>
  );
}
