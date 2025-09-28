"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Menu, X } from "lucide-react";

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
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.width = "100%";
      document.body.style.top = `-${window.scrollY}px`;
    } else {
      const scrollY = document.body.style.top;
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
      document.body.style.top = "";
      window.scrollTo(0, parseInt(scrollY || '0') * -1);
    }
  }, [isOpen]);

  const routes = [
    { name: "Home", path: "/" },
    { name: "Work", path: "/work" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const handleMenuToggle = () => {
    setIsOpen(!isOpen);
  };

  const handleMenuClose = () => {
    setIsOpen(false);
  };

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
            {routes.map((route) => (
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
            <Link
              href="https://github.com/h-chayma"
              target="_blank"
              rel="noopener noreferrer"
            >
              <motion.div
                whileHover={{ y: -3 }}
              >
                <Github className="h-5 w-5 hover:text-accent transition-colors" />
                <span className="sr-only">GitHub</span>
              </motion.div>
            </Link>
            <Link
              href="https://www.linkedin.com/in/chayma-farhat"
              target="_blank"
              rel="noopener noreferrer"
            >
              <motion.div
                whileHover={{ y: -3 }}
              >
                <Linkedin className="h-5 w-5 hover:text-accent transition-colors" />
                <span className="sr-only">LinkedIn</span>
              </motion.div>
            </Link>
          </div>

          <button
            onClick={handleMenuToggle}
            className="md:hidden relative z-[60] text-foreground"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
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
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              width: '100vw',
              height: '100vh'
            }}
          >
            <div className="flex flex-col items-center justify-center h-full w-full pt-20 pb-10">
              <div className="flex flex-col items-center gap-8 flex-1 justify-center">
                {routes.map((route, index) => (
                  <motion.div
                    key={route.path}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={route.path}
                      onClick={handleMenuClose}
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
                  transition={{ delay: routes.length * 0.1 }}
                  className="flex items-center gap-6 mt-12"
                >
                  <Link
                    href="https://github.com/h-chayma"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleMenuClose}
                  >
                    <Github className="h-7 w-7 hover:text-accent transition-colors" />
                    <span className="sr-only">GitHub</span>
                  </Link>
                  <Link
                    href="https://www.linkedin.com/in/chayma-farhat"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleMenuClose}
                  >
                    <Linkedin className="h-7 w-7 hover:text-accent transition-colors" />
                    <span className="sr-only">LinkedIn</span>
                  </Link>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: (routes.length + 1) * 0.1 }}
                className="text-center text-muted-foreground mt-8"
              >
                <p>© {new Date().getFullYear()} Chayma Farhat</p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}