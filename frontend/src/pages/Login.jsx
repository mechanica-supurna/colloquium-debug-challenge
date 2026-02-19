import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import Hangman from '../components/Hangman';
import QuestionBox from '../components/QuestionBox';
import ErrorBox from '../components/ErrorBox';
import ForgotPasswordModal from '../components/ForgotPasswordModal';
import { User, ShieldCheck, Sparkles } from 'lucide-react';

const Login = () => {
    const [username, setUsername] = useState('');
    const [step, setStep] = useState(1); // 1: Username, 2: Hints, 3: Success
    const [hints, setHints] = useState([]);
    const [currentHintIndex, setCurrentHintIndex] = useState(0);
    const [currentAnswer, setCurrentAnswer] = useState('');
    const [stage, setStage] = useState(0);
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleUsernameSubmit = async (e) => {
        e.preventDefault();
        if (!username) return;
        setIsLoading(true);
        setError(null);
        try {
            const response = await api.post('/auth/hints', { username });
            setHints(response.data.questions);
            setStep(2);
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to fetch clues');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAnswerSubmit = async () => {
        setIsLoading(true);
        setError(null);
        try {
            await api.post('/auth/verify-hint', {
                username,
                questionIndex: currentHintIndex,
                answer: currentAnswer
            });

            // Success: Next stage
            const nextStage = stage + 1;
            setStage(nextStage);
            setCurrentAnswer('');

            if (currentHintIndex < hints.length - 1) {
                setCurrentHintIndex(prev => prev + 1);
            } else {
                // All hints completed
                handleLogin();
            }
        } catch (err) {
            setError(err.response?.data?.error || 'Wrong answer. The noose tightens...');
        } finally {
            setIsLoading(false);
        }
    };

    const handleLogin = async () => {
        try {
            const response = await api.post('/auth/login', { username });
            login(response.data.user, response.data.token);
            setStep(3);
            setTimeout(() => navigate('/dashboard'), 2000);
        } catch (err) {
            setError('Final authentication failed');
        }
    };

    return (
        <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 overflow-hidden bg-hang-deep text-white font-poppins">
            {/* Left Side: Hangman Section */}
            <div
                className="relative flex items-center justify-center p-8 lg:p-12 cursor-pointer transition-all hover:bg-white/5"
                onClick={() => setShowModal(true)}
                title="Forgotten your soul? Click to reset."
            >
                <div className="absolute inset-0 bg-gradient-to-br from-hang-dark/40 to-hang-deep -z-10" />
                <Hangman stage={stage} />

                <div className="absolute bottom-10 text-center">
                    <p className="text-gray-500 text-xs font-orbitron tracking-widest uppercase animate-pulse">
                        Click Hangman if you've forgotten your password
                    </p>
                </div>
            </div>

            {/* Right Side: Login Section */}
            <div className="flex items-center justify-center p-6 lg:p-12">
                <div className="glass w-full max-w-md rounded-2xl p-8 lg:p-10 border-white/20 shadow-2xl relative overflow-hidden">
                    {/* Animated background glow */}
                    <div className={`absolute top-0 right-0 w-32 h-32 blur-[60px] rounded-full -mr-16 -mt-16 transition-colors duration-500 ${error ? 'bg-hang-error/30' : 'bg-hang-neon/20'}`} />

                    <div className="relative z-10">
                        <div className="flex items-center space-x-3 mb-8">
                            <ShieldCheck className="text-hang-neon w-8 h-8" />
                            <h1 className="text-3xl font-orbitron font-bold tracking-tighter">
                                HANGA<span className="text-hang-neon">UTH</span>
                            </h1>
                        </div>

                        <AnimatePresence mode="wait">
                            {step === 1 ? (
                                <motion.div
                                    key="username-step"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                >
                                    <h2 className="text-xl font-orbitron mb-2 uppercase tracking-wide">Enter the Realm</h2>
                                    <p className="text-gray-400 text-sm mb-6">Identify yourself, warrior.</p>

                                    <form onSubmit={handleUsernameSubmit} className="space-y-4">
                                        <div className="relative group">
                                            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-hang-neon transition-colors w-5 h-5" />
                                            <input
                                                type="text"
                                                required
                                                value={username}
                                                onChange={(e) => setUsername(e.target.value)}
                                                placeholder="Enter your warrior name..."
                                                className="w-full bg-hang-deep/50 border border-white/10 rounded-lg pl-10 pr-4 py-4 outline-none focus:border-hang-neon focus:ring-1 focus:ring-hang-neon transition-all font-poppins text-lg"
                                            />
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={isLoading || !username}
                                            className="w-full bg-hang-neon hover:bg-green-600 disabled:bg-gray-700 disabled:cursor-not-allowed text-hang-deep font-bold py-4 rounded-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] font-orbitron uppercase tracking-widest shadow-lg"
                                        >
                                            {isLoading ? 'Seeking Soul...' : 'Find Clues'}
                                        </button>

                                        {error && <ErrorBox message={error} />}
                                    </form>
                                </motion.div>
                            ) : step === 2 ? (
                                <motion.div
                                    key="hint-step"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                >
                                    <div className="mb-6 flex items-center justify-between">
                                        <div>
                                            <h2 className="text-xl font-orbitron uppercase tracking-wide">Unlock the Gallow</h2>
                                            <p className="text-gray-400 text-sm">Clue {currentHintIndex + 1} of {hints.length}</p>
                                        </div>
                                        <div className="w-12 h-12 rounded-full border-2 border-hang-neon/30 flex items-center justify-center text-hang-neon font-bold text-lg font-orbitron">
                                            {stage}
                                        </div>
                                    </div>

                                    <QuestionBox
                                        question={hints[currentHintIndex]}
                                        answer={currentAnswer}
                                        onAnswerChange={setCurrentAnswer}
                                        onSubmit={handleAnswerSubmit}
                                        isLoading={isLoading}
                                    />

                                    <AnimatePresence>
                                        {error && <ErrorBox key="error" message={error} />}
                                    </AnimatePresence>

                                    <div className="mt-8 pt-6 border-t border-white/5">
                                        <button
                                            onClick={() => setStep(1)}
                                            className="text-gray-500 hover:text-white text-xs uppercase tracking-widest transition-colors font-orbitron"
                                        >
                                            &larr; Start over
                                        </button>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="success-step"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-center py-10"
                                >
                                    <motion.div
                                        animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.2, 1] }}
                                        transition={{ duration: 0.5, repeat: 2 }}
                                        className="inline-block mb-6"
                                    >
                                        <Sparkles className="text-hang-neon w-20 h-20" />
                                    </motion.div>
                                    <h2 className="text-3xl font-orbitron text-hang-neon mb-4">SUCCESS</h2>
                                    <p className="text-gray-300">The gallow has been conquered. Welcome back, {username}.</p>
                                    <div className="mt-10 flex justify-center">
                                        <div className="w-8 h-8 border-4 border-hang-neon border-t-transparent rounded-full animate-spin"></div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            <ForgotPasswordModal isOpen={showModal} onClose={() => setShowModal(false)} />
        </div>
    );
};

export default Login;
