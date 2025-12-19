import { AnimatePresence, motion } from 'framer-motion';
import React from 'react';

import type { Hero } from '../types';

interface HeroCardProps {
    hero: Hero | null;
    playerName?: string;
    isRevealed: boolean;
}

export const HeroCard: React.FC<HeroCardProps> = ({ hero, playerName, isRevealed }) => {
    const clipPathStyle = 'polygon(0 0, 85% 0, 100% 10%, 100% 100%, 15% 100%, 0 90%)';

    return (
        <div className="relative w-64 h-[28rem] group animate-float">
            <AnimatePresence>
                {!isRevealed && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8 }}
                        className="absolute inset-0 flex flex-col items-center justify-center bg-charcoal-900/40"
                        style={{ clipPath: clipPathStyle }}
                    >
                        <div className="absolute inset-0 border-2 border-charcoal-600/50" style={{ clipPath: clipPathStyle }} />
                        <div className="text-center z-10 opacity-40">
                            <div className="w-16 h-16 rounded-full border border-silver-500/20 mb-4 mx-auto flex items-center justify-center">
                                <span className="text-3xl font-fantasy text-silver-600">?</span>
                            </div>
                            <p className="font-fantasy text-silver-500 tracking-widest text-sm uppercase">Fate Unrevealed</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {isRevealed && playerName && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 0.6, y: 0 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="absolute -top-8 left-0 w-full text-center z-20 pointer-events-none"
                >
                    <span className="font-serif text-spectral-400 text-xs uppercase tracking-[0.2em]">
                        {playerName}&apos;s Fate
                    </span>
                </motion.div>
            )}

            <motion.div
                initial={{ opacity: 0, y: 60, scale: 0.95 }}
                animate={{
                    opacity: isRevealed ? 1 : 0,
                    y: isRevealed ? 0 : 60,
                    scale: isRevealed ? 1 : 0.95
                }}
                transition={{
                    duration: 1.2,
                    ease: "easeOut",
                }}
                className="absolute inset-0 w-full h-full filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.9)]"
            >
                {hero && (
                    <div
                        className="w-full h-full relative bg-charcoal-800 isolate overflow-hidden"
                        style={{ clipPath: clipPathStyle }}
                    >
                        <div
                            className="absolute inset-0 z-0 mix-blend-soft-light"
                            style={{ backgroundColor: hero.color, opacity: 0.3 }}
                        />

                        <motion.div
                            className="absolute inset-0 z-30 pointer-events-none"
                            animate={{ opacity: [0, 0.4, 0] }}
                            transition={{ delay: 0.2, duration: 2.5, times: [0, 0.1, 1] }}
                            style={{ backgroundColor: hero.color, mixBlendMode: 'screen' }}
                        />

                        <div className="absolute inset-0 p-[2px] bg-gradient-to-b from-silver-400 to-charcoal-600" style={{ clipPath: clipPathStyle }}>
                            <div className="w-full h-full bg-charcoal-900 relative" style={{ clipPath: clipPathStyle }}>
                                <div className="absolute inset-0">
                                    <img
                                        src={hero.imageSrc}
                                        alt={hero.name}
                                        className="w-full h-full object-cover grayscale-[0.3] contrast-110 brightness-90 animate-subtle-zoom"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-transparent to-charcoal-900/40" />
                                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
                                </div>

                                <div
                                    className="absolute inset-0 opacity-40 mix-blend-overlay"
                                    style={{
                                        background: `linear-gradient(to bottom, transparent, ${hero.color} 90%)`
                                    }}
                                />

                                <div className="absolute top-0 left-0 w-full z-20 text-center pt-4 opacity-50">
                                    <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-spectral-400/50 to-transparent mb-1" />
                                </div>

                                <div className="absolute bottom-0 left-0 w-full p-6 text-left z-20 bg-gradient-to-t from-charcoal-950 via-charcoal-900/80 to-transparent pt-12">
                                    <h3
                                        className="font-fantasy font-bold text-silver-200 uppercase mb-1 drop-shadow-lg leading-tight px-1 overflow-hidden whitespace-nowrap text-ellipsis"
                                        style={{ fontSize: 'clamp(0.8rem, 2vw, 1.1rem)', letterSpacing: '0.05em' }}
                                    >
                                        {hero.name}
                                    </h3>
                                    <div className="flex items-center gap-2 mb-3 opacity-90">
                                        <div className="h-[2px] w-8 rounded-full" style={{ backgroundColor: hero.color }} />
                                        <div className="h-[1px] flex-1 bg-silver-500/20" />
                                    </div>

                                    <p className="text-[0.65rem] text-silver-300 font-sans leading-relaxed uppercase tracking-[0.15em] line-clamp-3 opacity-80">
                                        {hero.description}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none z-30 opacity-50" />
                    </div>
                )}
            </motion.div>
        </div>
    );
};
