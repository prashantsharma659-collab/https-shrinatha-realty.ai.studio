import React from 'react';
import { 
  Building2, 
  ShieldCheck, 
  MapPin, 
  Phone, 
  Mail, 
  Compass, 
  ExternalLink, 
  Award, 
  Sparkles,
  Lock,
  UserCheck,
  TrendingUp
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Footer: React.FC = () => {
  const { setCurrentView, setIsLoginModalOpen, currentUser } = useApp();

  return (
    <footer className="bg-[#FAF6EC] border-t border-[#E5DAC1] text-[#5E5343] text-xs">
      {/* 5 Ancient Values Strip */}
      <div className="bg-[#F5EFE0] border-b border-[#E5DAC1] py-6 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-[10px] text-[#8C4A00] uppercase tracking-widest font-bold mb-4">
            Ancient Indian Real-Estate Values Guiding Modern Property Decisions
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
            <div className="p-3.5 rounded-2xl bg-white border border-[#E5DAC1] shadow-xs">
              <h4 className="font-serif text-sm font-bold text-[#1F180E]">VISHWAS</h4>
              <p className="text-[11px] text-[#6E6252] mt-0.5">Unshakable Trust</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-white border border-[#E5DAC1] shadow-xs">
              <h4 className="font-serif text-sm font-bold text-[#1F180E]">SATYA</h4>
              <p className="text-[11px] text-[#6E6252] mt-0.5">100% Verified Truth</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-white border border-[#E5DAC1] shadow-xs">
              <h4 className="font-serif text-sm font-bold text-[#1F180E]">SEVA</h4>
              <p className="text-[11px] text-[#6E6252] mt-0.5">Fiduciary Service</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-white border border-[#E5DAC1] shadow-xs">
              <h4 className="font-serif text-sm font-bold text-[#1F180E]">SAMBANDH</h4>
              <p className="text-[11px] text-[#6E6252] mt-0.5">Lifelong Relationships</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-white border border-[#E5DAC1] col-span-2 sm:col-span-1 shadow-xs">
              <h4 className="font-serif text-sm font-bold text-[#1F180E]">SAMRIDDHI</h4>
              <p className="text-[11px] text-[#6E6252] mt-0.5">Sustainable Prosperity</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand & Mentorship (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div 
              onClick={() => setCurrentView('home')}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8C4A00] via-[#A85807] to-[#5C3000] border border-[#B45309] flex items-center justify-center shadow-md group-hover:scale-105 transition-all">
                <span className="font-serif font-bold text-base text-amber-100">श्री</span>
              </div>
              <div>
                <span className="font-serif text-base font-bold text-[#1F180E] tracking-wide block">
                  SHRINATHA REALTY
                </span>
                <span className="text-[10px] text-[#8C4A00] font-sans tracking-widest uppercase font-semibold block">
                  Tradition in Trust. Intelligence in Property.
                </span>
              </div>
            </div>

            <p className="text-[#5E5343] text-xs leading-relaxed max-w-sm">
              Founded under the visionary mentorship of <strong className="text-[#1F180E]">Prof. Prashant Sharma</strong>. Powered by verified legal due-diligence, RERA compliance, and proprietary AI property advisory across Central India & Dholera SIR.
            </p>

            <div className="space-y-1.5 text-[11px] text-[#6E6252]">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#8C4A00] shrink-0" />
                <span>Headquarters: 402, Shrinatha Chambers, AB Road, Indore, MP 452010</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#8C4A00] shrink-0" />
                <span>Client Concierge: +91 98260 12345 / 0731 4209900</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#8C4A00] shrink-0" />
                <span>Advisory: contact@shrinatharealty.com</span>
              </p>
            </div>
          </div>

          {/* Column 2: Properties & Portfolios */}
          <div className="space-y-3">
            <h4 className="font-semibold text-[#1F180E] uppercase tracking-wider text-xs">
              Properties
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setCurrentView('properties')} className="hover:text-[#8C4A00] transition">
                  Verified Residential
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('properties')} className="hover:text-[#8C4A00] transition">
                  Commercial Offices & Shops
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('dholera')} className="hover:text-[#8C4A00] transition flex items-center gap-1 text-[#8C4A00] font-semibold">
                  <Compass className="w-3 h-3" />
                  <span>Dholera SIR NA Plots</span>
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('roi-calculator')} className="hover:text-[#8C4A00] transition flex items-center gap-1 text-[#1E3A8A] font-semibold">
                  <TrendingUp className="w-3 h-3" />
                  <span>ROI Wealth Calculator</span>
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('rent')} className="hover:text-[#8C4A00] transition">
                  Rent with Confidence
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('sell')} className="hover:text-[#8C4A00] transition">
                  Sell / List Property
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Trust & Due Diligence */}
          <div className="space-y-3">
            <h4 className="font-semibold text-[#1F180E] uppercase tracking-wider text-xs">
              Trust & Legal
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setCurrentView('due-diligence')} className="hover:text-[#8C4A00] transition flex items-center gap-1 text-emerald-800 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                  <span>7-Step Due Diligence</span>
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('due-diligence')} className="hover:text-[#8C4A00] transition">
                  Stamp Duty Calculator
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('academy')} className="hover:text-[#8C4A00] transition">
                  Shrinatha Academy
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('founder')} className="hover:text-[#8C4A00] transition">
                  The 5 Core Pillars
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('founder')} className="hover:text-[#8C4A00] transition">
                  Prof. Prashant Sharma Bio
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Portals & Internal Access */}
          <div className="space-y-3">
            <h4 className="font-semibold text-[#1F180E] uppercase tracking-wider text-xs">
              Internal & Portals
            </h4>
            <div className="p-4 rounded-2xl bg-white border border-[#E5DAC1] space-y-3 shadow-xs">
              <p className="text-[#1F180E] font-semibold text-xs">Access Admin & CRM</p>
              <p className="text-[#6E6252] text-[11px] leading-relaxed">
                Log in to access listing verification, lead management, and AI content engine.
              </p>
              <button 
                onClick={() => setIsLoginModalOpen(true)}
                className="w-full py-2 px-3 rounded-xl bg-[#8C4A00] hover:bg-[#733C00] text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition shadow-xs cursor-pointer"
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>Portal Login ({currentUser.role})</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#E5DAC1] bg-[#F5EFE0] px-4 sm:px-6 lg:px-8 py-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#6E6252]">
          <p>
            © {new Date().getFullYear()} Shrinatha Realty Pvt. Ltd. All rights reserved. MP RERA & Gujarat DSIRDA compliant advisory.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-[#6E6252] font-medium">Vishwas • Satya • Seva • Sambandh • Samriddhi</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
