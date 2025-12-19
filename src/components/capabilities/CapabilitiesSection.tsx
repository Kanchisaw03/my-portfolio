import { motion } from 'framer-motion';
import { capabilities, specimens } from '../../data/specimens';
import { GlassCard } from '../ui/GlassCard';
import { SectionContainer } from '../layout/SectionContainer';

export function CapabilitiesSection() {
    const getLinkedSpecimenTitles = (specimenIds: string[]) => {
        return specimenIds
            .map((id) => specimens.find((s) => s.id === id)?.title)
            .filter(Boolean);
    };

    return (
        <SectionContainer id="capabilities" className="relative">
            {/* Background decoration */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-0 right-1/4 w-72 h-72 bg-lab-cream/40 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-lab-pink/10 rounded-full blur-3xl" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="text-center mb-16"
            >
                <h2 className="text-3xl md:text-4xl font-semibold text-lab-text mb-4">
                    Capabilities
                </h2>
                <p className="text-lab-text/60 max-w-lg mx-auto">
                    Skills refined through practice, applied across projects.
                </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
                {capabilities.map((capability, index) => (
                    <GlassCard key={capability.id} delay={0.1 * index} className="h-full">
                        <h3 className="text-lg font-semibold text-lab-text mb-3">
                            {capability.title}
                        </h3>
                        <p className="text-lab-text/70 text-sm mb-4 leading-relaxed">
                            {capability.description}
                        </p>

                        <div className="pt-3 border-t border-lab-pink/20">
                            <p className="text-xs text-lab-text/50 mb-2">Applied in:</p>
                            <div className="flex flex-wrap gap-2">
                                {getLinkedSpecimenTitles(capability.linkedSpecimens).map((title) => (
                                    <span
                                        key={title}
                                        className="px-2 py-1 text-xs bg-lab-accent/10 text-lab-accent rounded-md font-medium"
                                    >
                                        {title}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </GlassCard>
                ))}
            </div>
        </SectionContainer>
    );
}
