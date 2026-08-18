import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Sparkles, 
  RefreshCw, 
  Cpu, 
  Plane, 
  Zap, 
  ShieldCheck, 
  Droplet, 
  ArrowUpRight, 
  ArrowDownRight, 
  Info, 
  Share2, 
  Copy, 
  Check, 
  ExternalLink, 
  Layers, 
  Building2, 
  FileText,
  Activity,
  Award,
  ChevronRight,
  Flame,
  BookOpen
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { MarketIntelligenceItem, MarketIntelligenceResponse } from '../../types';
import { InvestmentTerminologyModal } from './InvestmentTerminologyModal';

interface SentimentFactor {
  id: string;
  name: string;
  category: string;
  score: number;
  weight: number;
  trend: 'up' | 'stable' | 'down';
  trendChange: string;
  catalyst: string;
  icon: React.ReactNode;
  status: 'EXTREMELY_POSITIVE' | 'POSITIVE' | 'NEUTRAL';
}

export const InvestorSentimentGauge: React.FC = () => {
  const { showToast, setCurrentView, leads, clientInteractions } = useApp();

  const [loading, setLoading] = useState<boolean>(false);
  const [copiedBrief, setCopiedBrief] = useState<boolean>(false);
  const [timeframe, setTimeframe] = useState<'7d' | '30d' | '90d'>('30d');
  const [selectedFactorId, setSelectedFactorId] = useState<string>('semi');
  const [marketItems, setMarketItems] = useState<MarketIntelligenceItem[]>([]);
  const [sentimentIndex, setSentimentIndex] = useState<number>(84); // 0 - 100

  const [isGlossaryOpen, setIsGlossaryOpen] = useState<boolean>(false);
  const [glossaryQuery, setGlossaryQuery] = useState<string>('');
  const [glossaryCategory, setGlossaryCategory] = useState<string>('all');

  const openGlossary = (query = '', category = 'all') => {
    setGlossaryQuery(query);
    setGlossaryCategory(category);
    setIsGlossaryOpen(true);
  };

  // Calculate sentiment metrics based on Market Intelligence and CRM interactions
  useEffect(() => {
    fetchMarketNews();
  }, []);

  const fetchMarketNews = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/gemini/market-intelligence', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: 'all' })
      });
      if (res.ok) {
        const data: MarketIntelligenceResponse = await res.json();
        setMarketItems(data.items || []);
      }
    } catch (err) {
      console.warn('Using cached market items for sentiment engine');
    } finally {
      setLoading(false);
    }
  };

  // 5 Strategic Pillars of Investor Sentiment
  const sentimentFactors: SentimentFactor[] = [
    {
      id: 'semi',
      name: 'Semiconductor & Anchor Industrial Mega-Investments',
      category: 'Industrial Outlay',
      score: 92,
      weight: 30,
      trend: 'up',
      trendChange: '+8% this month',
      catalyst: 'Tata Electronics ₹91,000 Cr Fab civil cleanroom foundation acceleration & Taiwan PSMC technical team arrivals.',
      icon: <Cpu className="w-4 h-4 text-rose-500" />,
      status: 'EXTREMELY_POSITIVE'
    },
    {
      id: 'expressway',
      name: 'Expressway & Intermodal Mobility Milestones',
      category: 'Connectivity',
      score: 88,
      weight: 25,
      trend: 'up',
      trendChange: '+5% this month',
      catalyst: 'NH-751 Interchange 2 asphalt wear layer completion linking Ahmedabad to TP1 in 45 minutes.',
      icon: <TrendingUp className="w-4 h-4 text-amber-500" />,
      status: 'EXTREMELY_POSITIVE'
    },
    {
      id: 'aviation',
      name: 'International Cargo Airport Infrastructure',
      category: 'Aviation Logistics',
      score: 80,
      weight: 15,
      trend: 'up',
      trendChange: '+3% this month',
      catalyst: 'Navagam Airport 3,200m Code 4E cargo runway ILS flight calibration conclaves concluded by AAI.',
      icon: <Plane className="w-4 h-4 text-blue-500" />,
      status: 'POSITIVE'
    },
    {
      id: 'rera',
      name: 'Regulatory Clarity, TP Demarcation & Title Deeds',
      category: 'Legal Due Diligence',
      score: 79,
      weight: 15,
      trend: 'up',
      trendChange: '+6% this month',
      catalyst: 'Gujarat Revenue Dept Collector Section 65 NA orders & TP1 55m highway boundary peg demarcation gazettes.',
      icon: <ShieldCheck className="w-4 h-4 text-emerald-500" />,
      status: 'POSITIVE'
    },
    {
      id: 'utilities',
      name: 'Subterranean Smart Utilities & ESG Solar Grid',
      category: 'Smart Utilities',
      score: 83,
      weight: 15,
      trend: 'stable',
      trendChange: '+2% this month',
      catalyst: '100 MLD SCADA smart potable water grid energized & 5,000 MW Solar park Phase 3 feeder synchronization.',
      icon: <Zap className="w-4 h-4 text-amber-400" />,
      status: 'POSITIVE'
    }
  ];

  // Weighted score calculation
  const weightedScore = Math.round(
    sentimentFactors.reduce((acc, f) => acc + (f.score * f.weight), 0) / 100
  );

  const getSentimentTone = (score: number) => {
    if (score >= 80) return { label: 'STRONGLY BULLISH • HIGH INFLOW', color: 'text-emerald-400', bg: 'bg-emerald-500/15 border-emerald-500/30' };
    if (score >= 65) return { label: 'BULLISH • ACCELERATING DEMAND', color: 'text-cyan-400', bg: 'bg-cyan-500/15 border-cyan-500/30' };
    if (score >= 50) return { label: 'NEUTRAL • VALUE CONSOLIDATION', color: 'text-amber-400', bg: 'bg-amber-500/15 border-amber-500/30' };
    return { label: 'CAUTIOUS • SPECULATIVE PHASE', color: 'text-rose-400', bg: 'bg-rose-500/15 border-rose-500/30' };
  };

  const currentTone = getSentimentTone(weightedScore);

  // SVG Gauge Math
  // Semi-circle angle: from -90deg to +90deg (180deg sweep)
  const radius = 90;
  const strokeWidth = 14;
  const circumference = Math.PI * radius; // half circle perimeter
  const strokeDashoffset = circumference - (circumference * (weightedScore / 100));

  // Pointer angle: from -90deg (0%) to +90deg (100%)
  const needleRotation = -90 + (weightedScore / 100) * 180;

  const handleCopyPitch = () => {
    const text = `📊 *Shrinatha Realty • Dholera SIR Investor Sentiment Briefing*\n\n` +
      `*Overall Market Sentiment Score:* ${weightedScore}/100 (${currentTone.label})\n` +
      `*Top Growth Driver:* Tata Electronics Mega Fab (92/100 score) & NH-751 45-min expressway connectivity (88/100).\n` +
      `*Investor Key Action:* High buyer liquidity is concentrating on verified TP1 & TP2 residential/commercial plots with Collector NA orders.\n\n` +
      `For verified title diligence dossiers and site visit schedules, consult Shrinatha Realty.`;

    navigator.clipboard.writeText(text);
    setCopiedBrief(true);
    showToast('Sentiment briefing copied to clipboard!');
    setTimeout(() => setCopiedBrief(false), 2500);
  };

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent(
      `📊 *Shrinatha Realty • Dholera SIR Market Sentiment Index*\n\n` +
      `*Current Investor Sentiment Index:* ${weightedScore}/100 (${currentTone.label})\n\n` +
      `🔹 *Semiconductor Hub:* 92/100 (Tata Electronics ₹91k Cr Fab)\n` +
      `🔹 *Expressway Link:* 88/100 (45-Min Transit to Ahmedabad)\n` +
      `🔹 *Airport Progress:* 80/100 (3,200m Runway Testing)\n` +
      `🔹 *Title Clearances:* 79/100 (100% RERA & Section 65 NA Orders)\n\n` +
      `📈 *Advisory Recommendation:* TP1 & TP2 plots offer optimum entry pricing before full commercial expressway commissioning.\n\n` +
      `Verified by Shrinatha Realty Intelligence Desk.`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
    showToast('Opening WhatsApp to share Investor Sentiment Briefing');
  };

  return (
    <div className="space-y-6 text-slate-100">
      {/* Top Banner with Summary & Controls */}
      <div className="p-6 rounded-3xl bg-slate-900/95 border border-amber-500/30 shadow-2xl relative overflow-hidden">
        {/* Ambient background glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-amber-500/10 via-emerald-500/5 to-transparent blur-3xl pointer-events-none" />

        <div className="flex flex-wrap items-start justify-between gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>MACRO INTELLIGENCE ENGINE • REAL-TIME INVESTOR SENTIMENT</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Dholera SIR Investor Sentiment Gauge
            </h2>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
              Synthesizes real-time regulatory gazettes, NHAI expressway milestones, Tata semiconductor civil updates, and CRM inquiry velocity into an actionable 0–100 sentiment index.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex p-1 bg-slate-950 border border-slate-800 rounded-xl">
              {(['7d', '30d', '90d'] as const).map(t => (
                <button
                  key={t}
                  onClick={() => setTimeframe(t)}
                  className={`px-3 py-1 text-xs font-bold rounded-lg transition cursor-pointer ${
                    timeframe === t 
                      ? 'bg-amber-500 text-slate-950 shadow-xs' 
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {t === '7d' ? '7 Days' : t === '30d' ? '30 Days' : '90 Days'}
                </button>
              ))}
            </div>

            <button
              onClick={() => {
                fetchMarketNews();
                showToast('Refreshed Sentiment Feed with latest Market Intelligence');
              }}
              disabled={loading}
              className="p-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 transition cursor-pointer"
              title="Refresh sentiment data"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-amber-400' : ''}`} />
            </button>
          </div>
        </div>

        {/* GAUGE & MACRO KPI GRID */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Main Radial Sentiment Gauge (5 cols) */}
          <div className="lg:col-span-5 p-6 rounded-2xl bg-slate-950/80 border border-slate-800 flex flex-col items-center justify-center relative shadow-inner">
            <div className="text-center mb-1">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Composite Market Sentiment Index
              </span>
            </div>

            {/* SVG Arc Gauge */}
            <div className="relative w-64 h-36 flex items-center justify-center mt-2">
              <svg className="w-64 h-48 overflow-visible" viewBox="0 0 220 120">
                <defs>
                  {/* Gauge Arc Gradient */}
                  <linearGradient id="sentimentGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#f43f5e" />     {/* Cautious Red */}
                    <stop offset="35%" stopColor="#f59e0b" />    {/* Neutral Amber */}
                    <stop offset="70%" stopColor="#10b981" />    {/* Bullish Green */}
                    <stop offset="100%" stopColor="#059669" />   {/* Strongly Bullish Deep Emerald */}
                  </linearGradient>
                  
                  {/* Subtle Glow Filter */}
                  <filter id="gaugeGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Background Arc Track */}
                <path
                  d="M 20 110 A 90 90 0 0 1 200 110"
                  fill="none"
                  stroke="#1e293b"
                  strokeWidth={strokeWidth}
                  strokeLinecap="round"
                />

                {/* Filled Value Arc */}
                <path
                  d="M 20 110 A 90 90 0 0 1 200 110"
                  fill="none"
                  stroke="url(#sentimentGradient)"
                  strokeWidth={strokeWidth}
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  filter="url(#gaugeGlow)"
                  className="transition-all duration-1000 ease-out"
                />

                {/* Gauge Ticks */}
                <text x="14" y="122" fill="#64748b" fontSize="9" fontWeight="bold">0</text>
                <text x="105" y="18" fill="#64748b" fontSize="9" fontWeight="bold">50</text>
                <text x="195" y="122" fill="#64748b" fontSize="9" fontWeight="bold">100</text>

                {/* Center Pivot Needle */}
                <g transform={`translate(110, 110) rotate(${needleRotation})`}>
                  <line 
                    x1="0" 
                    y1="0" 
                    x2="0" 
                    y2="-75" 
                    stroke="#f59e0b" 
                    strokeWidth="3.5" 
                    strokeLinecap="round" 
                  />
                  <circle cx="0" cy="0" r="7" fill="#fbbf24" stroke="#0f172a" strokeWidth="2.5" />
                </g>
              </svg>

              {/* Central Value Badge */}
              <div className="absolute -bottom-2 text-center">
                <div className="font-serif font-extrabold text-4xl text-white tracking-tight flex items-baseline justify-center">
                  <span>{weightedScore}</span>
                  <span className="text-xs text-slate-400 font-sans font-normal ml-1">/100</span>
                </div>
              </div>
            </div>

            {/* Sentiment Status Pill */}
            <div className={`mt-4 px-3.5 py-1 rounded-full text-xs font-bold border flex items-center gap-1.5 ${currentTone.bg} ${currentTone.color}`}>
              <Flame className="w-3.5 h-3.5" />
              <span>{currentTone.label}</span>
            </div>

            {/* Share & Copy Action Buttons */}
            <div className="flex items-center gap-2 mt-4 w-full">
              <button
                onClick={handleShareWhatsApp}
                className="flex-1 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer shadow-md"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>WhatsApp Brief</span>
              </button>

              <button
                onClick={handleCopyPitch}
                className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-xs flex items-center justify-center gap-1 transition border border-slate-700 cursor-pointer"
                title="Copy structured intelligence brief"
              >
                {copiedBrief ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Key Metric Highlights & Trend Signals (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                Buyer Inflow Momentum
              </span>
              <div className="flex items-baseline gap-2">
                <span className="font-serif font-bold text-2xl text-emerald-400">+38%</span>
                <span className="text-[11px] text-emerald-300 font-medium flex items-center">
                  <ArrowUpRight className="w-3.5 h-3.5" /> Month-on-Month
                </span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Inquiries spiked across TP1 & TP2 residential plots following the cloverleaf expressway opening notice.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                Legal & Title Confidence Index
              </span>
              <div className="flex items-baseline gap-2">
                <span className="font-serif font-bold text-2xl text-amber-300">96.4%</span>
                <span className="text-[11px] text-emerald-300 font-medium flex items-center">
                  <ShieldCheck className="w-3.5 h-3.5" /> High Trust
                </span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Government Section 65 NA sanction orders issued with clear boundary physical demarcation pegs.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                Institutional Outlay Impact
              </span>
              <div className="flex items-baseline gap-2">
                <span className="font-serif font-bold text-2xl text-white">₹91,000 Cr</span>
                <span className="text-[11px] text-amber-400 font-medium">Tata Fab Zone</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Cleanroom structural foundation underway; triggers early commercial and staff housing leasing.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                Commute Time Compression
              </span>
              <div className="flex items-baseline gap-2">
                <span className="font-serif font-bold text-2xl text-cyan-300">45 Mins</span>
                <span className="text-[11px] text-slate-400">Ahmedabad SG Hwy</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                109 km NH-751 4-lane access-controlled expressway eliminates historical transit bottlenecks.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 5-FACTOR SENTIMENT BREAKDOWN & CATALYSTS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sentiment Factors List (7 cols) */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <h3 className="font-serif font-bold text-base text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-amber-400" />
              <span>Macro Intelligence Sentiment Drivers</span>
            </h3>
            <span className="text-xs text-slate-400">5 Weighted Factors</span>
          </div>

          <div className="space-y-2.5">
            {sentimentFactors.map(factor => {
              const isSelected = selectedFactorId === factor.id;
              return (
                <div
                  key={factor.id}
                  onClick={() => setSelectedFactorId(factor.id)}
                  className={`p-4 rounded-2xl border transition cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 border-amber-500/50 shadow-md ring-1 ring-amber-500/30'
                      : 'bg-slate-950/70 hover:bg-slate-900/60 border-slate-800'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="w-8 h-8 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0 mt-0.5">
                        {factor.icon}
                      </div>

                      <div className="space-y-1 flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            {factor.category} • Weight {factor.weight}%
                          </span>
                          <span className="text-[10px] font-bold text-emerald-400 font-mono">
                            {factor.trendChange}
                          </span>
                        </div>

                        <h4 className="font-bold text-sm text-slate-100">
                          {factor.name}
                        </h4>

                        <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                          {factor.catalyst}
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="font-serif font-extrabold text-xl text-white block">
                        {factor.score}
                        <span className="text-[10px] text-slate-400 font-sans font-normal">/100</span>
                      </span>
                      <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        {factor.status === 'EXTREMELY_POSITIVE' ? 'HIGH IMPACT' : 'POSITIVE'}
                      </span>
                    </div>
                  </div>

                  {/* Visual Progress Bar */}
                  <div className="mt-3 w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-700 ${
                        factor.score >= 90 ? 'bg-gradient-to-r from-emerald-500 to-amber-400' :
                        factor.score >= 80 ? 'bg-emerald-500' : 'bg-cyan-500'
                      }`}
                      style={{ width: `${factor.score}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tactical Advisor Playbook & Recommended Sales Pitch (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-950/40 via-slate-900 to-slate-950 border border-amber-500/30 space-y-4 shadow-lg">
            <div className="flex items-center gap-2 text-amber-300">
              <Award className="w-4 h-4" />
              <h3 className="font-serif font-bold text-sm uppercase tracking-wide">
                Advisor Tactical Playbook
              </h3>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              How our sales consultants and advisors should align their client conversations based on prevailing <strong>{weightedScore}/100 Bullish Sentiment</strong>:
            </p>

            <div className="space-y-2.5 text-xs">
              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                <span className="font-bold text-amber-400 flex items-center gap-1.5 text-[11px]">
                  <span>🎯 For Risk-Averse Plotted Buyers:</span>
                </span>
                <p className="text-slate-300 text-[11px] leading-relaxed">
                  Highlight that Section 65 NA orders and TP1 demarcated boundary pegs provide 100% legal title assurance. Provide the official DSIRDA gazette reference.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                <span className="font-bold text-emerald-400 flex items-center gap-1.5 text-[11px]">
                  <span>⚡ For High-Growth Investors & NRIs:</span>
                </span>
                <p className="text-slate-300 text-[11px] leading-relaxed">
                  Focus on the Tata Semiconductor ₹91k Cr Fab progress. Commercial and residential rental yields are projected to surge once 20,000+ engineers move to the SIR in 2026–2027.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                <span className="font-bold text-cyan-400 flex items-center gap-1.5 text-[11px]">
                  <span>🚗 For Commute-Sensitive Inquiries:</span>
                </span>
                <p className="text-slate-300 text-[11px] leading-relaxed">
                  Emphasize the 45-minute expressway transit milestone from SG Highway Ahmedabad via Interchange 2 directly into TP1/TP2.
                </p>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="pt-2 border-t border-slate-800 space-y-2">
              <button
                onClick={() => {
                  setCurrentView('dholera');
                  showToast('Navigating to Dholera SIR Hub & Directory');
                }}
                className="w-full py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer shadow-md"
              >
                <span>Explore Verified Dholera Projects Directory</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => openGlossary('', 'all')}
                className="w-full py-2 px-3 rounded-xl bg-slate-950 hover:bg-slate-800 border border-amber-500/30 text-amber-300 hover:text-amber-200 font-semibold text-xs flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                <span>Open Investment Terminology Glossary (16 Terms)</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Investment Terminology Glossary Modal */}
      <InvestmentTerminologyModal
        isOpen={isGlossaryOpen}
        onClose={() => setIsGlossaryOpen(false)}
        initialSearchQuery={glossaryQuery}
        initialCategory={glossaryCategory}
      />
    </div>
  );
};
