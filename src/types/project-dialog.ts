import { Project } from "./project";

export interface ProjectDialogProps {
    project: Project | null;
    isOpen: boolean;
    onClose: () => void;
}