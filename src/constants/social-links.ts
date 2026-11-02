import { IconBrandGithub, IconBrandInstagram, IconBrandLinkedin } from "@tabler/icons-react";

export const socialLinks = [
    {
        href: "https://github.com/h-chayma",
        icon: IconBrandGithub,
        label: "GitHub",
        disabled: false,
    },
    {
        href: "https://www.linkedin.com/in/chayma-farhat",
        icon: IconBrandLinkedin,
        label: "LinkedIn",
        disabled: false,
    },
    {
        href: "https://instagram.com",
        icon: IconBrandInstagram,
        label: "Instagram",
        disabled: true,
    },
] as const;
