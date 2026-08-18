import React, { useState, useMemo } from 'react';
import { 
  Search, 
  MapPin, 
  SlidersHorizontal, 
  Grid, 
  List, 
  Map as MapIcon, 
  ShieldCheck, 
  Building2, 
  Filter, 
  X,
  Sparkles,
  ArrowUpDown,
  Compass
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PropertyCard } from './PropertyCard';
import { Property, PropertyPurpose, PropertyType } from '../../types';

export const PropertyExplorer: React.FC = () => {
  const { 
    properties, 
    searchQuery, 
    setSearchQuery,
    selectedPurpose, 
    setSelectedPurpose,
    selectedType, 
    setSelectedType,
    selectedLocation, 
    setSelectedLocation,
    priceRange, 
    setPriceRange,
    setSelectedProperty,
    setIsAiDrawerOpen,
    setCurrentView
  } = useApp();

  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'map'>('grid');
  const [selectedBhk, setSelectedBhk] = useState<string>('all');
  const [selectedPossession, setSelectedPossession] = useState<string>('all');
  const [verifiedOnly, setVerifiedOnly] = useState<boolean>(true);
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'latest' | 'area'>('latest');
  const [activeMapPin, setActiveMapPin] = useState<Property | null>(properties[0] || null);

  // Filter and Sort Logic
  const filteredProperties = useMemo(() => {
    return properties.filter(prop => {
      // Search term matching
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = prop.title.toLowerCase().includes(q);
        const matchesLocality = prop.location.locality.toLowerCase().includes(q) || prop.location.area.toLowerCase().includes(q);
        const matchesCity = prop.location.city.toLowerCase().includes(q);
        const matchesRera = prop.reraId?.toLowerCase().includes(q);
        if (!matchesTitle && !matchesLocality && !matchesCity && !matchesRera) return false;
      }

      // Purpose
      if (selectedPurpose !== 'all' && prop.purpose !== selectedPurpose) {
        return false;
      }

      // Type
      if (selectedType !== 'all' && prop.type !== selectedType) {
        return false;
      }

      // Location
      if (selectedLocation !== 'all') {
        if (!prop.location.area.toLowerCase().includes(selectedLocation.toLowerCase()) && 
            !prop.location.city.toLowerCase().includes(selectedLocation.toLowerCase())) {
          return false;
        }
      }

      // BHK filter
      if (selectedBhk !== 'all') {
        if (selectedBhk === '4+') {
          if (!prop.bedrooms || prop.bedrooms < 4) return false;
        } else {
          if (prop.bedrooms !== Number(selectedBhk)) return false;
        }
      }

      // Possession filter
      if (selectedPossession !== 'all' && prop.possessionStatus !== selectedPossession) {
        return false;
      }

      // Verified filter
      if (verifiedOnly && prop.verificationStatus !== 'VERIFIED') {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'area') return b.areaSqFt - a.areaSqFt;
      return new Date(b.listedDate).getTime() - new Date(a.listedDate).getTime();
    });
  }, [properties, searchQuery, selectedPurpose, selectedType, selectedLocation, selectedBhk, selectedPossession, verifiedOnly, sortBy]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedPurpose('all');
    setSelectedType('all');
    setSelectedLocation('all');
    setSelectedBhk('all');
    setSelectedPossession('all');
    setVerifiedOnly(false);
    setSortBy('latest');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>SHRINATHA PROPERTY DIRECTORY</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            Smart Property Explorer
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Browse legally vetted properties across Indore, Super Corridor, Bypass & Central India.
          </p>
        </div>

        {/* View Mode & Shri AI Trigger */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsAiDrawerOpen(true)}
            className="px-3 py-1.5 rounded-xl bg-indigo-900/60 hover:bg-indigo-900 border border-indigo-500/40 text-indigo-200 text-xs font-semibold flex items-center gap-1.5 transition"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>AI Filter Match</span>
          </button>

          <div className="bg-slate-900 border border-slate-800 p-1 rounded-xl flex items-center gap-1">
            <button
              onClick={() => setViewMode('grid')}
              title="Grid View"
              className={`p-1.5 rounded-lg text-xs transition ${
                viewMode === 'grid' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              title="List View"
              className={`p-1.5 rounded-lg text-xs transition ${
                viewMode === 'list' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('map')}
              title="Interactive Map Discovery"
              className={`p-1.5 rounded-lg text-xs transition ${
                viewMode === 'map' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              <MapIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Filter Control Bar */}
      <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
        {/* Row 1: Search & Dropdowns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {/* Keyword Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search area, project, RERA..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:border-amber-400 focus:outline-none"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-2.5 text-slate-500 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Purpose */}
          <div>
            <select
              value={selectedPurpose}
              onChange={(e) => setSelectedPurpose(e.target.value as any)}
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:border-amber-400 focus:outline-none"
            >
              <option value="all">Purpose: All (Buy / Rent / Invest)</option>
              <option value="buy">Buy</option>
              <option value="rent">Rent</option>
              <option value="investment">Investment</option>
            </select>
          </div>

          {/* Property Type */}
          <div>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value as any)}
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:border-amber-400 focus:outline-none"
            >
              <option value="all">Type: All Property Types</option>
              <option value="Apartment">Apartment</option>
              <option value="Villa">Villa</option>
              <option value="Plot">Plot / Land</option>
              <option value="Office">Commercial Office</option>
              <option value="Commercial">Commercial Shop</option>
            </select>
          </div>

          {/* Location Area */}
          <div>
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:border-amber-400 focus:outline-none"
            >
              <option value="all">Location: All Localities</option>
              <option value="Bypass Road">Bypass Road (Indore)</option>
              <option value="Super Corridor">Super Corridor (Indore)</option>
              <option value="Vijay Nagar">Vijay Nagar (Indore)</option>
              <option value="Nipania">Nipania (Indore)</option>
              <option value="Dholera SIR">Dholera SIR (Gujarat)</option>
            </select>
          </div>

          {/* Sort */}
          <div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:border-amber-400 focus:outline-none"
            >
              <option value="latest">Sort: Newly Listed</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="area">Area: Largest First</option>
            </select>
          </div>
        </div>

        {/* Row 2: Secondary Quick Chips & Toggles */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800/80 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-slate-400 font-medium">BHK:</span>
            {['all', '2', '3', '4+'].map(bhk => (
              <button
                key={bhk}
                onClick={() => setSelectedBhk(bhk)}
                className={`px-2.5 py-1 rounded-lg border transition ${
                  selectedBhk === bhk 
                    ? 'bg-amber-500/20 text-amber-300 border-amber-400 font-bold' 
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {bhk === 'all' ? 'All BHK' : `${bhk} BHK`}
              </button>
            ))}

            <span className="text-slate-400 font-medium ml-2">Possession:</span>
            {['all', 'Ready to Move', 'Immediate'].map(pos => (
              <button
                key={pos}
                onClick={() => setSelectedPossession(pos)}
                className={`px-2.5 py-1 rounded-lg border transition ${
                  selectedPossession === pos 
                    ? 'bg-amber-500/20 text-amber-300 border-amber-400 font-bold' 
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {pos === 'all' ? 'Any' : pos}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 cursor-pointer text-slate-300">
              <input
                type="checkbox"
                checked={verifiedOnly}
                onChange={(e) => setVerifiedOnly(e.target.checked)}
                className="rounded border-slate-700 text-amber-500 focus:ring-amber-400 w-4 h-4 accent-amber-500"
              />
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Verified Title Only
              </span>
            </label>

            <button
              onClick={resetFilters}
              className="text-slate-400 hover:text-amber-400 transition"
            >
              Reset Filters
            </button>
          </div>
        </div>
      </div>

      {/* Results Header Count */}
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>
          Showing <strong className="text-white">{filteredProperties.length}</strong> matching verified properties
        </span>
        {filteredProperties.length > 0 && (
          <span>Verified under MP RERA / Gujarat RERA guidelines</span>
        )}
      </div>

      {/* Properties Display depending on View Mode */}
      {filteredProperties.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
          <Building2 className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="font-serif text-lg font-bold text-slate-200">
            No Properties Match Your Active Filters
          </h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Try relaxing your filter criteria or use our AI Property Assistant to discover upcoming inventory before public listing.
          </p>
          <button
            onClick={resetFilters}
            className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs"
          >
            Reset All Filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProperties.map(prop => (
            <PropertyCard 
              key={prop.id} 
              property={prop} 
              onOpenDetails={() => setSelectedProperty(prop)}
            />
          ))}
        </div>
      ) : viewMode === 'list' ? (
        <div className="space-y-4">
          {filteredProperties.map(prop => (
            <div
              key={prop.id}
              onClick={() => setSelectedProperty(prop)}
              className="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-amber-400/40 transition cursor-pointer flex flex-col md:flex-row gap-5 items-start"
            >
              <div className="relative w-full md:w-64 aspect-video rounded-xl overflow-hidden bg-slate-950 shrink-0">
                <img src={prop.images[0]} alt={prop.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-400">
                  {prop.verificationStatus}
                </span>
              </div>

              <div className="flex-1 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold text-amber-400">
                    {prop.type} • {prop.purpose}
                  </span>
                  <span className="font-serif text-xl font-bold text-amber-300">
                    {prop.priceDisplay}
                  </span>
                </div>

                <h3 className="font-serif font-bold text-base text-white hover:text-amber-300 transition">
                  {prop.title}
                </h3>

                <p className="text-xs text-slate-400 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  <span>{prop.location.locality}, {prop.location.area}, {prop.location.city}</span>
                </p>

                <p className="text-xs text-slate-400 line-clamp-2">
                  {prop.description}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-slate-300">
                  <span><strong>{prop.areaSqFt}</strong> sq ft</span>
                  {prop.bedrooms && <span><strong>{prop.bedrooms}</strong> BHK</span>}
                  <span>Rate: ₹{prop.pricePerSqFt.toLocaleString('en-IN')}/sqft</span>
                  {prop.reraId && <span className="font-mono text-slate-400">RERA: {prop.reraId}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Map Discovery View */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Visual Interactive Map Simulator */}
          <div className="lg:col-span-8 bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden relative min-h-[500px] flex flex-col">
            <div className="p-3 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 text-amber-300 font-semibold">
                <Compass className="w-4 h-4" />
                <span>Indore & Dholera SIR Geographic Pinpoint Matrix</span>
              </span>
              <span className="text-slate-400">Click any pin to inspect verified listing</span>
            </div>

            {/* Stylized Dark Cartographic Stage */}
            <div className="relative flex-1 bg-[#0b1329] p-6 overflow-hidden flex items-center justify-center">
              {/* Map grid lines */}
              <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:32px_32px]" />
              
              {/* Central Map Regions Representation */}
              <div className="relative w-full max-w-lg h-96 border border-slate-700/40 rounded-3xl p-4 bg-slate-900/40 flex flex-col justify-between">
                {/* North: Super Corridor & Airport */}
                <div className="flex justify-between items-start">
                  <div className="p-2 rounded-lg bg-indigo-950/80 border border-indigo-500/30 text-[10px] text-indigo-200">
                    ✈️ Indore Airport & Super Corridor Zone
                  </div>
                  <div className="p-2 rounded-lg bg-amber-950/80 border border-amber-500/30 text-[10px] text-amber-200">
                    🛣️ AB Road & Vijay Nagar Belt
                  </div>
                </div>

                {/* Center Road Corridor */}
                <div className="relative h-1 bg-gradient-to-r from-indigo-500 via-amber-400 to-emerald-500 rounded-full my-4 flex items-center justify-center">
                  <span className="px-2 py-0.5 bg-slate-950 border border-slate-700 rounded text-[9px] text-slate-300">
                    Eastern Bypass • NH-52 Corridor
                  </span>
                </div>

                {/* South: Dholera SIR Corridor */}
                <div className="flex justify-between items-end">
                  <div className="p-2 rounded-lg bg-emerald-950/80 border border-emerald-500/30 text-[10px] text-emerald-200">
                    🏗️ Dholera SIR TP1 & Activation Hub
                  </div>
                  <div className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-[10px] text-slate-400">
                    Bypass Residential Clusters
                  </div>
                </div>

                {/* Plot Pins Over Map */}
                <div className="absolute inset-0 flex flex-wrap items-center justify-around p-6 pointer-events-auto">
                  {filteredProperties.map((prop, idx) => {
                    const isSelected = activeMapPin?.id === prop.id;
                    return (
                      <button
                        key={prop.id}
                        onClick={() => {
                          setActiveMapPin(prop);
                          setSelectedProperty(prop);
                        }}
                        className={`group relative p-2 rounded-xl transition-all cursor-pointer shadow-xl ${
                          isSelected 
                            ? 'bg-amber-400 text-slate-950 scale-110 z-20 ring-4 ring-amber-400/30' 
                            : 'bg-slate-900/90 text-amber-300 border border-amber-500/40 hover:bg-slate-800'
                        }`}
                      >
                        <div className="flex items-center gap-1 text-[11px] font-bold">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{prop.priceDisplay}</span>
                        </div>
                        <div className="text-[9px] truncate max-w-[100px] text-slate-400 group-hover:text-white">
                          {prop.location.area}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Active Map Pin Inspector (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-serif text-sm font-bold text-slate-200">
              Selected Property on Map
            </h3>
            {activeMapPin ? (
              <PropertyCard property={activeMapPin} onOpenDetails={() => setSelectedProperty(activeMapPin)} />
            ) : (
              <p className="text-xs text-slate-400">Select any marker on the map to preview.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
