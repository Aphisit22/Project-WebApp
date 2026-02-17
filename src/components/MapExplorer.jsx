import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Navigation, Star, Clock, ExternalLink } from 'lucide-react';

export default function MapExplorer({ cafes, onSelectCafe }) {
    const [hoveredCafe, setHoveredCafe] = useState(null);

    // Center ของนครปฐม
    const center = [13.8199, 100.0614];

    return (
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
            {/* Header */}
            <div className="mb-8">
                <h2 className="text-3xl md:text-4xl font-bold mb-2">
                    แผนที่<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B026FF] to-[#00E5FF]">คาเฟ่</span>
                </h2>
                <p className="text-gray-500 text-sm">คลิกที่หมุดเพื่อดูรายละเอียดคาเฟ่</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
                {/* Map */}
                <div className="flex-1 rounded-2xl overflow-hidden border border-white/10 shadow-lg shadow-purple-500/5" style={{ minHeight: '500px' }}>
                    <MapContainer
                        center={center}
                        zoom={11}
                        scrollWheelZoom={true}
                        style={{ height: '500px', width: '100%' }}
                    >
                        <TileLayer
                            attribution='&copy; <a href="https://www.openstreetmap.org/">OSM</a>'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />
                        {cafes.filter(c => c.lat && c.lng).map(cafe => (
                            <Marker
                                key={cafe.id}
                                position={[cafe.lat, cafe.lng]}
                                eventHandlers={{
                                    click: () => setHoveredCafe(cafe),
                                }}
                            >
                                <Popup>
                                    <div style={{ minWidth: '200px' }}>
                                        <strong style={{ fontSize: '14px' }}>{cafe.name}</strong>
                                        <br />
                                        <span style={{ fontSize: '12px', color: '#666' }}>{cafe.location}</span>
                                        <br />
                                        <span style={{ fontSize: '12px', color: '#f59e0b' }}>⭐ {cafe.rating}</span>
                                        <span style={{ fontSize: '12px', color: '#888', marginLeft: '8px' }}>{cafe.price}</span>
                                    </div>
                                </Popup>
                            </Marker>
                        ))}
                    </MapContainer>
                </div>

                {/* Sidebar - cafe list */}
                <div className="lg:w-80 space-y-3 max-h-[500px] overflow-y-auto pr-1 custom-scrollbar">
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">คาเฟ่ทั้งหมด ({cafes.length})</h3>
                    {cafes.map(cafe => (
                        <button
                            key={cafe.id}
                            onClick={() => onSelectCafe(cafe)}
                            onMouseEnter={() => setHoveredCafe(cafe)}
                            className={`w-full text-left p-3 rounded-xl border transition-all duration-300 group ${hoveredCafe?.id === cafe.id
                                    ? 'bg-[#B026FF]/10 border-[#B026FF]/30'
                                    : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/10'
                                }`}
                        >
                            <div className="flex gap-3">
                                <img src={cafe.image} alt={cafe.name} className="w-14 h-14 rounded-lg object-cover flex-shrink-0" />
                                <div className="min-w-0 flex-1">
                                    <h4 className="text-sm font-bold line-clamp-1 group-hover:text-[#00E5FF] transition-colors">{cafe.name}</h4>
                                    <p className="text-xs text-gray-500 line-clamp-1">{cafe.location}</p>
                                    <div className="flex items-center justify-between mt-1">
                                        <span className="flex items-center gap-1 text-xs text-yellow-500">
                                            <Star size={10} fill="currentColor" /> {cafe.rating}
                                        </span>
                                        <span className="text-xs text-gray-600">{cafe.price}</span>
                                    </div>
                                </div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
