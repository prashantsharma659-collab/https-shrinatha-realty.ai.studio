import React, { useState } from 'react';
import { 
  Search, 
  MapPin, 
  Building2, 
  Home as HomeIcon, 
  Coins, 
  ArrowRight, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  SlidersHorizontal,
  Compass,
  TrendingUp,
  Calculator
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PropertyPurpose, PropertyType } from '../../types';

export const Hero: React.FC = () => {
  const { 
    setCurrentView, 
    setSelectedPurpose, 
    setSelectedType, 
    setSelectedLocation, 
    setSearchQuery,
    setIsAiDrawerOpen,
    properties,
    dholeraProjects
  } = useApp();

  const [activeTab, setActiveTab] = useState<PropertyPurpose | 'dholera'>('buy');
  const [localSearchTerm, setLocalSearchTerm] = useState('');
  const [localPropType, setLocalPropType] = useState<PropertyType | 'all'>('all');
  const [localLocation, setLocalLocation] = useState('all');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === 'dholera') {
      setCurrentView('dholera');
    } else {
      setSelectedPurpose(activeTab);
      setSelectedType(localPropType);
      setSelectedLocation(localLocation);
      setSearchQuery(localSearchTerm);
      setCurrentView('properties');
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#FAF6EC] text-[#241E15] py-12 sm:py-20 border-b border-[#E5DAC1]">
      {/* Background Architectural Grid Pattern */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#CBBBA0_1px,transparent_1px)] [background-size:28px_28px] pointer-events-none" />
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-amber-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#8C4A00]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Tagline */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#D8CAAB] text-[#8C4A00] text-xs font-bold tracking-wide shadow-xs animate-fadeIn">
            <span className="w-2 h-2 rounded-full bg-amber-600 animate-ping" />
            <span>TRADITION IN TRUST • INTELLIGENCE IN PROPERTY</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight text-[#1F180E]">
            FIND A PROPERTY. <br />
            <span className="bg-gradient-to-r from-[#8C4A00] via-[#B45309] to-[#693300] bg-clip-text text-transparent">
              BUILD YOUR FUTURE.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-[#5E5343] font-normal leading-relaxed max-w-2xl mx-auto">
            Trusted real-estate guidance for buying, selling, renting, and investing — locally across 
            <strong className="text-[#1F180E]"> Indore & Central India</strong> and emerging greenfield opportunities in <strong className="text-[#1F180E]">Dholera SIR</strong>.
          </p>

          {/* Quick Stats Strip */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-6 text-xs text-[#5E5343]">
            <div className="flex items-center gap-1.5 text-[#8C4A00] font-semibold">
              <CheckCircle2 className="w-4 h-4 text-amber-700" />
              <span>100% Physical Title Scrutiny</span>
            </div>
            <div className="flex items-center gap-1.5 text-emerald-800 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              <span>0% Speculative ROI Claims</span>
            </div>
            <div className="flex items-center gap-1.5 text-[#1E3A8A] font-semibold">
              <CheckCircle2 className="w-4 h-4 text-blue-800" />
              <span>Founded by Prof. Prashant Sharma</span>
            </div>
          </div>
        </div>

        {/* Smart Search Card */}
        <div className="mt-10 max-w-4xl mx-auto bg-white border border-[#E5DAC1] rounded-2xl p-4 sm:p-6 shadow-md">
          {/* Purpose Tabs */}
          <div className="flex flex-wrap items-center gap-2 border-b border-[#E5DAC1] pb-4 mb-5">
            <button
              onClick={() => setActiveTab('buy')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer flex items-center gap-2 ${
                activeTab === 'buy'
                  ? 'bg-[#8C4A00] text-white font-bold shadow-xs'
                  : 'bg-[#FAF6EC] text-[#5E5343] hover:text-[#1F180E] border border-[#D8CAAB]'
              }`}
            >
              <HomeIcon className="w-4 h-4" />
              <span>Buy Property</span>
            </button>

            <button
              onClick={() => setActiveTab('rent')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer flex items-center gap-2 ${
                activeTab === 'rent'
                  ? 'bg-[#8C4A00] text-white font-bold shadow-xs'
                  : 'bg-[#FAF6EC] text-[#5E5343] hover:text-[#1F180E] border border-[#D8CAAB]'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>Rent Property</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('sell');
                setCurrentView('sell');
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer flex items-center gap-2 ${
                activeTab === 'sell'
                  ? 'bg-[#8C4A00] text-white font-bold shadow-xs'
                  : 'bg-[#FAF6EC] text-[#5E5343] hover:text-[#1F180E] border border-[#D8CAAB]'
              }`}
            >
              <Coins className="w-4 h-4" />
              <span>Sell Property</span>
            </button>

            <button
              onClick={() => setActiveTab('dholera')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer flex items-center gap-2 border ${
                activeTab === 'dholera'
                  ? 'bg-[#1E3A8A] text-white font-bold border-blue-900 shadow-xs'
                  : 'bg-[#FAF6EC] text-[#1E3A8A] border-blue-200 hover:bg-blue-50'
              }`}
            >
              <Compass className="w-4 h-4 text-blue-700" />
              <span>Explore Dholera SIR</span>
            </button>
          </div>

          {/* Search Form Fields */}
          <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            {/* Search Input */}
            <div className="sm:col-span-4">
              <label className="block text-[11px] font-semibold text-[#5E5343] mb-1">
                Keyword or Project
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#8E8270] absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={localSearchTerm}
                  onChange={(e) => setLocalSearchTerm(e.target.value)}
                  placeholder={activeTab === 'dholera' ? "TP1, Smart Vista, High Access..." : "Apartment, Bypass, Villa, 3 BHK..."}
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#FAF6EC] border border-[#D8CAAB] text-[#241E15] text-xs focus:border-[#8C4A00] focus:bg-white focus:outline-none transition"
                />
              </div>
            </div>

            {/* Property Type */}
            <div className="sm:col-span-3">
              <label className="block text-[11px] font-semibold text-[#5E5343] mb-1">
                Property Type
              </label>
              <select
                value={localPropType}
                onChange={(e) => setLocalPropType(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl bg-[#FAF6EC] border border-[#D8CAAB] text-[#241E15] text-xs focus:border-[#8C4A00] focus:bg-white focus:outline-none transition"
              >
                <option value="all">All Types</option>
                <option value="Apartment">Apartment / Flat</option>
                <option value="Villa">Independent Villa</option>
                <option value="Plot">Residential / Commercial Plot</option>
                <option value="Office">Commercial Office</option>
                <option value="Commercial">Commercial Shop</option>
              </select>
            </div>

            {/* Location */}
            <div className="sm:col-span-3">
              <label className="block text-[11px] font-semibold text-[#5E5343] mb-1">
                Locality / Zone
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-[#8E8270] absolute left-3 top-2.5" />
                <select
                  value={localLocation}
                  onChange={(e) => setLocalLocation(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#FAF6EC] border border-[#D8CAAB] text-[#241E15] text-xs focus:border-[#8C4A00] focus:bg-white focus:outline-none transition"
                >
                  <option value="all">All Localities</option>
                  <option value="Bypass Road">Bypass Road (Indore)</option>
                  <option value="Super Corridor">Super Corridor (Indore)</option>
                  <option value="Vijay Nagar">Vijay Nagar / AB Road</option>
                  <option value="Nipania">Nipania / Mahalakshmi Nagar</option>
                  <option value="Dholera SIR">Dholera SIR (TP1 / TP2)</option>
                </select>
              </div>
            </div>

            {/* Submit Button */}
            <div className="sm:col-span-2 flex items-end">
              <button
                type="submit"
                className="w-full py-2 px-4 rounded-xl bg-[#8C4A00] hover:bg-[#733C00] text-white font-bold text-xs transition cursor-pointer shadow-sm flex items-center justify-center gap-1.5 h-[38px]"
              >
                <span>Search</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>

          {/* Quick Suggestion Chips */}
          <div className="mt-4 pt-3 border-t border-[#E5DAC1] flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-2 text-[#5E5343]">
              <span className="text-[11px] text-[#6E6252] font-semibold">Popular:</span>
              <button
                onClick={() => {
                  setSelectedPurpose('buy');
                  setSelectedType('Apartment');
                  setSelectedLocation('Bypass Road');
                  setCurrentView('properties');
                }}
                className="px-2 py-0.5 rounded-full bg-[#FAF6EC] border border-[#D8CAAB] hover:border-[#8C4A00] text-[11px] text-[#5E5343] hover:text-[#1F180E] transition"
              >
                3 BHK on Bypass Road
              </button>
              <button
                onClick={() => {
                  setSelectedPurpose('buy');
                  setSelectedType('Villa');
                  setSelectedLocation('Super Corridor');
                  setCurrentView('properties');
                }}
                className="px-2 py-0.5 rounded-full bg-[#FAF6EC] border border-[#D8CAAB] hover:border-[#8C4A00] text-[11px] text-[#5E5343] hover:text-[#1F180E] transition"
              >
                Super Corridor Luxury Villa
              </button>
              <button
                onClick={() => setCurrentView('dholera')}
                className="px-2 py-0.5 rounded-full bg-blue-50 border border-blue-200 hover:border-blue-400 text-[11px] text-[#1E3A8A] font-medium transition"
              >
                Dholera TP1 NA Plots
              </button>
              <button
                onClick={() => {
                  const element = document.getElementById('market-intelligence-feed');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    setCurrentView('home');
                    setTimeout(() => {
                      document.getElementById('market-intelligence-feed')?.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }
                }}
                className="px-2 py-0.5 rounded-full bg-amber-100 border border-amber-300 hover:border-[#8C4A00] text-[11px] text-[#8C4A00] font-bold transition flex items-center gap-1"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-amber-600 animate-pulse" />
                <span>Live Dholera Intel Feed</span>
              </button>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => setCurrentView('roi-calculator')}
                className="text-emerald-800 hover:text-emerald-950 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
              >
                <TrendingUp className="w-3.5 h-3.5 text-emerald-700" />
                <span>Simulate 10-Yr Wealth ROI →</span>
              </button>

              <button
                onClick={() => setIsAiDrawerOpen(true)}
                className="text-[#8C4A00] hover:text-[#5C3000] text-xs font-bold flex items-center gap-1 transition cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-700" />
                <span>Ask Shri AI →</span>
              </button>
            </div>
          </div>
        </div>

        {/* 4 Pillars of Shrinatha Real Estate Section */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-6 rounded-2xl bg-white border border-[#E5DAC1] hover:border-[#8C4A00]/40 transition shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-amber-100 border border-amber-300 flex items-center justify-center text-[#8C4A00] mb-3">
              <ShieldCheck className="w-5 h-5 text-amber-800" />
            </div>
            <h3 className="font-serif font-bold text-base text-[#1F180E] mb-1">
              Legal Due Diligence
            </h3>
            <p className="text-xs text-[#5E5343] leading-relaxed">
              Every property undergoes physical title search, RERA verification, and municipal sanction inspection before listing.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#E5DAC1] hover:border-blue-400/40 transition shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-blue-100 border border-blue-300 flex items-center justify-center text-[#1E3A8A] mb-3">
              <Compass className="w-5 h-5 text-blue-800" />
            </div>
            <h3 className="font-serif font-bold text-base text-[#1F180E] mb-1">
              Dholera Investment Hub
            </h3>
            <p className="text-xs text-[#5E5343] leading-relaxed">
              Factual, non-speculative analysis of Dholera SIR greenfield smart city, Tata semiconductor fab, and expressway progress.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#E5DAC1] hover:border-emerald-400/40 transition shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-800 mb-3">
              <Sparkles className="w-5 h-5 text-emerald-700" />
            </div>
            <h3 className="font-serif font-bold text-base text-[#1F180E] mb-1">
              Shri AI Property Assistant
            </h3>
            <p className="text-xs text-[#5E5343] leading-relaxed">
              Intelligent buyer requirement matching, property comparison, loan estimation, and 24/7 client inquiry support.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#E5DAC1] hover:border-[#8C4A00]/40 transition shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-amber-100 border border-amber-300 flex items-center justify-center text-[#8C4A00] mb-3">
              <Building2 className="w-5 h-5 text-amber-800" />
            </div>
            <h3 className="font-serif font-bold text-base text-[#1F180E] mb-1">
              Founder-Led Integrity
            </h3>
            <p className="text-xs text-[#5E5343] leading-relaxed">
              Guided by Prof. Prashant Sharma to bring academic discipline and relationship-based ethics into real estate advisory.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
