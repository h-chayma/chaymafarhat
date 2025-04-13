import { JSX } from "react";

type SocialLinkProps = {
    href: string;
    icon: React.ReactNode;
    label: string;
};

export const SocialLink = ({ href, icon, label }: SocialLinkProps): JSX.Element => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-2 p-4 rounded-lg bg-[#0a0a0a] hover:bg-pink-500/10 transition-colors"
    >
        {icon}
        <span className="text-sm">{label}</span>
    </a>
);