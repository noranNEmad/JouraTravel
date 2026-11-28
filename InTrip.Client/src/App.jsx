import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import DestinationsSection from './components/DestinationsSection';
import DomesticPage from './components/DomesticPage';
import ReligiousPage from './components/ReligiousPage';
import FlightsPage from './components/FlightsPage';
import TripCard from './components/TripCard';
import TripDetailsModal from './components/TripDetailsModal';
import AuthModal from './components/AuthModal';
import MyBookingsModal from './components/MyBookingsModal';
import AdminDashboard from './components/AdminDashboard';
import ReviewsSection from './components/ReviewsSection';
import EntertainmentVideosSection from './components/EntertainmentVideosSection';
import LiveWeatherWidget from './components/LiveWeatherWidget';
import ChatAiWidget from './components/ChatAiWidget';
import WhatsAppPopupWidget from './components/WhatsAppPopupWidget';
import Footer from './components/Footer';
import { tripsApi, destinationsApi, categoriesApi, authApi } from './api';
import { Sparkles, Filter, CheckCircle2, Globe } from 'lucide-react';
import { useLanguage } from './context/LanguageContext';

export default function App() {
  const { isRtl, t } = useLanguage();
  const [user, setUser] = useState(null);
  const [trips, setTrips] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Active navigation tab: 'home' | 'domestic' | 'religious' | 'outbound' | 'flights'
  const [activeTab, setActiveTab] = useState('home');
  const [domesticSeason, setDomesticSeason] = useState(null);
  const [religiousSubTab, setReligiousSubTab] = useState('umrah'); // 'umrah' | 'hajj'

  // Filters
  const [filters, setFilters] = useState({
    search: '',
    destinationId: null,
    categoryId: null,
    sortBy: 'newest',
  });

  // Modals & Views
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [isMyBookingsOpen, setIsMyBookingsOpen] = useState(false);
  const [viewMode, setViewMode] = useState('site'); // 'site' | 'admin'
  const [bookingSuccessAlert, setBookingSuccessAlert] = useState(null);

  useEffect(() => {
    checkCurrentUser();
    loadMetadata();
    fetchTrips(filters);
  }, []);

  const checkCurrentUser = async () => {
    const token = localStorage.getItem('intrip_token');
    if (!token) return;
    try {
      const res = await authApi.me();
      setUser(res.data);
    } catch (err) {
      localStorage.removeItem('intrip_token');
      setUser(null);
    }
  };

  const loadMetadata = async () => {
    try {
      const [destRes, catRes] = await Promise.all([
        destinationsApi.getAll(),
        categoriesApi.getAll(),
      ]);
      setDestinations(destRes.data);
      setCategories(catRes.data);
    } catch (err) {
      console.error('Failed to load metadata', err);
    }
  };

  const fetchTrips = async (currentFilters) => {
    setLoading(true);
    try {
      const params = {};
      if (currentFilters.search) params.search = currentFilters.search;
      if (currentFilters.destinationId) params.destinationId = currentFilters.destinationId;
      if (currentFilters.categoryId) params.categoryId = currentFilters.categoryId;
      if (currentFilters.sortBy) params.sortBy = currentFilters.sortBy;

      const res = await tripsApi.getAll(params);
      setTrips(res.data);
    } catch (err) {
      console.error('Failed to fetch trips', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    setActiveTab('home');
    fetchTrips(filters);
    const element = document.getElementById('trips-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectDestination = (destId) => {
    const updated = { ...filters, destinationId: destId };
    setFilters(updated);
    fetchTrips(updated);
    setActiveTab('home');
    const element = document.getElementById('trips-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCityWeather = (cityName) => {
    const matched = destinations.find(d => 
      d.name === cityName || 
      d.name.includes(cityName) || 
      cityName.includes(d.name)
    );
    if (matched) {
      handleSelectDestination(matched.id);
    } else {
      setActiveTab('home');
      const element = document.getElementById('trips-section');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleAuthSuccess = (authData) => {
    localStorage.setItem('intrip_token', authData.token);
    setUser(authData);
    if (authData.role === 'Admin') {
      setViewMode('admin');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('intrip_token');
    setUser(null);
    setViewMode('site');
  };

  const handleBookingSuccess = (booking) => {
    fetchTrips(filters);
    setBookingSuccessAlert(
      `تم استلام وتأكيد طلبك بنجاح! تم إرسال بيانات الحجز بالكامل إلى رقم واتساب الإدارة (01025924914) لمتابعة حجزك والتواصل معك.`
    );
    setTimeout(() => {
      setBookingSuccessAlert(null);
    }, 7000);
  };

  if (viewMode === 'admin' && user?.role === 'Admin') {
    return (
      <AdminDashboard
        destinations={destinations}
        categories={categories}
        onBackToSite={() => setViewMode('site')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-['Cairo',sans-serif]">
      {/* Toast Alert */}
      {bookingSuccessAlert && (
        <div className="fixed top-24 right-4 left-4 sm:left-auto sm:right-8 z-50 max-w-md bg-emerald-600 text-white p-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300">
          <CheckCircle2 className="w-6 h-6 shrink-0 text-emerald-200" />
          <p className="text-xs sm:text-sm font-bold text-right flex-1">{bookingSuccessAlert}</p>
        </div>
      )}

      {/* Navigation matching in-trip.com */}
      <Navbar
        user={user}
        onOpenAuth={(mode) => { setAuthMode(mode); setIsAuthOpen(true); }}
        onLogout={handleLogout}
        onOpenMyBookings={() => setIsMyBookingsOpen(true)}
        onOpenAdmin={() => setViewMode('admin')}
        activeTab={activeTab}
        setActiveTab={(tab) => { setActiveTab(tab); setDomesticSeason(null); }}
        onSelectSeason={(season) => {
          setActiveTab('domestic');
          setDomesticSeason(season);
        }}
        onSelectReligiousTab={(subTab) => {
          setActiveTab('religious');
          setReligiousSubTab(subTab);
        }}
      />

      {/* Content depending on Active Tab */}
      {activeTab === 'domestic' ? (
        <DomesticPage 
          trips={trips} 
          onSelectTrip={(t) => setSelectedTrip(t)} 
          initialSeason={domesticSeason}
        />
      ) : activeTab === 'religious' ? (
        <ReligiousPage 
          onBookTrip={(t) => setSelectedTrip(t)} 
          user={user}
          activeType={religiousSubTab}
          onTypeChange={(type) => setReligiousSubTab(type)}
        />
      ) : activeTab === 'flights' ? (
        <FlightsPage user={user} />
      ) : activeTab === 'outbound' ? (
        <div className={`bg-white min-h-[60vh] py-16 text-center ${isRtl ? 'text-right' : 'text-left'}`}>
          <div className="max-w-4xl mx-auto px-4">
            <div className="w-16 h-16 bg-blue-100 text-[#0a3871] rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Globe className="w-8 h-8" />
            </div>
            <h1 className="text-3xl font-black text-[#0a3871] mb-2 text-center">{t('outboundTitle')}</h1>
            <p className="text-slate-500 text-sm max-w-md mx-auto text-center mb-8">
              {t('outboundDesc')}
            </p>
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 text-center">
              <p className="text-amber-900 font-bold text-sm mb-3">
                {isRtl ? 'هل تخطط لرحلة خارجية مخصصة؟' : 'Planning a custom international itinerary?'}
              </p>
              <a
                href="https://wa.me/201025924914"
                target="_blank"
                rel="noreferrer"
                className="inline-block bg-[#0a2240] hover:bg-[#071a33] text-[#d4af37] border border-[#d4af37]/40 font-bold text-xs px-6 py-3 rounded-xl transition shadow-md"
              >
                {t('contactForOutbound')} (+20 10 25924914)
              </a>
            </div>
          </div>
        </div>
      ) : (
        /* Home Page */
        <>
          <Hero
            destinations={destinations}
            categories={categories}
            filters={filters}
            setFilters={setFilters}
            onSearch={handleSearch}
          />

          <Features />

          {/* Live Weather Widget for Top Tourist Destinations */}
          <LiveWeatherWidget onSelectCity={handleSelectCityWeather} />

          <DestinationsSection
            destinations={destinations}
            onSelectDestination={handleSelectDestination}
          />

          {/* Trips Catalog Section */}
          <section id="trips-section" className="py-20 bg-white border-t border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className={`flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-10 ${isRtl ? 'text-right' : 'text-left'}`}>
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full mb-2">
                    <Sparkles className="w-3.5 h-3.5" /> {isRtl ? 'برامج وجداول الرحلات' : 'Tour Schedules & Programs'}
                  </div>
                  <h2 className="text-3xl font-black text-slate-900">{t('availableTrips')}</h2>
                  <p className="text-slate-500 text-sm mt-1">
                    {t('availableTripsDesc')}
                  </p>
                </div>

                {/* Quick Sort & Clear */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl text-xs font-semibold">
                    <Filter className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-slate-500">{t('sortBy')}</span>
                    <select
                      value={filters.sortBy}
                      onChange={(e) => {
                        const updated = { ...filters, sortBy: e.target.value };
                        setFilters(updated);
                        fetchTrips(updated);
                      }}
                      className="bg-transparent font-bold text-slate-800 focus:outline-none cursor-pointer"
                    >
                      <option value="newest">{t('newestFirst')}</option>
                      <option value="price_asc">{t('priceLowHigh')}</option>
                      <option value="price_desc">{t('priceHighLow')}</option>
                    </select>
                  </div>

                  {(filters.destinationId || filters.categoryId || filters.search) && (
                    <button
                      onClick={() => {
                        const reset = { search: '', destinationId: null, categoryId: null, sortBy: 'newest' };
                        setFilters(reset);
                        fetchTrips(reset);
                      }}
                      className="text-xs text-rose-600 hover:text-rose-700 font-bold px-2 py-1.5 transition cursor-pointer"
                    >
                      {t('resetFilters')}
                    </button>
                  )}
                </div>
              </div>

              {/* Trips Grid */}
              {loading ? (
                <div className="py-20 text-center text-slate-400">
                  <div className="inline-block w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mb-3" />
                  <p className="text-sm font-semibold">{isRtl ? 'جاري تحميل الرحلات المميزة...' : 'Loading trips...'}</p>
                </div>
              ) : trips.length === 0 ? (
                <div className="py-20 text-center text-slate-400 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                  <p className="text-base font-bold text-slate-700">{t('noTrips')}</p>
                  <p className="text-xs mt-1">{isRtl ? 'جرب تغيير الوجهة أو البحث عن نشاط آخر' : 'Try changing filters or search terms'}</p>
                  <button
                    onClick={() => {
                      const reset = { search: '', destinationId: null, categoryId: null, sortBy: 'newest' };
                      setFilters(reset);
                      fetchTrips(reset);
                    }}
                    className="mt-4 bg-amber-500 text-white text-xs font-bold px-4 py-2 rounded-xl transition cursor-pointer"
                  >
                    {t('resetFilters')}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {trips.map((trip) => (
                    <TripCard
                      key={trip.id}
                      trip={trip}
                      onSelectTrip={(t) => setSelectedTrip(t)}
                    />
                  ))}
                </div>
              )}
            </div>
          </section>
        </>
      )}

      {/* Entertainment Videos & Reels Section from Joura Travel's Page */}
      <EntertainmentVideosSection 
        facebookUrl="https://www.facebook.com/profile.php?id=61591247588071&ref=PROFILE_EDIT_xav_ig_profile_page_web#"
        instagramUrl="https://www.instagram.com/joura_travel/"
      />

      {/* Customer Reviews Section with authentic Facebook post screenshots */}
      <ReviewsSection facebookUrl="https://www.facebook.com/photo?fbid=122125994151374919&set=pcb.122125994229374919" />

      {/* Floating AI Travel Assistant */}
      <ChatAiWidget 
        trips={trips}
        onSelectTrip={(t) => setSelectedTrip(t)}
        onNavigateTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Floating WhatsApp Quick Popup Widget (Bottom Left) */}
      <WhatsAppPopupWidget />

      {/* Footer */}
      <Footer />

      {/* Modals */}
      {selectedTrip && (
        <TripDetailsModal
          trip={selectedTrip}
          user={user}
          onClose={() => setSelectedTrip(null)}
          onBookingSuccess={handleBookingSuccess}
        />
      )}

      {isAuthOpen && (
        <AuthModal
          isOpen={isAuthOpen}
          initialMode={authMode}
          onClose={() => setIsAuthOpen(false)}
          onAuthSuccess={handleAuthSuccess}
        />
      )}

      {isMyBookingsOpen && (
        <MyBookingsModal
          isOpen={isMyBookingsOpen}
          onClose={() => setIsMyBookingsOpen(false)}
        />
      )}
    </div>
  );
}
