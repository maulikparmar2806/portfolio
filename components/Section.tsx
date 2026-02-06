import React from "react";

interface SectionProps {
    id?: string;
    title?: string;
    subtitle?: string;
    children: React.ReactNode;
    className?: string;
    dark?: boolean;
}

export default function Section({ id, title, subtitle, children, className = "", dark = false }: SectionProps) {
    return (
        <section id={id} className={`w-full ${dark ? "bg-surface" : ""} ${className}`}>
            {title && (
                <div className="mb-12">
                    <h2 className="text-3xl font-bold tracking-tight text-white mb-2">{title}</h2>
                    {subtitle && <p className="text-text-secondary max-w-2xl">{subtitle}</p>}
                    <div className="h-1 w-12 bg-primary mt-4"></div>
                </div>
            )}
            {children}
        </section>
    );
}
