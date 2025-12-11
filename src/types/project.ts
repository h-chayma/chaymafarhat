export interface Project {
    id: number;
    title: string;
    description: string;
    images: string[];
    tags: string[];
    category: string;
    link?: string;
    github?: string;
    date: string;
}