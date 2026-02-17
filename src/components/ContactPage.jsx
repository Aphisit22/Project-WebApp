import React, { useState } from 'react';
import { Send, Mail, Phone, MapPin, Facebook, Instagram, MessageCircle, Check } from 'lucide-react';

export default function ContactPage() {
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const [sent, setSent] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name.trim() || !form.message.trim()) return;
        setSent(true);
        setTimeout(() => setSent(false), 3000);
        setForm({ name: '', email: '', message: '' });
    };

    return (
        <div className="max-w-5xl mx-auto px-4 md:px-8 py-16">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-3">
                    ติดต่อ<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B026FF] to-[#00E5FF]">เรา</span>
                </h2>
                <p className="text-gray-500 text-sm">มีคำถาม แนะนำร้าน หรืออยากร่วมงาน? ติดต่อได้เลย!</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                {/* Contact Info */}
                <div className="lg:col-span-2 space-y-4">
                    <div className="p-6 rounded-2xl bg-gradient-to-br from-[#B026FF]/10 to-[#00E5FF]/10 border border-white/5">
                        <h3 className="text-lg font-bold mb-6">ช่องทางติดต่อ</h3>
                        <div className="space-y-5">
                            <a href="mailto:info@npcafe.guide" className="flex items-center gap-4 text-sm text-gray-400 hover:text-white transition group">
                                <div className="p-3 rounded-xl bg-white/5 group-hover:bg-[#B026FF]/20 transition">
                                    <Mail size={18} className="text-[#B026FF]" />
                                </div>
                                <div>
                                    <div className="text-xs text-gray-600">Email</div>
                                    <div>info@npcafe.guide</div>
                                </div>
                            </a>
                            <a href="tel:0812345678" className="flex items-center gap-4 text-sm text-gray-400 hover:text-white transition group">
                                <div className="p-3 rounded-xl bg-white/5 group-hover:bg-[#B026FF]/20 transition">
                                    <Phone size={18} className="text-[#B026FF]" />
                                </div>
                                <div>
                                    <div className="text-xs text-gray-600">โทรศัพท์</div>
                                    <div>081-234-5678</div>
                                </div>
                            </a>
                            <div className="flex items-center gap-4 text-sm text-gray-400 group">
                                <div className="p-3 rounded-xl bg-white/5">
                                    <MapPin size={18} className="text-[#B026FF]" />
                                </div>
                                <div>
                                    <div className="text-xs text-gray-600">ที่อยู่</div>
                                    <div>นครปฐม, ประเทศไทย</div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-white/5">
                            <p className="text-xs text-gray-600 mb-3">ติดตามเรา</p>
                            <div className="flex gap-3">
                                <a href="#" className="p-3 rounded-xl bg-white/5 text-gray-400 hover:bg-blue-600/20 hover:text-blue-400 transition">
                                    <Facebook size={18} />
                                </a>
                                <a href="#" className="p-3 rounded-xl bg-white/5 text-gray-400 hover:bg-pink-600/20 hover:text-pink-400 transition">
                                    <Instagram size={18} />
                                </a>
                                <a href="#" className="p-3 rounded-xl bg-white/5 text-gray-400 hover:bg-green-600/20 hover:text-green-400 transition">
                                    <MessageCircle size={18} />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="lg:col-span-3">
                    <form onSubmit={handleSubmit} className="p-6 md:p-8 rounded-2xl bg-[#1A1A1A] border border-white/5">
                        <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                            <Send size={18} className="text-[#B026FF]" /> ส่งข้อความ
                        </h3>

                        <div className="space-y-4">
                            <div>
                                <label className="text-sm text-gray-400 block mb-2">ชื่อ *</label>
                                <input
                                    value={form.name}
                                    onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                                    placeholder="ชื่อของคุณ"
                                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm outline-none focus:border-[#B026FF] transition"
                                    required
                                />
                            </div>
                            <div>
                                <label className="text-sm text-gray-400 block mb-2">Email</label>
                                <input
                                    type="email"
                                    value={form.email}
                                    onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                                    placeholder="example@email.com"
                                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm outline-none focus:border-[#B026FF] transition"
                                />
                            </div>
                            <div>
                                <label className="text-sm text-gray-400 block mb-2">ข้อความ *</label>
                                <textarea
                                    value={form.message}
                                    onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                                    placeholder="เขียนข้อความของคุณที่นี่..."
                                    rows={5}
                                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm outline-none focus:border-[#B026FF] transition resize-none"
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#B026FF] to-[#7B2FBE] text-white font-bold hover:shadow-lg hover:shadow-purple-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2"
                            >
                                {sent ? (
                                    <>
                                        <Check size={18} /> ส่งเรียบร้อยแล้ว!
                                    </>
                                ) : (
                                    <>
                                        <Send size={18} /> ส่งข้อความ
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
