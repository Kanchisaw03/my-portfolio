import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface ButtonProps {
    children: ReactNode;
    variant?: 'primary' | 'secondary';
    onClick?: () => void;
    className?: string;
}

export function Button({ children, variant = 'primary', onClick, className = '' }: ButtonProps) {
    const baseStyles = 'px-6 py-3 rounded-full font-medium transition-all duration-300 ease-out cursor-pointer';

    const variants = {
        primary: 'bg-lab-accent text-white shadow-soft hover:shadow-glass',
        secondary: 'bg-white/60 text-lab-text border border-lab-pink/40 shadow-soft hover:bg-white/80 hover:shadow-glass',
    };

    return (
        <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className={`${baseStyles} ${variants[variant]} ${className}`}
        >
            {children}
        </motion.button>
    );
}
