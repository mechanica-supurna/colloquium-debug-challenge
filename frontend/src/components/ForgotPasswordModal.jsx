import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Send } from 'lucide-react';
import api from '../utils/api';

const ForgotPasswordModal = ({ isOpen, onClose }) => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await api.post('/auth/forgot-password', { email });
            setMessage({ type: 'success', text: response.data.message });
        } catch (err) {
            setMessage({ type: 'error', text: err.response?.data?.error || 'Something went wrong' });
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="glass w-full max-w-md relative rounded-2xl p-8 border-hang-neon/20 overflow-hidden"
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                >
                    <X className="w-6 h-6" />
                </button>

                <h2 className="text-2xl font-orbitron text-hang-neon mb-2">RESTORE ACCESS</h2>
                <p className="text-gray-400 text-sm mb-6 font-poppins">
                    Enter your warrior email to receive a restoration link.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Your email address"
                            className="w-full bg-hang-deep/50 border border-white/10 rounded-lg pl-10 pr-4 py-3 outline-none focus:border-hang-neon focus:ring-1 focus:ring-hang-neon transition-all"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-hang-neon text-hang-deep font-bold py-3 rounded-lg flex items-center justify-center space-x-2 hover:bg-green-600 transition-colors shadow-neon"
                    >
                        {loading ? (
                            <div className="w-5 h-5 border-2 border-hang-deep border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                            <>
                                <span>Send Reset Link</span>
                                <Send className="w-4 h-4" />
                            </>
                        )}
                    </button>
                </form>

                <AnimatePresence>
                    {message && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`mt-6 p-4 rounded-lg text-sm text-center ${message.type === 'success' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                                }`}
                        >
                            {message.text}
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
};

export default ForgotPasswordModal;
