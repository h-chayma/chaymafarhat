import { Github, Linkedin, Instagram } from "lucide-react";

export const socialLinks = [
    {
        href: "https://github.com/h-chayma",
        icon: Github,
        label: "GitHub",
        disabled: false,
    },
    {
        href: "https://www.linkedin.com/in/chayma-farhat",
        icon: Linkedin,
        label: "LinkedIn",
        disabled: false,
    },
    {
        href: "https://instagram.com",
        icon: Instagram,
        label: "Instagram",
        disabled: true,
    },
] as const;
