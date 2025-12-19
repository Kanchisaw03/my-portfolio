import type { ReactNode } from 'react';

interface SectionContainerProps {
    children: ReactNode;
    id?: string;
    className?: string;
}

export function SectionContainer({ children, id, className = '' }: SectionContainerProps) {
    return (
        <section id={id} className={`max-w-7xl mx-auto px-6 py-20 ${className}`}>
            {children}
        </section>
    );
}
