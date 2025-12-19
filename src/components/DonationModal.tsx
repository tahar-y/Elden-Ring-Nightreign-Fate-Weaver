import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Eye, EyeOff, Key, X } from 'lucide-react';
import React, { useCallback, useState } from 'react';

interface DonationModalProps {
    isOpen: boolean;
    onClose: () => void;
    playButtonSound?: () => void;
}

const OBFUSCATED_UID = 'MTE5Njg0MDIyNQ==';

const decode = (encoded: string): string => {
    try {
        return atob(encoded);
    } catch {
        return '';
    }
};

export const DonationModal: React.FC<DonationModalProps> = ({ isOpen, onClose, playButtonSound }) => {
    const [copiedUID, setCopiedUID] = useState(false);
    const [showUID, setShowUID] = useState(false);
    const [flashCopy, setFlashCopy] = useState(false);

    const handleCopyUID = useCallback(async () => {
        const uid = decode(OBFUSCATED_UID);
        try {
            await navigator.clipboard.writeText(uid);
            setCopiedUID(true);
            setFlashCopy(true);
            playButtonSound?.();
            setTimeout(() => setCopiedUID(false), 2000);
            setTimeout(() => setFlashCopy(false), 500);
        } catch (err) {
            console.warn('Failed to copy:', err);
        }
    }, [playButtonSound]);

    const handleShowUID = useCallback(() => {
        playButtonSound?.();
        setShowUID(true);
    }, [playButtonSound]);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[60] flex items-center justify-center p-4"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className="relative w-full max-w-md bg-[#0d1117] border border-[#afcce1]/40 shadow-[0_0_60px_rgba(0,0,0,0.9)] overflow-hidden rounded-sm"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="absolute top-0 left-0 w-full h-[1px] bg-spectral-400/30" />
                        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-spectral-400/30" />

                        <AnimatePresence>
                            {flashCopy && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 0.3 }}
                                    exit={{ opacity: 0 }}
                                    className="absolute inset-0 bg-spectral-400 pointer-events-none z-50"
                                />
                            )}
                        </AnimatePresence>

                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 text-silver-500 hover:text-spectral-400 transition-colors z-20"
                            aria-label="Close"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <div className="p-8 md:p-10 flex flex-col items-center text-center relative z-10">
                            <h2 className="text-2xl md:text-3xl font-fantasy text-spectral-400 uppercase tracking-widest mb-4">
                                A Ritual Offering
                            </h2>

                            <p className="text-silver-300 font-serif text-sm md:text-base leading-relaxed mb-8 opacity-90">
                                "Even a Tarnished needs support. Offer a Rune to the Weaver to sustain this sanctuary in the mists."
                            </p>

                            <div className="w-44 h-44 bg-white rounded-lg flex items-center justify-center mb-3 p-2">
                                <img
                                    src="/binance-qr.jpg"
                                    alt="Binance QR Code"
                                    className="w-full h-full object-contain"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).style.display = 'none';
                                    }}
                                />
                            </div>
                            <p className="text-xs text-spectral-300 uppercase tracking-widest mb-6">Scan to Offer</p>

                            <div className="w-full bg-[#0d1117]/80 border border-[#afcce1]/30 rounded-lg p-4 mb-6">
                                <p className="text-xs text-silver-500 uppercase tracking-widest mb-2 flex items-center justify-center gap-2">
                                    <Key className="w-3 h-3" /> Binance UID
                                </p>
                                {!showUID ? (
                                    <button
                                        onClick={handleShowUID}
                                        className="flex items-center justify-center gap-2 text-spectral-400 hover:text-spectral-300 transition-colors mx-auto"
                                    >
                                        <Eye className="w-4 h-4" />
                                        <span className="text-sm uppercase tracking-widest">Click to Reveal</span>
                                    </button>
                                ) : (
                                    <div className="flex items-center justify-center gap-3">
                                        <span className="text-spectral-300 font-mono text-lg tracking-wider">
                                            {decode(OBFUSCATED_UID)}
                                        </span>
                                        <button
                                            onClick={handleCopyUID}
                                            className="p-2 bg-transparent hover:bg-spectral-500/20 border border-[#afcce1]/30 hover:border-spectral-400 rounded transition-all duration-200"
                                            aria-label="Copy UID"
                                        >
                                            {copiedUID ? (
                                                <Check className="w-4 h-4 text-green-400" />
                                            ) : (
                                                <Copy className="w-4 h-4 text-silver-400" />
                                            )}
                                        </button>
                                        <button
                                            onClick={() => { playButtonSound?.(); setShowUID(false); }}
                                            className="p-2 hover:bg-spectral-500/20 rounded transition-colors"
                                            aria-label="Hide UID"
                                        >
                                            <EyeOff className="w-4 h-4 text-silver-500 hover:text-silver-300" />
                                        </button>
                                    </div>
                                )}
                                <AnimatePresence>
                                    {copiedUID && (
                                        <motion.p
                                            initial={{ opacity: 0, y: -5 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0 }}
                                            className="text-xs text-spectral-400 mt-2"
                                        >
                                            UID Copied to Clipboard
                                        </motion.p>
                                    )}
                                </AnimatePresence>
                            </div>

                            <a
                                href="https://discord.com/users/829712652325879898"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => playButtonSound?.()}
                                className="group flex items-center gap-3 px-8 py-4 bg-transparent border border-[#afcce1]/40 text-spectral-300 font-fantasy text-base uppercase tracking-widest hover:bg-[#0d1117]/80 hover:border-spectral-400 hover:shadow-[0_0_30px_rgba(90,147,199,0.3)] transition-all duration-300 w-full justify-center"
                            >
                                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                                </svg>
                                <span>Whisper via Discord</span>
                            </a>
                        </div>

                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 pointer-events-none mix-blend-overlay" />
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
