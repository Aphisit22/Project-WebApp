import React from 'react';
import CafeCard from './CafeCard';
import { Heart } from 'lucide-react';

export default function Favorites({ cafes, favorites, onToggleFavorite, onSelectCafe }) {
    const favCafes = cafes.filter(c => favorites.includes(c.id));

    return (
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
            <div className="mb-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-2">
                    คาเฟ่<span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-pink-500">โปรด</span>
                </h2>
                <p className="text-gray-500 text-sm">ร้านที่คุณกดหัวใจเก็บไว้</p>
            </div>

            {favCafes.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {favCafes.map((cafe, i) => (
                        <div key={cafe.id} className="animate-fadeIn" style={{ animationDelay: `${i * 0.05}s` }}>
                            <CafeCard
                                cafe={cafe}
                                isFavorite={true}
                                onToggleFavorite={onToggleFavorite}
                                onClick={() => onSelectCafe(cafe)}
                            />
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-24">
                    <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-white/5 flex items-center justify-center">
                        <Heart size={40} className="text-gray-700" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-400 mb-3">ยังไม่มีร้านโปรด</h3>
                    <p className="text-gray-600 text-sm max-w-sm mx-auto">
                        กดปุ่ม ❤️ ที่คาเฟ่ที่ชอบเพื่อบันทึกไว้ดูทีหลังได้เลย
                    </p>
                </div>
            )}
        </div>
    );
}
