import Link from "next/link";
import { IconBrandGithub, IconBrandLinkedin, IconMail } from "@tabler/icons-react";

const CURRENT_YEAR = new Date().getFullYear();

type SocialLink = {
  href: string;
  label: string;
  icon: typeof IconBrandGithub;
  external?: boolean;
};

const SOCIAL_LINKS: SocialLink[] = [
  { href: "https://github.com/h-chayma", label: "GitHub", icon: IconBrandGithub, external: true },
  { href: "https://www.linkedin.com/in/chayma-farhat", label: "LinkedIn", icon: IconBrandLinkedin, external: true },
  { href: "mailto:contact@chaymafarhat.com", label: "Email", icon: IconMail },
];

export function Footer() {
  return (
    <footer className="py-12 border-t border-card-foreground/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-0">
          <div className="flex flex-col items-center md:items-start space-y-2">
            <Link href="/" className="text-2xl font-bold flex items-center group">
              <span aria-hidden="true" className="text-accent">C</span>
              <span aria-hidden="true">F</span>
              <span aria-hidden="true" className="ml-2 h-2 w-2 rounded-full bg-accent animate-pulse" />
              <span aria-hidden="true" className="ml-2 text-sm text-muted-foreground group-hover:text-accent transition-colors">
                Full-Stack Developer &amp; Strategist
              </span>
              <span className="sr-only">Chayma Farhat — home</span>
            </Link>
            <p className="text-sm text-muted-foreground text-center md:text-left">
              © {CURRENT_YEAR} Chayma Farhat. Building technically excellent applications with strategic vision.
            </p>
          </div>
          <nav aria-label="Social links" className="flex items-center gap-1">
            {SOCIAL_LINKS.map(({ href, label, icon: Icon, external }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex items-center gap-2 rounded-md p-2 transition-colors hover:text-accent
                           focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent
                           focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <Icon aria-hidden="true" className="h-5 w-5" />
                <span
                  aria-hidden="true"
                  className="hidden text-sm opacity-0 transition-opacity group-hover:opacity-100 md:inline"
                >
                  {label}
                </span>
              </a>
            ))}
          </nav>
        </div>
        <div className="mt-8 pt-8 border-t border-card-foreground/10 text-center">
          <p className="text-xs text-muted-foreground">
            Built with Next.js, TypeScript, and Tailwind CSS. Designed with both technical excellence and user experience in mind.
          </p>
        </div>
      </div>
    </footer>
  );
}