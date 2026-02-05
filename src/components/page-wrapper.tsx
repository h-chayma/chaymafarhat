export function PageWrapper({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen pt-24 pb-16 relative">
            <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
                <div className="max-w-5xl mx-auto">
                    {children}
                </div>
            </div>
        </div>
    );
}