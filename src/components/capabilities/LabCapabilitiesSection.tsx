import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { capabilities } from '../../data/specimens';
import { CapabilityCapsule } from './CapabilityCapsule';

export function LabCapabilitiesSection() {
    const sectionRef = useRef<HTMLElement>(null);

    // Scroll progress for entry animation
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start end', 'start center'],
    });

    const entryOpacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
    const entryY = useTransform(scrollYProgress, [0, 0.5], [40, 0]);

    return (
        <section
            ref={sectionRef}
            id="capabilities"
            className="relative min-h-screen py-24"
        >
            {/* Background decoration - slightly warmer */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-0 right-1/4 w-72 h-72 bg-lab-cream/50 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-lab-pink/15 rounded-full blur-3xl" />
            </div>

            <div className="max-w-5xl mx-auto px-6">
                {/* Header with ambient bunny reference */}
                <motion.div
                    style={{ opacity: entryOpacity, y: entryY }}
                    className="text-center mb-16"
                >
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <h2 className="text-3xl md:text-4xl font-semibold text-lab-text">
                            Lab Capabilities
                        </h2>

                        {/* Subtle bunny presence - ear silhouette */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.5, duration: 0.5 }}
                            className="relative"
                        >
                            <svg
                                width="20"
                                height="28"
                                viewBox="0 0 20 28"
                                fill="none"
                                className="text-lab-pink/30"
                            >
                                {/* Simple bunny ear silhouette */}
                                <ellipse cx="10" cy="14" rx="6" ry="14" fill="currentColor" />
                                <ellipse cx="10" cy="12" rx="3" ry="10" fill="#FAE9EC" />
                            </svg>
                        </motion.div>
                    </div>

                    <p className="text-lab-text/60 max-w-lg mx-auto">
                        Capabilities developed through experimentation
                    </p>

                    {/* Ambient lab assistant note */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="text-xs text-lab-text/30 mt-4 italic"
                    >
                        Lab assistant active
                    </motion.p>
                </motion.div>

                {/* Capability capsules grid */}
                <motion.div
                    style={{ opacity: entryOpacity }}
                    className="grid md:grid-cols-2 gap-6"
                >
                    {capabilities.map((capability, index) => (
                        <CapabilityCapsule
                            key={capability.id}
                            capability={capability}
                            index={index}
                        />
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
