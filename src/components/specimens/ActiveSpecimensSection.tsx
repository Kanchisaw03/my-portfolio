import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { specimens } from '../../data/specimens';
import { SpecimenTile } from './SpecimenTile';
import { SpecimenDetail } from './SpecimenDetail';

export function ActiveSpecimensSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const railRef = useRef<HTMLDivElement>(null);

    // Scroll progress for entry animation
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start end', 'start center'],
    });

    const entryOpacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
    const entryY = useTransform(scrollYProgress, [0, 0.5], [60, 0]);

    // Handle horizontal scroll on wheel
    const handleWheel = (e: React.WheelEvent) => {
        if (railRef.current) {
            // Only scroll horizontally if we haven't reached the ends
            const rail = railRef.current;
            const isAtStart = rail.scrollLeft === 0;
            const isAtEnd = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 10;

            if ((e.deltaY > 0 && !isAtEnd) || (e.deltaY < 0 && !isAtStart)) {
                e.preventDefault();
                rail.scrollLeft += e.deltaY;
            }
        }
    };

    return (
        <>
            <section
                ref={sectionRef}
                id="specimens"
                className="relative min-h-screen py-24 overflow-hidden"
            >
                {/* Background decoration */}
                <div className="absolute inset-0 -z-10">
                    <div className="absolute top-1/4 left-0 w-64 h-64 bg-lab-pink/10 rounded-full blur-3xl" />
                    <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-lab-lavender/10 rounded-full blur-3xl" />
                </div>

                {/* Entry panel */}
                <motion.div
                    style={{ opacity: entryOpacity, y: entryY }}
                    className="max-w-4xl mx-auto px-6 text-center mb-16"
                >
                    <div className="inline-block bg-white/60 backdrop-blur-md border border-white/40 
                                    rounded-2xl px-8 py-6 shadow-lg">
                        <h2 className="text-3xl md:text-4xl font-semibold text-lab-text mb-2">
                            Active Specimens
                        </h2>
                        <p className="text-lab-text/60">
                            Systems currently under observation
                        </p>
                    </div>
                </motion.div>

                {/* Specimen Rail */}
                <motion.div
                    style={{ opacity: entryOpacity }}
                    className="relative"
                >
                    {/* Scroll hint gradients - subtle fade */}
                    <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-white/30 to-transparent z-10 pointer-events-none backdrop-blur-sm" />
                    <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-white/30 to-transparent z-10 pointer-events-none backdrop-blur-sm" />

                    {/* Horizontal scrolling rail */}
                    <div
                        ref={railRef}
                        onWheel={handleWheel}
                        className="flex gap-6 overflow-x-auto scrollbar-hide px-16 py-8"
                        style={{
                            scrollSnapType: 'x mandatory',
                            scrollBehavior: 'smooth',
                        }}
                    >
                        {specimens.map((specimen, index) => (
                            <div
                                key={specimen.id}
                                style={{ scrollSnapAlign: 'center' }}
                            >
                                <SpecimenTile specimen={specimen} index={index} />
                            </div>
                        ))}
                    </div>

                    {/* Scroll instruction */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                        className="text-center text-xs text-lab-text/40 mt-4"
                    >
                        Scroll horizontally or use trackpad to explore
                    </motion.p>
                </motion.div>
            </section>

            {/* Detail overlay */}
            <SpecimenDetail />
        </>
    );
}
