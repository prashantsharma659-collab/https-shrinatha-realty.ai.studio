import React from 'react';
import { 
  MapPin, 
  Bed, 
  Bath, 
  Car, 
  Maximize2, 
  ShieldCheck, 
  Heart, 
  GitCompare, 
  Calendar, 
  PhoneCall, 
  MessageSquare,
  Sparkles,
  CheckCircle,
  Eye
} from 'lucide-react';
import { Property } from '../../types';
import { useApp } from '../../context/AppContext';

interface PropertyCardProps {
  property: Property;
  onOpenDetails?: (property: Property) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, onOpenDetails }) => {
  const { 
    savedPropertyIds, 
    toggleSaveProperty, 
    comparedPropertyIds, 
    toggleCompareProperty,
    setIsSiteVisitModalOpen,
    setSiteVisitTargetProperty,
    setSelectedProperty,
    showToast
  } = useApp();

  const isSaved = savedPropertyIds.includes(property.id);
  const isCompared = comparedPropertyIds.includes(property.id);

  const handleVisitClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSiteVisitTargetProperty(property);
    setIsSiteVisitModalOpen(true);
  };

  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const text = encodeURIComponent(`Namaste Shrinatha Realty! I am interested in inspecting the verified listing: "${property.title}" (ID: ${property.id}) priced at ${property.priceDisplay}. Please share official brochure & details.`);
    window.open(`https://wa.me/919826012345?text=${text}`, '_blank');
    showToast('Opening WhatsApp with verified property reference');
  };

  const handleCallClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    showToast(`Connecting to Property Advisor desk for: ${property.title} (+91 98260 12345)`);
  };

  const handleCardClick = () => {
    if (onOpenDetails) {
      onOpenDetails(property);
    } else {
      setSelectedProperty(property);
    }
  };

  return (
    <div 
      onClick={handleCardClick}
      className="group relative bg-white border border-[#E5DAC1] hover:border-[#8C4A00]/50 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col cursor-pointer text-[#241E15]"
    >
      {/* Top Image Container */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#FAF6EC]">
        <img 
          src={property.images[0]} 
          alt={property.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
        />
        
        {/* Dark gradient overlay for badge readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          {/* Verification Badge */}
          {property.verificationStatus === 'VERIFIED' ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-900/90 border border-emerald-500/40 text-emerald-100 text-[11px] font-bold shadow-md backdrop-blur-sm">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
              Verified Listing
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-900/90 border border-amber-400/40 text-amber-100 text-[11px] font-bold shadow-md backdrop-blur-sm">
              {property.verificationStatus}
            </span>
          )}

          {/* Quick Actions (Save & Compare) */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleCompareProperty(property.id);
              }}
              title={isCompared ? "Remove from comparison" : "Add to comparison"}
              className={`p-2 rounded-full backdrop-blur-md transition ${
                isCompared 
                  ? 'bg-[#8C4A00] text-white font-bold border border-amber-400 shadow-md' 
                  : 'bg-white/90 hover:bg-white text-[#5E5343] hover:text-[#1F180E] border border-[#D8CAAB] shadow-xs'
              }`}
            >
              <GitCompare className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleSaveProperty(property.id);
              }}
              title={isSaved ? "Remove from saved" : "Save property"}
              className={`p-2 rounded-full backdrop-blur-md transition ${
                isSaved 
                  ? 'bg-rose-700 text-white border border-rose-400 shadow-md' 
                  : 'bg-white/90 hover:bg-white text-[#5E5343] hover:text-rose-700 border border-[#D8CAAB] shadow-xs'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-current text-white' : ''}`} />
            </button>
          </div>
        </div>

        {/* Bottom Price & Type Tag inside Image */}
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
          <div>
            <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider bg-white/95 text-[#8C4A00] border border-[#D8CAAB] shadow-xs">
              {property.type} • {property.purpose.toUpperCase()}
            </span>
            <div className="font-serif text-xl sm:text-2xl font-bold text-white mt-1 drop-shadow-md">
              {property.priceDisplay}
            </div>
          </div>

          <div className="text-right text-[11px] text-[#FAF6EC] bg-black/60 px-2 py-1 rounded backdrop-blur-sm border border-white/20">
            <span>₹{property.pricePerSqFt.toLocaleString('en-IN')}/sq.ft</span>
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="font-serif font-bold text-base text-[#1F180E] group-hover:text-[#8C4A00] transition line-clamp-1">
            {property.title}
          </h3>

          <div className="flex items-center gap-1.5 text-xs text-[#5E5343] mt-1">
            <MapPin className="w-3.5 h-3.5 text-[#8C4A00] shrink-0" />
            <span className="truncate">{property.location.locality}, {property.location.area}, {property.location.city}</span>
          </div>

          {/* Quick Specifications */}
          <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-[#E5DAC1] text-xs text-[#5E5343]">
            {property.bedrooms ? (
              <div className="flex items-center gap-1.5">
                <Bed className="w-3.5 h-3.5 text-[#8C4A00]" />
                <span className="text-[#1F180E] font-medium">{property.bedrooms} BHK</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <Maximize2 className="w-3.5 h-3.5 text-[#8C4A00]" />
                <span className="text-[#1F180E] font-medium">{property.areaSqFt} sq ft</span>
              </div>
            )}

            {property.bathrooms ? (
              <div className="flex items-center gap-1.5">
                <Bath className="w-3.5 h-3.5 text-[#8C4A00]" />
                <span className="text-[#1F180E] font-medium">{property.bathrooms} Baths</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <Car className="w-3.5 h-3.5 text-[#8C4A00]" />
                <span className="text-[#1F180E] font-medium">{property.parkingSpots || 1} Parking</span>
              </div>
            )}

            <div className="flex items-center gap-1.5">
              <Maximize2 className="w-3.5 h-3.5 text-[#8C4A00]" />
              <span className="text-[#1F180E] font-medium">{property.areaSqFt} sq ft</span>
            </div>
          </div>

          {/* Verification Source Proof Snippet */}
          {property.reraId && (
            <div className="mt-3 px-3 py-1.5 rounded-xl bg-[#FAF6EC] border border-[#E5DAC1] flex items-center justify-between text-[11px] text-[#5E5343]">
              <span>RERA ID: <strong className="text-[#1F180E] font-mono">{property.reraId}</strong></span>
              <span className="text-emerald-800 font-bold flex items-center gap-1">
                <CheckCircle className="w-3 h-3 text-emerald-700" /> Checked
              </span>
            </div>
          )}
        </div>

        {/* Action Buttons Row */}
        <div className="pt-3 border-t border-[#E5DAC1] flex items-center gap-2">
          <button
            onClick={handleVisitClick}
            className="flex-1 py-2 px-3 rounded-xl bg-[#8C4A00] hover:bg-[#733C00] text-white font-bold text-xs transition cursor-pointer flex items-center justify-center gap-1.5 shadow-xs"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Schedule Visit</span>
          </button>

          <button
            onClick={handleWhatsAppClick}
            title="Chat on WhatsApp"
            className="p-2 rounded-xl bg-[#FAF6EC] hover:bg-[#F3ECD8] border border-[#D8CAAB] text-emerald-800 transition cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" />
          </button>

          <button
            onClick={handleCallClick}
            title="Call Property Advisor"
            className="p-2 rounded-xl bg-[#FAF6EC] hover:bg-[#F3ECD8] border border-[#D8CAAB] text-[#5E5343] hover:text-[#1F180E] transition cursor-pointer"
          >
            <PhoneCall className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
