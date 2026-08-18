import React, { useState } from 'react';
import { 
  X, 
  MapPin, 
  Bed, 
  Bath, 
  Car, 
  Maximize2, 
  ShieldCheck, 
  Calendar, 
  PhoneCall, 
  MessageSquare, 
  FileText, 
  Calculator, 
  CheckCircle2, 
  Share2, 
  Heart, 
  GitCompare, 
  Compass, 
  School, 
  Building, 
  Plane, 
  Train,
  Check,
  TrendingUp
} from 'lucide-react';
import { Property } from '../../types';
import { useApp } from '../../context/AppContext';

export const PropertyDetailModal: React.FC = () => {
  const { 
    selectedProperty, 
    setSelectedProperty, 
    savedPropertyIds, 
    toggleSaveProperty, 
    comparedPropertyIds, 
    toggleCompareProperty,
    setIsSiteVisitModalOpen,
    setSiteVisitTargetProperty,
    setCurrentView,
    showToast
  } = useApp();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [loanAmount, setLoanAmount] = useState<number>(0);
  const [loanTenure, setLoanTenure] = useState<number>(20);
  const [interestRate, setInterestRate] = useState<number>(8.5);

  if (!selectedProperty) return null;

  const isSaved = savedPropertyIds.includes(selectedProperty.id);
  const isCompared = comparedPropertyIds.includes(selectedProperty.id);

  // Default loan calculation based on 80% property price
  const initialPrincipal = selectedProperty.price * 0.8;
  const p = loanAmount || initialPrincipal;
  const r = (interestRate / 12) / 100;
  const n = loanTenure * 12;
  const emi = Math.round((p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)) || 0;

  const handleBookVisit = () => {
    setSiteVisitTargetProperty(selectedProperty);
    setIsSiteVisitModalOpen(true);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: selectedProperty.title,
        text: `Check out this verified property at Shrinatha Realty: ${selectedProperty.title} (${selectedProperty.priceDisplay})`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('Property link copied to clipboard!');
    }
  };

  const handleWhatsApp = () => {
    const msg = encodeURIComponent(`Namaste! I would like more information on the verified property: ${selectedProperty.title} (ID: ${selectedProperty.id}) located at ${selectedProperty.location.address}. Price: ${selectedProperty.priceDisplay}.`);
    window.open(`https://wa.me/919826012345?text=${msg}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-slate-900 border border-amber-500/30 rounded-3xl shadow-2xl overflow-hidden text-slate-100 my-6">
        {/* Header Ribbon */}
        <div className="sticky top-0 z-20 bg-slate-950/95 backdrop-blur-md border-b border-amber-500/20 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="px-2.5 py-1 rounded-full bg-emerald-950/90 border border-emerald-400 text-emerald-300 text-xs font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>{selectedProperty.verificationStatus}</span>
            </div>
            <span className="text-xs text-slate-400 hidden sm:inline">
              ID: <strong className="text-slate-200 font-mono">{selectedProperty.id}</strong>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => toggleCompareProperty(selectedProperty.id)}
              className={`p-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition ${
                isCompared ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'
              }`}
            >
              <GitCompare className="w-4 h-4" />
              <span className="hidden sm:inline">{isCompared ? 'In Compare' : 'Compare'}</span>
            </button>

            <button
              onClick={() => toggleSaveProperty(selectedProperty.id)}
              className={`p-2 rounded-xl border text-xs transition ${
                isSaved ? 'bg-rose-600 text-white border-rose-400' : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'
              }`}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </button>

            <button
              onClick={handleShare}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition"
            >
              <Share2 className="w-4 h-4" />
            </button>

            <button
              onClick={() => setSelectedProperty(null)}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 space-y-8 max-h-[80vh] overflow-y-auto">
          {/* Main Gallery & Top Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Gallery (7 cols) */}
            <div className="lg:col-span-7 space-y-3">
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-xl">
                <img 
                  src={selectedProperty.images[activeImageIndex] || selectedProperty.images[0]} 
                  alt={selectedProperty.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover" 
                />
                <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-sm border border-slate-700 text-xs text-slate-300">
                  {activeImageIndex + 1} of {selectedProperty.images.length}
                </div>
              </div>

              {/* Thumbnails */}
              <div className="grid grid-cols-4 gap-2">
                {selectedProperty.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative aspect-video rounded-xl overflow-hidden border-2 transition ${
                      activeImageIndex === idx ? 'border-amber-400 scale-95 shadow-md' : 'border-slate-800 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="thumb" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Pricing & CTA Box (5 cols) */}
            <div className="lg:col-span-5 bg-slate-950/80 border border-amber-500/20 rounded-2xl p-5 flex flex-col justify-between space-y-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    {selectedProperty.type} • {selectedProperty.purpose.toUpperCase()}
                  </span>
                  <span className="text-xs text-slate-400">{selectedProperty.possessionStatus}</span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-2 leading-snug">
                  {selectedProperty.title}
                </h2>

                <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-2">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{selectedProperty.location.address}</span>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-800 flex items-baseline justify-between">
                  <div>
                    <span className="text-xs text-slate-400 block">Verified Price</span>
                    <span className="font-serif text-3xl font-bold text-amber-300">
                      {selectedProperty.priceDisplay}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-slate-400 block">Rate / Sq.Ft</span>
                    <span className="text-sm font-semibold text-slate-200">
                      ₹{selectedProperty.pricePerSqFt.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                {/* Key Specs Grid */}
                <div className="grid grid-cols-2 gap-2 mt-4 text-xs text-slate-300">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2">
                    <Maximize2 className="w-4 h-4 text-amber-400" />
                    <div>
                      <span className="text-[10px] text-slate-400 block">Super Built-up</span>
                      <strong className="text-white">{selectedProperty.areaSqFt} sq ft</strong>
                    </div>
                  </div>

                  {selectedProperty.carpetAreaSqFt && (
                    <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2">
                      <Maximize2 className="w-4 h-4 text-amber-400" />
                      <div>
                        <span className="text-[10px] text-slate-400 block">Carpet Area</span>
                        <strong className="text-white">{selectedProperty.carpetAreaSqFt} sq ft</strong>
                      </div>
                    </div>
                  )}

                  {selectedProperty.bedrooms && (
                    <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2">
                      <Bed className="w-4 h-4 text-amber-400" />
                      <div>
                        <span className="text-[10px] text-slate-400 block">Bedrooms</span>
                        <strong className="text-white">{selectedProperty.bedrooms} BHK</strong>
                      </div>
                    </div>
                  )}

                  {selectedProperty.bathrooms && (
                    <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2">
                      <Bath className="w-4 h-4 text-amber-400" />
                      <div>
                        <span className="text-[10px] text-slate-400 block">Bathrooms</span>
                        <strong className="text-white">{selectedProperty.bathrooms} Baths</strong>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* CTA Action Buttons */}
              <div className="space-y-2 pt-4 border-t border-slate-800">
                <button
                  onClick={handleBookVisit}
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm transition cursor-pointer shadow-lg flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Schedule Verified Site Visit</span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={handleWhatsApp}
                    className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp Inquiry</span>
                  </button>

                  <button
                    onClick={() => showToast('Calling Shrinatha Advisory Desk: +91 98260 12345')}
                    className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs flex items-center justify-center gap-1.5 border border-slate-700 transition cursor-pointer"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Call Advisor</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Description & Features */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-bold text-amber-200">
              Property Description & Architectural Highlights
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {selectedProperty.description}
            </p>

            <div className="pt-3">
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Amenities & Infrastructure Features
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {selectedProperty.features.map((feat, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center gap-2 text-xs text-slate-300">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Legal Due Diligence & Documents Transparency Box */}
          <div className="p-5 rounded-2xl bg-slate-950 border border-emerald-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <h3 className="font-serif text-base font-bold text-white">
                  Verified Legal Documentation & Scrutiny
                </h3>
              </div>
              <span className="text-xs text-emerald-300 font-medium">
                Last Verified: {selectedProperty.lastVerifiedDate}
              </span>
            </div>

            {selectedProperty.verificationSource && (
              <p className="text-xs text-slate-400">
                <strong className="text-slate-300">Verification Source:</strong> {selectedProperty.verificationSource}
              </p>
            )}

            {selectedProperty.reraId && (
              <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs">
                <span>RERA Registration Number:</span>
                <strong className="font-mono text-amber-300 text-sm">{selectedProperty.reraId}</strong>
              </div>
            )}

            <div>
              <p className="text-xs font-semibold text-slate-400 mb-1.5">Inspected & Cleared Documents on Record:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedProperty.documentsAvailable.map((doc, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                    <FileText className="w-3.5 h-3.5 text-amber-400" />
                    <span>{doc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Nearby Infrastructure */}
          <div className="space-y-3">
            <h3 className="font-serif text-base font-bold text-amber-200">
              Location Intelligence & Nearby Landmarks
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs text-slate-300">
              {selectedProperty.nearby.schools && (
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-2.5">
                  <School className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">Education</strong>
                    <span className="text-slate-400">{selectedProperty.nearby.schools}</span>
                  </div>
                </div>
              )}

              {selectedProperty.nearby.hospitals && (
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-2.5">
                  <Building className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">Healthcare</strong>
                    <span className="text-slate-400">{selectedProperty.nearby.hospitals}</span>
                  </div>
                </div>
              )}

              {selectedProperty.nearby.airport && (
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-2.5">
                  <Plane className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">Airport & Connectivity</strong>
                    <span className="text-slate-400">{selectedProperty.nearby.airport}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Interactive EMI Calculator */}
          <div className="p-5 rounded-2xl bg-slate-950 border border-amber-500/20 space-y-4">
            <div className="flex items-center gap-2">
              <Calculator className="w-5 h-5 text-amber-400" />
              <h3 className="font-serif text-base font-bold text-white">
                Monthly Loan EMI Estimator
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">
                  Loan Amount (₹)
                </label>
                <input 
                  type="number"
                  value={loanAmount || initialPrincipal}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 text-xs font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1">
                  Tenure: {loanTenure} Years
                </label>
                <input 
                  type="range"
                  min="5"
                  max="30"
                  value={loanTenure}
                  onChange={(e) => setLoanTenure(Number(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1">
                  Interest Rate: {interestRate}%
                </label>
                <input 
                  type="range"
                  min="7"
                  max="13"
                  step="0.1"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900 border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div>
                <span className="text-xs text-slate-400 block">Estimated Monthly EMI</span>
                <span className="font-serif text-xl font-bold text-amber-300">
                  ₹{emi.toLocaleString('en-IN')} / month
                </span>
              </div>

              <button
                onClick={() => {
                  setSelectedProperty(null);
                  setCurrentView('roi-calculator');
                  showToast(`Opened ROI Wealth Calculator for ${selectedProperty.title}`);
                }}
                className="w-full sm:w-auto px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs flex items-center justify-center gap-1.5 shadow-md transition cursor-pointer whitespace-nowrap"
              >
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Simulate 10-Yr Wealth & ROI</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
