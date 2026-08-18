import React, { useState } from 'react';
import { 
  X, 
  Calendar, 
  Clock, 
  Users, 
  Car, 
  CheckCircle2, 
  MapPin, 
  ShieldCheck, 
  Phone, 
  Mail, 
  User,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const SiteVisitModal: React.FC = () => {
  const { 
    isSiteVisitModalOpen, 
    setIsSiteVisitModalOpen, 
    siteVisitTargetProperty, 
    setSiteVisitTargetProperty,
    bookSiteVisit, 
    currentUser,
    properties
  } = useApp();

  const [selectedPropId, setSelectedPropId] = useState<string>(siteVisitTargetProperty?.id || properties[0]?.id || '');
  const [customerName, setCustomerName] = useState(currentUser.name || '');
  const [phone, setPhone] = useState(currentUser.phone || '');
  const [email, setEmail] = useState(currentUser.email || '');
  const [visitDate, setVisitDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    return d.toISOString().split('T')[0];
  });
  const [visitTime, setVisitTime] = useState('11:00 AM');
  const [attendeesCount, setAttendeesCount] = useState(2);
  const [transportRequired, setTransportRequired] = useState(false);
  const [specialRequests, setSpecialRequests] = useState('');

  if (!isSiteVisitModalOpen) return null;

  const currentTarget = properties.find(p => p.id === (siteVisitTargetProperty?.id || selectedPropId)) || properties[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    bookSiteVisit({
      propertyId: currentTarget.id,
      propertyTitle: currentTarget.title,
      customerName,
      phone,
      email,
      visitDate,
      visitTime,
      attendeesCount,
      transportRequired,
      specialRequests,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-xl bg-slate-900 border border-amber-500/30 rounded-3xl shadow-2xl overflow-hidden text-slate-100">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-950 border-b border-amber-500/20 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400 flex items-center justify-center text-amber-400">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-amber-200">
                Schedule a Verified Site Visit
              </h3>
              <p className="text-xs text-slate-400">
                Accompanied by Shrinatha Property Consultant & Document Kit
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              setIsSiteVisitModalOpen(false);
              setSiteVisitTargetProperty(null);
            }}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* Target Property Preview */}
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-3">
            <img 
              src={currentTarget.images[0]} 
              alt={currentTarget.title} 
              referrerPolicy="no-referrer"
              className="w-16 h-12 rounded-lg object-cover border border-slate-800"
            />
            <div className="flex-1 min-w-0">
              <h4 className="font-serif font-bold text-xs text-white truncate">
                {currentTarget.title}
              </h4>
              <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                <MapPin className="w-3 h-3 text-amber-400 shrink-0" />
                <span className="truncate">{currentTarget.location.locality}, {currentTarget.location.city}</span>
              </p>
              <p className="text-[11px] font-bold text-amber-300 font-serif">
                {currentTarget.priceDisplay}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Your Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:border-amber-400 focus:outline-none"
                  placeholder="e.g. Ramesh Chandra"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Mobile Number (for WhatsApp pass)
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:border-amber-400 focus:outline-none"
                  placeholder="+91 98260 XXXXX"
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
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:border-amber-400 focus:outline-none"
                placeholder="ramesh@example.com"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Preferred Date
              </label>
              <input
                type="date"
                required
                value={visitDate}
                onChange={(e) => setVisitDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Preferred Time Slot
              </label>
              <select
                value={visitTime}
                onChange={(e) => setVisitTime(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:border-amber-400 focus:outline-none"
              >
                <option value="10:00 AM">10:00 AM (Morning Slot)</option>
                <option value="11:30 AM">11:30 AM (Pre-Noon Slot)</option>
                <option value="02:30 PM">02:30 PM (Afternoon Slot)</option>
                <option value="04:30 PM">04:30 PM (Evening Sunset Slot)</option>
                <option value="06:00 PM">06:00 PM (Late Evening)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Number of Family Members / Attendees
              </label>
              <input
                type="number"
                min="1"
                max="8"
                value={attendeesCount}
                onChange={(e) => setAttendeesCount(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div className="flex items-center pt-5">
              <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-300">
                <input
                  type="checkbox"
                  checked={transportRequired}
                  onChange={(e) => setTransportRequired(e.target.checked)}
                  className="rounded border-slate-700 text-amber-500 focus:ring-amber-400 w-4 h-4 accent-amber-500"
                />
                <span>Complimentary Cab / Pickup Required</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              Special Requirements or Notes
            </label>
            <textarea
              rows={2}
              value={specialRequests}
              onChange={(e) => setSpecialRequests(e.target.value)}
              placeholder="e.g. Inspecting with family elders, require architectural layout copy on site, Dholera airport pickup..."
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:border-amber-400 focus:outline-none"
            />
          </div>

          {/* Trust Guarantee */}
          <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 flex items-center gap-2 text-xs text-emerald-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              Zero spam policy. Your site visit is coordinated directly by a licensed Shrinatha Realty consultant.
            </span>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs transition cursor-pointer shadow-lg flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Confirm & Book Site Visit</span>
          </button>
        </form>
      </div>
    </div>
  );
};
