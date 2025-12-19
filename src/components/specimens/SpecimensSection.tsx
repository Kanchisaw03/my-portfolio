import { motion } from 'framer-motion';
import { specimens } from '../../data/specimens';
import { GlassCard } from '../ui/GlassCard';
import { SectionContainer } from '../layout/SectionContainer';
import type { Specimen } from '../../types';

function StatusBadge({ status }: { status: Specimen['status'] }) {
    const colors = {
        Stable: 'bg-green-100 text-green-700 border-green-200',
        Iterating: 'bg-amber-100 text-amber-700 border-amber-200',
        Concept: 'bg-lab-lavender text-purple-700 border-purple-200',
    };

    return (
        <span className={`px-2 py-1 text-xs font-medium rounded-full border ${colors[status]}`}>
            {status}
        </span>
    );
}

function SpecimenCard({ specimen, index }: { specimen: Specimen; index: number }) {
    return (
        <GlassCard delay={0.1 * index} className="h-full">
            <div className="flex items-start justify-between mb-4">
                <span className="text-2xl font-bold text-lab-pink/60">#{specimen.number}</span>
                <StatusBadge status={specimen.status} />
            </div>

            <h3 className="text-xl font-semibold text-lab-text mb-2">{specimen.title}</h3>
            <p className="text-lab-text/70 text-sm mb-4 leading-relaxed">{specimen.description}</p>

            <div className="flex flex-wrap gap-2">
                {specimen.focus.map((tag) => (
                    <span
                        key={tag}
                        className="px-2 py-1 text-xs bg-lab-cream/60 text-lab-text/70 rounded-md"
                    >
                        {tag}
                    </span>
                ))}
            </div>

            {specimen.context && (
                <div className="mt-4 pt-4 border-t border-lab-pink/20">
                    <p className="text-xs text-lab-text/60 leading-relaxed">{specimen.context}</p>
                </div>
            )}
        </GlassCard>
    );
}

export function SpecimensSection() {
    return (
        <SectionContainer id="specimens" className="relative">
            {/* Background decoration */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-1/4 left-0 w-64 h-64 bg-lab-pink/10 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-lab-lavender/10 rounded-full blur-3xl" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="text-center mb-16"
            >
                <h2 className="text-3xl md:text-4xl font-semibold text-lab-text mb-4">
                    Specimens
                </h2>
                <p className="text-lab-text/60 max-w-lg mx-auto">
                    Projects under observation—carefully designed, tested, and refined in the lab.
                </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
                {specimens.map((specimen, index) => (
                    <SpecimenCard key={specimen.id} specimen={specimen} index={index} />
                ))}
            </div>
        </SectionContainer>
    );
}
