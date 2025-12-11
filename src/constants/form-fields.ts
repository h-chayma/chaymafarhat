import { FormField } from "@/types/form-field";

export const formFields: FormField[] = [
    {
        id: "name",
        name: "name",
        label: "Name *",
        type: "text",
        placeholder: "Your name",
        minLength: 2,
    },
    {
        id: "email",
        name: "email",
        label: "Email *",
        type: "email",
        placeholder: "Your email address",
    },
    {
        id: "subject",
        name: "subject",
        label: "Subject *",
        type: "text",
        placeholder: "What's this about?",
        minLength: 5,
    },
    {
        id: "message",
        name: "message",
        label: "Message *",
        type: "textarea",
        placeholder: "Your message",
        minLength: 10,
        rows: 5,
    },
] as const;