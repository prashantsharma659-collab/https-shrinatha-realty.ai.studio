/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/home/Hero';
import { PropertyCard } from './components/properties/PropertyCard';
import { PropertyExplorer } from './components/properties/PropertyExplorer';
import { PropertyComparison } from './components/properties/PropertyComparison';
import { PropertyDetailModal } from './components/properties/PropertyDetailModal';
import { SiteVisitModal } from './components/site-visit/SiteVisitModal';
import { LoginModal } from './components/auth/LoginModal';
import { DholeraHub } from './components/dholera/DholeraHub';
import { SellPropertyView, RentPortal } from './components/sell/SellPropertyView';
import { CrmDashboard } from './components/crm/CrmDashboard';
import { AdminConsole } from './components/admin/AdminConsole';
import { AcademyView } from './components/academy/AcademyView';
import { DueDiligenceCentre } from './components/legal/DueDiligenceCentre';
import { FounderSection } from './components/about/FounderSection';
import { RoiCalculator } from './components/calculator/RoiCalculator';
import { DholeraTaxEstimator } from './components/calculator/DholeraTaxEstimator';
import { ShriAIAssistant } from './components/ai/ShriAIAssistant';
import { MarketIntelligenceFeed } from './components/home/MarketIntelligenceFeed';
import { 
  Building2, 
  ShieldCheck, 
  Sparkles, 
  Compass, 
  ArrowRight, 
  CheckCircle2, 
  Calendar
} from 'lucide-react';

