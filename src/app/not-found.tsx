// app/not-found.tsx
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { SparklesCore } from "@/components/ui/sparkles";
import { Spotlight } from "@/components/ui/spotlight";

export default function NotFound() {
    return (
        <div className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden bg-[#0a0a0a]">
            <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="rgba(244, 114, 182, 0.15)" />

            <div className="absolute inset-0 w-full h-full">
                <SparklesCore
                    id="tsparticles404"
                    background="transparent"
                    minSize={0.6}
                    maxSize={1.4}
                    particleDensity={100}
                    className="w-full h-full"
                    particleColor="#f472b6"
                />
            </div>

            <div className="relative z-10 flex flex-col items-center justify-center text-center px-4">
                <h1 className="text-9xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-b from-pink-400 to-pink-600">
                    404
                </h1>

                <h2 className="text-3xl md:text-4xl font-bold mb-4">Page Not Found</h2>

                <p className="text-gray-400 max-w-md mb-8">
                    Oops! The page you're looking for doesn't exist or has been moved.
                </p>

                <Button asChild className="bg-pink-500 hover:bg-pink-600 text-white rounded-full group">
                    <Link href="/" className="flex items-center gap-2">
                        <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                        Back to Home
                    </Link>
                </Button>
            </div>
        </div>
    );
}