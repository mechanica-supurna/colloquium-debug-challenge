import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';

const ErrorBox = ({ message }) => {
    return (
        <motion.div
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 10, opacity: 0 }}
            className="mt-4 p-4 bg-hang-error/20 border border-hang-error/40 rounded-lg flex items-center space-x-3 shadow-lg"
        >
            <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
            >
                <AlertCircle className="text-hang-error w-5 h-5" />
            </motion.div>
            <span className="text-hang-error font-medium text-sm font-poppins">
                {message}
            </span>
        </motion.div>
    );
};

export default ErrorBox;
