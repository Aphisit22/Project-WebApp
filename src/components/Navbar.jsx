import React, { useState } from 'react';
import { Plus, Menu, X, Coffee, Lock, Unlock } from 'lucide-react';

const NAV_ITEMS = [
    { key: 'home', label: 'Home' },
    { key: 'list', label: 'Cafés' },
    { key: 'map', label: 'Map' },
    { key: 'favorites', label: 'Favorites' },
    { key: 'about', label: 'About' },
    { key: 'contact', label: 'Contact' },
];

export default function Navbar({ activeTab, setActiveTab, onAddCafe, isAdmin, onLogin, onLogout }) {
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleNav = (key) => {
        setActiveTab(key);
        setMobileOpen(false);
    };

    return (
        <nav className="fixed w-full z-50 bg-black/70 backdrop-blur-xl border-b border-white/10 px-4 md:px-8 py-3">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                {/* Logo */}
                <button onClick={() => handleNav('home')} className="flex items-center gap-2 group">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#B026FF] to-[#00E5FF] flex items-center justify-center shadow-lg shadow-purple-500/30 group-hover:shadow-purple-500/50 transition-shadow">
                        <Coffee size={18} className="text-white" />
                    </div>
                    <span className="text-lg font-bold tracking-wider hidden sm:block">
                        NP <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B026FF] to-[#00E5FF]">CAFÉ</span> GUIDE
                    </span>
                </button>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-1">
                    {NAV_ITEMS.map(item => (
                        <button
                            key={item.key}
                            onClick={() => handleNav(item.key)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${activeTab === item.key
                                ? 'text-white bg-white/10'
                                : 'text-gray-400 hover:text-white hover:bg-white/5'
                                }`}
                        >
                            {item.label}
                        </button>
                    ))}

                    {/* Admin Toggle */}
                    <button
                        onClick={isAdmin ? onLogout : onLogin}
                        className={`ml-2 p-2 rounded-lg transition-all ${isAdmin ? 'text-green-400 bg-green-400/10 hover:bg-green-400/20' : 'text-gray-500 hover:text-white hover:bg-white/5'}`}
                        title={isAdmin ? "Log out Admin" : "Admin access"}
                    >
                        {isAdmin ? <Unlock size={18} /> : <Lock size={18} />}
                    </button>

                    {/* Add Button (Admin Only) */}
                    {isAdmin && (
                        <button
                            onClick={onAddCafe}
                            className="ml-3 flex items-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-[#B026FF] to-[#7B2FBE] text-white text-sm font-bold shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-105 active:scale-95 transition-all duration-300"
                        >
                            <Plus size={16} /> <span className="hidden lg:inline">เพิ่มคาเฟ่</span>
                        </button>
                    )}
                </div>

                {/* Mobile hamburger */}
                <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 rounded-lg hover:bg-white/10 transition">
                    {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {/* Mobile menu */}
            {mobileOpen && (
                <div className="md:hidden mt-3 pb-4 border-t border-white/10 pt-4 animate-fadeIn">
                    <div className="flex flex-col gap-1">
                        {NAV_ITEMS.map(item => (
                            <button
                                key={item.key}
                                onClick={() => handleNav(item.key)}
                                className={`px-4 py-3 rounded-lg text-sm font-medium text-left transition-all ${activeTab === item.key
                                    ? 'text-white bg-white/10'
                                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                {item.label}
                            </button>
                        ))}

                        <div className="flex items-center justify-between px-4 py-2 mt-2 border-t border-white/5 pt-4">
                            <span className="text-sm text-gray-500">Admin Mode</span>
                            <button
                                onClick={() => {
                                    isAdmin ? onLogout() : onLogin();
                                    setMobileOpen(false);
                                }}
                                className={`p-2 rounded-lg transition-all ${isAdmin ? 'text-green-400 bg-green-400/10' : 'text-gray-400 bg-white/5'}`}
                            >
                                {isAdmin ? <Unlock size={18} /> : <Lock size={18} />}
                            </button>
                        </div>

                        {isAdmin && (
                            <button
                                onClick={() => { onAddCafe(); setMobileOpen(false); }}
                                className="mt-2 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#B026FF] to-[#7B2FBE] text-white text-sm font-bold"
                            >
                                <Plus size={16} /> เพิ่มคาเฟ่
                            </button>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
}