const MainAppContent: React.FC = () => {
  const { 
    currentView, 
    setCurrentView, 
    properties, 
    setSelectedProperty, 
    setIsAiDrawerOpen,
    setIsSiteVisitModalOpen,
    setSiteVisitTargetProperty,
    toastMessage,
    comparedPropertyIds
  } = useApp();

  const featuredProperties = properties.filter(p => p.verificationStatus === 'VERIFIED').slice(0, 3);

  return (
    <div className="min-h-screen bg-[#FAF6EC] text-[#241E15] flex flex-col font-sans selection:bg-amber-400 selection:text-amber-950">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-amber-700 to-amber-900 text-white font-bold text-xs shadow-2xl flex items-center gap-2 border border-amber-500/50 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-amber-300" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Persistent Top Navigation */}
      <Navbar />

      {/* Main Body Routing */}
      <main className="flex-1">
        {currentView === 'home' && (
          <div className="space-y-16 pb-16">
            {/* Hero Section with Quick Search */}
            <Hero />

            {/* Featured Verified Listings Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5DAC1] pb-4">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-semibold mb-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                    <span>CURATED & VERIFIED EXCLUSIVES</span>
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F180E]">
                    Featured Verified Properties
                  </h2>
                  <p className="text-xs text-[#6E6252] mt-1">
                    Every property vetted with a 30-year chain of title and government revenue search.
                  </p>
                </div>

                <button
                  onClick={() => setCurrentView('properties')}
                  className="px-4 py-2 rounded-xl bg-white hover:bg-[#F7F2E2] border border-[#D8CAAB] text-[#8C4A00] text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer shadow-sm"
                >
                  <span>View All {properties.length} Listings</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredProperties.map(prop => (
                  <PropertyCard
                    key={prop.id}
                    property={prop}
                    onOpenDetails={() => setSelectedProperty(prop)}
                  />
                ))}
              </div>
            </section>

            {/* Dholera SIR Investment Hub Spotlight */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="p-8 sm:p-12 rounded-2xl bg-gradient-to-r from-[#FFFDF7] via-[#F7F2E2] to-[#FFFDF7] border border-[#E5DAC1] shadow-md relative overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-8 space-y-4">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-semibold">
                      <Compass className="w-4 h-4 text-amber-800" />
                      <span>INDIA'S LARGEST GREENFIELD INDUSTRIAL SMART CITY</span>
                    </div>

                    <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F180E]">
                      Invest in Dholera SIR with Verified Land Intelligence
                    </h2>

                    <p className="text-xs sm:text-sm text-[#5E5343] leading-relaxed max-w-2xl font-normal">
                      Non-Agricultural (NA) residential and commercial plots in Town Planning Scheme 1 & 2. Clear zoning, DSIRDA master plan compliance, and zero speculative claims.
                    </p>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <button
                        onClick={() => setCurrentView('dholera')}
                        className="px-5 py-2.5 rounded-xl bg-[#8C4A00] hover:bg-[#733C00] text-white font-semibold text-xs shadow-md transition flex items-center gap-2 cursor-pointer"
                      >
                        <Compass className="w-4 h-4" />
                        <span>Explore Dholera Hub & Projects</span>
                      </button>

                      <button
                        onClick={() => {
                          const dholeraProp = properties.find(p => p.dholeraCategory) || properties[0];
                          setSiteVisitTargetProperty(dholeraProp);
                          setIsSiteVisitModalOpen(true);
                        }}
                        className="px-5 py-2.5 rounded-xl bg-white hover:bg-[#F3ECD8] border border-[#D8CAAB] text-[#241E15] text-xs font-semibold transition flex items-center gap-2 cursor-pointer shadow-sm"
                      >
                        <Calendar className="w-4 h-4 text-amber-700" />
                        <span>Book Dholera Ground Tour</span>
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-[#E5DAC1] space-y-3 shadow-sm">
                    <h3 className="font-serif font-bold text-sm text-[#1F180E]">
                      Key Verified Infrastructure
                    </h3>
                    <ul className="space-y-2.5 text-xs text-[#5E5343]">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span className="text-[#241E15] font-medium">Tata ₹91,000 Cr Semiconductor Fab</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span className="text-[#241E15] font-medium">109 km Ahmedabad-Dholera Expressway</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span className="text-[#241E15] font-medium">Dholera International Greenfield Airport</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span className="text-[#241E15] font-medium">22.5 sq. km Operational Activation Zone</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Real-Time Market Intelligence Feed (Google Search Grounded) */}
            <MarketIntelligenceFeed />

            {/* 5 Ancient Pillars & Founder Section */}
            <FounderSection />
          </div>
        )}

        {currentView === 'properties' && <PropertyExplorer />}
        {currentView === 'compare' && <PropertyComparison />}
        {currentView === 'dholera' && <DholeraHub />}
        {currentView === 'sell' && <SellPropertyView />}
        {currentView === 'rent' && <RentPortal />}
        {currentView === 'crm' && <CrmDashboard />}
        {currentView === 'admin' && <AdminConsole />}
        {currentView === 'academy' && <AcademyView />}
        {currentView === 'due-diligence' && <DueDiligenceCentre />}
        {currentView === 'roi-calculator' && <RoiCalculator />}
        {currentView === 'tax-calculator' && <DholeraTaxEstimator />}
        {currentView === 'founder' && <FounderSection />}
      </main>

      {/* Floating Comparison Badge */}
      {comparedPropertyIds.length > 0 && currentView !== 'compare' && (
        <button
          onClick={() => setCurrentView('compare')}
          className="fixed bottom-6 left-6 z-40 px-4 py-2.5 rounded-full bg-white border border-[#D8CAAB] text-[#241E15] text-xs font-semibold shadow-2xl hover:bg-[#F7F2E2] transition flex items-center gap-2 cursor-pointer"
        >
          <Building2 className="w-4 h-4 text-amber-700" />
          <span>Compare Matrix ({comparedPropertyIds.length}/4)</span>
          <ArrowRight className="w-3.5 h-3.5 text-amber-700" />
        </button>
      )}

      {/* Floating Shri AI Trigger Button */}
      <button
        onClick={() => setIsAiDrawerOpen(true)}
        className="fixed bottom-6 right-6 z-40 px-4 py-3 rounded-full bg-gradient-to-r from-amber-700 via-amber-800 to-amber-900 hover:from-amber-600 hover:to-amber-700 text-white font-bold text-xs shadow-2xl shadow-amber-950/25 flex items-center gap-2.5 transition transform hover:scale-105 cursor-pointer border border-amber-500/40"
      >
        <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
        <span>Ask Shri AI</span>
      </button>

      {/* Modals & Drawers */}
      <PropertyDetailModal />
      <SiteVisitModal />
      <LoginModal />
      <ShriAIAssistant />

      {/* Persistent Global Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
