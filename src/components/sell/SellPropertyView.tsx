import React, { useState } from 'react';
import { 
  Building2, 
  ShieldCheck, 
  Coins, 
  MapPin, 
  Phone, 
  Mail, 
  User, 
  Upload, 
  CheckCircle2, 
  ArrowRight,
  Calculator,
  FileText,
  Clock
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PropertyType } from '../../types';

export const SellPropertyView: React.FC = () => {
  const { submitValuationRequest, setCurrentView } = useApp();

  const [ownerName, setOwnerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('Bypass Road, Indore');
  const [propertyType, setPropertyType] = useState<PropertyType>('Apartment');
  const [areaSqFt, setAreaSqFt] = useState<number>(1450);
  const [expectedPrice, setExpectedPrice] = useState<number>(6500000);
  const [propertyStatus, setPropertyStatus] = useState('Ready to Move / Clear Title');
  const [preferredContactTime, setPreferredContactTime] = useState('Morning (10 AM - 1 PM)');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitValuationRequest({
      ownerName,
      phone,
      email,
      location,
      propertyType,
      areaSqFt,
      expectedPrice,
      propertyStatus,
      preferredContactTime,
      notes,
    });
    setSubmitted(true);
  };

  // Indicative per sqft rate
  const ratePerSqFt = areaSqFt > 0 ? Math.round(expectedPrice / areaSqFt) : 0;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 text-slate-100">
      {/* Header Banner */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold">
          <Coins className="w-4 h-4 text-amber-400" />
          <span>SELL YOUR PROPERTY WITH INTEGRITY</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white">
          Transparent Property Valuation & Listing
        </h1>

        <p className="text-sm text-slate-300 max-w-2xl mx-auto">
          Get a genuine, data-backed market valuation and connect with verified buyers from our network. No exaggerated promises, 100% legal scrutiny.
        </p>
      </div>

      {submitted ? (
        <div className="p-8 rounded-3xl bg-slate-900 border border-emerald-500/40 text-center space-y-4 max-w-xl mx-auto shadow-2xl animate-fadeIn">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-emerald-400 mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-white">
            Valuation Request Received!
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed">
            Thank you, <strong>{ownerName}</strong>. Our senior property valuation desk has registered your property details in our CRM. We will prepare a Comparative Market Analysis (CMA) and contact you at {phone}.
          </p>
          <div className="pt-2">
            <button
              onClick={() => setCurrentView('properties')}
              className="px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs"
            >
              Back to Properties
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form (7 cols) */}
          <div className="lg:col-span-7 bg-slate-900/90 border border-amber-500/20 rounded-3xl p-6 sm:p-8 shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-serif text-lg font-bold text-amber-200">
                Property & Owner Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Owner Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      required
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      placeholder="e.g. Alok Singhal"
                      className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Mobile Number
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98260 XXXXX"
                      className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alok@example.com"
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Property Location & Locality
                  </label>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Scheme 140, Bypass, Indore"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Property Type
                  </label>
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:border-amber-400 focus:outline-none"
                  >
                    <option value="Apartment">Apartment / Flat</option>
                    <option value="Villa">Independent Villa / House</option>
                    <option value="Plot">Residential Plot</option>
                    <option value="Office">Commercial Office</option>
                    <option value="Commercial">Commercial Shop / Showroom</option>
                    <option value="Industrial">Industrial Land / Shed</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Super Built-up Area (Sq. Ft.)
                  </label>
                  <input
                    type="number"
                    required
                    value={areaSqFt}
                    onChange={(e) => setAreaSqFt(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Expected Selling Price (₹)
                  </label>
                  <input
                    type="number"
                    step="50000"
                    required
                    value={expectedPrice}
                    onChange={(e) => setExpectedPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Property Status & Documentation
                  </label>
                  <select
                    value={propertyStatus}
                    onChange={(e) => setPropertyStatus(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:border-amber-400 focus:outline-none"
                  >
                    <option value="Ready to Move / Clear Title">Ready to Move / Clear Title</option>
                    <option value="Under Construction">Under Construction</option>
                    <option value="Rented Out (Rental Yield)">Rented Out (Rental Yield)</option>
                    <option value="Under Bank Mortgage">Under Bank Mortgage</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Preferred Contact Time
                  </label>
                  <select
                    value={preferredContactTime}
                    onChange={(e) => setPreferredContactTime(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:border-amber-400 focus:outline-none"
                  >
                    <option value="Morning (10 AM - 1 PM)">Morning (10 AM - 1 PM)</option>
                    <option value="Afternoon (2 PM - 5 PM)">Afternoon (2 PM - 5 PM)</option>
                    <option value="Evening (5 PM - 8 PM)">Evening (5 PM - 8 PM)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Additional Highlights or Amenities
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Corner unit, covered parking, modular kitchen, top floor terrace access..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:border-amber-400 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs transition cursor-pointer shadow-lg flex items-center justify-center gap-2"
              >
                <Coins className="w-4 h-4" />
                <span>Request Professional Property Valuation</span>
              </button>
            </form>
          </div>

          {/* Right Explanatory Box (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Real Estate Pricing Reality */}
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
              <h3 className="font-serif text-base font-bold text-amber-200">
                Your Listing Rate Calculation
              </h3>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="flex justify-between text-xs text-slate-300">
                  <span className="text-slate-400">Total Expected:</span>
                  <span className="font-serif font-bold text-amber-300 text-base">
                    ₹{(expectedPrice / 100000).toFixed(2)} Lakh
                  </span>
                </div>
                <div className="flex justify-between text-xs text-slate-300">
                  <span className="text-slate-400">Calculated Rate:</span>
                  <span className="font-mono text-white font-semibold">
                    ₹{ratePerSqFt.toLocaleString('en-IN')} / sq ft
                  </span>
                </div>
              </div>

              <div className="text-xs text-slate-400 space-y-2">
                <p className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>7-Step Legal Screening:</strong> We verify the chain of title and 7/12 extract before presenting to verified buyers.</span>
                </p>
                <p className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span><strong>No Overpricing Traps:</strong> We price realistically based on recent registry deeds to ensure fast closure without devaluation.</span>
                </p>
              </div>
            </div>

            {/* Document Checklist for Sellers */}
            <div className="p-6 rounded-3xl bg-slate-950 border border-amber-500/20 space-y-3">
              <h4 className="font-serif text-sm font-bold text-white">
                Seller Due-Diligence Readiness Checklist
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-400">
                <li>• Registered Sale Deed / Allotment Letter</li>
                <li>• Latest Property Tax Receipt (Nagar Nigam / Gram Panchayat)</li>
                <li>• Mutation Slip (Namantaran) & 7/12 Khasra/Khatauni</li>
                <li>• Society No-Objection Certificate (NOC)</li>
                <li>• Non-Encumbrance Certificate (Nil Bhar)</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const RentPortal: React.FC = () => {
  const { properties, setSelectedProperty, setIsSiteVisitModalOpen, setSiteVisitTargetProperty } = useApp();
  const rentalProps = properties.filter(p => p.purpose === 'rent');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 text-slate-100">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
          <Building2 className="w-4 h-4 text-emerald-400" />
          <span>RENT WITH CONFIDENCE</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white">
          Verified Rentals & Tenant Matching
        </h1>

        <p className="text-sm text-slate-300 max-w-2xl mx-auto">
          Frictionless rental lifecycle for tenants and landlords. Complete with registered digital agreement preparation and police verification support.
        </p>
      </div>

      {/* Featured Rental Listings */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rentalProps.map(prop => (
          <div
            key={prop.id}
            onClick={() => setSelectedProperty(prop)}
            className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-amber-400/40 transition cursor-pointer flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-950">
                <img src={prop.images[0]} alt={prop.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-400">
                  {prop.furnishingStatus || 'Furnished'}
                </span>
                <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded text-sm font-bold font-serif bg-slate-950/80 text-amber-300 border border-slate-700">
                  {prop.priceDisplay}
                </span>
              </div>

              <h3 className="font-serif font-bold text-base text-white hover:text-amber-300 transition">
                {prop.title}
              </h3>

              <p className="text-xs text-slate-400 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                <span>{prop.location.locality}, {prop.location.city}</span>
              </p>

              <p className="text-xs text-slate-400 line-clamp-2">
                {prop.description}
              </p>
            </div>

            <div className="pt-2 flex gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSiteVisitTargetProperty(prop);
                  setIsSiteVisitModalOpen(true);
                }}
                className="flex-1 py-2 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition flex items-center justify-center gap-1.5"
              >
                <Clock className="w-3.5 h-3.5" />
                <span>Schedule Inspection</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
