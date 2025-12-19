import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import type { Specimen } from '../../types';
import { useScrollContext } from '../../context/ScrollContext';

// Chapter 1: Origin Snapshot
function OriginChapter({ specimen }: { specimen: Specimen }) {
    return (
        <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-[60vh] flex items-center justify-center px-8 py-16"
        >
            <div className="max-w-2xl text-center">
                <span className="text-xs font-medium text-lab-accent mb-4 block tracking-widest uppercase">
                    Origin Snapshot
                </span>
                <div className="space-y-6 text-lab-text/80">
                    <p className="text-lg leading-relaxed">
                        <span className="font-medium text-lab-text">Why this exists: </span>
                        {specimen.chapters.origin.problem}
                    </p>
                    <p className="text-lg leading-relaxed">
                        <span className="font-medium text-lab-text">Designed for: </span>
                        {specimen.chapters.origin.audience}
                    </p>
                    <p className="text-lg leading-relaxed">
                        <span className="font-medium text-lab-text">Purpose: </span>
                        {specimen.chapters.origin.why}
                    </p>
                </div>
            </div>
        </motion.section>
    );
}

// Chapter 2: System X-Ray
function SystemXRayChapter({ specimen }: { specimen: Specimen }) {
    return (
        <motion.section
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            className="min-h-[80vh] flex items-center justify-center px-8 py-16"
        >
            <div className="max-w-3xl w-full">
                <span className="text-xs font-medium text-lab-accent mb-8 block tracking-widest uppercase text-center">
                    System X-Ray
                </span>

                <div className="relative flex flex-col items-center gap-3">
                    {specimen.chapters.systemLayers.map((layer, index) => (
                        <motion.div
                            key={layer.name}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.4 }}
                            className="relative w-full max-w-md"
                            style={{
                                transform: `translateZ(${(specimen.chapters.systemLayers.length - index) * 5}px)`,
                            }}
                        >
                            <div
                                className="bg-gradient-to-r from-lab-pink/20 via-lab-lavender/20 to-lab-pink/20 
                                           border border-white/40 rounded-xl py-4 px-6
                                           backdrop-blur-sm shadow-sm"
                            >
                                <span className="text-sm font-medium text-lab-text">
                                    {layer.name}
                                </span>
                            </div>

                            {/* Connection line */}
                            {index < specimen.chapters.systemLayers.length - 1 && (
                                <div className="absolute left-1/2 -bottom-3 w-px h-3 bg-lab-pink/30" />
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.section>
    );
}

// Chapter 3: Decision Log
function DecisionLogChapter({ specimen }: { specimen: Specimen }) {
    const hasExploratoryDecisions = specimen.chapters.decisions.some(d => d.isExploratory);

    return (
        <motion.section
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            className="min-h-[80vh] flex items-center justify-center px-8 py-16"
        >
            <div className="max-w-2xl w-full">
                <span className="text-xs font-medium text-lab-accent mb-2 block tracking-widest uppercase text-center">
                    Decision Log
                </span>
                {hasExploratoryDecisions && (
                    <p className="text-xs text-lab-text/50 text-center mb-8">
                        Exploratory decisions — this is thinking, not shipping
                    </p>
                )}

                <div className="relative">
                    {/* Timeline line */}
                    <div className="absolute left-6 top-0 bottom-0 w-px bg-lab-pink/20" />

                    <div className="space-y-6">
                        {specimen.chapters.decisions.map((decision, index) => (
                            <motion.div
                                key={decision.title}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.4 }}
                                className="relative pl-16"
                            >
                                {/* Timeline dot */}
                                <div className="absolute left-4 top-2 w-4 h-4 rounded-full bg-lab-pink/40 border-2 border-white" />

                                <div className="bg-white/50 backdrop-blur-sm border border-white/40 rounded-xl p-5">
                                    <div className="flex items-start justify-between gap-4 mb-3">
                                        <h4 className="font-medium text-lab-text">
                                            {decision.title}
                                        </h4>
                                        <span className="text-xs text-lab-text/40">
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                    </div>

                                    <p className="text-sm text-lab-text/70 mb-2">
                                        <span className="text-lab-accent">Reason:</span> {decision.reason}
                                    </p>
                                    <p className="text-sm text-lab-text/60">
                                        <span className="text-lab-rose">Tradeoff:</span> {decision.tradeoff}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </motion.section>
    );
}

// Chapter 4: Outcome + Status
function OutcomeChapter({ specimen }: { specimen: Specimen }) {
    return (
        <motion.section
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            className="min-h-[60vh] flex items-center justify-center px-8 py-16"
        >
            <div className="max-w-lg w-full">
                <div className="bg-white/60 backdrop-blur-md border border-white/40 rounded-2xl p-8 shadow-lg">
                    <span className="text-xs font-medium text-lab-accent mb-4 block tracking-widest uppercase">
                        Current State
                    </span>

                    <div className="mb-6">
                        <span className="inline-block px-3 py-1 text-sm font-medium bg-lab-pink/20 text-lab-text rounded-full">
                            {specimen.chapters.currentState.status}
                        </span>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <h4 className="text-sm font-medium text-lab-text mb-2">What works well</h4>
                            <ul className="space-y-1">
                                {specimen.chapters.currentState.worksWell.map((item) => (
                                    <li key={item} className="text-sm text-lab-text/70 flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {specimen.chapters.currentState.refactorNext && (
                            <div>
                                <h4 className="text-sm font-medium text-lab-text mb-2">What I would refactor next</h4>
                                <ul className="space-y-1">
                                    {specimen.chapters.currentState.refactorNext.map((item) => (
                                        <li key={item} className="text-sm text-lab-text/60 flex items-center gap-2">
                                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </motion.section>
    );
}

export function SpecimenDetail() {
    const { activeSpecimen, isSpecimenDetailOpen, closeSpecimenDetail } = useScrollContext();

    return (
        <AnimatePresence>
            {isSpecimenDetailOpen && activeSpecimen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="fixed inset-0 z-50 bg-lab-base/95 backdrop-blur-sm overflow-y-auto"
                >
                    {/* Close button */}
                    <motion.button
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        onClick={closeSpecimenDetail}
                        className="fixed top-6 right-6 z-50 p-3 bg-white/60 backdrop-blur-md 
                                   border border-white/40 rounded-full shadow-lg
                                   hover:bg-white/80 transition-colors cursor-pointer"
                    >
                        <X className="w-5 h-5 text-lab-text" />
                    </motion.button>

                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="sticky top-0 z-40 py-6 px-8 bg-lab-base/80 backdrop-blur-md border-b border-lab-pink/10"
                    >
                        <div className="max-w-4xl mx-auto flex items-center gap-4">
                            <span className="text-2xl font-bold text-lab-pink/40">
                                #{activeSpecimen.number}
                            </span>
                            <h2 className="text-2xl font-semibold text-lab-text">
                                {activeSpecimen.title}
                            </h2>
                        </div>
                    </motion.div>

                    {/* Chapters */}
                    <div className="max-w-4xl mx-auto">
                        <OriginChapter specimen={activeSpecimen} />
                        <SystemXRayChapter specimen={activeSpecimen} />
                        <DecisionLogChapter specimen={activeSpecimen} />
                        <OutcomeChapter specimen={activeSpecimen} />
                    </div>

                    {/* Close footer */}
                    <div className="py-16 text-center">
                        <button
                            onClick={closeSpecimenDetail}
                            className="px-6 py-3 bg-white/60 text-lab-text rounded-full font-medium 
                                       border border-lab-pink/40 shadow-soft transition-all duration-300
                                       hover:bg-white/80 hover:shadow-lg cursor-pointer"
                        >
                            ← Back to specimens
                        </button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
