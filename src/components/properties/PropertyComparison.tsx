import React from 'react';
import { 
  GitCompare, 
  Trash2, 
  ShieldCheck, 
  Check, 
  X, 
  Calendar, 
  MessageSquare, 
  ArrowRight,
  Maximize2,
  Building,
  MapPin
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const PropertyComparison: React.FC = () => {
  const { 
    properties, 
    comparedPropertyIds, 
    toggleCompareProperty, 
    clearComparedProperties, 
    setCurrentView,
    setSelectedProperty,
    setIsSiteVisitModalOpen,
    setSiteVisitTargetProperty
  } = useApp();

  const comparedProps = properties.filter(p => comparedPropertyIds.includes(p.id));

  if (comparedProps.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mx-auto">
          <GitCompare className="w-8 h-8" />
        </div>
        <h2 className="font-serif text-2xl font-bold text-white">
          No Properties in Comparison Matrix
        </h2>
        <p className="text-sm text-slate-400 max-w-md mx-auto">
          Select up to 4 verified properties from our directory to compare specifications, price per square foot, legal approvals, and amenities side-by-side.
        </p>
        <button
          onClick={() => setCurrentView('properties')}
          className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition cursor-pointer shadow-lg inline-flex items-center gap-2"
        >
          <span>Explore Properties to Compare</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold mb-2">
            <GitCompare className="w-3.5 h-3.5" />
            <span>SIDE-BY-SIDE PROPERTY MATRIX</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            Compare Verified Properties ({comparedProps.length}/4)
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Data-backed metrics with clear distinction between verified records and inferred estimates.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentView('properties')}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition"
          >
            + Add Another Property
          </button>
          <button
            onClick={clearComparedProperties}
            className="px-3.5 py-2 rounded-xl bg-rose-950/60 hover:bg-rose-900 border border-rose-500/30 text-rose-300 text-xs font-semibold flex items-center gap-1.5 transition"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Matrix</span>
          </button>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="overflow-x-auto pb-6">
        <table className="w-full border-collapse text-xs text-slate-300 min-w-[700px]">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-950/60">
              <th className="p-4 text-left font-semibold text-slate-400 w-1/5 uppercase tracking-wider text-[10px]">
                Property Details
              </th>
              {comparedProps.map(prop => (
                <th key={prop.id} className="p-4 text-left w-1/4 align-top">
                  <div className="space-y-3">
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900 border border-slate-800">
                      <img src={prop.images[0]} alt={prop.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                      <button
                        onClick={() => toggleCompareProperty(prop.id)}
                        className="absolute top-2 right-2 p-1.5 rounded-full bg-slate-950/80 text-slate-400 hover:text-rose-400 border border-slate-700 transition"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div>
                      <h4 
                        onClick={() => setSelectedProperty(prop)}
                        className="font-serif font-bold text-sm text-white hover:text-amber-300 cursor-pointer transition line-clamp-1"
                      >
                        {prop.title}
                      </h4>
                      <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-amber-400" />
                        <span>{prop.location.area}, {prop.location.city}</span>
                      </p>
                    </div>
                    <div className="font-serif text-lg font-bold text-amber-300">
                      {prop.priceDisplay}
                    </div>
                    <button
                      onClick={() => {
                        setSiteVisitTargetProperty(prop);
                        setIsSiteVisitModalOpen(true);
                      }}
                      className="w-full py-1.5 px-3 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition"
                    >
                      Schedule Visit
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-800/80">
            {/* Price per sq ft */}
            <tr className="hover:bg-slate-900/50">
              <td className="p-4 font-semibold text-slate-400">Price per Sq. Ft.</td>
              {comparedProps.map(prop => (
                <td key={prop.id} className="p-4 font-mono font-semibold text-white">
                  ₹{prop.pricePerSqFt.toLocaleString('en-IN')}/sq.ft
                </td>
              ))}
            </tr>

            {/* Area */}
            <tr className="hover:bg-slate-900/50">
              <td className="p-4 font-semibold text-slate-400">Super Built-up Area</td>
              {comparedProps.map(prop => (
                <td key={prop.id} className="p-4 font-medium text-slate-200">
                  {prop.areaSqFt} sq ft
                </td>
              ))}
            </tr>

            {/* Carpet Area */}
            <tr className="hover:bg-slate-900/50">
              <td className="p-4 font-semibold text-slate-400">Carpet Area (Verified)</td>
              {comparedProps.map(prop => (
                <td key={prop.id} className="p-4 text-slate-300">
                  {prop.carpetAreaSqFt ? `${prop.carpetAreaSqFt} sq ft` : 'Plot / Open Layout'}
                </td>
              ))}
            </tr>

            {/* Configuration */}
            <tr className="hover:bg-slate-900/50">
              <td className="p-4 font-semibold text-slate-400">Configuration / BHK</td>
              {comparedProps.map(prop => (
                <td key={prop.id} className="p-4 text-slate-300">
                  {prop.bedrooms ? `${prop.bedrooms} BHK` : prop.type}
                </td>
              ))}
            </tr>

            {/* Bathrooms & Parking */}
            <tr className="hover:bg-slate-900/50">
              <td className="p-4 font-semibold text-slate-400">Baths & Parking</td>
              {comparedProps.map(prop => (
                <td key={prop.id} className="p-4 text-slate-300">
                  {prop.bathrooms ? `${prop.bathrooms} Baths, ` : ''} {prop.parkingSpots || 1} Parking
                </td>
              ))}
            </tr>

            {/* Possession Status */}
            <tr className="hover:bg-slate-900/50">
              <td className="p-4 font-semibold text-slate-400">Possession Timeline</td>
              {comparedProps.map(prop => (
                <td key={prop.id} className="p-4">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-950 text-amber-300 border border-amber-500/20">
                    {prop.possessionStatus}
                  </span>
                </td>
              ))}
            </tr>

            {/* RERA Approval */}
            <tr className="hover:bg-slate-900/50">
              <td className="p-4 font-semibold text-slate-400">RERA Registration Status</td>
              {comparedProps.map(prop => (
                <td key={prop.id} className="p-4">
                  {prop.reraId ? (
                    <div className="flex items-center gap-1.5 text-emerald-400 font-medium">
                      <ShieldCheck className="w-4 h-4" />
                      <span className="font-mono text-[11px]">{prop.reraId}</span>
                    </div>
                  ) : (
                    <span className="text-slate-400">Not Applicable / Layout NA</span>
                  )}
                </td>
              ))}
            </tr>

            {/* Verification Status */}
            <tr className="hover:bg-slate-900/50">
              <td className="p-4 font-semibold text-slate-400">Title & Due Diligence Status</td>
              {comparedProps.map(prop => (
                <td key={prop.id} className="p-4">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-950 border border-emerald-400/40 text-emerald-300 inline-flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>{prop.verificationStatus}</span>
                  </span>
                </td>
              ))}
            </tr>

            {/* Key Amenities */}
            <tr className="hover:bg-slate-900/50">
              <td className="p-4 font-semibold text-slate-400">Top Amenities</td>
              {comparedProps.map(prop => (
                <td key={prop.id} className="p-4 text-xs">
                  <ul className="space-y-1">
                    {prop.features.slice(0, 3).map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-1 text-slate-300">
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span className="truncate">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
