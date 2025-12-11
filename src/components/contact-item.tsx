import { ContactItemProps } from "@/types/contact-item";

export const ContactItem = ({ icon, label, value }: ContactItemProps) => (
    <div className="flex items-center gap-4">
        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-accent">
            {icon}
        </div>
        <div className="space-y-1">
            <h3 className="font-medium">{label}</h3>
            <p className="text-muted-foreground text-sm">{value}</p>
        </div>
    </div>
);