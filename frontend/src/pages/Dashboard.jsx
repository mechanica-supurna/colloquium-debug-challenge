import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
    LogOut, LayoutDashboard, User as UserIcon, Settings,
    Bell, Shield, Home, BarChart3, UserCircle, ChevronRight,
    Activity, Lock, Clock, Zap
} from 'lucide-react';

const sidebarItems = [
    { icon: Home, label: 'Home', id: 'home' },
    { icon: UserCircle, label: 'Profile', id: 'profile' },
    { icon: BarChart3, label: 'Analytics', id: 'analytics' },
    { icon: Settings, label: 'Settings', id: 'settings' },
];

const Dashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('home');

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-hang-deep text-white font-poppins flex">

            {/* ───── Hover-Expand Sidebar ───── */}
            <aside className="group fixed top-0 left-0 h-screen w-[70px] hover:w-[240px] transition-all duration-300 ease-in-out z-50 flex flex-col py-5 px-2 gap-2 overflow-hidden"
                style={{ background: 'linear-gradient(180deg, rgba(15,23,42,0.95) 0%, rgba(2,6,23,0.98) 100%)', borderRight: '1px solid rgba(255,255,255,0.06)' }}
            >
                {/* Logo */}
                <div className="flex items-center gap-3 px-3 py-3 mb-4">
                    <Shield className="text-hang-neon w-7 h-7 min-w-[28px]" />
                    <span className="font-orbitron font-bold text-lg tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                        HANG<span className="text-hang-neon">AUTH</span>
                    </span>
                </div>

                {/* Menu Items */}
                {sidebarItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`flex items-center gap-4 px-3 py-3 rounded-xl cursor-pointer transition-all duration-200 w-full text-left
                            ${activeTab === item.id
                                ? 'bg-hang-neon/15 text-hang-neon shadow-[inset_0_0_15px_rgba(34,197,94,0.1)]'
                                : 'text-gray-400 hover:bg-white/5 hover:text-white'
                            }`}
                    >
                        <item.icon className="w-5 h-5 min-w-[20px]" />
                        <span className="font-medium text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                            {item.label}
                        </span>
                        {activeTab === item.id && (
                            <ChevronRight className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                        )}
                    </button>
                ))}

                {/* User avatar - pushed to bottom */}
                <div className="mt-auto flex flex-col gap-2">
                    <div className="flex items-center gap-3 px-3 py-3 rounded-xl bg-white/5 border border-white/5">
                        <div className="w-8 h-8 min-w-[32px] rounded-full bg-gradient-to-br from-hang-neon to-green-700 flex items-center justify-center text-hang-deep font-bold font-orbitron text-sm">
                            {user?.username?.[0]?.toUpperCase()}
                        </div>
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap overflow-hidden">
                            <p className="text-sm font-medium text-white leading-tight">{user?.username}</p>
                            <p className="text-xs text-gray-500 leading-tight">{user?.email || 'Warrior'}</p>
                        </div>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-4 px-3 py-3 rounded-xl text-gray-500 hover:bg-hang-error/10 hover:text-hang-error transition-all duration-200 w-full"
                    >
                        <LogOut className="w-5 h-5 min-w-[20px]" />
                        <span className="font-medium text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                            Logout
                        </span>
                    </button>
                </div>
            </aside>

            {/* ───── Main Content ───── */}
            <div className="flex-1 ml-[70px] transition-all duration-300">
                {/* Top Bar */}
                <header className="sticky top-0 z-40 px-8 py-4 flex items-center justify-between border-b border-white/5"
                    style={{ background: 'rgba(2,6,23,0.8)', backdropFilter: 'blur(12px)' }}
                >
                    <div>
                        <h2 className="font-orbitron text-xl uppercase tracking-wider">
                            {sidebarItems.find(i => i.id === activeTab)?.label || 'Dashboard'}
                        </h2>
                        <p className="text-gray-500 text-xs mt-1">System Secured &bull; JWT Active</p>
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="relative p-2 rounded-lg hover:bg-white/5 transition-colors">
                            <Bell className="w-5 h-5 text-gray-400" />
                            <span className="absolute top-1 right-1 w-2 h-2 bg-hang-neon rounded-full"></span>
                        </button>
                    </div>
                </header>

                {/* Page Content */}
                <main className="p-8">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            transition={{ duration: 0.25 }}
                        >
                            {/* Welcome Banner */}
                            <div className="glass rounded-3xl p-8 mb-8 border border-white/5 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-hang-neon/5 rounded-full blur-[100px] -mr-20 -mt-20" />
                                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                                    <div>
                                        <h1 className="text-3xl lg:text-4xl font-orbitron mb-3">
                                            WELCOME, <span className="text-hang-neon">{user?.username?.toUpperCase()}</span>
                                        </h1>
                                        <p className="text-gray-400 max-w-xl text-sm leading-relaxed">
                                            You have conquered the gallows through wisdom and persistence.
                                            Your credentials have been verified via the gamified Hangman protocol.
                                        </p>
                                    </div>
                                    <motion.div
                                        animate={{ y: [0, -8, 0] }}
                                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                                    >
                                        <div className="w-28 h-28 rounded-3xl bg-gradient-to-br from-hang-neon to-green-800 rotate-12 flex items-center justify-center shadow-neon">
                                            <UserIcon className="w-14 h-14 text-hang-deep" />
                                        </div>
                                    </motion.div>
                                </div>
                            </div>

                            {/* Stats Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                                {[
                                    { label: 'Security Level', value: 'Conqueror', icon: Shield, color: 'from-green-500/20 to-green-900/10', iconColor: 'text-hang-neon' },
                                    { label: 'Auth Method', value: 'Hangman', icon: Lock, color: 'from-blue-500/20 to-blue-900/10', iconColor: 'text-blue-400' },
                                    { label: 'Session Time', value: 'Active', icon: Clock, color: 'from-yellow-500/20 to-yellow-900/10', iconColor: 'text-yellow-400' },
                                    { label: 'Threat Level', value: 'None', icon: Zap, color: 'from-purple-500/20 to-purple-900/10', iconColor: 'text-purple-400' },
                                ].map((stat, i) => (
                                    <motion.div
                                        key={i}
                                        whileHover={{ scale: 1.03, y: -2 }}
                                        className={`relative rounded-2xl p-5 border border-white/5 overflow-hidden cursor-default bg-gradient-to-br ${stat.color}`}
                                    >
                                        <div className="flex items-center justify-between mb-3">
                                            <stat.icon className={`${stat.iconColor} w-7 h-7`} />
                                            <Activity className="w-4 h-4 text-gray-600" />
                                        </div>
                                        <p className="text-gray-500 text-xs uppercase tracking-widest font-orbitron">{stat.label}</p>
                                        <h3 className="text-xl font-bold mt-1">{stat.value}</h3>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Activity Panel */}
                            <div className="glass rounded-2xl p-6 border border-white/5">
                                <h3 className="font-orbitron text-sm uppercase tracking-widest text-gray-400 mb-5">Recent Activity</h3>
                                <div className="space-y-4">
                                    {[
                                        { text: 'Hangman protocol completed successfully', time: 'Just now', dot: 'bg-hang-neon' },
                                        { text: 'All 6 hint questions verified', time: '1 min ago', dot: 'bg-hang-neon' },
                                        { text: 'JWT token generated and stored', time: '1 min ago', dot: 'bg-blue-400' },
                                        { text: 'Session initialized', time: '2 min ago', dot: 'bg-purple-400' },
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-4 text-sm">
                                            <span className={`w-2 h-2 rounded-full ${item.dot}`}></span>
                                            <span className="text-gray-300 flex-1">{item.text}</span>
                                            <span className="text-gray-600 text-xs whitespace-nowrap">{item.time}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </main>

                <footer className="p-6 text-center text-gray-700 text-xs font-orbitron uppercase tracking-[0.2em]">
                    System Secured by HangAuth Protocol &copy; 2024
                </footer>
            </div>
        </div>
    );
};

export default Dashboard;
