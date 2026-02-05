import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="py-12 border-t border-card-foreground/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="flex flex-col items-center md:items-start space-y-2">
            <Link href="/" className="text-2xl font-bold flex items-center group">
              <span className="text-accent">C</span>
              <span>F</span>
              <span className="ml-2 h-2 w-2 rounded-full bg-accent animate-pulse" />
              <span className="ml-2 text-sm text-muted-foreground group-hover:text-accent transition-colors">
                Full-Stack Developer & Strategist
              </span>
            </Link>
            <p className="text-sm text-muted-foreground text-center md:text-left">
              © {CURRENT_YEAR} Chayma Farhat. Building technically excellent applications with strategic vision.
            </p>
          </div>

          <div className="flex items-center space-x-6">
            <a
              href="https://github.com/h-chayma"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors flex items-center gap-2 group"
            >
              <Github />
              <span className="text-sm hidden md:inline opacity-0 group-hover:opacity-100 transition-opacity">
                GitHub
              </span>
            </a>
            <a
              href="https://www.linkedin.com/in/chayma-farhat"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors flex items-center gap-2 group"
            >
              <Linkedin />
              <span className="text-sm hidden md:inline opacity-0 group-hover:opacity-100 transition-opacity">
                LinkedIn
              </span>
            </a>
            <a
              href="mailto:contact@chaymafarhat.com"
              className="hover:text-accent transition-colors flex items-center gap-2 group"
            >
              <Mail />
              <span className="text-sm hidden md:inline opacity-0 group-hover:opacity-100 transition-opacity">
                Email
              </span>
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-card-foreground/10 text-center">
          <p className="text-xs text-muted-foreground">
            Built with Next.js, TypeScript, and Tailwind CSS.
            Designed with both technical excellence and user experience in mind.
          </p>
        </div>
      </div>
    </footer>
  );
}