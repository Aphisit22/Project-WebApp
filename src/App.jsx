import React, { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CafeList from './components/CafeList';
import CafeDetailModal from './components/CafeDetailModal';
import AddCafeModal from './components/AddCafeModal';
import AdminLoginModal from './components/AdminLoginModal';
import MapExplorer from './components/MapExplorer';
import Favorites from './components/Favorites';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import { getCafes, addCafe, deleteCafe, getFavorites, toggleFavorite } from './data/cafeStore';

export default function App() {
  const [activeTab, setActiveTab] = useState(() => {
    return localStorage.getItem('np-active-tab') || 'home';
  });

  // Save active tab
  useEffect(() => {
    localStorage.setItem('np-active-tab', activeTab);
  }, [activeTab]);

  const [cafes, setCafes] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [selectedCafe, setSelectedCafe] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // Admin Mode
  const [isAdmin, setIsAdmin] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  // โหลดข้อมูลเมื่อเปิดแอป
  useEffect(() => {
    setCafes(getCafes());
    setFavorites(getFavorites());
  }, []);

  // Stats
  const avgRating = useMemo(() => {
    if (cafes.length === 0) return '0.0';
    return (cafes.reduce((sum, c) => sum + c.rating, 0) / cafes.length).toFixed(1);
  }, [cafes]);

  // Handlers
  const handleAddCafe = (cafeData) => {
    const updated = addCafe(cafeData);
    setCafes(updated);
  };

  const handleDeleteCafe = (cafeId) => {
    const updated = deleteCafe(cafeId);
    setCafes(updated);
    setSelectedCafe(null); // Close modal
  };

  const handleToggleFavorite = (cafeId) => {
    const updated = toggleFavorite(cafeId);
    setFavorites(updated);
  };

  const handleSelectCafe = (cafe) => {
    setSelectedCafe(cafe);
  };

  return (
    <div className="bg-[#0A0A0B] min-h-screen text-white font-['Kanit']">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onAddCafe={() => setShowAddModal(true)}
        isAdmin={isAdmin}
        onLogin={() => setShowLoginModal(true)}
        onLogout={() => setIsAdmin(false)}
      />

      <main className="pt-16">
        {/* Home */}
        {activeTab === 'home' && (
          <HeroSection
            cafeCount={cafes.length}
            avgRating={avgRating}
            onExplore={() => setActiveTab('list')}
          />
        )}

        {/* Cafés */}
        {activeTab === 'list' && (
          <CafeList
            cafes={cafes}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onSelectCafe={handleSelectCafe}
          />
        )}

        {/* Map */}
        {activeTab === 'map' && (
          <MapExplorer
            cafes={cafes}
            onSelectCafe={handleSelectCafe}
          />
        )}

        {/* Favorites */}
        {activeTab === 'favorites' && (
          <Favorites
            cafes={cafes}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onSelectCafe={handleSelectCafe}
          />
        )}

        {/* About */}
        {activeTab === 'about' && <AboutPage />}

        {/* Contact */}
        {activeTab === 'contact' && <ContactPage />}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 mt-20 py-8 text-center text-xs text-gray-600">
        <p>© 2026 NP Café Guide — Made with ☕ in นครปฐม</p>
      </footer>

      {/* Modals */}
      {selectedCafe && (
        <CafeDetailModal
          cafe={selectedCafe}
          isFavorite={favorites.includes(selectedCafe.id)}
          onToggleFavorite={handleToggleFavorite}
          onDelete={isAdmin ? handleDeleteCafe : null}
          onClose={() => setSelectedCafe(null)}
        />
      )}

      {showAddModal && (
        <AddCafeModal
          onClose={() => setShowAddModal(false)}
          onAdd={handleAddCafe}
        />
      )}

      {showLoginModal && (
        <AdminLoginModal
          onClose={() => setShowLoginModal(false)}
          onLogin={() => {
            setIsAdmin(true);
            setShowLoginModal(false);
          }}
        />
      )}
    </div>
  );
}