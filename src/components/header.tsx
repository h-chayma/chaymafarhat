"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { ROUTES } from "@/constants/header-routes";
import { HEADER_SOCIAL_LINKS } from "@/constants/header-social-links";
import { IconMenu2, IconX } from "@tabler/icons-react";

export function Header() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (isOpen) {
            const scrollY = window.scrollY;
            document.body.style.cssText = `
                overflow: hidden;
                position: fixed;
                width: 100%;
                top: -${scrollY}px;
            `;
        } else {
            const scrollY = document.body.style.top;
            document.body.style.cssText = "";
            window.scrollTo(0, parseInt(scrollY || "0") * -1);
        }
    }, [isOpen]);

    const toggleMenu = () => setIsOpen(!isOpen);
    const closeMenu = () => setIsOpen(false);

    const currentYear = new Date().getFullYear();

    return (
        <>
            <header
                className={cn(
                    "fixed top-0 z-50 w-full transition-all duration-300",
                    scrolled
                        ? "backdrop-blur-xl bg-background/80 py-4"
                        : "py-6"
                )}
            >
                <div className="container mx-auto px-6 flex items-center justify-between">
                    <Link href="/" className="relative z-[60]">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5 }}
                            className="text-2xl font-bold flex items-center"
                        >
                            <span className="text-accent">C</span>
                            <span>F</span>
                            <span className="ml-2 h-2 w-2 rounded-full bg-accent" />
                        </motion.div>
                    </Link>

                    <nav className="hidden md:flex items-center gap-8">
                        {ROUTES.map((route) => (
                            <Link
                                key={route.path}
                                href={route.path}
                                className={cn(
                                    "text-sm uppercase tracking-wider transition-colors hover:text-accent relative",
                                    pathname === route.path ? "text-accent" : "text-foreground",
                                )}
                            >
                                {pathname === route.path && (
                                    <motion.span
                                        layoutId="underline"
                                        className="absolute left-0 top-full block h-[2px] w-full bg-accent"
                                    />
                                )}
                                {route.name}
                            </Link>
                        ))}
                    </nav>

                    <div className="hidden md:flex items-center gap-4">
                        {HEADER_SOCIAL_LINKS.map((social) => (
                            <Link
                                key={social.label}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <motion.div whileHover={{ y: -3 }}>
                                    <social.icon />
                                    <span className="sr-only">{social.label}</span>
                                </motion.div>
                            </Link>
                        ))}
                    </div>

                    <button
                        onClick={toggleMenu}
                        className="md:hidden relative z-[60] text-foreground"
                        aria-label={isOpen ? "Close menu" : "Open menu"}
                    >
                        {isOpen ? <IconX className="h-6 w-6" /> : <IconMenu2 className="h-6 w-6" />}
                    </button>
                </div>
            </header>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-40 bg-background"
                    >
                        <div className="flex flex-col items-center justify-center h-full w-full pt-20 pb-10">
                            <div className="flex flex-col items-center gap-8 flex-1 justify-center">
                                {ROUTES.map((route, index) => (
                                    <motion.div
                                        key={route.path}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                    >
                                        <Link
                                            href={route.path}
                                            onClick={closeMenu}
                                            className={cn(
                                                "text-3xl font-bold transition-colors hover:text-accent block py-2",
                                                pathname === route.path ? "text-accent" : "text-foreground"
                                            )}
                                        >
                                            {route.name}
                                        </Link>
                                    </motion.div>
                                ))}

                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: ROUTES.length * 0.1 }}
                                    className="flex items-center gap-6 mt-12"
                                >
                                    {HEADER_SOCIAL_LINKS.map((social) => (
                                        <Link
                                            key={social.label}
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={closeMenu}
                                            className="hover:text-accent transition-colors"
                                        >
                                            <social.icon />
                                            <span className="sr-only">{social.label}</span>
                                        </Link>
                                    ))}
                                </motion.div>
                            </div>

                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: (ROUTES.length + 1) * 0.1 }}
                                className="text-center text-muted-foreground mt-8"
                            >
                                <p>© {currentYear} Chayma Farhat</p>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}