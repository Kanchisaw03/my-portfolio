import { motion } from 'framer-motion';
import { FloralRing } from '../ui/FloralRing';
import { Button } from '../ui/Button';
import { GlassCard } from '../ui/GlassCard';
import { BunnyAssistant } from './BunnyAssistant';
import { useHeroScroll } from '../../hooks/useScrollProgress';

export function HeroSection() {
    const { scale, opacity } = useHeroScroll();

    const scrollToSpecimens = () => {
        document.querySelector('#specimens')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="home" className="min-h-screen relative overflow-hidden flex items-center">
            {/* Background now handled by global BackgroundSystem */}

            {/* Content with scroll-based scale effect */}
            <div
                className="relative z-10 max-w-7xl mx-auto px-6 py-20 w-full transition-transform duration-100"
                style={{
                    transform: `scale(${scale})`,
                    opacity: opacity,
                }}
            >
                {/* Micro copy */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.6 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="text-sm text-lab-text/60 mb-12"
                >
                    This is my lab
                </motion.p>

                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left: Text content */}
                    <div className="order-2 lg:order-1 relative z-20">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.6, ease: 'easeOut' }}
                            className="text-4xl md:text-5xl lg:text-6xl font-semibold text-lab-text leading-tight mb-6"
                        >
                            Designing and building{' '}
                            <span className="text-lab-accent">calm systems</span> for complex problems
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.6, ease: 'easeOut' }}
                            className="text-lg text-lab-text/70 mb-8 max-w-lg"
                        >
                            Where ideas are tested, refined, and shipped.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.6, ease: 'easeOut' }}
                            className="flex flex-wrap gap-4"
                        >
                            <Button variant="primary" onClick={scrollToSpecimens}>
                                View Specimens
                            </Button>
                            <Button variant="secondary" onClick={scrollToSpecimens}>
                                Enter the Lab
                            </Button>
                        </motion.div>
                    </div>

                    {/* Right: Visual elements */}
                    <div className="order-1 lg:order-2 relative flex justify-center items-center h-[500px]">
                        {/* Floating cards */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.6, duration: 0.6, ease: 'easeOut' }}
                            className="absolute -left-8 top-8 z-20"
                        >
                            <GlassCard className="p-4 max-w-40">
                                <p className="text-xs text-lab-text/70">Full-Stack Developer</p>
                                <p className="text-sm font-medium text-lab-text mt-1">Kanchi Kumari</p>
                            </GlassCard>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.7, duration: 0.6, ease: 'easeOut' }}
                            className="absolute -right-4 top-20 z-20"
                        >
                            <GlassCard className="p-4 max-w-36">
                                <p className="text-xs text-lab-accent font-medium">AI Enthusiast</p>
                                <p className="text-xs text-lab-text/60 mt-1">Building thoughtful AI</p>
                            </GlassCard>
                        </motion.div>

                        {/* Floral Ring Layer */}
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.4, duration: 0.8, ease: 'easeOut' }}
                            className="absolute z-10"
                        >
                            <FloralRing />
                        </motion.div>

                        {/* Bunny Assistant - Centered and Large */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.8, duration: 0.8, ease: 'easeOut' }}
                            className="absolute z-30 flex justify-center items-center pointer-events-none"
                        >
                            <div className="pointer-events-auto">
                                <BunnyAssistant className="w-[500px] h-[500px]" />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Decorative floating flowers */}
            {[...Array(6)].map((_, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.4, y: [0, -20, 0] }}
                    transition={{
                        opacity: { delay: 1 + i * 0.1, duration: 0.5 },
                        y: { delay: 1 + i * 0.1, duration: 4 + i, repeat: Infinity, ease: 'easeInOut' },
                    }}
                    className="absolute pointer-events-none"
                    style={{
                        left: `${10 + i * 15}%`,
                        top: `${20 + (i % 3) * 25}%`,
                    }}
                >
                    <svg width="20" height="20" viewBox="0 0 24 24">
                        {[0, 72, 144, 216, 288].map((angle, j) => (
                            <ellipse
                                key={j}
                                cx="12"
                                cy="6"
                                rx="3"
                                ry="4"
                                fill={j % 2 === 0 ? '#F5D5E0' : '#E8E0F0'}
                                opacity="0.6"
                                transform={`rotate(${angle} 12 12)`}
                            />
                        ))}
                        <circle cx="12" cy="12" r="2" fill="#E8B4B8" opacity="0.8" />
                    </svg>
                </motion.div>
            ))}
        </section>
    );
}
