import { motion } from 'framer-motion';
import type { Specimen } from '../../types';
import { useScrollContext } from '../../context/ScrollContext';

interface SpecimenTileProps {
    specimen: Specimen;
    index: number;
}

export function SpecimenTile({ specimen, index }: SpecimenTileProps) {
    const { openSpecimenDetail, highlightedSpecimenIds } = useScrollContext();

    const isHighlighted = highlightedSpecimenIds.length === 0 ||
        highlightedSpecimenIds.includes(specimen.id);
    const isDimmed = highlightedSpecimenIds.length > 0 && !isHighlighted;

    const statusColors = {
        Stable: 'bg-green-100/80 text-green-700 border-green-200/50',
        Iterating: 'bg-amber-100/80 text-amber-700 border-amber-200/50',
        Concept: 'bg-lab-lavender/80 text-purple-700 border-purple-200/50',
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 30, rotateX: -5 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: index * 0.1, duration: 0.5, ease: 'easeOut' }}
            whileHover={{
                y: -8,
                scale: 1.02,
                transition: { duration: 0.2 }
            }}
            onClick={() => openSpecimenDetail(specimen)}
            className={`
                relative flex-shrink-0 w-[320px] h-[400px] cursor-pointer
                bg-white/60 backdrop-blur-md border border-white/40 rounded-2xl
                shadow-lg hover:shadow-xl transition-all duration-300
                ${isDimmed ? 'opacity-40 scale-95' : ''}
            `}
            style={{
                transformStyle: 'preserve-3d',
                perspective: '1000px',
            }}
        >
            {/* Floral micro-ornament corners */}
            <div className="absolute top-3 left-3 w-6 h-6 opacity-20">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-lab-accent">
                    <path d="M12 2C12 2 10 6 6 8C10 10 12 14 12 14C12 14 14 10 18 8C14 6 12 2 12 2Z" strokeWidth="1" />
                </svg>
            </div>
            <div className="absolute bottom-3 right-3 w-6 h-6 opacity-20 rotate-180">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-lab-accent">
                    <path d="M12 2C12 2 10 6 6 8C10 10 12 14 12 14C12 14 14 10 18 8C14 6 12 2 12 2Z" strokeWidth="1" />
                </svg>
            </div>

            <div className="p-6 h-full flex flex-col">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                    <span className="text-3xl font-bold text-lab-pink/40">
                        #{specimen.number}
                    </span>
                    <span className={`px-3 py-1 text-xs font-medium rounded-full border ${statusColors[specimen.status]}`}>
                        {specimen.status}
                    </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-lab-text mb-3">
                    {specimen.title}
                </h3>

                {/* Description - visible by default */}
                <p className="text-sm text-lab-text/60 leading-relaxed mb-4 flex-grow">
                    {specimen.description}
                </p>

                {/* Focus tags - fade in on hover */}
                <motion.div
                    initial={{ opacity: 0.5 }}
                    whileHover={{ opacity: 1 }}
                    className="flex flex-wrap gap-2 mt-auto"
                >
                    {specimen.focus.map((tag) => (
                        <span
                            key={tag}
                            className="px-2 py-1 text-xs bg-lab-cream/60 text-lab-text/70 rounded-md"
                        >
                            {tag}
                        </span>
                    ))}
                </motion.div>

                {/* Hover indicator */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="absolute bottom-6 left-6 right-6 text-center"
                >
                    <span className="text-xs text-lab-accent font-medium">
                        Click to open case file →
                    </span>
                </motion.div>
            </div>
        </motion.div>
    );
}
