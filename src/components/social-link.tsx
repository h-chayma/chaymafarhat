import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { SocialLinkProps } from "@/types/social-link";

export function SocialLink({ href, icon: Icon, label, disabled = false }: SocialLinkProps) {
  const content = <CardContent className="flex flex-col items-center gap-2 p-4"><Icon aria-hidden="true" /><span className="text-sm">{label}</span></CardContent>;
  if (disabled) return <Card aria-disabled="true" tabIndex={-1} className="bg-muted opacity-50">{content}</Card>;
  return <Link href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><Card className={cn("bg-card transition-colors hover:bg-primary/10")}>{content}</Card></Link>;
}
