import React from 'react';
import { Star, Heart, MapPin, Clock } from 'lucide-react';

export default function CafeCard({ cafe, isFavorite, onToggleFavorite, onClick }) {
    return (
        <div
            className="group bg-[#1A1A1A]/80 backdrop-blur rounded-2xl overflow-hidden border border-white/5 hover:border-[#B026FF]/40 transition-all duration-500 cursor-pointer shadow-lg hover:shadow-xl hover:shadow-purple-500/10 hover:-translate-y-1"
            onClick={onClick}
        >
            {/* Image */}
            <div className="relative h-52 overflow-hidden">
                <img
                    src={cafe.image}
                    alt={cafe.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={e => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1000'; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-transparent to-transparent opacity-80" />

                {/* Favorite button */}
                <button
                    onClick={e => { e.stopPropagation(); onToggleFavorite(cafe.id); }}
                    className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all duration-300 ${isFavorite
                        ? 'bg-red-500/90 text-white shadow-lg shadow-red-500/30'
                        : 'bg-black/40 text-white/70 hover:bg-black/60 hover:text-red-400'
                        }`}
                >
                    <Heart size={16} fill={isFavorite ? 'currentColor' : 'none'} />
                </button>

                {/* Type badge */}
                <div className="absolute bottom-3 left-3">
                    <span className="px-3 py-1 rounded-full bg-[#B026FF]/80 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider">
                        {cafe.type}
                    </span>
                </div>

                {/* Rating */}
                <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full bg-black/50 backdrop-blur-sm text-xs">
                    <Star size={12} className="text-yellow-400" fill="currentColor" />
                    <span className="font-bold">{cafe.rating}</span>
                </div>
            </div>

            {/* Content */}
            <div className="p-5">
                <h3 className="text-lg font-bold mb-2 group-hover:text-[#00E5FF] transition-colors duration-300 line-clamp-1">
                    {cafe.name}
                </h3>
                <p className="text-gray-500 text-xs mb-3 line-clamp-2 leading-relaxed">{cafe.highlight}</p>
                <div className="flex items-center justify-between text-xs text-gray-400">
                    <span className="flex items-center gap-1"><MapPin size={12} className="text-[#B026FF]" /> {cafe.location}</span>
                    <span className="flex items-center gap-1"><Clock size={12} /> {cafe.hours}</span>
                </div>
                <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between">
                    <span className="text-sm font-bold text-[#00E5FF]">{cafe.price}</span>
                    <span className="text-[10px] text-gray-600 uppercase tracking-wider">เมนูแนะนำ: {cafe.menu?.split(',')[0]}</span>
                </div>
            </div>
        </div>
    );
}
