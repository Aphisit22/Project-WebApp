import React, { useState, useEffect, useRef } from 'react';
import { X, Lock, ShieldCheck } from 'lucide-react';

export default function AdminLoginModal({ onClose, onLogin }) {
    const [pin, setPin] = useState(['', '', '', '']);
    const [error, setError] = useState(false);
    const inputRefs = [useRef(), useRef(), useRef(), useRef()];

    useEffect(() => {
        if (inputRefs[0].current) {
            inputRefs[0].current.focus();
        }
    }, []);

    const handleChange = (index, value) => {
        if (value.length > 1) return;

        const newPin = [...pin];
        newPin[index] = value;
        setPin(newPin);
        setError(false);

        // Auto-advance
        if (value && index < 3) {
            inputRefs[index + 1].current.focus();
        }

        // Check PIN when filled
        if (index === 3 && value) {
            const fullPin = newPin.join('');
            // Default PIN is 1234
            if (fullPin === '1234') {
                onLogin();
            } else {
                setError(true);
                // Clear pin after short delay
                setTimeout(() => {
                    setPin(['', '', '', '']);
                    inputRefs[0].current.focus();
                }, 500);
            }
        }
    };

    const handleKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !pin[index] && index > 0) {
            inputRefs[index - 1].current.focus();
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={onClose}>
            <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

            <div
                className="relative bg-[#141414] w-full max-w-sm rounded-3xl p-8 border border-white/10 shadow-2xl animate-modalIn text-center"
                onClick={e => e.stopPropagation()}
            >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#B026FF] to-[#00E5FF] flex items-center justify-center shadow-lg shadow-purple-500/20">
                    <Lock size={32} className="text-white" />
                </div>

                <h3 className="text-2xl font-bold mb-2">Admin Access</h3>
                <p className="text-gray-400 mb-8 text-sm">กรุณากรอกรหัส PIN เพื่อเข้าสู่โหมดผู้ดูแล</p>

                <div className="flex justify-center gap-3 mb-8">
                    {pin.map((digit, i) => (
                        <input
                            key={i}
                            ref={inputRefs[i]}
                            type="password"
                            inputMode="numeric"
                            value={digit}
                            onChange={e => handleChange(i, e.target.value)}
                            onKeyDown={e => handleKeyDown(i, e)}
                            className={`w-12 h-14 rounded-xl bg-white/5 border text-center text-2xl font-bold outline-none transition-all ${error
                                    ? 'border-red-500 text-red-500'
                                    : digit
                                        ? 'border-[#B026FF] text-white shadow-[0_0_15px_rgba(176,38,255,0.3)]'
                                        : 'border-white/10 text-white focus:border-[#00E5FF]'
                                }`}
                        />
                    ))}
                </div>

                <button
                    onClick={onClose}
                    className="text-gray-500 text-sm hover:text-white transition-colors"
                >
                    ยกเลิก
                </button>
            </div>
        </div>
    );
}
