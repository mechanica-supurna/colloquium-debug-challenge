import React from 'react';
import { motion } from 'framer-motion';

const QuestionBox = ({ question, answer, onAnswerChange, onSubmit, isLoading }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-xl p-6 shadow-neon border-hang-neon/30 mt-6"
        >
            <h3 className="text-hang-neon font-orbitron text-lg mb-4 tracking-wider uppercase">
                Hint Question
            </h3>
            <p className="text-gray-300 mb-6 text-sm italic font-poppins">
                "{question}"
            </p>
            <div className="space-y-4">
                <input
                    type="text"
                    value={answer}
                    onChange={(e) => onAnswerChange(e.target.value)}
                    placeholder="Enter the secret answer..."
                    className="w-full bg-hang-deep/50 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-hang-neon focus:ring-1 focus:ring-hang-neon transition-all text-white font-poppins"
                />
                <button
                    onClick={onSubmit}
                    disabled={isLoading || !answer}
                    className="w-full bg-hang-neon hover:bg-green-600 disabled:bg-gray-700 disabled:cursor-not-allowed text-hang-deep font-bold py-3 rounded-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] font-orbitron uppercase tracking-widest shadow-lg"
                >
                    {isLoading ? 'Verifying...' : 'Verify Answer'}
                </button>
            </div>
        </motion.div>
    );
};

export default QuestionBox;
