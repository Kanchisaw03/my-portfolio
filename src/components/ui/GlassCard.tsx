import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface GlassCardProps {
    children: ReactNode;
    className?: string;
    hover?: boolean;
    delay?: number;
}

export function GlassCard({ children, className = '', hover = true, delay = 0 }: GlassCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay, ease: 'easeOut' }}
            whileHover={hover ? { y: -4, boxShadow: '0 20px 60px -15px rgba(212, 165, 165, 0.25), 0 8px 24px -8px rgba(212, 165, 165, 0.15)' } : undefined}
            className={`bg-white/55 backdrop-blur-md border border-white/40 rounded-2xl p-6 transition-all duration-300 ${className}`}
            style={{
                boxShadow: '0 8px 32px -8px rgba(212, 165, 165, 0.12), 0 4px 16px -4px rgba(212, 165, 165, 0.08)',
            }}
        >
            {children}
        </motion.div>
    );
}
