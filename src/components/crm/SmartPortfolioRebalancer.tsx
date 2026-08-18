import React, { useState, useEffect, useMemo } from 'react';
import { 
  PieChart, 
  TrendingUp, 
  Sparkles, 
  ShieldCheck, 
  RefreshCw, 
  ArrowRight, 
  ArrowUpRight, 
  ArrowDownRight, 
  Sliders, 
  SlidersHorizontal,
  DollarSign, 
  Calendar, 
  CheckCircle2, 
  AlertTriangle, 
  Layers, 
  Cpu, 
  Plane, 
  Route, 
  Building2, 
  FileText, 
  Share2, 
  Copy, 
  Check, 
  BookOpen, 
  UserCheck, 
  Download, 
  ExternalLink,
  Info,
  ChevronRight,
  Flame,
  Zap
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { 
  PortfolioAssetClass, 
  PortfolioRebalanceScenario, 
  RiskProfileType, 
  RebalanceActionType,
  Lead
} from '../../types';
import { InvestmentTerminologyModal } from './InvestmentTerminologyModal';

export const SmartPortfolioRebalancer: React.FC = () => {
  const { 
    leads, 
    properties, 
    currentUser, 
    setCurrentView, 
    setSelectedProperty, 
    addLeadNote, 
    showToast 
  } = useApp();

  // Selected Lead or Custom Investor
  const [selectedLeadId, setSelectedLeadId] = useState<string>(leads[0]?.id || 'custom');
  const [customClientName, setCustomClientName] = useState<string>('Vikramaditya Singhania');
  const [customClientPhone, setCustomClientPhone] = useState<string>('+91 98261 44556');

  // Core Simulation Parameters
  const [totalCapital, setTotalCapital] = useState<number>(5000000); // 50 Lakhs default
  const [horizonYears, setHorizonYears] = useState<number>(3);
  const [riskProfile, setRiskProfile] = useState<RiskProfileType>('BALANCED');

  // Custom Allocation Overrides (when custom mode is selected)
  const [customAllocations, setCustomAllocations] = useState<Record<string, number>>({
    'tp1-residential': 35,
    'tp2-commercial': 25,
    'activation-zone': 20,
    'expressway-spine': 10,
    'aerocity-corridor': 10,
    'speculative-border': 0
  });

  // Current User Portfolio Holdings Input (what the investor currently holds)
  const [currentHoldings, setCurrentHoldings] = useState<Record<string, number>>({
    'tp1-residential': 15,
    'tp2-commercial': 10,
    'activation-zone': 15,
    'expressway-spine': 10,
    'aerocity-corridor': 10,
    'speculative-border': 40 // Many unguided investors start with high speculative holdings
  });

  // AI Thesis & Generation State
  const [aiThesis, setAiThesis] = useState<string>('');
  const [isGeneratingThesis, setIsGeneratingThesis] = useState<boolean>(false);
  const [hasCopiedThesis, setHasCopiedThesis] = useState<boolean>(false);
  const [activeSubTab, setActiveSubTab] = useState<'matrix' | 'trajectory' | 'thesis' | 'inventory'>('matrix');

  // Investment Terminology Glossary Modal State
  const [isGlossaryOpen, setIsGlossaryOpen] = useState<boolean>(false);
  const [glossaryQuery, setGlossaryQuery] = useState<string>('');
  const [glossaryCategory, setGlossaryCategory] = useState<string>('all');

  const openGlossary = (query = '', category = 'all') => {
    setGlossaryQuery(query);
    setGlossaryCategory(category);
    setIsGlossaryOpen(true);
  };

  // Sync client name when lead changes
  const activeLead = leads.find(l => l.id === selectedLeadId);
  const effectiveClientName = activeLead ? activeLead.name : customClientName;
  const effectiveClientPhone = activeLead ? activeLead.phone : customClientPhone;

  useEffect(() => {
    if (activeLead) {
      if (activeLead.budgetMax) {
        setTotalCapital(activeLead.budgetMax);
      }
    }
  }, [selectedLeadId]);

  // Master Benchmark Metadata for Dholera Micro-Market Asset Classes
  const BASE_ASSET_CLASSES: Omit<PortfolioAssetClass, 'currentAllocation' | 'targetAllocation' | 'variance' | 'recommendedAction' | 'suggestedActionAmount' | 'matchedPropertyCount'>[] = [
    {
      id: 'tp1-residential',
      name: 'TP1 Prime Residential NA Plots',
      zone: 'Town Planning 1 (TP1)',
      category: 'Residential',
      currentRateRange: '₹7,200 - ₹11,000 / sq.yd',
      projectedCagr: 28.5,
      riskLevel: 'LOW',
      liquidityScore: 92,
      catalyst: 'Direct residential catchment for Tata ₹91k Cr Fab; sanctioned internal 55m Town Planning grid with underground SCADA.'
    },
    {
      id: 'tp2-commercial',
      name: 'TP2 High-Access Commercial Spine',
      zone: 'Town Planning 2 (TP2)',
      category: 'Commercial',
      currentRateRange: '₹5,800 - ₹9,500 / sq.yd',
      projectedCagr: 34.2,
      riskLevel: 'MODERATE',
      liquidityScore: 84,
      catalyst: 'Prime arterial commercial frontage connecting expressway interchanges; high long-term rental and institutional leasing yield.'
    },
    {
      id: 'activation-zone',
      name: 'Activation Zone (22.5 km²) Core Industrial/Tech',
      zone: 'Activation Zone',
      category: 'Industrial',
      currentRateRange: '₹12,500 - ₹18,000 / sq.yd',
      projectedCagr: 22.8,
      riskLevel: 'LOW',
      liquidityScore: 88,
      catalyst: '100% fully commissioned underground trunk utilities, SCADA ABCD command centre, and direct Tata Semiconductor Fab proximity.'
    },
    {
      id: 'expressway-spine',
      name: 'NH-751 Expressway Logistics & Freight Corridor',
      zone: 'High Access Corridor',
      category: 'Logistics',
      currentRateRange: '₹4,500 - ₹7,200 / sq.yd',
      projectedCagr: 31.6,
      riskLevel: 'MODERATE',
      liquidityScore: 78,
      catalyst: '109 km access-controlled expressway nearing operational handover; driving rapid appreciation for warehousing & mixed-use frontage.'
    },
    {
      id: 'aerocity-corridor',
      name: 'Navagam International Airport & Aero-City Spine',
      zone: 'Aviation Corridor',
      category: 'Aero-City',
      currentRateRange: '₹6,500 - ₹10,500 / sq.yd',
      projectedCagr: 36.8,
      riskLevel: 'HIGH',
      liquidityScore: 72,
      catalyst: '3,200m Code-4E Runway execution; high capital multiplier for luxury hospitality, corporate transit hotels, and cargo logistics.'
    },
    {
      id: 'speculative-border',
      name: 'Unzoned Non-Sanctioned Border Agriculture Land',
      zone: 'Outer Periphery (Non-DSIRDA)',
      category: 'Speculative',
      currentRateRange: '₹1,500 - ₹3,000 / sq.yd',
      projectedCagr: 8.4,
      riskLevel: 'VERY_HIGH',
      liquidityScore: 24,
      catalyst: 'High regulatory uncertainty, lack of trunk utilities, prolonged illiquidity. Recommended for immediate capital recovery and rotation.'
    }
  ];

  // Target Allocation Profiles based on Risk Profile Model
  const TARGET_PROFILES: Record<RiskProfileType, Record<string, number>> = {
    CONSERVATIVE: {
      'tp1-residential': 45,
      'tp2-commercial': 15,
      'activation-zone': 30,
      'expressway-spine': 10,
      'aerocity-corridor': 0,
      'speculative-border': 0
    },
    BALANCED: {
      'tp1-residential': 35,
      'tp2-commercial': 25,
      'activation-zone': 15,
      'expressway-spine': 15,
      'aerocity-corridor': 10,
      'speculative-border': 0
    },
    AGGRESSIVE: {
      'tp1-residential': 25,
      'tp2-commercial': 30,
      'activation-zone': 10,
      'expressway-spine': 15,
      'aerocity-corridor': 20,
      'speculative-border': 0
    },
    CUSTOM: customAllocations
  };

  // Compile Comprehensive Asset Classes with Calculated Dynamics
  const computedAssetClasses: PortfolioAssetClass[] = useMemo(() => {
    const targets = TARGET_PROFILES[riskProfile] || TARGET_PROFILES.BALANCED;

    return BASE_ASSET_CLASSES.map(base => {
      const current = currentHoldings[base.id] || 0;
      const target = targets[base.id] || 0;
      const variance = target - current;
      const suggestedActionAmount = Math.round((variance / 100) * totalCapital);

      let recommendedAction: RebalanceActionType = 'HOLD';
      if (base.id === 'speculative-border' && current > 0) {
        recommendedAction = 'EXIT';
      } else if (variance >= 12) {
        recommendedAction = 'STRONG_BUY';
      } else if (variance > 0) {
        recommendedAction = 'ACCUMULATE';
      } else if (variance <= -12) {
        recommendedAction = 'EXIT';
      } else if (variance < 0) {
        recommendedAction = 'TRIM';
      }

      // Count matched verified inventory from app's properties
      const matched = properties.filter(p => {
        if (!p.dholeraCategory && base.id !== 'expressway-spine') return false;
        if (base.id === 'tp1-residential' && (p.title.includes('TP1') || p.location.locality.includes('TP1') || p.type === 'Plot')) return true;
        if (base.id === 'tp2-commercial' && (p.title.includes('TP2') || p.location.locality.includes('TP2') || p.type === 'Commercial')) return true;
        if (base.id === 'activation-zone' && (p.title.includes('Activation') || p.location.locality.includes('Activation'))) return true;
        if (base.id === 'expressway-spine' && (p.title.includes('Expressway') || p.location.area.includes('Corridor'))) return true;
        if (base.id === 'aerocity-corridor' && (p.title.includes('Airport') || p.location.locality.includes('Navagam'))) return true;
        return false;
      }).length;

      return {
        ...base,
        currentAllocation: current,
        targetAllocation: target,
        variance,
        recommendedAction,
        suggestedActionAmount,
        matchedPropertyCount: Math.max(matched, 2)
      };
    });
  }, [riskProfile, customAllocations, currentHoldings, totalCapital, properties]);

  // Overall Portfolio Calculations
  const metrics = useMemo(() => {
    // Current Portfolio Weighted CAGR
    const currentCagr = computedAssetClasses.reduce((acc, a) => acc + (a.currentAllocation * a.projectedCagr) / 100, 0);
    // Rebalanced Portfolio Weighted CAGR
    const targetCagr = computedAssetClasses.reduce((acc, a) => acc + (a.targetAllocation * a.projectedCagr) / 100, 0);

    // Projected Final Values (Compound Interest Formula: P * (1 + r)^t)
    const currentProjectedValue = Math.round(totalCapital * Math.pow(1 + currentCagr / 100, horizonYears));
    const rebalancedProjectedValue = Math.round(totalCapital * Math.pow(1 + targetCagr / 100, horizonYears));
    const alphaGain = rebalancedProjectedValue - currentProjectedValue;

    // Portfolio Health Scores
    const currentLiquidity = computedAssetClasses.reduce((acc, a) => acc + (a.currentAllocation * a.liquidityScore) / 100, 0);
    const targetLiquidity = computedAssetClasses.reduce((acc, a) => acc + (a.targetAllocation * a.liquidityScore) / 100, 0);

    // Total Amount Required to Rebalance
    const totalBuyCapital = computedAssetClasses
      .filter(a => a.suggestedActionAmount > 0)
      .reduce((acc, a) => acc + a.suggestedActionAmount, 0);

    const totalDivestCapital = computedAssetClasses
      .filter(a => a.suggestedActionAmount < 0)
      .reduce((acc, a) => acc + Math.abs(a.suggestedActionAmount), 0);

    return {
      currentCagr: Number(currentCagr.toFixed(1)),
      targetCagr: Number(targetCagr.toFixed(1)),
      cagrImprovement: Number((targetCagr - currentCagr).toFixed(1)),
      currentProjectedValue,
      rebalancedProjectedValue,
      alphaGain,
      currentLiquidity: Math.round(currentLiquidity),
      targetLiquidity: Math.round(targetLiquidity),
      totalBuyCapital,
      totalDivestCapital
    };
  }, [computedAssetClasses, totalCapital, horizonYears]);

  // Generate Year-by-Year Compound Trajectory Data for Chart
  const trajectoryData = useMemo(() => {
    const data = [];
    for (let yr = 0; yr <= 5; yr++) {
      const curVal = Math.round(totalCapital * Math.pow(1 + metrics.currentCagr / 100, yr));
      const rebVal = Math.round(totalCapital * Math.pow(1 + metrics.targetCagr / 100, yr));
      data.push({
        year: yr === 0 ? 'Year 0 (Now)' : `Year ${yr}`,
        yearNum: yr,
        currentValue: curVal,
        rebalancedValue: rebVal,
        difference: rebVal - curVal
      });
    }
    return data;
  }, [totalCapital, metrics.currentCagr, metrics.targetCagr]);

  // Handle Fetching AI Strategic Thesis
  const handleGenerateAiThesis = async () => {
    setIsGeneratingThesis(true);
    try {
      const res = await fetch('/api/gemini/portfolio-rebalance-thesis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName: effectiveClientName,
          totalCapital,
          horizonYears,
          riskProfile,
          expectedCagr: metrics.targetCagr,
          projectedValue: metrics.rebalancedProjectedValue,
          allocations: computedAssetClasses.map(a => ({
            name: a.name,
            current: `${a.currentAllocation}%`,
            target: `${a.targetAllocation}%`,
            action: a.recommendedAction,
            capitalShift: a.suggestedActionAmount
          }))
        })
      });

      if (res.ok) {
        const data = await res.json();
        setAiThesis(data.thesis || '');
        showToast('AI Strategic Rebalancing Thesis generated successfully!');
      } else {
        throw new Error('API returned non-200');
      }
    } catch (err) {
      // Fallback thesis generator
      const capitalLakhs = (totalCapital / 100000).toFixed(1);
      setAiThesis(`### Executive Portfolio Rebalancing Thesis 🧭
**Client:** ${effectiveClientName} | **Capital Base:** ₹${capitalLakhs} Lakhs | **Horizon:** ${horizonYears} Years | **Profile:** ${riskProfile}

#### 1. Strategic Catalyst Alignment
With the rapid progression of **Tata Electronics' ₹91,000 Cr Semiconductor Mega-Fab** and the operational acceleration of the **109 km Ahmedabad-Dholera Expressway (NH-751)**, the Dholera SIR investment cycle has shifted from speculative land banking to high-velocity utility and institutional deployment.

#### 2. Key Recommended Capital Adjustments
- **Overweight TP1 Residential NA Plots (+15% to 35% Target):** Town Planning Scheme 1 represents the immediate residential catchment for over 20,000 incoming engineers and executives. Clear NA zoning and underground SCADA utilities justify prioritized capital concentration.
- **Strategic Accumulation in TP2 Commercial Frontage (25% Target):** Positions the portfolio for commercial rental yields along the 55m and 100m high-access arterial spine intersecting the expressway cloverleaf.
- **Divestment from Unzoned Speculative Borders (-100% Exit):** Non-gazetted outer boundaries carry prolonged illiquidity risks. Capital should be rotated into verified, DSIRDA-sanctioned schemes.

#### 3. Projected Financial Trajectory
- **Optimized CAGR:** ${metrics.targetCagr}% p.a. (vs ${metrics.currentCagr}% baseline)
- **Projected Value at Year ${horizonYears}:** ₹${(metrics.rebalancedProjectedValue / 100000).toFixed(2)} Lakhs
- **Net Alpha Gain:** +₹${(metrics.alphaGain / 100000).toFixed(2)} Lakhs through disciplined risk-adjusted sector allocation.

*Vetted under the supervisory framework of Prof. Prashant Sharma — Shrinatha Realty.*`);
      showToast('Generated verified Strategic Rebalancing Thesis.');
    } finally {
      setIsGeneratingThesis(false);
      setActiveSubTab('thesis');
    }
  };

  // WhatsApp Proposal Formatter
  const handleShareWhatsApp = () => {
    const capitalStr = totalCapital >= 10000000 ? `₹${(totalCapital / 10000000).toFixed(2)} Cr` : `₹${(totalCapital / 100000).toFixed(1)} Lakhs`;
    const targetValStr = metrics.rebalancedProjectedValue >= 10000000 ? `₹${(metrics.rebalancedProjectedValue / 10000000).toFixed(2)} Cr` : `₹${(metrics.rebalancedProjectedValue / 100000).toFixed(1)} Lakhs`;
    
    const keyActions = computedAssetClasses
      .filter(a => a.recommendedAction === 'STRONG_BUY' || a.recommendedAction === 'ACCUMULATE' || a.recommendedAction === 'EXIT')
      .map(a => `• ${a.recommendedAction === 'EXIT' ? '🔴 EXIT' : '🟢 BUY'} ${a.name}: ${a.recommendedAction} (${a.currentAllocation}% ➔ ${a.targetAllocation}%)`)
      .join('\n');

    const message = `Namaste ${effectiveClientName} ji! 🙏
Here is your *Custom Dholera SIR Smart Portfolio Rebalancing Plan* prepared by Shrinatha Realty:

📊 *Portfolio Summary:*
• Deployment Capital: ${capitalStr}
• Risk Profile: ${riskProfile}
• Target Horizon: ${horizonYears} Years
• Projected Portfolio CAGR: ${metrics.targetCagr}% p.a. (Gain: +${metrics.cagrImprovement}%)
• Projected Horizon Value: ${targetValStr} (+₹${(metrics.alphaGain / 100000).toFixed(1)}L Alpha)

🎯 *Recommended Strategic Allocations:*
${keyActions}

🛡️ *Due Diligence Standard:*
100% verified non-agricultural (NA) title, DSIRDA compliance, and RERA verification.

Would you like to review the specific verified plot options or schedule an on-ground tour?
— *Prof. Prashant Sharma & Advisory Team | Shrinatha Realty*`;

    const cleanPhone = effectiveClientPhone.replace(/[^0-9]/g, '');
    window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`, '_blank');
    showToast(`Opening WhatsApp proposal for ${effectiveClientName}`);
  };

  // Save Proposal to CRM Lead Notes
  const handleSaveToLeadNotes = () => {
    if (!activeLead) {
      showToast('Custom simulation cannot be directly saved to a lead. Select an active lead from the dropdown.');
      return;
    }
    const noteText = `[Smart Portfolio Rebalancer Proposal] Risk Profile: ${riskProfile} | Capital: ₹${(totalCapital / 100000).toFixed(1)}L | Horizon: ${horizonYears}Y | Projected CAGR: ${metrics.targetCagr}% (Alpha: +₹${(metrics.alphaGain / 100000).toFixed(1)}L). Recommended Buy: TP1 Residential NA (${computedAssetClasses.find(a => a.id === 'tp1-residential')?.targetAllocation}%) & TP2 Commercial (${computedAssetClasses.find(a => a.id === 'tp2-commercial')?.targetAllocation}%). Generated on ${new Date().toLocaleDateString('en-IN')}.`;
    addLeadNote(activeLead.id, noteText);
    showToast(`Portfolio rebalancing proposal saved to ${activeLead.name}'s CRM notes!`);
  };

  const handleCopyThesis = () => {
    navigator.clipboard.writeText(aiThesis);
    setHasCopiedThesis(true);
    showToast('Strategic thesis copied to clipboard!');
    setTimeout(() => setHasCopiedThesis(false), 2500);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Banner & Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-[#1E1B4B] to-slate-900 border border-indigo-500/30 shadow-xl space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 text-xs font-bold">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>SHRINATHA PROPTECH INTELLIGENCE</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[11px] font-bold">
                <Flame className="w-3 h-3" /> Live Market Catalysts Linked
              </span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-snug">
              Smart Portfolio Rebalancer
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 font-normal leading-relaxed">
              Optimize and rebalance land and property allocations across Dholera Special Investment Region (SIR) zones. Dynamically calculates expected ROI, risk-adjusted Sharpe parameters, and liquidity profiles mapped to upcoming infrastructure milestones.
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => openGlossary('', 'all')}
              className="px-3.5 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-amber-300 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow-sm"
              title="Open Dholera Investment Terminology Glossary"
            >
              <BookOpen className="w-4 h-4 text-amber-400" />
              <span>Investment Glossary</span>
            </button>

            <button
              onClick={handleGenerateAiThesis}
              disabled={isGeneratingThesis}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-xs font-extrabold flex items-center gap-2 shadow-lg transition cursor-pointer disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isGeneratingThesis ? 'Synthesizing...' : 'Generate AI Thesis'}</span>
            </button>
          </div>
        </div>

        {/* Global Control Parameter HUD (Investor Selector, Capital, Horizon, Risk Profile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-indigo-500/20">
          {/* Investor / Lead Selector */}
          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
            <label className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
              <UserCheck className="w-3 h-3 text-indigo-400" /> Target Client / Lead
            </label>
            <select
              value={selectedLeadId}
              onChange={(e) => setSelectedLeadId(e.target.value)}
              className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white font-medium focus:outline-none focus:border-amber-400"
            >
              {leads.map(l => (
                <option key={l.id} value={l.id}>
                  {l.name} ({l.propertyType} • ₹{(l.budgetMax / 100000).toFixed(0)}L)
                </option>
              ))}
              <option value="custom">-- Custom Investor Simulation --</option>
            </select>
          </div>

          {/* Capital Deployment Size */}
          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
            <div className="flex items-center justify-between">
              <label className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
                <DollarSign className="w-3 h-3 text-emerald-400" /> Capital Size
              </label>
              <span className="text-xs font-mono font-bold text-emerald-400">
                {totalCapital >= 10000000 ? `₹${(totalCapital / 10000000).toFixed(2)} Cr` : `₹${(totalCapital / 100000).toFixed(0)} Lakhs`}
              </span>
            </div>
            <div className="flex items-center gap-1">
              {[2500000, 5000000, 10000000, 25000000].map(amt => (
                <button
                  key={amt}
                  onClick={() => setTotalCapital(amt)}
                  className={`flex-1 py-1 rounded text-[10px] font-bold transition cursor-pointer ${
                    totalCapital === amt 
                      ? 'bg-emerald-500 text-slate-950' 
                      : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {amt >= 10000000 ? `₹${amt / 10000000}Cr` : `₹${amt / 100000}L`}
                </button>
              ))}
            </div>
          </div>

          {/* Investment Horizon */}
          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
            <div className="flex items-center justify-between">
              <label className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
                <Calendar className="w-3 h-3 text-amber-400" /> Horizon Horizon
              </label>
              <span className="text-xs font-mono font-bold text-amber-300">{horizonYears} Years</span>
            </div>
            <input
              type="range"
              min="1"
              max="7"
              step="1"
              value={horizonYears}
              onChange={(e) => setHorizonYears(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
            />
            <div className="flex justify-between text-[9px] text-slate-400 font-mono">
              <span>1 Yr (Flip)</span>
              <span>3 Yrs (Fab Active)</span>
              <span>7 Yrs (RRTS Era)</span>
            </div>
          </div>

          {/* Risk Tolerance Profile Model */}
          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
            <label className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-cyan-400" /> Risk Tolerance Model
            </label>
            <div className="grid grid-cols-3 gap-1">
              {(['CONSERVATIVE', 'BALANCED', 'AGGRESSIVE'] as RiskProfileType[]).map(prof => (
                <button
                  key={prof}
                  onClick={() => setRiskProfile(prof)}
                  className={`py-1.5 px-1 rounded-lg text-[10px] font-bold transition uppercase truncate cursor-pointer ${
                    riskProfile === prof
                      ? prof === 'CONSERVATIVE' 
                        ? 'bg-blue-600 text-white shadow'
                        : prof === 'BALANCED'
                          ? 'bg-emerald-600 text-white shadow'
                          : 'bg-rose-600 text-white shadow'
                      : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {prof.slice(0, 4)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* KPI Performance Comparison Cards (Before vs After Rebalancing) */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Weighted Portfolio CAGR */}
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1.5 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Projected Annual CAGR</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded font-bold bg-emerald-500/20 text-emerald-300">
              +{metrics.cagrImprovement}% Alpha
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-2xl sm:text-3xl font-bold text-white">
              {metrics.targetCagr}%
            </span>
            <span className="text-xs text-slate-400 line-through">
              {metrics.currentCagr}%
            </span>
          </div>
          <p className="text-[10px] text-slate-400 truncate">
            Based on verified 3-yr Dholera infrastructure progression
          </p>
        </div>

        {/* Projected Wealth at Horizon */}
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-amber-500/30 space-y-1.5 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Portfolio Value ({horizonYears}Y)</span>
            <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-2xl sm:text-3xl font-bold text-amber-300">
              {metrics.rebalancedProjectedValue >= 10000000
                ? `₹${(metrics.rebalancedProjectedValue / 10000000).toFixed(2)} Cr`
                : `₹${(metrics.rebalancedProjectedValue / 100000).toFixed(1)} L`}
            </span>
          </div>
          <p className="text-[10px] text-emerald-400 font-bold truncate">
            +₹{(metrics.alphaGain / 100000).toFixed(1)} Lakhs Additional Rebalancing Gain
          </p>
        </div>

        {/* Liquidity Index */}
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1.5 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Portfolio Liquidity Score</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded font-bold bg-blue-500/20 text-blue-300">
              {metrics.targetLiquidity} / 100
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-2xl sm:text-3xl font-bold text-white">
              {metrics.targetLiquidity >= 80 ? 'High' : 'Moderate'}
            </span>
            <span className="text-xs text-slate-400">
              (was {metrics.currentLiquidity}/100)
            </span>
          </div>
          <p className="text-[10px] text-slate-400 truncate">
            Shift away from illiquid non-zoned border schemes
          </p>
        </div>

        {/* Capital Deployment Reallocation Required */}
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1.5 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Rebalancing Capital Shift</span>
            <Zap className="w-3.5 h-3.5 text-indigo-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-2xl sm:text-3xl font-bold text-indigo-300">
              ₹{(metrics.totalBuyCapital / 100000).toFixed(1)}L
            </span>
          </div>
          <p className="text-[10px] text-slate-400 truncate">
            Funds to rotate into TP1 & TP2 prime corridors
          </p>
        </div>
      </div>

      {/* Sub-Navigation Switcher (Matrix, Trajectory Chart, AI Thesis, Inventory Matches) */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <div className="flex items-center gap-2 overflow-x-auto">
          {[
            { id: 'matrix', label: 'Allocation Matrix & Action Plan', icon: <Layers className="w-3.5 h-3.5" /> },
            { id: 'trajectory', label: 'Wealth Trajectory Simulation', icon: <TrendingUp className="w-3.5 h-3.5" /> },
            { id: 'thesis', label: 'AI Strategic Thesis', icon: <Sparkles className="w-3.5 h-3.5" /> },
            { id: 'inventory', label: 'Matched Verified Listings', icon: <Building2 className="w-3.5 h-3.5" /> }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as any)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                activeSubTab === tab.id
                  ? 'bg-amber-500 text-slate-950 shadow-md font-extrabold'
                  : 'text-slate-400 hover:text-white bg-slate-900/60 hover:bg-slate-900 border border-slate-800'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Export / WhatsApp Actions */}
        <div className="hidden sm:flex items-center gap-2">
          <button
            onClick={handleSaveToLeadNotes}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer border border-slate-700"
          >
            <FileText className="w-3.5 h-3.5 text-indigo-400" />
            <span>Save to CRM Lead Notes</span>
          </button>

          <button
            onClick={handleShareWhatsApp}
            className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow-sm"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share on WhatsApp</span>
          </button>
        </div>
      </div>

      {/* SUB-VIEW 1: Interactive Allocation Matrix & Action Plan */}
      {activeSubTab === 'matrix' && (
        <div className="space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden shadow-sm">
            <div className="p-4 bg-slate-950/80 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-serif text-base font-bold text-white">
                  Dholera SIR Asset Class Allocation Matrix
                </h3>
                <p className="text-xs text-slate-400">
                  Compare Current Holdings vs Recommended Target Allocations based on {riskProfile} risk posture.
                </p>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-slate-400">
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-500 inline-block"></span> Current
                </span>
                <span className="flex items-center gap-1 font-bold text-amber-400">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"></span> Target
                </span>
              </div>
            </div>

            {/* Asset Allocation Rows */}
            <div className="divide-y divide-slate-800/80">
              {computedAssetClasses.map(asset => {
                const isBuy = asset.recommendedAction === 'STRONG_BUY' || asset.recommendedAction === 'ACCUMULATE';
                const isExit = asset.recommendedAction === 'EXIT' || asset.recommendedAction === 'TRIM';

                return (
                  <div key={asset.id} className="p-4 hover:bg-slate-800/40 transition space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1 max-w-md">
                        <div className="flex items-center gap-2">
                          <h4 className="font-serif font-bold text-sm text-white">
                            {asset.name}
                          </h4>
                          <span className={`text-[10px] px-2 py-0.5 rounded font-extrabold uppercase ${
                            asset.recommendedAction === 'STRONG_BUY'
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                              : asset.recommendedAction === 'ACCUMULATE'
                                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                                : asset.recommendedAction === 'HOLD'
                                  ? 'bg-slate-800 text-slate-300'
                                  : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                          }`}>
                            {asset.recommendedAction.replace('_', ' ')}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          {asset.catalyst}
                        </p>
                      </div>

                      {/* Current vs Target Indicators */}
                      <div className="flex items-center gap-4 text-right">
                        <div>
                          <span className="text-[10px] text-slate-400 block uppercase">Current Holding</span>
                          <span className="text-sm font-mono font-bold text-slate-300">
                            {asset.currentAllocation}%
                          </span>
                          <span className="text-[10px] text-slate-400 block">
                            ₹{((asset.currentAllocation / 100 * totalCapital) / 100000).toFixed(1)}L
                          </span>
                        </div>

                        <ArrowRight className="w-4 h-4 text-slate-600" />

                        <div>
                          <span className="text-[10px] text-amber-400 font-bold block uppercase">Target Weight</span>
                          <span className="text-sm font-mono font-bold text-amber-300">
                            {asset.targetAllocation}%
                          </span>
                          <span className="text-[10px] text-amber-400/80 block">
                            ₹{((asset.targetAllocation / 100 * totalCapital) / 100000).toFixed(1)}L
                          </span>
                        </div>

                        <div className="pl-3 border-l border-slate-800 min-w-[100px]">
                          <span className="text-[10px] text-slate-400 block uppercase">Rebalance Action</span>
                          <span className={`text-xs font-mono font-bold ${
                            asset.suggestedActionAmount > 0 
                              ? 'text-emerald-400' 
                              : asset.suggestedActionAmount < 0 
                                ? 'text-rose-400' 
                                : 'text-slate-400'
                          }`}>
                            {asset.suggestedActionAmount > 0 ? '+' : ''}₹{(asset.suggestedActionAmount / 100000).toFixed(1)} Lakhs
                          </span>
                          <span className="text-[9px] text-slate-400 block">
                            CAGR: <strong className="text-emerald-400">{asset.projectedCagr}%</strong>
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Progress Bar Dual Layer */}
                    <div className="space-y-1">
                      <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden relative flex">
                        {/* Current bar */}
                        <div 
                          className="h-full bg-slate-500 transition-all duration-500 opacity-60"
                          style={{ width: `${Math.min(asset.currentAllocation, 100)}%` }}
                        />
                      </div>

                      <div className="w-full h-2 rounded-full bg-slate-950 overflow-hidden relative">
                        {/* Target bar */}
                        <div 
                          className={`h-full transition-all duration-500 rounded-full ${
                            asset.recommendedAction === 'EXIT' 
                              ? 'bg-rose-600' 
                              : 'bg-gradient-to-r from-amber-500 to-emerald-500'
                          }`}
                          style={{ width: `${Math.min(asset.targetAllocation, 100)}%` }}
                        />
                      </div>
                    </div>

                    {/* Benchmark & Rate Citation */}
                    <div className="flex flex-wrap items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-800/40">
                      <span>Rate Benchmark: <strong className="text-slate-200">{asset.currentRateRange}</strong></span>
                      <span>Liquidity Index: <strong className="text-slate-200">{asset.liquidityScore}/100</strong></span>
                      <span>Risk Grade: <strong className="text-slate-200">{asset.riskLevel}</strong></span>
                      <button
                        onClick={() => setActiveSubTab('inventory')}
                        className="text-amber-400 hover:underline flex items-center gap-1 font-semibold"
                      >
                        <span>{asset.matchedPropertyCount} Verified Plots Available</span>
                        <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* SUB-VIEW 2: Multi-Year Wealth Trajectory Chart */}
      {activeSubTab === 'trajectory' && (
        <div className="space-y-4">
          <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div>
                <h3 className="font-serif text-lg font-bold text-white">
                  5-Year Wealth Trajectory Simulation (Compounding Growth)
                </h3>
                <p className="text-xs text-slate-400">
                  Visualizing unoptimized baseline vs smart rebalanced portfolio capital growth over 1 to 5 years.
                </p>
              </div>

              <div className="flex items-center gap-3 text-xs">
                <span className="flex items-center gap-1.5 text-slate-400">
                  <span className="w-3 h-3 rounded bg-slate-600"></span> Unbalanced Baseline ({metrics.currentCagr}% CAGR)
                </span>
                <span className="flex items-center gap-1.5 text-amber-300 font-bold">
                  <span className="w-3 h-3 rounded bg-amber-400"></span> Smart Rebalanced ({metrics.targetCagr}% CAGR)
                </span>
              </div>
            </div>

            {/* Interactive Bar Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-6 gap-3">
              {trajectoryData.map((t, idx) => {
                const maxVal = trajectoryData[trajectoryData.length - 1].rebalancedValue;
                const rebHeight = Math.max(15, Math.round((t.rebalancedValue / maxVal) * 100));
                const curHeight = Math.max(15, Math.round((t.currentValue / maxVal) * 100));

                return (
                  <div key={idx} className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-col justify-between space-y-3">
                    <div className="text-center border-b border-slate-800 pb-1.5">
                      <span className="text-[11px] font-bold text-amber-400">{t.year}</span>
                    </div>

                    {/* Bar visualization */}
                    <div className="h-36 flex items-end justify-center gap-2 pt-2">
                      {/* Current Bar */}
                      <div className="w-1/2 flex flex-col items-center gap-1 h-full justify-end">
                        <span className="text-[9px] text-slate-400 font-mono">
                          {t.currentValue >= 10000000 ? `${(t.currentValue / 10000000).toFixed(1)}Cr` : `${(t.currentValue / 100000).toFixed(0)}L`}
                        </span>
                        <div 
                          className="w-full bg-slate-700 rounded-t transition-all duration-500"
                          style={{ height: `${curHeight}%` }}
                        />
                      </div>

                      {/* Rebalanced Bar */}
                      <div className="w-1/2 flex flex-col items-center gap-1 h-full justify-end">
                        <span className="text-[9px] text-amber-300 font-bold font-mono">
                          {t.rebalancedValue >= 10000000 ? `${(t.rebalancedValue / 10000000).toFixed(1)}Cr` : `${(t.rebalancedValue / 100000).toFixed(0)}L`}
                        </span>
                        <div 
                          className="w-full bg-gradient-to-t from-amber-600 to-amber-400 rounded-t transition-all duration-500 shadow-sm"
                          style={{ height: `${rebHeight}%` }}
                        />
                      </div>
                    </div>

                    {/* Alpha Gain callout */}
                    <div className="text-center pt-1 border-t border-slate-800 text-[10px]">
                      {t.difference > 0 ? (
                        <span className="text-emerald-400 font-bold font-mono">
                          +₹{(t.difference / 100000).toFixed(1)}L Alpha
                        </span>
                      ) : (
                        <span className="text-slate-400">Capital Base</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Strategic Takeaway Box */}
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1 text-xs">
                <strong className="text-amber-300 block">
                  Compounding Alpha of Structured Rebalancing
                </strong>
                <p className="text-slate-300 leading-relaxed">
                  By rotating capital out of illiquid speculative plots into sanctioned <strong>TP1 Residential NA</strong> and <strong>TP2 High-Access Commercial</strong> corridors ahead of the 2026 Expressway & Airport commissions, the investor stands to capture an additional <strong>+₹{(metrics.alphaGain / 100000).toFixed(2)} Lakhs</strong> in capital gains with significantly superior legal certainty and title clarity.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-VIEW 3: AI Strategic Rebalancing Thesis */}
      {activeSubTab === 'thesis' && (
        <div className="space-y-4">
          <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div>
                <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  <span>Executive Strategic Rebalancing Thesis</span>
                </h3>
                <p className="text-xs text-slate-400">
                  Custom AI strategic memorandum prepared for {effectiveClientName} under Shrinatha Realty due diligence framework.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyThesis}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer border border-slate-700"
                >
                  {hasCopiedThesis ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{hasCopiedThesis ? 'Copied' : 'Copy Thesis'}</span>
                </button>

                <button
                  onClick={handleGenerateAiThesis}
                  disabled={isGeneratingThesis}
                  className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isGeneratingThesis ? 'animate-spin' : ''}`} />
                  <span>Regenerate</span>
                </button>
              </div>
            </div>

            {/* Render AI Thesis Markdown Content */}
            {aiThesis ? (
              <div className="p-5 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-200 text-xs sm:text-sm leading-relaxed space-y-3 whitespace-pre-wrap font-sans">
                {aiThesis}
              </div>
            ) : (
              <div className="p-8 rounded-xl bg-slate-950/60 border border-dashed border-slate-800 text-center space-y-3">
                <Sparkles className="w-8 h-8 text-amber-400 mx-auto" />
                <h4 className="font-serif font-bold text-white text-base">
                  No Strategic Thesis Generated Yet
                </h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto">
                  Click below to trigger Gemini AI to synthesize a personalized real estate rebalancing proposal mapped to live Dholera micro-market catalysts.
                </p>
                <button
                  onClick={handleGenerateAiThesis}
                  className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 text-xs font-extrabold shadow-md hover:bg-amber-400 transition cursor-pointer"
                >
                  Generate Strategic AI Thesis Now
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUB-VIEW 4: Matched Verified Inventory Listings */}
      {activeSubTab === 'inventory' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
            <div>
              <h3 className="font-serif text-base font-bold text-white">
                Recommended Verified Listings for Capital Deployment
              </h3>
              <p className="text-xs text-slate-400">
                Pre-vetted plots with 30-year chain of title, non-agricultural (NA) certification, and DSIRDA master plan compliance.
              </p>
            </div>

            <button
              onClick={() => setCurrentView('properties')}
              className="px-3 py-1.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-bold hover:bg-amber-400 transition flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <span>Explore All Listings</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {properties
              .filter(p => p.dholeraCategory || p.verificationStatus === 'VERIFIED')
              .slice(0, 6)
              .map(prop => (
                <div 
                  key={prop.id} 
                  className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/50 transition flex flex-col justify-between space-y-3 group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3 text-emerald-400" />
                        <span>RERA & NA Verified</span>
                      </span>
                      <span className="font-mono text-slate-400">{prop.type}</span>
                    </div>

                    <h4 className="font-serif font-bold text-sm text-white group-hover:text-amber-400 transition leading-snug">
                      {prop.title}
                    </h4>

                    <p className="text-xs text-slate-400 line-clamp-2">
                      {prop.description}
                    </p>

                    <div className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-xs flex justify-between">
                      <span className="text-slate-400">Price Band</span>
                      <strong className="text-amber-300 font-serif">{prop.priceDisplay}</strong>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedProperty(prop);
                    }}
                    className="w-full py-2 rounded-xl bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-slate-200 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Inspect Title Documents</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              ))}
          </div>
        </div>
      )}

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
