import { JSX } from "react";

type ContactItemProps = {
    icon: React.ReactNode;
    label: string;
    value: string;
};

export const ContactItem = ({ icon, label, value }: ContactItemProps): JSX.Element => (
    <div className="flex items-center gap-4">
        <div className="h-10 w-10 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-400">
            {icon}
        </div>
        <div>
            <h3 className="font-medium">{label}</h3>
            <p className="text-sm text-gray-400">{value}</p>
        </div>
    </div>
);