import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import CafeCard from './CafeCard';
import { CAFE_TYPES } from '../data/cafeStore';

const SORT_OPTIONS = [
    { key: 'rating', label: 'Rating สูงสุด' },
    { key: 'name', label: 'ชื่อ A-Z' },
    { key: 'price-low', label: 'ราคาต่ำสุด' },
    { key: 'price-high', label: 'ราคาสูงสุด' },
];

export default function CafeList({ cafes, favorites, onToggleFavorite, onSelectCafe }) {
    const [search, setSearch] = useState('');
    const [selectedType, setSelectedType] = useState('ทั้งหมด');
    const [sortBy, setSortBy] = useState('rating');
    const [showFilters, setShowFilters] = useState(false);

    const types = useMemo(() => ['ทั้งหมด', ...new Set(cafes.map(c => c.type))], [cafes]);

    const filteredCafes = useMemo(() => {
        let result = [...cafes];

        // Search
        if (search.trim()) {
            const q = search.toLowerCase();
            result = result.filter(c =>
                c.name.toLowerCase().includes(q) ||
                c.location.toLowerCase().includes(q) ||
                c.highlight.toLowerCase().includes(q) ||
                c.menu.toLowerCase().includes(q)
            );
        }

        // Filter by type
        if (selectedType !== 'ทั้งหมด') {
            result = result.filter(c => c.type === selectedType);
        }

        // Sort
        switch (sortBy) {
            case 'rating':
                result.sort((a, b) => b.rating - a.rating);
                break;
            case 'name':
                result.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'price-low':
                result.sort((a, b) => parseInt(a.price) - parseInt(b.price));
                break;
            case 'price-high':
                result.sort((a, b) => parseInt(b.price) - parseInt(a.price));
                break;
        }

        return result;
    }, [cafes, search, selectedType, sortBy]);

    return (
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
            {/* Header */}
            <div className="mb-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-2">
                    สำรวจ<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B026FF] to-[#00E5FF]">คาเฟ่</span>
                </h2>
                <p className="text-gray-500 text-sm">{cafes.length} คาเฟ่ในนครปฐม</p>
            </div>

            {/* Search & Filter Bar */}
            <div className="flex flex-col md:flex-row gap-3 mb-8">
                {/* Search */}
                <div className="relative flex-1">
                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input
                        type="text"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="ค้นหาคาเฟ่... ชื่อ, สถานที่, เมนู"
                        className="w-full pl-12 pr-10 py-3 bg-white/5 border border-white/10 rounded-xl text-sm focus:border-[#B026FF] focus:ring-1 focus:ring-[#B026FF]/30 outline-none transition-all placeholder:text-gray-600"
                    />
                    {search && (
                        <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white">
                            <X size={16} />
                        </button>
                    )}
                </div>

                {/* Sort */}
                <select
                    value={sortBy}
                    onChange={e => setSortBy(e.target.value)}
                    className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm focus:border-[#B026FF] outline-none cursor-pointer appearance-none text-gray-300"
                >
                    {SORT_OPTIONS.map(opt => (
                        <option key={opt.key} value={opt.key} className="bg-[#1A1A1A]">{opt.label}</option>
                    ))}
                </select>

                {/* Toggle filters */}
                <button
                    onClick={() => setShowFilters(!showFilters)}
                    className={`flex items-center gap-2 px-5 py-3 rounded-xl border text-sm font-medium transition-all ${showFilters
                            ? 'bg-[#B026FF]/20 border-[#B026FF]/40 text-[#B026FF]'
                            : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
                        }`}
                >
                    <SlidersHorizontal size={16} />
                    ตัวกรอง
                </button>
            </div>

            {/* Filter Chips */}
            {showFilters && (
                <div className="flex flex-wrap gap-2 mb-8 animate-fadeIn">
                    {types.map(type => (
                        <button
                            key={type}
                            onClick={() => setSelectedType(type)}
                            className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-300 ${selectedType === type
                                    ? 'bg-gradient-to-r from-[#B026FF] to-[#7B2FBE] text-white shadow-lg shadow-purple-500/20'
                                    : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/10'
                                }`}
                        >
                            {type}
                        </button>
                    ))}
                </div>
            )}

            {/* Results */}
            {filteredCafes.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredCafes.map((cafe, i) => (
                        <div key={cafe.id} className="animate-fadeIn" style={{ animationDelay: `${i * 0.05}s` }}>
                            <CafeCard
                                cafe={cafe}
                                isFavorite={favorites.includes(cafe.id)}
                                onToggleFavorite={onToggleFavorite}
                                onClick={() => onSelectCafe(cafe)}
                            />
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-20">
                    <div className="text-6xl mb-4 opacity-20">☕</div>
                    <h3 className="text-xl font-bold text-gray-400 mb-2">ไม่พบคาเฟ่</h3>
                    <p className="text-gray-600 text-sm">ลองเปลี่ยนคำค้นหาหรือตัวกรองดูนะ</p>
                </div>
            )}
        </div>
    );
}
