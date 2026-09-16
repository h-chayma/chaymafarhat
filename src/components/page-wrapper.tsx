export function PageWrapper({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen pt-32 pb-16 md:pt-40">
            <div className="container-shell">
                    {children}
            </div>
        </div>
    );
}
