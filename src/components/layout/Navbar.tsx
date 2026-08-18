import React, { useState } from 'react';
import { 
  Building2, 
  Search, 
  Heart, 
  SlidersHorizontal, 
  UserCheck, 
  ShieldCheck, 
  Sparkles, 
  Menu, 
  X, 
  ChevronDown, 
  Smartphone, 
  Compass, 
  GraduationCap, 
  BookOpen, 
  Briefcase,
  PhoneCall,
  Lock,
  Bell
} from 'lucide-react';
import { useApp, AppView } from '../../context/AppContext';
import { DholeraNotificationBell } from './DholeraNotificationBell';

export const Navbar: React.FC = () => {
  const { 
    currentView, 
    setCurrentView, 
    currentUser, 
    comparedPropertyIds, 
    setIsLoginModalOpen,
    setIsAiDrawerOpen,
    isMobileSimulator,
    setIsMobileSimulator
  } = useApp();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks: { id: AppView; label: string; icon?: React.ReactNode; badge?: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'properties', label: 'Properties' },
    { id: 'dholera', label: 'Dholera Hub', badge: 'Special' },
    { id: 'roi-calculator', label: 'ROI Calculator' },
    { id: 'tax-calculator', label: 'Tax Estimator', badge: 'Tax ⚖️' },
    { id: 'compare', label: 'Compare', badge: comparedPropertyIds.length > 0 ? `${comparedPropertyIds.length}` : undefined },
    { id: 'sell', label: 'Sell Property' },
    { id: 'rent', label: 'Rent' },
    { id: 'due-diligence', label: 'Due Diligence' },
    { id: 'academy', label: 'Academy' },
    { id: 'founder', label: 'About Founder' },
  ];

  const handleNavClick = (view: AppView) => {
    setCurrentView(view);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFFDF7]/95 backdrop-blur-md border-b border-[#E5DAC1] text-[#241E15] shadow-sm">
      {/* Top Value Banner */}
      <div className="bg-[#F5EFE0] border-b border-[#E5DAC1] py-1.5 px-4 text-xs">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-[#5E5343]">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-[#8C4A00] font-medium tracking-wide">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
              100% Document Verified Properties
            </span>
            <span className="hidden sm:inline text-[#D8CAAB]">|</span>
            <span className="hidden sm:inline text-[#6E6252]">Indore • Super Corridor • Bypass • Dholera SIR</span>
          </div>

          <div className="flex items-center gap-4 text-[#5E5343]">
            <div className="flex items-center gap-1.5 text-[#8C4A00] font-mono font-semibold">
              <PhoneCall className="w-3.5 h-3.5 text-amber-700" />
              <span>+91 98260 12345</span>
            </div>
            
            {/* Quick Admin/Role Switch trigger */}
            <button
              onClick={() => setIsLoginModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white hover:bg-[#FAF6EC] border border-[#D8CAAB] hover:border-amber-600 text-[#8C4A00] text-xs font-medium transition cursor-pointer shadow-xs"
            >
              <UserCheck className="w-3 h-3 text-amber-700" />
              <span>Role: <strong className="text-[#1F180E] capitalize">{currentUser.role}</strong></span>
              <ChevronDown className="w-3 h-3 text-amber-700" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            {/* Architectural Emblem */}
            <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-[#8C4A00] via-[#A85807] to-[#5C3000] border border-[#B45309] p-1.5 flex items-center justify-center shadow-md group-hover:scale-105 transition-all duration-300">
              <div className="w-full h-full bg-[#FAF6EC] rounded-lg flex items-center justify-center border border-amber-300">
                <span className="font-serif font-bold text-base text-[#8C4A00]">श्री</span>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif tracking-widest text-lg sm:text-xl font-bold text-[#1F180E]">
                  SHRINATHA
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-amber-100 text-amber-900 font-sans tracking-wider font-bold border border-amber-300">
                  REALTY
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-[#6E6252] font-normal tracking-wide">
                Tradition in Trust. Intelligence in Property.
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map(link => {
              const isActive = currentView === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`relative px-3 py-2 rounded-xl text-xs xl:text-sm font-medium transition cursor-pointer flex items-center gap-1.5 ${
                    isActive 
                      ? 'text-[#8C4A00] bg-[#FAF3E0] border border-[#D8CAAB] font-semibold shadow-xs' 
                      : 'text-[#5E5343] hover:text-[#1F180E] hover:bg-[#F7F2E2]'
                  }`}
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                      link.badge === 'Special' 
                        ? 'bg-amber-400 text-amber-950 border border-amber-500/30' 
                        : 'bg-[#1E3A8A] text-white'
                    }`}>
                      {link.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action Hub */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Dholera SIR Notification Bell */}
            <DholeraNotificationBell />

            {/* Shri AI Button */}
            <button
              onClick={() => setIsAiDrawerOpen(true)}
              className="relative px-3.5 py-2 rounded-xl bg-gradient-to-br from-amber-50 via-[#FAF3E0] to-white hover:bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-700 animate-pulse" />
              <span>Shri AI</span>
            </button>

            {/* Portal / CRM / Admin Selector */}
            {currentUser.role === 'admin' && (
              <button
                onClick={() => handleNavClick('admin')}
                className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition cursor-pointer ${
                  currentView === 'admin'
                    ? 'bg-[#8C4A00] text-white border-[#733C00] font-bold shadow-md'
                    : 'bg-white hover:bg-[#FAF3E0] text-[#8C4A00] border-[#D8CAAB]'
                }`}
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Admin Console</span>
              </button>
            )}

            {(currentUser.role === 'manager' || currentUser.role === 'agent') && (
              <button
                onClick={() => handleNavClick('crm')}
                className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition cursor-pointer ${
                  currentView === 'crm'
                    ? 'bg-[#1E3A8A] text-white border-blue-900 font-bold shadow-md'
                    : 'bg-white hover:bg-[#FAF3E0] text-[#1E3A8A] border-[#D8CAAB]'
                }`}
              >
                <Briefcase className="w-3.5 h-3.5" />
                <span>Agent CRM</span>
              </button>
            )}

            {/* Login / Switch Account Button */}
            <button
              onClick={() => setIsLoginModalOpen(true)}
              title="Click here to login as Admin, Agent, Manager, or Customer"
              className="p-2 rounded-xl bg-white hover:bg-[#FAF3E0] border border-[#D8CAAB] text-[#5E5343] hover:text-[#1F180E] transition cursor-pointer flex items-center gap-1.5 text-xs shadow-xs"
            >
              <UserCheck className="w-4 h-4 text-amber-700" />
              <span className="hidden xl:inline font-medium">Portal Login</span>
            </button>

            {/* Mobile View Simulator Toggle */}
            <button
              onClick={() => setIsMobileSimulator(!isMobileSimulator)}
              title={isMobileSimulator ? "Switch to Full Desktop View" : "Simulate Mobile App / PWA View"}
              className={`p-2 rounded-xl border transition cursor-pointer ${
                isMobileSimulator 
                  ? 'bg-amber-100 text-amber-900 border-amber-300 shadow-inner' 
                  : 'bg-white hover:bg-[#FAF3E0] text-[#5E5343] hover:text-[#1F180E] border-[#D8CAAB] shadow-xs'
              }`}
            >
              <Smartphone className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Button & Notifications */}
          <div className="flex sm:hidden items-center gap-1.5">
            <DholeraNotificationBell />
            <button
              onClick={() => setIsAiDrawerOpen(true)}
              className="p-2 rounded-xl bg-[#FAF3E0] text-[#8C4A00] border border-[#D8CAAB]"
            >
              <Sparkles className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-xl bg-white text-[#5E5343] hover:text-[#1F180E] border border-[#D8CAAB]"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#FFFDF7] border-b border-[#E5DAC1] px-4 pt-3 pb-6 space-y-3">
          <div className="flex items-center justify-between p-3 rounded-xl bg-[#FAF6EC] border border-[#E5DAC1]">
            <div className="flex items-center gap-2.5">
              <img src={currentUser.avatarUrl} alt={currentUser.name} className="w-8 h-8 rounded-full object-cover border border-[#D8CAAB]" />
              <div>
                <p className="text-xs font-semibold text-[#1F180E]">{currentUser.name}</p>
                <p className="text-[10px] text-[#8C4A00] capitalize font-medium">{currentUser.role} • {currentUser.designation}</p>
              </div>
            </div>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsLoginModalOpen(true);
              }}
              className="px-2.5 py-1 bg-white text-[#8C4A00] font-medium rounded-lg text-xs border border-[#D8CAAB] shadow-xs"
            >
              Switch Role
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 pb-2">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-left px-3 py-2.5 rounded-xl text-xs font-medium transition ${
                  currentView === link.id 
                    ? 'bg-[#FAF3E0] text-[#8C4A00] border border-[#D8CAAB] font-bold shadow-xs' 
                    : 'text-[#5E5343] bg-white hover:text-[#1F180E] hover:bg-[#FAF6EC] border border-transparent'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-[#E5DAC1] flex flex-col gap-2">
            {currentUser.role === 'admin' && (
              <button
                onClick={() => handleNavClick('admin')}
                className="w-full py-2.5 px-3 rounded-xl bg-[#8C4A00] hover:bg-[#733C00] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm"
              >
                <Lock className="w-4 h-4" />
                <span>Open Executive Admin Console</span>
              </button>
            )}

            {(currentUser.role === 'manager' || currentUser.role === 'agent') && (
              <button
                onClick={() => handleNavClick('crm')}
                className="w-full py-2.5 px-3 rounded-xl bg-[#1E3A8A] hover:bg-blue-900 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm"
              >
                <Briefcase className="w-4 h-4" />
                <span>Open Agent CRM & Pipeline</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
