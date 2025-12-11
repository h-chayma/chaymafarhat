import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { SocialLinkProps } from "@/types/social-link";
import Link from "next/link";

export const SocialLink = ({ href, icon, label, disabled = false }: SocialLinkProps) => (
    <Card className={cn(
        "transition-colors",
        disabled
            ? "opacity-50 cursor-not-allowed bg-muted-foreground/40"
            : "hover:bg-primary/10 bg-card cursor-pointer"
    )}>
        <CardContent>
            <Link
                href={disabled ? "#" : href}
                target={disabled ? "_self" : "_blank"}
                rel="noopener noreferrer"
                className={cn(
                    "flex flex-col items-center gap-2",
                    disabled && "cursor-not-allowed pointer-events-none"
                )}
                onClick={(e) => disabled && e.preventDefault()}
                aria-disabled={disabled}
            >
                {icon}
                <span className="text-sm">{label}</span>
            </Link>
        </CardContent>
    </Card>
);