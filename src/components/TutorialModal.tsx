import { AnimatePresence, motion } from 'framer-motion';
import { Scroll } from 'lucide-react';
import React from 'react';

interface TutorialModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const TutorialModal: React.FC<TutorialModalProps> = ({ isOpen, onClose }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 10 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className="relative w-full max-w-lg bg-[rgba(13,20,30,0.95)] border border-spectral-200/50 shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden rounded-sm"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="absolute top-0 left-0 w-full h-[1px] bg-spectral-400/40" />
                        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-spectral-400/40" />

                        <div className="p-8 md:p-10 flex flex-col items-center text-center relative z-10">
                            <div className="mb-6 opacity-80">
                                <div className="w-16 h-[1px] bg-spectral-400/50 mb-4 mx-auto" />
                                <Scroll className="w-12 h-12 text-spectral-400 mx-auto" strokeWidth={1} />
                                <div className="w-16 h-[1px] bg-spectral-400/50 mt-4 mx-auto" />
                            </div>

                            <h2 className="text-2xl md:text-3xl font-fantasy text-spectral-400 uppercase tracking-widest mb-8 border-b border-spectral-400/30 pb-4 w-full">
                                Tutorial: The Rite of Nightreign
                            </h2>

                            <div className="space-y-6 text-silver-200 font-serif leading-relaxed tracking-wide text-sm md:text-base mb-8">
                                <div>
                                    <h3 className="text-spectral-300 uppercase text-xs tracking-[0.2em] mb-1">The Summoning</h3>
                                    <p className="opacity-90">"Inscribe the names of those who would face the night. The fate of the Nightfarers cannot be woven for the nameless."</p>
                                </div>

                                <div>
                                    <h3 className="text-spectral-300 uppercase text-xs tracking-[0.2em] mb-1">The Revelation</h3>
                                    <p className="opacity-90">"Upon the command 'Reveal Fate', the cards shall ascend. Each hero will manifest with their own sigil."</p>
                                </div>

                                <div>
                                    <h3 className="text-spectral-300 uppercase text-xs tracking-[0.2em] mb-1">The Reforging</h3>
                                    <p className="opacity-90">"Should a different fate be desired, 'Reforge Fate' to return the heroes to the mists and begin anew."</p>
                                </div>
                            </div>

                            <button
                                onClick={onClose}
                                className="px-10 py-3 bg-charcoal-800 border border-spectral-400/50 text-spectral-400 font-fantasy text-lg uppercase tracking-widest hover:bg-spectral-800/30 hover:border-spectral-400 hover:text-spectral-300 transition-all duration-300 shadow-[0_0_15px_rgba(90,147,199,0.1)] hover:shadow-[0_0_25px_rgba(90,147,199,0.3)]"
                            >
                                Begin Ritual
                            </button>
                        </div>

                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 pointer-events-none mix-blend-overlay" />
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
