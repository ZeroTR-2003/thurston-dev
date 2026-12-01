"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { CSSProperties } from "react";

const pages = [
  { href: "/", label: "Home", icon: <path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z" /> },
  { href: "/about", label: "About", icon: <><circle cx="12" cy="8" r="3.4" /><path d="M4.5 20a7.5 7.5 0 0 1 15 0" /></> },
  { href: "/project", label: "Projects", icon: <><rect x="4" y="4" width="6.5" height="6.5" rx="1.5" /><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" /><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" /><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" /></> },
];

export function Nav() {
  const path = usePathname();
  const active = pages.findIndex(page => path === page.href || path.startsWith(page.href + "/"));
  return (
    <nav className="nav" aria-label="Main" style={{ "--at": Math.max(0, active) } as CSSProperties}>
      <span aria-hidden="true" className="nav-pill" />
      {pages.map(({ href, label, icon }, index) => (
        <Link key={href} href={href} aria-label={label} aria-current={index === active ? "page" : undefined}
          className={`nav-icon ${index === active ? "is-active" : ""}`}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icon}</svg>
          <span aria-hidden="true" className="nav-label">{label}</span>
        </Link>
      ))}
    </nav>
  );
}
