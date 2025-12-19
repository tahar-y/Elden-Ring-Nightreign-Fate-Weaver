import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Key, Eye, EyeOff, Copy, Check } from 'lucide-react';

// Obfuscated data (base64 encoded to prevent simple scraping)
// Email: taharyounes01@gmail.com -> dGFoYXJ5b3VuZXMwMUBnbWFpbC5jb20=
// UID: 1196840225 -> MTE5Njg0MDIyNQ==
const OBFUSCATED_EMAIL = 'dGFoYXJ5b3VuZXMwMUBnbWFpbC5jb20=';
const OBFUSCATED_UID = 'MTE5Njg0MDIyNQ==';

// Decode function
const decode = (encoded: string): string => {
    try {
        return atob(encoded);
    } catch {
        return '';
    }
};

interface ContactSectionProps {
    playButtonSound?: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ playButtonSound }) => {
    const [showUID, setShowUID] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleShowUID = useCallback(() => {
        playButtonSound?.();
        setShowUID(true);
    }, [playButtonSound]);

    const handleCopyUID = useCallback(async () => {
        const uid = decode(OBFUSCATED_UID);
        try {
            await navigator.clipboard.writeText(uid);
            setCopied(true);
            playButtonSound?.();
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.warn('Failed to copy:', err);
        }
    }, [playButtonSound]);

    const handleEmailClick = useCallback(() => {
        playButtonSound?.();
        const email = decode(OBFUSCATED_EMAIL);
        // Trigger mailto via dynamically created link
        const link = document.createElement('a');
        link.href = `mailto:${email}`;
        link.click();
    }, [playButtonSound]);

    return (
        <section className="w-full max-w-lg mx-auto px-4 py-12 text-center">
            {/* Section Header */}
            <div className="mb-8">
                <div className="w-16 h-[1px] bg-spectral-400/40 mx-auto mb-4" />
                <h2 className="text-xl md:text-2xl font-fantasy text-spectral-400 uppercase tracking-widest mb-2">
                    Inquire of the Weaver
                </h2>
                <p className="text-silver-400 font-serif text-sm opacity-80">
                    Reach out through the mists
                </p>
                <div className="w-16 h-[1px] bg-spectral-400/40 mx-auto mt-4" />
            </div>

            {/* Contact Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                {/* Email Button */}
                <button
                    onClick={handleEmailClick}
                    className="group flex items-center gap-3 px-6 py-3 bg-transparent border border-spectral-200/40 text-spectral-300 font-fantasy text-sm uppercase tracking-widest hover:bg-spectral-800/30 hover:border-spectral-400/70 hover:shadow-[0_0_20px_rgba(90,147,199,0.2)] transition-all duration-300 w-full sm:w-auto justify-center"
                >
                    <Mail className="w-4 h-4 group-hover:text-spectral-200 transition-colors" />
                    <span>Contact via Email</span>
                </button>

                {/* UID Button/Reveal */}
                <div className="flex items-center gap-2 w-full sm:w-auto justify-center">
                    {!showUID ? (
                        <button
                            onClick={handleShowUID}
                            className="group flex items-center gap-3 px-6 py-3 bg-transparent border border-spectral-200/40 text-spectral-300 font-fantasy text-sm uppercase tracking-widest hover:bg-spectral-800/30 hover:border-spectral-400/70 hover:shadow-[0_0_20px_rgba(90,147,199,0.2)] transition-all duration-300 w-full justify-center"
                        >
                            <Key className="w-4 h-4 group-hover:text-spectral-200 transition-colors" />
                            <span>Show Binance UID</span>
                            <Eye className="w-4 h-4 opacity-60" />
                        </button>
                    ) : (
                        <AnimatePresence>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="flex items-center gap-2 px-4 py-3 bg-charcoal-800/80 border border-spectral-400/30 rounded"
                            >
                                <Key className="w-4 h-4 text-spectral-400" />
                                <span className="font-mono text-spectral-200 tracking-wider">
                                    {decode(OBFUSCATED_UID)}
                                </span>
                                <button
                                    onClick={handleCopyUID}
                                    className="p-1.5 hover:bg-spectral-800/50 rounded transition-colors"
                                    aria-label="Copy UID"
                                >
                                    {copied ? (
                                        <Check className="w-4 h-4 text-green-400" />
                                    ) : (
                                        <Copy className="w-4 h-4 text-silver-400 hover:text-spectral-300" />
                                    )}
                                </button>
                                <button
                                    onClick={() => { playButtonSound?.(); setShowUID(false); }}
                                    className="p-1.5 hover:bg-spectral-800/50 rounded transition-colors"
                                    aria-label="Hide UID"
                                >
                                    <EyeOff className="w-4 h-4 text-silver-500 hover:text-silver-300" />
                                </button>
                            </motion.div>
                        </AnimatePresence>
                    )}
                </div>
            </div>

            {/* Copy Notification */}
            <AnimatePresence>
                {copied && (
                    <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="text-xs text-spectral-400 mt-4"
                    >
                        UID Copied to Clipboard
                    </motion.p>
                )}
            </AnimatePresence>
        </section>
    );
};
