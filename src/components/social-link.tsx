import { JSX } from "react";

type SocialLinkProps = {
    href: string;
    icon: React.ReactNode;
    label: string;
    disabled?: boolean;
};

export const SocialLink = ({ href, icon, label, disabled = false }: SocialLinkProps): JSX.Element => (
    <a
        href={disabled ? undefined : href}
        target="_blank"
        rel="noopener noreferrer"
        className={`flex flex-col items-center gap-2 p-4 rounded-lg transition-colors ${disabled
                ? "bg-gray-700 cursor-not-allowed opacity-50"
                : "bg-[#0a0a0a] hover:bg-pink-500/10"
            }`}
        onClick={(e) => {
            if (disabled) {
                e.preventDefault();
            }
        }}
        aria-disabled={disabled} 
    >
        {icon}
        <span className="text-sm">{label}</span>
    </a>
);