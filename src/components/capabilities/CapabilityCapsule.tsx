import { motion } from 'framer-motion';
import type { Capability } from '../../types';
import { useScrollContext } from '../../context/ScrollContext';
import { specimens } from '../../data/specimens';

interface CapabilityCapsuleProps {
    capability: Capability;
    index: number;
}

export function CapabilityCapsule({ capability, index }: CapabilityCapsuleProps) {
    const { highlightSpecimens, clearHighlights } = useScrollContext();

    const linkedSpecimenTitles = capability.linkedSpecimens
        .map((id) => specimens.find((s) => s.id === id)?.title)
        .filter(Boolean);

    const handleMouseEnter = () => {
        highlightSpecimens(capability.linkedSpecimens);
    };

    const handleMouseLeave = () => {
        clearHighlights();
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: index * 0.1, duration: 0.5, ease: 'easeOut' }}
            whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="bg-white/50 backdrop-blur-sm border border-white/40 rounded-2xl p-6
                       shadow-sm hover:shadow-md transition-all duration-300 cursor-default"
        >
            {/* Title */}
            <h3 className="text-lg font-semibold text-lab-text mb-2">
                {capability.title}
            </h3>

            {/* What it enables */}
            <p className="text-sm text-lab-accent font-medium mb-3">
                Enables: {capability.enables}
            </p>

            {/* Description */}
            <p className="text-sm text-lab-text/60 leading-relaxed mb-4">
                {capability.description}
            </p>

            {/* Applied in */}
            <div className="pt-3 border-t border-lab-pink/10">
                <p className="text-xs text-lab-text/40 mb-2">Applied in:</p>
                <div className="flex flex-wrap gap-2">
                    {linkedSpecimenTitles.map((title) => (
                        <span
                            key={title}
                            className="px-2 py-1 text-xs bg-lab-accent/10 text-lab-accent 
                                       rounded-md font-medium"
                        >
                            {title}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}
