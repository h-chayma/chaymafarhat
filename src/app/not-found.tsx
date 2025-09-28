import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { SparklesCore } from "@/components/ui/sparkles";

export default function NotFound() {
    return (
        <div className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden">
            <div className="absolute inset-0 w-full h-full">
                <SparklesCore
                    id="tsparticles404"
                    background="transparent"
                    minSize={0.6}
                    maxSize={1.4}
                    particleDensity={100}
                    className="w-full h-full"
                />
            </div>

            <div className="container relative z-10 px-4 md:px-6 flex flex-col items-center text-center">
                <h1 className="text-9xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-b from-accent to-primary">
                    404
                </h1>

                <h2 className="text-3xl md:text-4xl font-bold mb-4">Page Not Found</h2>

                <p className="text-muted-foreground max-w-md mb-8">
                    Oops! The page you're looking for doesn't exist or has been moved.
                </p>

                <Button asChild>
                    <Link href="/" className="flex items-center gap-2">
                        <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                        Back to Home
                    </Link>
                </Button>
            </div>
        </div>
    );
}