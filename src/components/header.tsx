"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/constants/header-routes";
import { HEADER_SOCIAL_LINKS } from "@/constants/header-social-links";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 16); onScroll(); window.addEventListener("scroll", onScroll, { passive: true }); return () => window.removeEventListener("scroll", onScroll); }, []);
  return <header className={cn("fixed inset-x-0 top-0 z-50 transition-[padding] duration-300", scrolled ? "px-3 pt-3 md:px-6" : "px-0 pt-0")}><div className={cn("container-shell border-b border-border/60 bg-background/90 backdrop-blur-xl transition-[border-radius] duration-300", scrolled && "rounded-xl border") }><div className="flex h-20 items-center justify-between px-0"><Link href="/" className="text-xl font-semibold tracking-tight" onClick={() => setOpen(false)}><span className="text-primary">C</span>F<span className="ml-1 text-primary">.</span></Link><nav className="hidden items-center gap-8 md:flex">{ROUTES.map((route) => <Link key={route.path} href={route.path} className={cn("text-sm text-muted-foreground transition-colors hover:text-foreground", pathname === route.path && "text-foreground")}>{route.name}</Link>)}</nav><div className="hidden items-center gap-4 md:flex">{HEADER_SOCIAL_LINKS.map(({ label, href, icon: Icon }) => <Link key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="text-muted-foreground transition-colors hover:text-primary"><Icon aria-hidden="true" /></Link>)}</div><button type="button" className="rounded-md p-2 md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}</button></div>{open && <nav className="flex flex-col gap-6 border-t border-border py-8 md:hidden">{ROUTES.map((route) => <Link key={route.path} href={route.path} onClick={() => setOpen(false)} className={cn("text-2xl font-medium", pathname === route.path && "text-primary")}>{route.name}</Link>)}</nav>}</div></header>;
}
