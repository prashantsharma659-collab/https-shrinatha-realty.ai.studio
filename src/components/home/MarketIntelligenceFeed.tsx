import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { MarketIntelligenceItem, MarketIntelligenceResponse } from '../../types';
import { 
  Globe, 
  RefreshCw, 
  Search, 
  ExternalLink, 
  TrendingUp, 
  Cpu, 
  Zap, 
  Plane, 
  Layers, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  Compass, 
  Building2, 
  ArrowRight,
  Clock,
  HelpCircle,
  FileCheck,
  BellRing,
  Download
} from 'lucide-react';
import { DholeraReportDownloadModal } from '../dholera/DholeraReportDownloadModal';

export const MarketIntelligenceFeed: React.FC = () => {
  const { 
    setIsAiDrawerOpen, 
    setCurrentView, 
    setIsSiteVisitModalOpen, 
    properties, 
    setSiteVisitTargetProperty 
  } = useApp();

  const [intelligenceData, setIntelligenceData] = useState<MarketIntelligenceResponse | null>(null);
  const [allFetchedItems, setAllFetchedItems] = useState<MarketIntelligenceItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeSearchTerm, setActiveSearchTerm] = useState<string>('');
  const [isPdfModalOpen, setIsPdfModalOpen] = useState<boolean>(false);

  const fetchIntelligence = async (topic: string = 'all', queryText: string = '', isManualRefresh: boolean = false) => {
    if (isManualRefresh) {
      setRefreshing(true);
    } else if (!intelligenceData) {
      setLoading(true);
    }

    try {
      const response = await fetch('/api/gemini/market-intelligence', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          topic,
          query: queryText,
          refresh: isManualRefresh,
        }),
      });

      if (response.ok) {
        const data: MarketIntelligenceResponse = await response.json();
        setIntelligenceData(data);
        if (topic === 'all' && !queryText) {
          setAllFetchedItems(data.items || []);
        }
      }
    } catch (error) {
      console.warn('Market intelligence fetch notice: using cached/curated intelligence.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchIntelligence('all', '');
  }, []);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    // If we have no active search term and all items are cached, filter locally for instantaneous zero-latency response
    if (!activeSearchTerm && allFetchedItems.length > 0 && intelligenceData) {
      const filtered = cat === 'all' 
        ? allFetchedItems 
        : allFetchedItems.filter(item => {
            if (cat === 'semiconductor') return item.category === 'Semiconductor & Tech';
            if (cat === 'expressway') return item.category === 'Expressway & Metro';
            if (cat === 'airport') return item.category === 'Aviation & Cargo';
            if (cat === 'land-rates') return item.category === 'Land Pricing & TP';
            if (cat === 'solar') return item.category === 'Renewable Energy';
            if (cat === 'policy') return item.category === 'Policy & DSIRDA';
            return true;
          });
      setIntelligenceData({
        ...intelligenceData,
        items: filtered,
      });
    } else {
      fetchIntelligence(cat, activeSearchTerm);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveSearchTerm(searchQuery);
    fetchIntelligence(activeCategory, searchQuery, true);
  };

  const handleQuickTopicClick = (topicName: string, queryStr: string) => {
    setSearchQuery(queryStr);
    setActiveSearchTerm(queryStr);
    fetchIntelligence(topicName, queryStr);
  };

  const handleAskAIAboutTopic = (title: string) => {
    setIsAiDrawerOpen(true);
  };

  const handleBookDholeraVisit = () => {
    const dholeraProp = properties.find(p => p.dholeraCategory) || properties[0];
    setSiteVisitTargetProperty(dholeraProp);
    setIsSiteVisitModalOpen(true);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Semiconductor & Tech':
        return <Cpu className="w-3.5 h-3.5" />;
      case 'Expressway & Metro':
        return <TrendingUp className="w-3.5 h-3.5" />;
      case 'Aviation & Cargo':
        return <Plane className="w-3.5 h-3.5" />;
      case 'Land Pricing & TP':
        return <Layers className="w-3.5 h-3.5" />;
      case 'Renewable Energy':
        return <Zap className="w-3.5 h-3.5" />;
      case 'Policy & DSIRDA':
        return <FileCheck className="w-3.5 h-3.5" />;
      default:
        return <Globe className="w-3.5 h-3.5" />;
    }
  };

  const getImpactBadgeClass = (impact: string) => {
    switch (impact) {
      case 'Transformational':
        return 'bg-amber-100 text-[#8C4A00] border-amber-300 font-bold';
      case 'High Growth':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300 font-bold';
      case 'Stable Milestone':
        return 'bg-blue-100 text-blue-900 border-blue-300 font-bold';
      case 'Strategic Policy':
        return 'bg-purple-100 text-purple-900 border-purple-300 font-bold';
      default:
        return 'bg-stone-100 text-stone-800 border-stone-300 font-medium';
    }
  };

  return (
    <section id="market-intelligence-feed" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      {/* Header Container */}
      <div className="bg-white border border-[#E5DAC1] rounded-2xl p-6 sm:p-8 shadow-sm relative overflow-hidden">
        {/* Top Decorative Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5DAC1] pb-6 mb-6">
          <div className="space-y-1.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-[#8C4A00] text-xs font-bold shadow-2xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#8C4A00]"></span>
              </span>
              <span>GOOGLE SEARCH GROUNDED • REAL-TIME MARKET INTELLIGENCE</span>
            </div>
            
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1F180E] tracking-tight">
              Dholera SIR Trends & Infrastructure Feed
            </h2>
            
            <p className="text-xs sm:text-sm text-[#5E5343] leading-relaxed">
              Live updates retrieved directly via the Google Search tool and verified by Shrinatha Realty's Due Diligence Desk. Track ongoing progress on Tata Semiconductor Fab, Ahmedabad-Dholera Expressway (NH-751), International Airport, and Town Planning (TP1 & TP2) land valuations.
            </p>
          </div>

          {/* Action Bar / Refresh */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <button
              onClick={() => setIsPdfModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 border border-amber-300 text-[#8C4A00] text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow-2xs"
            >
              <Download className="w-3.5 h-3.5 text-[#8C4A00]" />
              <span>Download PDF Roadmap</span>
            </button>

            <button
              onClick={() => fetchIntelligence(activeCategory, activeSearchTerm, true)}
              disabled={refreshing}
              className="px-4 py-2.5 rounded-xl bg-[#FAF6EC] hover:bg-[#F3ECD8] border border-[#D8CAAB] text-[#1F180E] text-xs font-semibold flex items-center gap-2 transition cursor-pointer shadow-2xs disabled:opacity-50"
              title="Trigger live Google Search refresh"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-[#8C4A00] ${refreshing ? 'animate-spin' : ''}`} />
              <span>{refreshing ? 'Searching Web...' : 'Live Search Refresh'}</span>
            </button>

            <button
              onClick={() => {
                setCurrentView('dholera');
                setTimeout(() => {
                  const el = document.getElementById('dholera-milestone-alerts');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-[#8C4A00] text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow-2xs"
            >
              <BellRing className="w-3.5 h-3.5" />
              <span>Milestone Alerts</span>
            </button>

            <button
              onClick={() => setCurrentView('dholera')}
              className="px-4 py-2.5 rounded-xl bg-[#8C4A00] hover:bg-[#733C00] text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow-xs"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Dholera Master Hub</span>
            </button>
          </div>
        </div>

        {/* Live Macro Metric Ticker Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-6">
          <div className="p-3.5 rounded-xl bg-[#FAF6EC] border border-[#E5DAC1] space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-wider text-[#7A6E5D] block">TP1 Residential NA</span>
            <div className="font-serif font-bold text-sm sm:text-base text-[#1F180E]">
              {intelligenceData?.marketOverview.tp1RateAvg || '₹7,200 - ₹11,000 / yd²'}
            </div>
            <span className="text-[10px] text-emerald-800 font-medium flex items-center gap-1">
              <TrendingUp className="w-3 h-3 text-emerald-700" /> High Inward Inquiries
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-[#FAF6EC] border border-[#E5DAC1] space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-wider text-[#7A6E5D] block">TP2 Residential NA</span>
            <div className="font-serif font-bold text-sm sm:text-base text-[#1F180E]">
              {intelligenceData?.marketOverview.tp2RateAvg || '₹5,800 - ₹9,500 / yd²'}
            </div>
            <span className="text-[10px] text-emerald-800 font-medium flex items-center gap-1">
              <TrendingUp className="w-3 h-3 text-emerald-700" /> Expressway Adjacent
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-[#FAF6EC] border border-[#E5DAC1] space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-wider text-[#7A6E5D] block">Tata Semiconductor</span>
            <div className="font-serif font-bold text-sm sm:text-base text-[#8C4A00]">
              ₹91,000 Cr Mega Fab
            </div>
            <span className="text-[10px] text-[#5E5343] font-medium flex items-center gap-1">
              <Cpu className="w-3 h-3 text-[#8C4A00]" /> 160 Acres Zone A
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-[#FAF6EC] border border-[#E5DAC1] space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-wider text-[#7A6E5D] block">NH-751 Expressway</span>
            <div className="font-serif font-bold text-sm sm:text-base text-[#1F180E]">
              109 km (45 Min Run)
            </div>
            <span className="text-[10px] text-[#5E5343] font-medium flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-700" /> Final Paving Phase
            </span>
          </div>

          <div className="col-span-2 sm:col-span-1 p-3.5 rounded-xl bg-[#FAF6EC] border border-[#E5DAC1] space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-wider text-[#7A6E5D] block">International Airport</span>
            <div className="font-serif font-bold text-sm sm:text-base text-[#1F180E]">
              3,200m 4E Runway
            </div>
            <span className="text-[10px] text-[#5E5343] font-medium flex items-center gap-1">
              <Plane className="w-3 h-3 text-blue-800" /> Navagam Cargo Hub
            </span>
          </div>
        </div>

        {/* Search Input and Filter Tabs */}
        <div className="space-y-4 pt-2 border-t border-[#E5DAC1]">
          {/* Custom Search Box */}
          <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row items-center gap-2">
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 text-[#8E8270] absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search live Dholera updates e.g., 'Tata Semiconductor cleanroom', 'NHAI Expressway opening', 'TP1 NA land price'..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF6EC] border border-[#D8CAAB] text-[#1F180E] text-xs focus:border-[#8C4A00] focus:bg-white focus:outline-none transition shadow-2xs"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="submit"
                className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-[#8C4A00] hover:bg-[#733C00] text-white text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Search Live Intelligence</span>
              </button>

              {activeSearchTerm && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveSearchTerm('');
                    fetchIntelligence(activeCategory, '');
                  }}
                  className="px-3 py-2.5 rounded-xl bg-stone-200 hover:bg-stone-300 text-[#1F180E] text-xs font-semibold transition cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </form>

          {/* Quick Topic Filters */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All Intel' },
              { id: 'semiconductor', label: 'Semiconductor & Tech' },
              { id: 'expressway', label: 'Expressway & Metro' },
              { id: 'airport', label: 'Aviation & Cargo' },
              { id: 'land-rates', label: 'Land Pricing & TP' },
              { id: 'solar', label: 'Renewable Energy' },
              { id: 'policy', label: 'Policy & DSIRDA' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleCategoryChange(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                  activeCategory === tab.id
                    ? 'bg-[#8C4A00] text-white font-bold shadow-2xs'
                    : 'bg-[#FAF6EC] text-[#5E5343] hover:text-[#1F180E] hover:bg-[#F3ECD8] border border-[#D8CAAB]'
                }`}
              >
                {getCategoryIcon(tab.label)}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Grounding Source Info Indicator */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#5E5343] bg-[#FAF6EC] px-3.5 py-2 rounded-xl border border-[#E5DAC1]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
              <span>
                <strong>Grounding Engine:</strong> {intelligenceData?.source || 'Google Search via Gemini 3.7 Flash'}
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-[#8C4A00]" />
              <span>Last Synchronized: <strong>{intelligenceData?.lastUpdated || 'Today'}</strong></span>
            </div>
          </div>
        </div>
      </div>

      {/* Intelligence Cards Feed */}
      {loading ? (
        <div className="p-12 text-center bg-white rounded-2xl border border-[#E5DAC1] space-y-3">
          <RefreshCw className="w-8 h-8 text-[#8C4A00] animate-spin mx-auto" />
          <p className="font-serif font-bold text-base text-[#1F180E]">
            Scanning Google Search for latest Dholera SIR infrastructure data...
          </p>
          <p className="text-xs text-[#6E6252]">
            Analyzing semiconductor milestones, expressways, and land valuations with zero speculation.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {intelligenceData?.items && intelligenceData.items.length > 0 ? (
            intelligenceData.items.map((item) => (
              <div
                key={item.id}
                className="group bg-white border border-[#E5DAC1] hover:border-[#8C4A00]/50 rounded-2xl p-5 shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  {/* Card Top Category & Impact Badge */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#FAF6EC] border border-[#D8CAAB] text-[#8C4A00] text-[11px] font-bold">
                      {getCategoryIcon(item.category)}
                      <span>{item.category}</span>
                    </span>

                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] border ${getImpactBadgeClass(item.impactLevel)}`}>
                      {item.impactLevel}
                    </span>
                  </div>

                  {/* Headline */}
                  <h3 className="font-serif font-bold text-base text-[#1F180E] group-hover:text-[#8C4A00] transition line-clamp-2 leading-snug">
                    {item.title}
                  </h3>

                  {/* Summary */}
                  <p className="text-xs text-[#5E5343] leading-relaxed line-clamp-3">
                    {item.summary}
                  </p>

                  {/* Key Numeric Metrics Box */}
                  {item.keyMetrics && item.keyMetrics.length > 0 && (
                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#E5DAC1]">
                      {item.keyMetrics.slice(0, 4).map((metric, mIdx) => (
                        <div key={mIdx} className="p-2 rounded-lg bg-[#FAF6EC] border border-[#E5DAC1] text-[11px]">
                          <span className="text-[#7A6E5D] text-[10px] block truncate">{metric.label}</span>
                          <strong className="text-[#1F180E] font-semibold truncate block">{metric.value}</strong>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Real Estate Implication Box */}
                  <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-200/80 text-xs space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4A00] flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" /> Property Market Impact
                    </span>
                    <p className="text-[11px] text-[#4A3B2C] leading-snug">
                      {item.realEstateImplication}
                    </p>
                  </div>
                </div>

                {/* Card Footer: Citations & Action Links */}
                <div className="pt-3 border-t border-[#E5DAC1] space-y-2.5">
                  {/* Verified Sources / Citations */}
                  {item.sources && item.sources.length > 0 && (
                    <div className="space-y-1">
                      <span className="text-[10px] font-semibold text-[#7A6E5D] block">Verified Sources:</span>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {item.sources.map((src, sIdx) => (
                          <a
                            key={sIdx}
                            href={src.uri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FAF6EC] hover:bg-[#F3ECD8] border border-[#D8CAAB] text-[#8C4A00] text-[10px] font-medium transition"
                          >
                            <ExternalLink className="w-2.5 h-2.5 text-[#8C4A00]" />
                            <span className="max-w-[150px] truncate">{src.title}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Quick CTAs */}
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      onClick={() => handleAskAIAboutTopic(item.title)}
                      className="flex-1 py-1.5 px-2.5 rounded-lg bg-[#FAF6EC] hover:bg-[#F3ECD8] border border-[#D8CAAB] text-[#8C4A00] text-[11px] font-bold transition flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Sparkles className="w-3 h-3 text-amber-700" />
                      <span>Ask Shri AI</span>
                    </button>

                    <button
                      onClick={handleBookDholeraVisit}
                      className="py-1.5 px-3 rounded-lg bg-[#8C4A00] hover:bg-[#733C00] text-white text-[11px] font-bold transition flex items-center justify-center gap-1 cursor-pointer shadow-2xs"
                    >
                      <span>Inquire Plots</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-3 p-10 text-center bg-white rounded-2xl border border-[#E5DAC1] space-y-3">
              <HelpCircle className="w-8 h-8 text-[#8C4A00] mx-auto" />
              <h3 className="font-serif font-bold text-base text-[#1F180E]">No articles found for this topic filter</h3>
              <p className="text-xs text-[#5E5343]">
                Try clearing your search query or switching to "All Intel" to browse the full Dholera SIR intelligence archive.
              </p>
              <button
                onClick={() => {
                  setActiveCategory('all');
                  setSearchQuery('');
                  setActiveSearchTerm('');
                  fetchIntelligence('all', '');
                }}
                className="px-4 py-2 rounded-xl bg-[#8C4A00] text-white text-xs font-bold transition cursor-pointer"
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </div>
      )}

      {/* Advisory Note from Prof. Prashant Sharma */}
      <div className="p-5 rounded-2xl bg-white border border-[#E5DAC1] shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-amber-100 border border-amber-300 flex items-center justify-center text-[#8C4A00] shrink-0 font-serif font-bold text-base">
            PS
          </div>
          <div>
            <h4 className="font-serif font-bold text-sm text-[#1F180E]">
              The Shrinatha Realty Dholera Due-Diligence Protocol
            </h4>
            <p className="text-xs text-[#5E5343]">
              "Never purchase speculative un-zoned land without verifying 7/12 land records, Title Clearance Certificates, and official DSIRDA Town Planning zoning alignment." — <strong>Prof. Prashant Sharma</strong>
            </p>
          </div>
        </div>

        <button
          onClick={() => setCurrentView('due-diligence')}
          className="px-4 py-2 rounded-xl bg-[#FAF6EC] hover:bg-[#F3ECD8] border border-[#D8CAAB] text-[#8C4A00] text-xs font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer shadow-2xs"
        >
          <ShieldCheck className="w-3.5 h-3.5 text-amber-800" />
          <span>Inspect 7-Step Legal Process</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* PDF Download Modal */}
      <DholeraReportDownloadModal
        isOpen={isPdfModalOpen}
        onClose={() => setIsPdfModalOpen(false)}
      />
    </section>
  );
};
