import React, { useState } from 'react';
import { X, Clock, MapPin, Star, Facebook, Instagram, Navigation, Heart, Trash2, AlertTriangle } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';

export default function CafeDetailModal({ cafe, isFavorite, onToggleFavorite, onDelete, onClose }) {
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    if (!cafe) return null;

    const hasCoords = cafe.lat && cafe.lng;
    const googleMapsUrl = hasCoords
        ? `https://www.google.com/maps/dir/?api=1&destination=${cafe.lat},${cafe.lng}`
        : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cafe.name + ' ' + cafe.location)}`;

    // Confirmation View
    if (showDeleteConfirm) {
        return (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={onClose}>
                <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />
                <div
                    className="relative bg-[#141414] max-w-md w-full rounded-3xl p-8 border border-white/10 shadow-2xl animate-modalIn text-center"
                    onClick={e => e.stopPropagation()}
                >
                    <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-red-500/20 flex items-center justify-center">
                        <AlertTriangle size={32} className="text-red-500" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">ยืนยันการลบ?</h3>
                    <p className="text-gray-400 mb-8">
                        คุณต้องการลบคาเฟ่ <span className="text-white font-bold">"{cafe.name}"</span> ใช่หรือไม่?
                        การกระทำนี้ไม่สามารถเรียกคืนได้
                    </p>
                    <div className="flex gap-3">
                        <button
                            onClick={() => setShowDeleteConfirm(false)}
                            className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium transition-all"
                        >
                            ยกเลิก
                        </button>
                        <button
                            onClick={() => onDelete(cafe.id)}
                            className="flex-1 py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white font-bold shadow-lg shadow-red-500/20 transition-all"
                        >
                            <Trash2 size={18} className="inline mr-2" />
                            ลบคาเฟ่
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={onClose}>
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

            {/* Modal */}
            <div
                className="relative bg-[#141414] max-w-5xl w-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-purple-500/10 animate-modalIn max-h-[90vh] overflow-y-auto"
                onClick={e => e.stopPropagation()}
            >
                {/* Close */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/50 backdrop-blur-sm hover:bg-white/20 transition-all duration-300"
                >
                    <X size={18} />
                </button>

                {/* Delete Button (Visible only if onDelete is provided) */}
                {onDelete && (
                    <button
                        onClick={() => setShowDeleteConfirm(true)}
                        className="absolute top-4 right-16 z-20 p-2 rounded-full bg-black/50 backdrop-blur-sm hover:bg-red-500/80 text-white/70 hover:text-white transition-all duration-300"
                        title="ลบคาเฟ่"
                    >
                        <Trash2 size={18} />
                    </button>
                )}

                <div className="flex flex-col lg:flex-row">
                    {/* Image side */}
                    <div className="lg:w-1/2 relative">
                        <img src={cafe.image} alt={cafe.name} className="w-full h-64 lg:h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#141414]" />

                        {/* Favorite on image */}
                        <button
                            onClick={() => onToggleFavorite(cafe.id)}
                            className={`absolute top-4 left-4 p-3 rounded-full backdrop-blur-md transition-all ${isFavorite ? 'bg-red-500/90 text-white' : 'bg-black/40 text-white/70 hover:text-red-400'
                                }`}
                        >
                            <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
                        </button>
                    </div>

                    {/* Info side */}
                    <div className="lg:w-1/2 p-6 md:p-8">
                        {/* Badge */}
                        <span className="inline-block px-3 py-1 rounded-full bg-[#B026FF]/20 text-[#B026FF] text-[10px] font-bold uppercase tracking-wider mb-3">
                            {cafe.type}
                        </span>

                        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">{cafe.name}</h2>

                        {/* Rating */}
                        <div className="flex items-center gap-2 mb-4">
                            <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        size={14}
                                        className={i < Math.floor(cafe.rating) ? 'text-yellow-400' : 'text-gray-700'}
                                        fill={i < Math.floor(cafe.rating) ? 'currentColor' : 'none'}
                                    />
                                ))}
                            </div>
                            <span className="text-yellow-400 font-bold text-sm">{cafe.rating}</span>
                        </div>

                        <p className="text-gray-400 text-sm leading-relaxed mb-6">{cafe.highlight}</p>

                        {/* Info grid */}
                        <div className="grid grid-cols-2 gap-3 mb-6">
                            <div className="bg-white/5 rounded-xl p-3">
                                <div className="flex items-center gap-2 text-gray-500 text-xs mb-1">
                                    <Clock size={12} /> เวลาเปิด
                                </div>
                                <div className="text-sm font-medium">{cafe.hours}</div>
                            </div>
                            <div className="bg-white/5 rounded-xl p-3">
                                <div className="flex items-center gap-2 text-gray-500 text-xs mb-1">
                                    <MapPin size={12} /> สถานที่
                                </div>
                                <div className="text-sm font-medium">{cafe.location}</div>
                            </div>
                        </div>

                        {/* Menu */}
                        <div className="bg-gradient-to-br from-[#B026FF]/10 to-[#00E5FF]/10 rounded-xl p-4 border border-white/5 mb-6">
                            <p className="text-[#00E5FF] text-xs font-bold mb-2">เมนูแนะนำ</p>
                            <p className="text-sm text-gray-300">{cafe.menu}</p>
                            <p className="text-xs text-gray-500 mt-2">💰 ราคา: {cafe.price}</p>
                        </div>

                        {/* Map */}
                        {hasCoords && (
                            <div className="rounded-xl overflow-hidden mb-6 border border-white/10 h-48">
                                <MapContainer
                                    center={[cafe.lat, cafe.lng]}
                                    zoom={15}
                                    scrollWheelZoom={false}
                                    style={{ height: '100%', width: '100%' }}
                                >
                                    <TileLayer
                                        attribution='&copy; <a href="https://www.openstreetmap.org/">OSM</a>'
                                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                    />
                                    <Marker position={[cafe.lat, cafe.lng]}>
                                        <Popup>{cafe.name}</Popup>
                                    </Marker>
                                </MapContainer>
                            </div>
                        )}

                        {/* Actions */}
                        <div className="flex gap-3">
                            <a
                                href={googleMapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-[#B026FF] to-[#7B2FBE] text-white text-sm font-bold hover:shadow-lg hover:shadow-purple-500/30 transition-all"
                            >
                                <Navigation size={16} /> นำทาง
                            </a>
                            {cafe.facebook && (
                                <a href={cafe.facebook} target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-blue-600/20 text-blue-400 hover:bg-blue-600/40 transition">
                                    <Facebook size={18} />
                                </a>
                            )}
                            {cafe.instagram && (
                                <a href={cafe.instagram} target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-pink-600/20 text-pink-400 hover:bg-pink-600/40 transition">
                                    <Instagram size={18} />
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
