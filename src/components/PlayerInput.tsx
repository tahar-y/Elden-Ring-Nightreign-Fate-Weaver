import { motion } from 'framer-motion';
import React from 'react';

interface PlayerInputProps {
    playerNumber: number;
    value: string;
    onChange: (value: string) => void;
    disabled?: boolean;
}

export const PlayerInput: React.FC<PlayerInputProps> = ({ playerNumber, value, onChange, disabled }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: playerNumber * 0.1 }}
            className="flex flex-col gap-2 w-full max-w-xs relative group"
        >
            <label className="text-spectral-400 font-fantasy text-sm uppercase tracking-widest pl-1">
                Player {playerNumber}
            </label>
            <div className="relative">
                <input
                    type="text"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={`Enter Name...`}
                    disabled={disabled}
                    className="w-full bg-charcoal-800 border-2 border-spectral-200/30 rounded-lg px-4 py-3 text-silver-300 font-sans focus:outline-none focus:border-spectral-400 transition-colors disabled:opacity-50 placeholder-silver-400/30"
                />
                <div className="absolute inset-0 rounded-lg pointer-events-none border border-spectral-400/0 transition-all duration-300 group-focus-within:border-spectral-400/50 group-focus-within:shadow-[0_0_15px_rgba(90,147,199,0.2)]" />
            </div>
        </motion.div>
    );
};
