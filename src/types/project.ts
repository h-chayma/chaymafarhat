type Project = {
    id: number;
    title: string;
    description: string;
    image: string;
    tags: string[];
    category?: "web" | "creative" | "open-source";
    link: string;
    github: string;
}