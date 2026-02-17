import React, { useState } from 'react';
import { X, Camera, MapPin, Clock, Star, Coffee, Check, Plus, Search, Loader2 } from 'lucide-react';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet';
import { CAFE_TYPES } from '../data/cafeStore';

// Component สำหรับคลิกเลือกตำแหน่งบนแผนที่
function LocationPicker({ position, setPosition }) {
    useMapEvents({
        click(e) {
            setPosition([e.latlng.lat, e.latlng.lng]);
        },
    });
    return position ? <Marker position={position} /> : null;
}

// Component สำหรับ fly ไปยังตำแหน่งที่ค้นหาได้
function MapFlyTo({ flyTo }) {
    const map = useMap();
    React.useEffect(() => {
        if (flyTo) {
            map.flyTo(flyTo, 16, { duration: 1.5 });
        }
    }, [flyTo, map]);
    return null;
}

export default function AddCafeModal({ onClose, onAdd }) {
    const [form, setForm] = useState({
        name: '',
        image: '',
        highlight: '',
        menu: '',
        price: '',
        hours: '',
        rating: 4.0,
        location: '',
        type: CAFE_TYPES[0],
        facebook: '',
        instagram: '',
    });
    const [mapPosition, setMapPosition] = useState(null);
    const [submitted, setSubmitted] = useState(false);
    const [errors, setErrors] = useState({});
    const [addressQuery, setAddressQuery] = useState('');
    const [searching, setSearching] = useState(false);
    const [searchResults, setSearchResults] = useState([]);

    const update = (key, value) => {
        setForm(prev => ({ ...prev, [key]: value }));
        if (errors[key]) setErrors(prev => ({ ...prev, [key]: null }));
    };

    // ค้นหาที่อยู่ด้วย Nominatim API
    const searchAddress = async () => {
        if (!addressQuery.trim()) return;
        setSearching(true);
        setSearchResults([]);
        try {
            const res = await fetch(
                `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(addressQuery)}&limit=5&accept-language=th`,
                { headers: { 'User-Agent': 'NakhonPathomCafeApp/1.0' } }
            );
            const data = await res.json();

            if (data && data.length > 0) {
                // Auto-select the first result
                selectSearchResult(data[0]);
                setSearchResults(data); // Keep for dropdown usage if they want to change
            } else {
                // Show error if not found
                setErrors(prev => ({ ...prev, location: 'ไม่พบสถานที่นี้ ลองระบุชื่อจังหวัดหรืออำเภอ' }));
            }
        } catch (err) {
            console.error('Geocoding error:', err);
            setErrors(prev => ({ ...prev, location: 'เกิดข้อผิดพลาดในการเชื่อมต่อ' }));
        } finally {
            setSearching(false);
        }
    };

    const selectSearchResult = (result) => {
        const lat = parseFloat(result.lat);
        const lng = parseFloat(result.lon);
        setMapPosition([lat, lng]);

        // Close dropdown when selecting manually
        setSearchResults([]);

        setAddressQuery(result.display_name);

        // Clear errors
        if (errors.location) setErrors(prev => ({ ...prev, location: null }));
    };

    const validate = () => {
        const e = {};
        if (!form.name.trim()) e.name = 'กรุณากรอกชื่อคาเฟ่';
        if (!form.location.trim()) e.location = 'กรุณากรอกสถานที่';
        if (!form.highlight.trim()) e.highlight = 'กรุณากรอกจุดเด่น';
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleSubmit = () => {
        if (!validate()) return;

        const newCafe = {
            ...form,
            rating: parseFloat(form.rating) || 4.0,
            lat: mapPosition ? mapPosition[0] : 13.8199,
            lng: mapPosition ? mapPosition[1] : 100.0614,
            image: form.image || 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1000',
        };

        onAdd(newCafe);
        setSubmitted(true);
        setTimeout(() => {
            onClose();
        }, 1500);
    };

    if (submitted) {
        return (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />
                <div className="relative bg-[#141414] rounded-3xl p-12 text-center border border-white/10 animate-modalIn">
                    <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center animate-pulse">
                        <Check size={40} className="text-green-400" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">เพิ่มคาเฟ่สำเร็จ!</h3>
                    <p className="text-gray-400 text-sm">คาเฟ่ของคุณถูกเพิ่มเรียบร้อยแล้ว</p>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={onClose}>
            <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

            <div
                className="relative bg-[#141414] max-w-3xl w-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl animate-modalIn max-h-[90vh] overflow-y-auto"
                onClick={e => e.stopPropagation()}
            >
                {/* Header */}
                <div className="sticky top-0 z-10 bg-[#141414]/95 backdrop-blur-xl px-6 py-5 border-b border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#B026FF] to-[#00E5FF] flex items-center justify-center">
                            <Plus size={20} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold">เพิ่มคาเฟ่ใหม่</h2>
                            <p className="text-xs text-gray-500">กรอกข้อมูลร้านที่คุณอยากแนะนำ</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10 transition">
                        <X size={20} />
                    </button>
                </div>

                <div className="p-6 space-y-5">
                    {/* ชื่อร้าน */}
                    <div>
                        <label className="flex items-center gap-2 text-sm font-medium mb-2 text-gray-300">
                            <Coffee size={14} className="text-[#B026FF]" /> ชื่อคาเฟ่ *
                        </label>
                        <input
                            type="text"
                            value={form.name}
                            onChange={e => update('name', e.target.value)}
                            placeholder="เช่น Sunset Brew Café"
                            className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-sm outline-none transition-all ${errors.name ? 'border-red-500' : 'border-white/10 focus:border-[#B026FF]'
                                }`}
                        />
                        {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                    </div>

                    {/* รูป URL */}
                    <div>
                        <label className="flex items-center gap-2 text-sm font-medium mb-2 text-gray-300">
                            <Camera size={14} className="text-[#B026FF]" /> URL รูปภาพ
                        </label>
                        <input
                            type="url"
                            value={form.image}
                            onChange={e => update('image', e.target.value)}
                            placeholder="https://images.unsplash.com/..."
                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm outline-none focus:border-[#B026FF] transition-all"
                        />
                        <p className="text-xs text-gray-600 mt-1">ถ้าไม่มีรูป จะใช้รูปเริ่มต้น</p>
                    </div>

                    {/* 2 columns */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* สถานที่ */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium mb-2 text-gray-300">
                                <MapPin size={14} className="text-[#B026FF]" /> สถานที่ *
                            </label>
                            <input
                                type="text"
                                value={form.location}
                                onChange={e => update('location', e.target.value)}
                                placeholder="เช่น เมือง, นครปฐม"
                                className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-sm outline-none transition-all ${errors.location ? 'border-red-500' : 'border-white/10 focus:border-[#B026FF]'
                                    }`}
                            />
                            {errors.location && <p className="text-red-400 text-xs mt-1">{errors.location}</p>}
                        </div>

                        {/* เวลาเปิด */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium mb-2 text-gray-300">
                                <Clock size={14} className="text-[#B026FF]" /> เวลาเปิด-ปิด
                            </label>
                            <input
                                type="text"
                                value={form.hours}
                                onChange={e => update('hours', e.target.value)}
                                placeholder="เช่น 09:00 - 21:00"
                                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm outline-none focus:border-[#B026FF] transition-all"
                            />
                        </div>

                        {/* ราคา */}
                        <div>
                            <label className="text-sm font-medium mb-2 text-gray-300 block">💰 ช่วงราคา</label>
                            <input
                                type="text"
                                value={form.price}
                                onChange={e => update('price', e.target.value)}
                                placeholder="เช่น 100-300 THB"
                                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm outline-none focus:border-[#B026FF] transition-all"
                            />
                        </div>

                        {/* Rating */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium mb-2 text-gray-300">
                                <Star size={14} className="text-yellow-400" /> Rating (1-5)
                            </label>
                            <input
                                type="number"
                                min="1"
                                max="5"
                                step="0.1"
                                value={form.rating}
                                onChange={e => update('rating', e.target.value)}
                                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm outline-none focus:border-[#B026FF] transition-all"
                            />
                        </div>
                    </div>

                    {/* ประเภท */}
                    <div>
                        <label className="text-sm font-medium mb-2 text-gray-300 block">🏷️ ประเภท</label>
                        <div className="flex flex-wrap gap-2">
                            {CAFE_TYPES.map(type => (
                                <button
                                    key={type}
                                    onClick={() => update('type', type)}
                                    className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${form.type === type
                                        ? 'bg-[#B026FF] text-white'
                                        : 'bg-white/5 text-gray-400 hover:bg-white/10 border border-white/10'
                                        }`}
                                >
                                    {type}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* จุดเด่น */}
                    <div>
                        <label className="text-sm font-medium mb-2 text-gray-300 block">✨ จุดเด่น / รายละเอียด *</label>
                        <textarea
                            value={form.highlight}
                            onChange={e => update('highlight', e.target.value)}
                            placeholder="เช่น บรรยากาศดี มีมุมถ่ายรูปสวย ลมเย็นสบาย..."
                            rows={3}
                            className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-sm outline-none transition-all resize-none ${errors.highlight ? 'border-red-500' : 'border-white/10 focus:border-[#B026FF]'
                                }`}
                        />
                        {errors.highlight && <p className="text-red-400 text-xs mt-1">{errors.highlight}</p>}
                    </div>

                    {/* เมนูแนะนำ */}
                    <div>
                        <label className="text-sm font-medium mb-2 text-gray-300 block">🍰 เมนูแนะนำ</label>
                        <input
                            type="text"
                            value={form.menu}
                            onChange={e => update('menu', e.target.value)}
                            placeholder="เช่น ลาเต้, เค้กช็อค, ครัวซองต์"
                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm outline-none focus:border-[#B026FF] transition-all"
                        />
                    </div>

                    {/* Social */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="text-sm font-medium mb-2 text-gray-300 block">🔗 Facebook URL</label>
                            <input
                                type="url"
                                value={form.facebook}
                                onChange={e => update('facebook', e.target.value)}
                                placeholder="https://facebook.com/..."
                                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm outline-none focus:border-[#B026FF] transition-all"
                            />
                        </div>
                        <div>
                            <label className="text-sm font-medium mb-2 text-gray-300 block">📸 Instagram URL</label>
                            <input
                                type="url"
                                value={form.instagram}
                                onChange={e => update('instagram', e.target.value)}
                                placeholder="https://instagram.com/..."
                                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm outline-none focus:border-[#B026FF] transition-all"
                            />
                        </div>
                    </div>

                    {/* Map: เลือกตำแหน่ง */}
                    <div>
                        <label className="text-sm font-medium mb-2 text-gray-300 block">📍 ค้นหาที่อยู่หรือคลิกบนแผนที่เพื่อปักหมุด</label>

                        {/* Address Search */}
                        <div className="relative mb-3">
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={addressQuery}
                                    onChange={e => setAddressQuery(e.target.value)}
                                    onKeyDown={e => e.key === 'Enter' && searchAddress()}
                                    placeholder="พิมพ์ที่อยู่ เช่น สามพราน นครปฐม..."
                                    className={`flex-1 px-4 py-3 bg-white/5 border rounded-xl text-sm outline-none transition-all ${errors.location && !mapPosition ? 'border-red-500' : 'border-white/10 focus:border-[#00E5FF]'
                                        }`}
                                />
                                <button
                                    onClick={searchAddress}
                                    disabled={searching}
                                    className="px-4 py-3 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#B026FF] text-white text-sm font-medium hover:opacity-90 active:scale-95 transition-all flex items-center gap-2 disabled:opacity-50"
                                >
                                    {searching ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
                                    ค้นหา
                                </button>
                            </div>
                            {errors.location && !mapPosition && (addressQuery || searching) && (
                                <p className="text-red-400 text-xs mt-1 absolute -bottom-5 left-1">{errors.location}</p>
                            )}

                            {/* Search Results Dropdown */}
                            {searchResults.length > 0 && (
                                <div className="absolute z-50 w-full mt-1 bg-[#1a1a1a] border border-white/10 rounded-xl overflow-hidden shadow-2xl shadow-black/50 max-h-48 overflow-y-auto">
                                    {searchResults.map((result, i) => (
                                        <button
                                            key={i}
                                            onClick={() => selectSearchResult(result)}
                                            className="w-full text-left px-4 py-3 text-sm hover:bg-[#B026FF]/20 transition-colors border-b border-white/5 last:border-0 flex items-start gap-2"
                                        >
                                            <MapPin size={14} className="text-[#00E5FF] mt-0.5 flex-shrink-0" />
                                            <span className="text-gray-300 line-clamp-2">{result.display_name}</span>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="rounded-xl overflow-hidden border border-white/10 h-56">
                            <MapContainer
                                center={[13.8199, 100.0614]}
                                zoom={11}
                                scrollWheelZoom={true}
                                style={{ height: '100%', width: '100%' }}
                            >
                                <TileLayer
                                    attribution='&copy; <a href="https://www.openstreetmap.org/">OSM</a>'
                                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                />
                                <LocationPicker position={mapPosition} setPosition={setMapPosition} />
                                <MapFlyTo flyTo={mapPosition} />
                            </MapContainer>
                        </div>
                        {mapPosition && (
                            <p className="text-xs text-green-400 mt-2">
                                ✅ ปักหมุดแล้ว: {mapPosition[0].toFixed(4)}, {mapPosition[1].toFixed(4)}
                            </p>
                        )}
                    </div>

                    {/* Submit */}
                    <button
                        onClick={handleSubmit}
                        className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#B026FF] to-[#7B2FBE] text-white font-bold text-lg shadow-xl shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                    >
                        บันทึกคาเฟ่
                    </button>
                </div>
            </div>
        </div>
    );
}
