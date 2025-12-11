import { ContactItemProps } from "@/types/contact-item";

export function ContactItem({ icon: Icon, label, value }: ContactItemProps) {
    return (
        <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-accent">
                <Icon className="h-5 w-5" />
            </div>
            <div className="space-y-1">
                <h3 className="font-medium">{label}</h3>
                <p className="text-muted-foreground text-sm">{value}</p>
            </div>
        </div>
    );
}