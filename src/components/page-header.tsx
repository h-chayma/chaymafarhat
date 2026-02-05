import { motion } from "framer-motion";
import { Badge } from "./ui/badge";
import { TextGenerateEffect } from "./ui/text-generate-effect";

interface PageHeaderProps {
    title: string;
    subtitle: string;
    badge: string;
}

export function PageHeader({ title, subtitle, badge }: PageHeaderProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center text-center space-y-4 mb-12"
        >
            <Badge className="px-3 py-1 mb-4 text-sm">
                {badge}
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-foreground to-muted-foreground">
                {title}
            </h1>
            <div className="max-w-[600px]">
                <TextGenerateEffect words={subtitle} />
            </div>
        </motion.div>
    );
}