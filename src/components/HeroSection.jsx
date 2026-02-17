import React from 'react';
import { MapPin, Star, Coffee, ArrowDown } from 'lucide-react';

export default function HeroSection({ cafeCount, avgRating, onExplore }) {
    return (
        <div className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 z-0">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1534349762230-e09ff482d03b?q=80&w=1920')" }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#0F0F0F]" />
            </div>

            {/* Floating particles effect */}
            <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
                {[...Array(6)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute rounded-full opacity-20"
                        style={{
                            width: `${8 + i * 6}px`,
                            height: `${8 + i * 6}px`,
                            background: i % 2 === 0 ? '#B026FF' : '#00E5FF',
                            left: `${15 + i * 15}%`,
                            top: `${20 + (i % 3) * 25}%`,
                            animation: `float ${3 + i}s ease-in-out infinite alternate`,
                            animationDelay: `${i * 0.5}s`
                        }}
                    />
                ))}
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-4xl mx-auto">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-sm text-gray-300 mb-8 animate-fadeIn">
                    <Coffee size={16} className="text-[#B026FF]" />
                    <span>แนะนำคาเฟ่ยอดนิยมในนครปฐม</span>
                </div>

                {/* Heading */}
                <h1 className="text-5xl sm:text-6xl md:text-8xl font-bold mb-6 leading-tight animate-fadeIn" style={{ animationDelay: '0.2s' }}>
                    <span className="block text-white">ค้นพบ</span>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B026FF] via-[#D946EF] to-[#00E5FF] drop-shadow-[0_0_30px_rgba(176,38,255,0.5)]">
                        คาเฟ่ที่ใช่
                    </span>
                </h1>

                <p className="text-gray-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed animate-fadeIn" style={{ animationDelay: '0.4s' }}>
                    รวมคาเฟ่บรรยากาศดี ถ่ายรูปสวย ครบทุกสไตล์
                    <br className="hidden sm:block" />
                    ในจังหวัดนครปฐม พร้อมแผนที่นำทาง
                </p>

                {/* Stats */}
                <div className="flex justify-center gap-8 md:gap-16 mb-12 animate-fadeIn" style={{ animationDelay: '0.6s' }}>
                    <div className="text-center">
                        <div className="text-3xl md:text-4xl font-bold text-white mb-1">{cafeCount}</div>
                        <div className="text-xs md:text-sm text-gray-500 flex items-center gap-1 justify-center"><MapPin size={14} /> คาเฟ่</div>
                    </div>
                    <div className="w-px bg-white/10" />
                    <div className="text-center">
                        <div className="text-3xl md:text-4xl font-bold text-yellow-400 mb-1">{avgRating}</div>
                        <div className="text-xs md:text-sm text-gray-500 flex items-center gap-1 justify-center"><Star size={14} /> Rating เฉลี่ย</div>
                    </div>
                    <div className="w-px bg-white/10" />
                    <div className="text-center">
                        <div className="text-3xl md:text-4xl font-bold text-[#00E5FF] mb-1">ฟรี</div>
                        <div className="text-xs md:text-sm text-gray-500">เพิ่มร้านได้</div>
                    </div>
                </div>

                {/* CTA */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fadeIn" style={{ animationDelay: '0.8s' }}>
                    <button
                        onClick={onExplore}
                        className="group px-10 py-4 rounded-2xl bg-gradient-to-r from-[#B026FF] to-[#7B2FBE] text-white font-bold text-lg shadow-xl shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-105 active:scale-95 transition-all duration-300"
                    >
                        สำรวจคาเฟ่ทั้งหมด
                        <ArrowDown size={18} className="inline ml-2 group-hover:translate-y-1 transition-transform" />
                    </button>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 z-10 animate-bounce">
                <ArrowDown size={20} className="text-gray-600" />
            </div>
        </div>
    );
}
