import React from 'react';
import { MapPin, Search, Heart, PlusCircle, Map, Coffee } from 'lucide-react';

const features = [
    { icon: Search, title: 'ค้นหาง่าย', desc: 'ค้นหาคาเฟ่ตามชื่อ เมนู สถานที่ หรือประเภทร้าน' },
    { icon: Map, title: 'แผนที่นำทาง', desc: 'ดูตำแหน่งคาเฟ่ทั้งหมดบนแผนที่ พร้อมนำทางด้วย Google Maps' },
    { icon: PlusCircle, title: 'เพิ่มร้านได้', desc: 'แนะนำคาเฟ่ที่คุณชอบ ให้คนอื่นได้ลองไปสัมผัส' },
    { icon: Heart, title: 'บันทึกร้านโปรด', desc: 'กดหัวใจเก็บร้านที่ชอบไว้ดูทีหลัง' },
];

export default function AboutPage() {
    return (
        <div className="max-w-5xl mx-auto px-4 md:px-8 py-16">
            {/* Header */}
            <div className="text-center mb-16">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#B026FF] to-[#00E5FF] mb-6 shadow-lg shadow-purple-500/30">
                    <Coffee size={30} />
                </div>
                <h2 className="text-4xl md:text-5xl font-bold mb-4">
                    เกี่ยวกับ <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B026FF] to-[#00E5FF]">NP CAFÉ GUIDE</span>
                </h2>
                <p className="text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto">
                    เว็บไซต์รวมคาเฟ่ในจังหวัดนครปฐม ที่เราคัดสรรมาเพื่อคนรักกาแฟ สายถ่ายรูป
                    และทุกคนที่อยากหาที่นั่งชิลล์ในบรรยากาศดีๆ
                </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
                {features.map((f, i) => (
                    <div
                        key={i}
                        className="group p-6 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-[#B026FF]/30 hover:bg-[#B026FF]/5 transition-all duration-500"
                    >
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#B026FF]/20 to-[#00E5FF]/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <f.icon size={22} className="text-[#B026FF]" />
                        </div>
                        <h3 className="text-lg font-bold mb-2 group-hover:text-[#00E5FF] transition-colors">{f.title}</h3>
                        <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
                    </div>
                ))}
            </div>

            {/* Tech */}
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-white/[0.02] to-white/[0.05] border border-white/5">
                <h3 className="text-lg font-bold mb-3">สร้างด้วย</h3>
                <div className="flex flex-wrap justify-center gap-3">
                    {['React', 'Vite', 'TailwindCSS', 'Leaflet', 'Lucide Icons'].map(tech => (
                        <span key={tech} className="px-4 py-2 rounded-full bg-white/5 text-xs font-medium text-gray-400 border border-white/10">
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}
