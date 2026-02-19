import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Hangman = ({ stage }) => {
    // Body parts reveal order: Head, Body, Left Arm, Right Arm, Left Leg, Right Leg
    const bodyParts = [
        // Head (Stage 1)
        <motion.circle
            key="head"
            cx="200"
            cy="80"
            r="25"
            stroke="#22c55e"
            strokeWidth="4"
            fill="transparent"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="drop-shadow-[0_0_8px_rgba(34,197,94,0.8)]"
        />,
        // Body (Stage 2)
        <motion.line
            key="body"
            x1="200"
            y1="105"
            x2="200"
            y2="180"
            stroke="#22c55e"
            strokeWidth="4"
            initial={{ opacity: 0, pathLength: 0 }}
            animate={{ opacity: 1, pathLength: 1 }}
            className="drop-shadow-[0_0_8px_rgba(34,197,94,0.8)]"
        />,
        // Left Arm (Stage 3)
        <motion.line
            key="left-arm"
            x1="200"
            y1="130"
            x2="160"
            y2="160"
            stroke="#22c55e"
            strokeWidth="4"
            initial={{ opacity: 0, pathLength: 0 }}
            animate={{ opacity: 1, pathLength: 1 }}
            className="drop-shadow-[0_0_8px_rgba(34,197,94,0.8)]"
        />,
        // Right Arm (Stage 4)
        <motion.line
            key="right-arm"
            x1="200"
            y1="130"
            x2="240"
            y2="160"
            stroke="#22c55e"
            strokeWidth="4"
            initial={{ opacity: 0, pathLength: 0 }}
            animate={{ opacity: 1, pathLength: 1 }}
            className="drop-shadow-[0_0_8px_rgba(34,197,94,0.8)]"
        />,
        // Left Leg (Stage 5)
        <motion.line
            key="left-leg"
            x1="200"
            y1="180"
            x2="170"
            y2="230"
            stroke="#22c55e"
            strokeWidth="4"
            initial={{ opacity: 0, pathLength: 0 }}
            animate={{ opacity: 1, pathLength: 1 }}
            className="drop-shadow-[0_0_8px_rgba(34,197,94,0.8)]"
        />,
        // Right Leg (Stage 6)
        <motion.line
            key="right-leg"
            x1="200"
            y1="180"
            x2="230"
            y2="230"
            stroke="#22c55e"
            strokeWidth="4"
            initial={{ opacity: 0, pathLength: 0 }}
            animate={{ opacity: 1, pathLength: 1 }}
            className="drop-shadow-[0_0_8px_rgba(34,197,94,0.8)]"
        />
    ];

    return (
        <div className="relative w-full h-full flex items-center justify-center">
            <svg width="300" height="400" viewBox="0 0 300 400" className="w-full h-auto max-w-sm">
                {/* Gallows */}
                <line x1="20" y1="380" x2="280" y2="380" stroke="#475569" strokeWidth="6" />
                <line x1="100" y1="380" x2="100" y2="50" stroke="#475569" strokeWidth="6" />
                <line x1="100" y1="50" x2="200" y2="50" stroke="#475569" strokeWidth="6" />
                <line x1="200" y1="50" x2="200" y2="55" stroke="#475569" strokeWidth="6" />

                {/* Rope */}
                <line x1="200" y1="55" x2="200" y2="60" stroke="#94a3b8" strokeWidth="3" />

                <AnimatePresence>
                    {bodyParts.slice(0, stage)}
                </AnimatePresence>
            </svg>

            {/* Floating particles background effect */}
            <div className="absolute inset-0 pointer-events-none">
                {[...Array(15)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-hang-neon/20 rounded-full"
                        animate={{
                            y: [0, -100],
                            opacity: [0, 0.5, 0],
                            scale: [0, 1.5, 0]
                        }}
                        transition={{
                            duration: Math.random() * 3 + 2,
                            repeat: Infinity,
                            delay: Math.random() * 5
                        }}
                        style={{
                            left: `${Math.random() * 100}%`,
                            bottom: '10%'
                        }}
                    />
                ))}
            </div>
        </div>
    );
};

export default Hangman;
