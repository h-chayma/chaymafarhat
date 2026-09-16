"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/constants/header-routes";
import { HEADER_SOCIAL_LINKS } from "@/constants/header-social-links";

export function Header() {
  const pathname = usePathname(); const [open, setOpen] = useState(false);
  return <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-xl"><div className="container-shell flex h-20 items-center justify-between"><Link href="/" className="text-xl font-semibold tracking-tight" onClick={() => setOpen(false)}><span className="text-primary">C</span>F<span className="ml-1 text-primary">.</span></Link><nav className="hidden items-center gap-8 md:flex">{ROUTES.map((route) => <Link key={route.path} href={route.path} className={cn("text-sm text-muted-foreground transition-colors hover:text-foreground", pathname === route.path && "text-foreground")}>{route.name}</Link>)}</nav><div className="hidden items-center gap-4 md:flex">{HEADER_SOCIAL_LINKS.map(({ label, href, icon: Icon }) => <Link key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="text-muted-foreground transition-colors hover:text-primary"><Icon aria-hidden="true" /></Link>)}</div><button type="button" className="rounded-md p-2 md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div>{open && <nav className="container-shell flex flex-col gap-6 border-t border-border bg-background py-8 md:hidden">{ROUTES.map((route) => <Link key={route.path} href={route.path} onClick={() => setOpen(false)} className={cn("text-2xl font-medium", pathname === route.path && "text-primary")}>{route.name}</Link>)}</nav>}</header>;
}
