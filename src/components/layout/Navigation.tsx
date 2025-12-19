import { motion } from 'framer-motion';

const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Specimens', href: '#specimens' },
    { label: 'Capabilities', href: '#capabilities' },
];

export function Navigation() {
    const scrollToSection = (href: string) => {
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <motion.nav
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5, ease: 'easeOut' }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50"
        >
            <div className="flex items-center gap-2 px-4 py-3 bg-white/70 backdrop-blur-md border border-white/40 rounded-full shadow-glass">
                {navItems.map((item) => (
                    <button
                        key={item.href}
                        onClick={() => scrollToSection(item.href)}
                        className="px-4 py-2 text-sm font-medium text-lab-text/80 rounded-full transition-all duration-300 ease-out hover:bg-lab-pink/30 hover:text-lab-text cursor-pointer"
                    >
                        {item.label}
                    </button>
                ))}
                <div className="w-px h-6 bg-lab-pink/30 mx-1" />
                <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 text-sm font-medium text-white bg-lab-accent rounded-full transition-all duration-300 ease-out hover:shadow-soft"
                >
                    Resume
                </a>
            </div>
        </motion.nav>
    );
}
