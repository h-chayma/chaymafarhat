export interface FormField {
    id: string;
    name: string;
    label: string;
    type: "text" | "email" | "textarea";
    placeholder: string;
    minLength?: number;
    rows?: number;
};