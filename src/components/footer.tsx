import Link from "next/link";
import { Github, Linkedin } from "lucide-react";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="py-12 border-t border-card-foreground/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="flex flex-col items-center md:items-start space-y-2">
            <Link href="/" className="text-2xl font-bold flex items-center">
              <span className="text-accent">C</span>
              <span>F</span>
              <span className="ml-2 h-2 w-2 rounded-full bg-accent" />
            </Link>
            <p className="text-sm text-muted-foreground text-center md:text-left">
              © {CURRENT_YEAR} Chayma Farhat. All rights reserved.
            </p>
          </div>

          <div className="flex items-center space-x-6">
            <a
              href="https://github.com/h-chayma"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              <Github />
              <span className="sr-only">GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/chayma-farhat"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              <Linkedin />
              <span className="sr-only">LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}