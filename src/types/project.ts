type Project = {
    id: number;
    title: string;
    description: string;
    image: string;
    tags: string[];
    category?: "web" | "api" | "mobile";
    link?: string;
    github?: string;
}