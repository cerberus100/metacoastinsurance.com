import { cn } from "@/lib/utils";

interface PageHeaderProps {
    title: string;
    description?: string;
    className?: string;
    pattern?: "default" | "waves" | "grid";
}

export function PageHeader({
    title,
    description,
    className,
    pattern = "default"
}: PageHeaderProps) {
    return (
        <div className={cn("relative bg-brand-navy py-16 md:py-24 overflow-hidden", className)}>
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                {pattern === "default" && (
                    <div className="absolute inset-0 bg-[linear-gradient(30deg,#ffffff_12%,transparent_12.5%,transparent_87%,#ffffff_87.5%,#ffffff),linear-gradient(150deg,#ffffff_12%,transparent_12.5%,transparent_87%,#ffffff_87.5%,#ffffff),linear-gradient(30deg,#ffffff_12%,transparent_12.5%,transparent_87%,#ffffff_87.5%,#ffffff),linear-gradient(150deg,#ffffff_12%,transparent_12.5%,transparent_87%,#ffffff_87.5%,#ffffff),linear-gradient(60deg,#77777777_25%,transparent_25.5%,transparent_75%,#77777777_75%,#77777777),linear-gradient(60deg,#77777777_25%,transparent_25.5%,transparent_75%,#77777777_75%,#77777777)] bg-[length:80px_140px]" />
                )}
            </div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/50 to-brand-navy z-0" />

            <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
                <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                    {title}
                </h1>
                {description && (
                    <p className="text-lg md:text-xl text-brand-silver max-w-2xl mx-auto leading-relaxed">
                        {description}
                    </p>
                )}
            </div>
        </div>
    );
}
