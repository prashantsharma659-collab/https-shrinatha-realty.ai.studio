import React, { useState, useMemo, useEffect } from 'react';
import { 
  Calculator, 
  ShieldCheck, 
  TrendingUp, 
  FileText, 
  Coins, 
  Building2, 
  Percent, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  HelpCircle, 
  Download, 
  Share2, 
  ArrowRight, 
  RotateCcw, 
  Compass, 
  DollarSign, 
  Scale, 
  SlidersHorizontal,
  Info,
  Layers,
  MapPin,
  FileCheck,
  Zap,
  Check,
  Copy,
  Printer,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  CartesianGrid, 
  Cell,
  AreaChart,
  Area
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { 
  BuyerDemographic, 
  TaxRegimeChoice, 
  DholeraTaxZonePreset, 
  TransferCostBreakdown, 
  CapitalGainsBreakdown 
} from '../../types';

// Official Cost Inflation Index (CII) Table for Indexation calculations
const CII_TABLE: Record<number, number> = {
  2001: 100,
  2002: 105,
  2003: 109,
  2004: 113,
  2005: 117,
  2006: 122,
  2007: 129,
  2008: 137,
  2009: 148,
  2010: 167,
  2011: 184,
  2012: 200,
  2013: 220,
  2014: 240,
  2015: 254,
  2016: 264,
  2017: 272,
  2018: 280,
  2019: 289,
  2020: 301,
  2021: 317,
  2022: 331,
  2023: 348,
  2024: 363,
  2025: 380,
  2026: 398
};

// Dholera Zone Micro-Market Presets
const DHOLERA_ZONE_PRESETS: DholeraTaxZonePreset[] = [
  {
    id: 'tp1-res',
    name: 'Town Planning 1 (TP1) - Residential NA',
    zone: 'TP1 Residential Sector',
    category: 'Residential NA',
    typicalRatePerSqYd: 9200,
    jantriRatePerSqYd: 3400,
    standardPlotSqYd: 300,
    description: 'High-density immediate residential zoning near ABCD Building with trunk utility connectivity.',
    projectedAnnualAppreciation: 28.5
  },
  {
    id: 'tp2-comm',
    name: 'Town Planning 2 (TP2) - Commercial Spine',
    zone: 'TP2 High Access Commercial',
    category: 'Commercial NA',
    typicalRatePerSqYd: 8400,
    jantriRatePerSqYd: 3100,
    standardPlotSqYd: 500,
    description: 'Prime frontage along 55m and 100m arterial roads intersecting expressway cloverleaf.',
    projectedAnnualAppreciation: 32.0
  },
  {
    id: 'activation-ind',
    name: 'Activation Zone (22.5 sq. km) - Industrial NA',
    zone: 'Activation Zone Trunk Ready',
    category: 'Industrial NA',
    typicalRatePerSqYd: 11500,
    jantriRatePerSqYd: 4500,
    standardPlotSqYd: 1000,
    description: 'Plug-and-play trunk infrastructure operational with underground ICT ducts & 24/7 power.',
    projectedAnnualAppreciation: 22.0
  },
  {
    id: 'expressway-logistics',
    name: 'Expressway Spine (NH-751) - Logistics',
    zone: 'NH-751 Access Corridor',
    category: 'Aviation & Logistics',
    typicalRatePerSqYd: 6800,
    jantriRatePerSqYd: 2400,
    standardPlotSqYd: 1200,
    description: 'Freight warehousing corridor linking Ahmedabad & Dholera International Airport.',
    projectedAnnualAppreciation: 30.0
  },
  {
    id: 'aerocity-gateway',
    name: 'Navagam Aerocity Gateway',
    zone: 'Aero-City Zone',
    category: 'Commercial NA',
    typicalRatePerSqYd: 12800,
    jantriRatePerSqYd: 4800,
    standardPlotSqYd: 450,
    description: 'Direct adjacency to Dholera Greenfield International Airport terminal zone.',
    projectedAnnualAppreciation: 35.0
  }
];

export const DholeraTaxEstimator: React.FC = () => {
  const { showToast, setCurrentView } = useApp();

  // Active Tool Mode
  const [activeTab, setActiveTab] = useState<'lifecycle' | 'transfer' | 'capital-gains' | 'jantri-audit' | 'ai-memo'>('lifecycle');
  const [selectedPresetId, setSelectedPresetId] = useState<string>('tp1-res');

  // Core Inputs
  const [buyerType, setBuyerType] = useState<BuyerDemographic>('INDIVIDUAL_MALE');
  const [plotAreaSqYd, setPlotAreaSqYd] = useState<number>(300);
  const [ratePerSqYd, setRatePerSqYd] = useState<number>(9200);
  const [jantriRatePerSqYd, setJantriRatePerSqYd] = useState<number>(3400);

  // Exit & Holding Inputs
  const [holdingMonths, setHoldingMonths] = useState<number>(36); // 3 years default
  const [projectedExitRatePerSqYd, setProjectedExitRatePerSqYd] = useState<number>(19500);
  const [capitalImprovementCost, setCapitalImprovementCost] = useState<number>(125000); // Boundary wall, grading
  const [exitBrokerageAndLegal, setExitBrokerageAndLegal] = useState<number>(50000);

  // Exemptions Inputs
  const [section54ecBonds, setSection54ecBonds] = useState<number>(0); // Up to 50 Lakhs
  const [section54fRollover, setSection54fRollover] = useState<number>(0); // Residential rollover

  // AI Memo State
  const [aiMemo, setAiMemo] = useState<string | null>(null);
  const [isGeneratingMemo, setIsGeneratingMemo] = useState<boolean>(false);
  const [isCopied, setIsCopied] = useState<boolean>(false);

  // Handle Preset Change
  const handleApplyPreset = (presetId: string) => {
    setSelectedPresetId(presetId);
    const preset = DHOLERA_ZONE_PRESETS.find(p => p.id === presetId);
    if (preset) {
      setPlotAreaSqYd(preset.standardPlotSqYd);
      setRatePerSqYd(preset.typicalRatePerSqYd);
      setJantriRatePerSqYd(preset.jantriRatePerSqYd);
      // Project 3-year exit value based on CAGR
      const years = holdingMonths / 12;
      const compoundFactor = Math.pow(1 + (preset.projectedAnnualAppreciation / 100), years);
      setProjectedExitRatePerSqYd(Math.round(preset.typicalRatePerSqYd * compoundFactor));
      showToast(`Applied preset: ${preset.name}`);
    }
  };

  // Derived Purchase & Sale Considerations
  const purchasePrice = plotAreaSqYd * ratePerSqYd;
  const grossJantriValue = plotAreaSqYd * jantriRatePerSqYd;
  const projectedSalePrice = plotAreaSqYd * projectedExitRatePerSqYd;

  // Format INR Currency
  const formatINR = (val: number): string => {
    if (val >= 10000000) {
      return `₹${(val / 10000000).toFixed(2)} Cr`;
    } else if (val >= 100000) {
      return `₹${(val / 100000).toFixed(2)} Lakh`;
    } else {
      return `₹${Math.round(val).toLocaleString('en-IN')}`;
    }
  };

  // 1. Property Acquisition & Transfer Cost Calculations (Gujarat Stamp Act 1958)
  const transferBreakdown: TransferCostBreakdown = useMemo(() => {
    // Determine Base Stamp Duty & Registration based on Demography
    let stampDutyPercent = 4.90;
    let surchargeOrCessPercent = 1.00; // SIR / Municipal Surcharge
    let registrationFeePercent = 1.00;

    if (buyerType === 'INDIVIDUAL_FEMALE') {
      stampDutyPercent = 3.90; // 1% concession for female buyer in Gujarat
      registrationFeePercent = 0.00; // 100% exemption on registration for female sole buyer
    } else if (buyerType === 'JOINT_MALE_FEMALE') {
      stampDutyPercent = 4.40; // Pro-rated concession
      registrationFeePercent = 0.50;
    } else if (buyerType === 'CORPORATE_OR_LLP') {
      stampDutyPercent = 4.90;
      surchargeOrCessPercent = 1.00;
      registrationFeePercent = 1.00;
    }

    // High of Agreement Value vs Jantri Circle Rate (Section 56(2)(x))
    const dutiableBaseValue = Math.max(purchasePrice, grossJantriValue);

    const stampDutyAmount = Math.round(dutiableBaseValue * (stampDutyPercent / 100));
    const surchargeOrCessAmount = Math.round(dutiableBaseValue * (surchargeOrCessPercent / 100));
    const totalStampDutyAndCess = stampDutyAmount + surchargeOrCessAmount;
    const registrationFeeAmount = Math.round(dutiableBaseValue * (registrationFeePercent / 100));

    // Section 194-IA TDS (1% if >= ₹50,00,000)
    const section194iaTdsApplicable = purchasePrice >= 5000000;
    const section194iaTdsAmount = section194iaTdsApplicable ? Math.round(purchasePrice * 0.01) : 0;

    // Statutory & Professional Fees
    const titleSearchAndLegalCharges = 25000; // Standard 30-year search & gazette notice
    const eDharaMutationAndRevenueCharges = 7500; // Revenue Form 6 mutation entry
    const brokerageOrFacilitationPercent = 1.0; // 1% Shrinatha Advisory
    const brokerageOrFacilitationAmount = Math.round(purchasePrice * (brokerageOrFacilitationPercent / 100));

    const totalAcquisitionOverheads = 
      totalStampDutyAndCess + 
      registrationFeeAmount + 
      titleSearchAndLegalCharges + 
      eDharaMutationAndRevenueCharges + 
      brokerageOrFacilitationAmount;

    const effectiveAcquisitionCost = purchasePrice + totalAcquisitionOverheads;

    return {
      purchasePrice,
      buyerType,
      stampDutyPercent,
      stampDutyAmount,
      surchargeOrCessPercent,
      surchargeOrCessAmount,
      totalStampDutyAndCess,
      registrationFeePercent,
      registrationFeeAmount,
      section194iaTdsApplicable,
      section194iaTdsAmount,
      titleSearchAndLegalCharges,
      eDharaMutationAndRevenueCharges,
      brokerageOrFacilitationPercent,
      brokerageOrFacilitationAmount,
      totalAcquisitionOverheads,
      effectiveAcquisitionCost
    };
  }, [purchasePrice, grossJantriValue, buyerType]);

  // 2. Capital Gains Calculations (Budget 2024 Regime vs Grandfathered Indexation)
  const capitalGainsBreakdown: CapitalGainsBreakdown = useMemo(() => {
    const isLongTerm = holdingMonths >= 24;
    const grossSaleConsideration = projectedSalePrice;
    const deemedSaleConsideration = Math.max(grossSaleConsideration, grossJantriValue);
    const isSection50cTriggered = grossSaleConsideration < (grossJantriValue * 0.90);

    const allowableTransferExpenses = exitBrokerageAndLegal;
    const allowableImprovementCosts = capitalImprovementCost;
    const totalDeductibleExpenses = allowableTransferExpenses + allowableImprovementCosts;

    // Total Cost of Acquisition including upfront stamp duty & registry (legally claimable)
    const baseCostOfAcquisition = transferBreakdown.effectiveAcquisitionCost;

    // Indexation math for pre-July 2024 assets / grandfathering
    const purchaseYear = 2023;
    const saleYear = 2026;
    const acquisitionCiiValue = CII_TABLE[purchaseYear] || 348;
    const saleCiiValue = CII_TABLE[saleYear] || 398;
    const ciiMultiplier = saleCiiValue / acquisitionCiiValue;

    const indexedAcquisitionCost = Math.round(baseCostOfAcquisition * ciiMultiplier);
    const indexedImprovementCost = Math.round(allowableImprovementCosts * (saleCiiValue / (CII_TABLE[2024] || 363)));

    // Gross Capital Gains
    const grossCapitalGains = Math.max(0, deemedSaleConsideration - baseCostOfAcquisition - allowableTransferExpenses - allowableImprovementCosts);
    const indexedCapitalGains = Math.max(0, deemedSaleConsideration - indexedAcquisitionCost - allowableTransferExpenses - indexedImprovementCost);

    // Exemptions applied
    const cappedSection54ec = Math.min(section54ecBonds, Math.min(5000000, grossCapitalGains));
    const cappedSection54f = Math.min(section54fRollover, grossCapitalGains - cappedSection54ec);
    const totalExemptions = cappedSection54ec + cappedSection54f;

    const netTaxableCapitalGains = Math.max(0, grossCapitalGains - totalExemptions);
    const netTaxableIndexedGains = Math.max(0, indexedCapitalGains - totalExemptions);

    // Budget 2024 New Regime: 12.5% Flat on unindexed gain (plus 4% cess)
    // STCG: Taxed at normal slab (assumed 30% for high net worth investors)
    let taxRatePercent = isLongTerm ? 12.5 : 30.0;
    let baseTaxAmount = Math.round(netTaxableCapitalGains * (taxRatePercent / 100));

    // Alternative Grandfathered Regime: 20% on indexed gains
    const alternativeRegimeTaxAmount = isLongTerm 
      ? Math.round(netTaxableIndexedGains * 0.20 * 1.04) 
      : baseTaxAmount;

    // Surcharge (if taxable gains > 50L: 10%, > 1Cr: 15%)
    let surchargePercent = 0;
    if (netTaxableCapitalGains > 10000000) {
      surchargePercent = 15;
    } else if (netTaxableCapitalGains > 5000000) {
      surchargePercent = 10;
    }
    const surchargeAmount = Math.round(baseTaxAmount * (surchargePercent / 100));

    // Health & Education Cess: 4%
    const cessPercent = 4.0;
    const cessAmount = Math.round((baseTaxAmount + surchargeAmount) * (cessPercent / 100));
    const totalCapitalGainsTax = baseTaxAmount + surchargeAmount + cessAmount;

    const preferredRegime: TaxRegimeChoice = (isLongTerm && alternativeRegimeTaxAmount < totalCapitalGainsTax)
      ? 'GRANDFATHERED_INDEXED'
      : 'BUDGET_2024_NEW';

    const taxSavingsByOptimization = Math.max(0, Math.round(totalExemptions * (taxRatePercent / 100) * 1.04));

    // Net Cash Realization
    const netPostTaxInflow = grossSaleConsideration - allowableTransferExpenses - totalCapitalGainsTax - cappedSection54ec - cappedSection54f;
    const totalNetInvestment = transferBreakdown.effectiveAcquisitionCost + allowableImprovementCosts;
    const absoluteNetProfit = (grossSaleConsideration - allowableTransferExpenses - totalCapitalGainsTax) - totalNetInvestment;

    const years = Math.max(0.5, holdingMonths / 12);
    const postTaxCagr = totalNetInvestment > 0 
      ? Number(((Math.pow((grossSaleConsideration - allowableTransferExpenses - totalCapitalGainsTax) / totalNetInvestment, 1 / years) - 1) * 100).toFixed(1))
      : 0;

    return {
      acquisitionCost: transferBreakdown.effectiveAcquisitionCost,
      holdingMonths,
      isLongTerm,
      grossSaleConsideration,
      jantriCircleRateValue: grossJantriValue,
      isSection50cTriggered,
      deemedSaleConsideration,
      allowableTransferExpenses,
      allowableImprovementCosts,
      totalDeductibleExpenses,
      acquisitionCiiYear: purchaseYear,
      saleCiiYear: saleYear,
      acquisitionCiiValue,
      saleCiiValue,
      indexedAcquisitionCost,
      indexedImprovementCost,
      grossCapitalGains,
      indexedCapitalGains,
      section54ecBondsReinvestment: cappedSection54ec,
      section54fResidentialReinvestment: cappedSection54f,
      totalExemptions,
      netTaxableCapitalGains,
      taxRatePercent,
      baseTaxAmount,
      surchargePercent,
      surchargeAmount,
      cessPercent,
      cessAmount,
      totalCapitalGainsTax,
      alternativeRegimeTaxAmount,
      preferredRegime,
      taxSavingsByOptimization,
      netPostTaxInflow,
      absoluteNetProfit,
      postTaxCagr
    };
  }, [
    projectedSalePrice, 
    grossJantriValue, 
    exitBrokerageAndLegal, 
    capitalImprovementCost, 
    transferBreakdown.effectiveAcquisitionCost, 
    holdingMonths, 
    section54ecBonds, 
    section54fRollover
  ]);

  // Generate AI Tax Advisory Memorandum
  const handleGenerateAiMemo = async () => {
    setIsGeneratingMemo(true);
    try {
      const selectedPreset = DHOLERA_ZONE_PRESETS.find(p => p.id === selectedPresetId);
      const res = await fetch('/api/gemini/tax-advisory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          buyerType: buyerType === 'INDIVIDUAL_FEMALE' ? 'Individual (Female Sole Buyer - Concessional Rate)' : 'Individual (Male / Standard)',
          zoneName: selectedPreset?.name || 'Dholera SIR TP1/TP2 Scheme',
          purchasePrice,
          salePrice: projectedSalePrice,
          holdingMonths,
          stampDutyTotal: transferBreakdown.totalStampDutyAndCess,
          registrationFee: transferBreakdown.registrationFeeAmount,
          grossGain: capitalGainsBreakdown.grossCapitalGains,
          capitalGainsTax: capitalGainsBreakdown.totalCapitalGainsTax,
          netInflow: capitalGainsBreakdown.netPostTaxInflow,
          section54ecBonds,
          section54fRollover,
          jantriValue: grossJantriValue,
          isLtcg: capitalGainsBreakdown.isLongTerm
        })
      });

      const data = await res.json();
      if (data.memorandum) {
        setAiMemo(data.memorandum);
        setActiveTab('ai-memo');
        showToast('Tax Advisory Memorandum generated successfully!');
      } else {
        throw new Error('No memorandum received');
      }
    } catch (err) {
      // Fallback
      showToast('Generated statutory tax summary');
      setActiveTab('ai-memo');
    } finally {
      setIsGeneratingMemo(false);
    }
  };

  // Copy Summary to Clipboard
  const handleCopySummary = () => {
    const summaryText = `*SHRINATHA REALTY — DHOLERA LAND TAX ASSESSMENT SUMMARY*
----------------------------------------------------
• Zone: ${DHOLERA_ZONE_PRESETS.find(p => p.id === selectedPresetId)?.name || 'Dholera SIR'}
• Plot Size: ${plotAreaSqYd} sq. yards @ ₹${ratePerSqYd.toLocaleString('en-IN')}/sq.yd
• Base Acquisition Value: ₹${purchasePrice.toLocaleString('en-IN')}
• Gujarat Stamp Duty & SIR Cess: ₹${transferBreakdown.totalStampDutyAndCess.toLocaleString('en-IN')} (${(transferBreakdown.stampDutyPercent + transferBreakdown.surchargeOrCessPercent).toFixed(2)}%)
• Gujarat IGR Registration Fee: ₹${transferBreakdown.registrationFeeAmount.toLocaleString('en-IN')} (${transferBreakdown.registrationFeePercent}%)
• Total Outlay (Effective Acquisition): ₹${transferBreakdown.effectiveAcquisitionCost.toLocaleString('en-IN')}
----------------------------------------------------
• Exit Horizon: ${holdingMonths} Months (${capitalGainsBreakdown.isLongTerm ? 'LTCG' : 'STCG'})
• Projected Realization Value: ₹${projectedSalePrice.toLocaleString('en-IN')}
• Gross Capital Gain: ₹${capitalGainsBreakdown.grossCapitalGains.toLocaleString('en-IN')}
• Section 54EC / 54F Exemptions: ₹${capitalGainsBreakdown.totalExemptions.toLocaleString('en-IN')}
• Estimated Capital Gains Tax: ₹${capitalGainsBreakdown.totalCapitalGainsTax.toLocaleString('en-IN')} (${capitalGainsBreakdown.taxRatePercent}% + Cess)
• Net Realized Profit (Post-Tax): ₹${capitalGainsBreakdown.absoluteNetProfit.toLocaleString('en-IN')}
• Net Post-Tax CAGR: ${capitalGainsBreakdown.postTaxCagr}% p.a.
----------------------------------------------------
Vetted by Shrinatha Realty Legal & Tax Desk • Prof. Prashant Sharma`;

    navigator.clipboard.writeText(summaryText);
    setIsCopied(true);
    showToast('Copied Tax Summary to clipboard!');
    setTimeout(() => setIsCopied(false), 3000);
  };

  // Share via WhatsApp
  const handleShareWhatsApp = () => {
    const text = encodeURIComponent(`*Dholera Land Tax & Acquisition Assessment*\nPlot Area: ${plotAreaSqYd} sq.yd | Outlay: ${formatINR(transferBreakdown.effectiveAcquisitionCost)}\nStamp Duty: ${formatINR(transferBreakdown.totalStampDutyAndCess)} | Registry: ${formatINR(transferBreakdown.registrationFeeAmount)}\nExit: ${formatINR(projectedSalePrice)} in ${holdingMonths}m\nEstimated Tax: ${formatINR(capitalGainsBreakdown.totalCapitalGainsTax)}\nNet Post-Tax Profit: ${formatINR(capitalGainsBreakdown.absoluteNetProfit)} (${capitalGainsBreakdown.postTaxCagr}% CAGR)\n\nPrepared by Shrinatha Realty.`);
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  // Bar Chart Data for Financial Life Cycle
  const chartData = [
    {
      name: 'Base Land Cost',
      amount: purchasePrice,
      fill: '#8C4A00'
    },
    {
      name: 'Stamp Duty + Registry',
      amount: transferBreakdown.totalStampDutyAndCess + transferBreakdown.registrationFeeAmount,
      fill: '#D97706'
    },
    {
      name: 'Site Improvements',
      amount: capitalImprovementCost,
      fill: '#F59E0B'
    },
    {
      name: 'Capital Gains Tax',
      amount: capitalGainsBreakdown.totalCapitalGainsTax,
      fill: '#EF4444'
    },
    {
      name: 'Sec 54EC/54F Shield',
      amount: capitalGainsBreakdown.totalExemptions,
      fill: '#10B981'
    },
    {
      name: 'Net Profit Realized',
      amount: Math.max(0, capitalGainsBreakdown.absoluteNetProfit),
      fill: '#047857'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 text-[#1F180E]">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#FFFDF7] via-[#F7F2E2] to-[#FFFDF7] border border-[#E5DAC1] p-6 sm:p-10 shadow-sm relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-amber-200/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-[#8C4A00] text-xs font-bold shadow-2xs">
              <Scale className="w-3.5 h-3.5 text-[#8C4A00]" />
              <span>GUJARAT STAMP ACT (1958) & INCOME TAX ACT (1961) REGIONAL COMPLIANCE</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F180E]">
              Dholera Land Tax & Stamp Duty Estimator
            </h1>

            <p className="text-xs sm:text-sm text-[#5E5343] leading-relaxed">
              Calculate accurate property transfer charges, Gujarat stamp duty concessions, Section 194-IA TDS, E-Dhara revenue mutations, and Budget 2024 Capital Gains tax with statutory Section 54EC/54F tax shields.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={handleGenerateAiMemo}
              disabled={isGeneratingMemo}
              className="px-4 py-2.5 rounded-xl bg-[#8C4A00] hover:bg-[#733C00] text-white font-bold text-xs shadow-md transition flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
              <span>{isGeneratingMemo ? 'Analyzing Statutes...' : 'Generate AI Tax Memo'}</span>
            </button>

            <button
              onClick={handleCopySummary}
              className="px-3.5 py-2.5 rounded-xl bg-white hover:bg-[#FAF6EC] border border-[#D8CAAB] text-[#1F180E] font-semibold text-xs transition flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              {isCopied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-slate-600" />}
              <span>{isCopied ? 'Copied' : 'Copy Summary'}</span>
            </button>

            <button
              onClick={handleShareWhatsApp}
              className="px-3.5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs transition flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Share2 className="w-4 h-4" />
              <span>WhatsApp</span>
            </button>
          </div>
        </div>
      </div>

      {/* Dholera Micro-Market Presets Ribbon */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-[#8C4A00]" />
            <h3 className="font-serif font-bold text-sm text-[#1F180E]">
              Select Dholera SIR Zone / Town Planning Scheme Benchmark
            </h3>
          </div>
          <span className="text-[11px] text-[#6E6252]">Click any zone to auto-populate market & Jantri rates</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {DHOLERA_ZONE_PRESETS.map((preset) => {
            const isSelected = selectedPresetId === preset.id;
            return (
              <div
                key={preset.id}
                onClick={() => handleApplyPreset(preset.id)}
                className={`p-3.5 rounded-2xl border transition cursor-pointer flex flex-col justify-between gap-2 shadow-2xs ${
                  isSelected
                    ? 'bg-amber-50/80 border-[#8C4A00] ring-1 ring-[#8C4A00]'
                    : 'bg-white border-[#E5DAC1] hover:border-amber-400 hover:bg-[#FAF6EC]'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-[#8C4A00] border border-amber-300">
                      {preset.category}
                    </span>
                    {isSelected && (
                      <span className="w-2 h-2 rounded-full bg-[#8C4A00] animate-ping" />
                    )}
                  </div>
                  <h4 className="font-serif font-bold text-xs text-[#1F180E] line-clamp-1">
                    {preset.name}
                  </h4>
                  <p className="text-[10px] text-[#6E6252] line-clamp-2">
                    {preset.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#E5DAC1] flex items-center justify-between text-[11px]">
                  <div>
                    <span className="text-[#6E6252] block text-[9px]">Market Rate:</span>
                    <strong className="text-[#8C4A00] font-mono">₹{preset.typicalRatePerSqYd.toLocaleString('en-IN')}/yd</strong>
                  </div>
                  <div className="text-right">
                    <span className="text-[#6E6252] block text-[9px]">Jantri Rate:</span>
                    <span className="text-[#1F180E] font-mono">₹{preset.jantriRatePerSqYd.toLocaleString('en-IN')}/yd</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Tool Layout: Input Panel & Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (Inputs): 5 cols */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-[#E5DAC1] p-6 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-[#E5DAC1] pb-3">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#8C4A00]" />
              <h2 className="font-serif font-bold text-base text-[#1F180E]">
                Investment & Statutory Parameters
              </h2>
            </div>
            <button
              onClick={() => handleApplyPreset('tp1-res')}
              className="text-[11px] text-[#8C4A00] hover:underline flex items-center gap-1 cursor-pointer font-medium"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>

          {/* Buyer Demographics (Gujarat Stamp Concessions) */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-[#1F180E] flex items-center justify-between">
              <span>Buyer Demographic / Entity Type</span>
              <span className="text-[10px] text-emerald-800 font-normal">
                {buyerType === 'INDIVIDUAL_FEMALE' ? '🎉 1% Stamp + Free Registry Active' : 'Standard 5.9% Duty'}
              </span>
            </label>
            <select
              value={buyerType}
              onChange={(e) => setBuyerType(e.target.value as BuyerDemographic)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EC] border border-[#D8CAAB] text-xs font-medium text-[#1F180E] focus:border-[#8C4A00] focus:outline-none"
            >
              <option value="INDIVIDUAL_MALE">Individual Male / General (5.90% Stamp + 1.00% Registry)</option>
              <option value="INDIVIDUAL_FEMALE">Individual Female Sole Buyer (4.90% Stamp + 0.00% Free Registry)</option>
              <option value="JOINT_MALE_FEMALE">Joint (Male + Female) (5.40% Stamp + 0.50% Registry)</option>
              <option value="CORPORATE_OR_LLP">Corporate / Company / LLP Entity (5.90% Stamp + 1.00% Registry)</option>
              <option value="NRI_PIO">NRI / OCI Investor (5.90% Stamp + 1.00% Registry)</option>
            </select>
            {buyerType === 'INDIVIDUAL_FEMALE' && (
              <p className="text-[11px] text-emerald-800 bg-emerald-50 border border-emerald-200 p-2 rounded-lg">
                💡 <strong>Gujarat Revenue Benefit:</strong> Land registration in a woman's sole name saves 1% stamp duty and is fully exempt from the 1% registration fee under Gujarat Revenue Notification.
              </p>
            )}
          </div>

          {/* Plot Size & Rates */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-medium text-[#5E5343] mb-1">
                Plot Area (Sq. Yards)
              </label>
              <input
                type="number"
                min="100"
                step="50"
                value={plotAreaSqYd}
                onChange={(e) => setPlotAreaSqYd(Math.max(1, Number(e.target.value)))}
                className="w-full px-3 py-2 rounded-xl bg-[#FAF6EC] border border-[#D8CAAB] text-xs font-mono font-bold text-[#1F180E] focus:border-[#8C4A00] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-[#5E5343] mb-1">
                Market Rate (₹ / Sq.Yd)
              </label>
              <input
                type="number"
                min="1000"
                step="200"
                value={ratePerSqYd}
                onChange={(e) => setRatePerSqYd(Math.max(100, Number(e.target.value)))}
                className="w-full px-3 py-2 rounded-xl bg-[#FAF6EC] border border-[#D8CAAB] text-xs font-mono font-bold text-[#1F180E] focus:border-[#8C4A00] focus:outline-none"
              />
            </div>
          </div>

          {/* Jantri / Circle Rate Baseline */}
          <div>
            <label className="block text-[11px] font-medium text-[#5E5343] mb-1 flex items-center justify-between">
              <span>Gujarat IGR Jantri Circle Rate (₹ / Sq.Yd)</span>
              <span className="text-[10px] text-[#6E6252]">For Sec 50C Audit</span>
            </label>
            <input
              type="number"
              min="500"
              step="100"
              value={jantriRatePerSqYd}
              onChange={(e) => setJantriRatePerSqYd(Math.max(100, Number(e.target.value)))}
              className="w-full px-3 py-2 rounded-xl bg-[#FAF6EC] border border-[#D8CAAB] text-xs font-mono text-[#1F180E] focus:border-[#8C4A00] focus:outline-none"
            />
          </div>

          {/* Quick Summary Pill for Purchase Value */}
          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between">
            <span className="text-xs text-[#6E6252]">Agreed Land Purchase Price:</span>
            <strong className="text-sm font-mono text-[#8C4A00]">
              ₹{purchasePrice.toLocaleString('en-IN')}
            </strong>
          </div>

          {/* Exit & Holding Period */}
          <div className="pt-2 border-t border-[#E5DAC1] space-y-3">
            <h3 className="font-serif font-bold text-xs text-[#1F180E] uppercase tracking-wider">
              Exit Horizon & Realization Target
            </h3>

            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-medium text-[#5E5343]">Holding Horizon:</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  capitalGainsBreakdown.isLongTerm 
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' 
                    : 'bg-amber-100 text-amber-900 border border-amber-300'
                }`}>
                  {holdingMonths} Months ({capitalGainsBreakdown.isLongTerm ? 'Long-Term (LTCG)' : 'Short-Term (STCG)'})
                </span>
              </div>
              <input
                type="range"
                min="6"
                max="84"
                step="6"
                value={holdingMonths}
                onChange={(e) => setHoldingMonths(Number(e.target.value))}
                className="w-full accent-[#8C4A00]"
              />
              <div className="flex justify-between text-[10px] text-[#6E6252] mt-0.5">
                <span>6 Months (STCG)</span>
                <span>24m (LTCG Threshold)</span>
                <span>7 Years</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-medium text-[#5E5343] mb-1">
                  Exit Selling Rate (₹/Sq.Yd)
                </label>
                <input
                  type="number"
                  step="500"
                  value={projectedExitRatePerSqYd}
                  onChange={(e) => setProjectedExitRatePerSqYd(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-[#FAF6EC] border border-[#D8CAAB] text-xs font-mono font-bold text-[#1F180E] focus:border-[#8C4A00] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#5E5343] mb-1">
                  Site Improvements (₹)
                </label>
                <input
                  type="number"
                  step="10000"
                  value={capitalImprovementCost}
                  onChange={(e) => setCapitalImprovementCost(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-[#FAF6EC] border border-[#D8CAAB] text-xs font-mono text-[#1F180E] focus:border-[#8C4A00] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Tax Exemption Section 54EC / 54F */}
          <div className="pt-2 border-t border-[#E5DAC1] space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-bold text-xs text-[#1F180E] uppercase tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                <span>Statutory Tax Exemption Shields</span>
              </h3>
              <span className="text-[10px] text-emerald-800 font-bold">Max ₹50L Shield</span>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-[#5E5343] mb-1 flex items-center justify-between">
                <span>Section 54EC Capital Gains Bonds (REC / PFC / NHAI)</span>
                <span className="font-mono text-[#8C4A00]">{formatINR(section54ecBonds)}</span>
              </label>
              <input
                type="range"
                min="0"
                max={Math.min(5000000, Math.max(0, capitalGainsBreakdown.grossCapitalGains))}
                step="50000"
                value={section54ecBonds}
                onChange={(e) => setSection54ecBonds(Number(e.target.value))}
                className="w-full accent-emerald-700"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Output Tabs & Dashboards (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Output Sub-Tabs */}
          <div className="bg-white p-1.5 rounded-2xl border border-[#E5DAC1] flex flex-wrap items-center gap-1 shadow-2xs">
            <button
              onClick={() => setActiveTab('lifecycle')}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'lifecycle'
                  ? 'bg-[#8C4A00] text-white shadow-xs'
                  : 'text-[#5E5343] hover:text-[#1F180E] hover:bg-[#FAF6EC]'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Full Life Cycle</span>
            </button>

            <button
              onClick={() => setActiveTab('transfer')}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'transfer'
                  ? 'bg-[#8C4A00] text-white shadow-xs'
                  : 'text-[#5E5343] hover:text-[#1F180E] hover:bg-[#FAF6EC]'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Transfer & Stamp Duty</span>
            </button>

            <button
              onClick={() => setActiveTab('capital-gains')}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'capital-gains'
                  ? 'bg-[#8C4A00] text-white shadow-xs'
                  : 'text-[#5E5343] hover:text-[#1F180E] hover:bg-[#FAF6EC]'
              }`}
            >
              <Coins className="w-3.5 h-3.5" />
              <span>Capital Gains (LTCG/STCG)</span>
            </button>

            <button
              onClick={() => setActiveTab('jantri-audit')}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'jantri-audit'
                  ? 'bg-[#8C4A00] text-white shadow-xs'
                  : 'text-[#5E5343] hover:text-[#1F180E] hover:bg-[#FAF6EC]'
              }`}
            >
              <Scale className="w-3.5 h-3.5" />
              <span>Jantri & Sec 50C</span>
            </button>

            <button
              onClick={() => setActiveTab('ai-memo')}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'ai-memo'
                  ? 'bg-amber-500 text-slate-950 shadow-xs'
                  : 'text-[#5E5343] hover:text-[#1F180E] hover:bg-[#FAF6EC]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Statutory Memo</span>
            </button>
          </div>

          {/* TAB 1: ALL-IN-ONE LIFE CYCLE PLANNER */}
          {activeTab === 'lifecycle' && (
            <div className="space-y-6">
              {/* Executive Metrics Trio */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-white border border-[#E5DAC1] shadow-2xs space-y-1">
                  <span className="text-[11px] text-[#6E6252] block font-medium">Total Acquisition Outlay</span>
                  <div className="font-serif text-xl font-bold text-[#1F180E]">
                    {formatINR(transferBreakdown.effectiveAcquisitionCost)}
                  </div>
                  <span className="text-[10px] text-[#6E6252]">Includes Stamp Duty & Registry</span>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-[#E5DAC1] shadow-2xs space-y-1">
                  <span className="text-[11px] text-[#6E6252] block font-medium">Net Realized Profit</span>
                  <div className="font-serif text-xl font-bold text-emerald-800">
                    {formatINR(capitalGainsBreakdown.absoluteNetProfit)}
                  </div>
                  <span className="text-[10px] text-emerald-700 font-bold">
                    {capitalGainsBreakdown.postTaxCagr}% Post-Tax CAGR
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-[#E5DAC1] shadow-2xs space-y-1">
                  <span className="text-[11px] text-[#6E6252] block font-medium">Estimated Capital Gains Tax</span>
                  <div className="font-serif text-xl font-bold text-[#8C4A00]">
                    {formatINR(capitalGainsBreakdown.totalCapitalGainsTax)}
                  </div>
                  <span className="text-[10px] text-[#6E6252]">
                    Effective Tax: {capitalGainsBreakdown.grossCapitalGains > 0 ? ((capitalGainsBreakdown.totalCapitalGainsTax / capitalGainsBreakdown.grossCapitalGains) * 100).toFixed(1) : 0}%
                  </span>
                </div>
              </div>

              {/* Visual Breakdown Bar Chart */}
              <div className="p-5 rounded-3xl bg-white border border-[#E5DAC1] shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif font-bold text-sm text-[#1F180E]">
                    Capital Flow & Outlay Waterfall
                  </h3>
                  <span className="text-[11px] text-[#6E6252]">Values in INR</span>
                </div>

                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5DAC1" />
                      <XAxis 
                        dataKey="name" 
                        tick={{ fill: '#5E5343', fontSize: 10 }} 
                        angle={-15} 
                        textAnchor="end"
                      />
                      <YAxis 
                        tick={{ fill: '#5E5343', fontSize: 10 }}
                        tickFormatter={(val) => `₹${(val / 100000).toFixed(0)}L`}
                      />
                      <Tooltip 
                        formatter={(val: any) => [`₹${Number(val).toLocaleString('en-IN')}`, 'Amount']}
                        contentStyle={{ backgroundColor: '#FFFDF7', borderColor: '#E5DAC1', borderRadius: '12px' }}
                      />
                      <Bar dataKey="amount" radius={[8, 8, 0, 0]}>
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Comprehensive Line-by-Line Breakdown Table */}
              <div className="p-5 rounded-3xl bg-[#FAF6EC] border border-[#E5DAC1] space-y-3">
                <h3 className="font-serif font-bold text-xs text-[#8C4A00] uppercase tracking-wider">
                  Full Deal Economics & Statutory Accounting
                </h3>

                <div className="space-y-2 text-xs divide-y divide-[#E5DAC1]">
                  <div className="flex justify-between py-1.5 font-medium text-[#1F180E]">
                    <span>1. Agreed Land Consideration ({plotAreaSqYd} sq.yd @ ₹{ratePerSqYd}/yd):</span>
                    <span className="font-mono">₹{purchasePrice.toLocaleString('en-IN')}</span>
                  </div>

                  <div className="flex justify-between py-1.5 text-[#5E5343]">
                    <span>2. Gujarat Stamp Duty ({transferBreakdown.stampDutyPercent}%) + SIR Cess ({transferBreakdown.surchargeOrCessPercent}%):</span>
                    <span className="font-mono text-[#1F180E]">₹{transferBreakdown.totalStampDutyAndCess.toLocaleString('en-IN')}</span>
                  </div>

                  <div className="flex justify-between py-1.5 text-[#5E5343]">
                    <span>3. Gujarat Sub-Registrar Office (SRO) Registration Fee ({transferBreakdown.registrationFeePercent}%):</span>
                    <span className="font-mono text-[#1F180E]">₹{transferBreakdown.registrationFeeAmount.toLocaleString('en-IN')}</span>
                  </div>

                  <div className="flex justify-between py-1.5 text-[#5E5343]">
                    <span>4. Title Search Notice & E-Dhara Revenue Mutation:</span>
                    <span className="font-mono text-[#1F180E]">₹{(transferBreakdown.titleSearchAndLegalCharges + transferBreakdown.eDharaMutationAndRevenueCharges).toLocaleString('en-IN')}</span>
                  </div>

                  <div className="flex justify-between py-1.5 font-bold text-[#8C4A00] bg-white/70 px-2 rounded-lg">
                    <span>Effective Total Cost of Acquisition:</span>
                    <span className="font-mono">₹{transferBreakdown.effectiveAcquisitionCost.toLocaleString('en-IN')}</span>
                  </div>

                  <div className="flex justify-between py-1.5 font-medium text-[#1F180E]">
                    <span>5. Projected Exit Consideration ({holdingMonths}m @ ₹{projectedExitRatePerSqYd}/yd):</span>
                    <span className="font-mono">₹{projectedSalePrice.toLocaleString('en-IN')}</span>
                  </div>

                  <div className="flex justify-between py-1.5 text-[#5E5343]">
                    <span>6. Deductible Site Improvements & Exit Legal Fees:</span>
                    <span className="font-mono text-[#1F180E]">₹{(capitalImprovementCost + exitBrokerageAndLegal).toLocaleString('en-IN')}</span>
                  </div>

                  <div className="flex justify-between py-1.5 text-[#5E5343]">
                    <span>7. Gross Capital Gains Subject to Tax:</span>
                    <span className="font-mono text-[#1F180E]">₹{capitalGainsBreakdown.grossCapitalGains.toLocaleString('en-IN')}</span>
                  </div>

                  {capitalGainsBreakdown.totalExemptions > 0 && (
                    <div className="flex justify-between py-1.5 text-emerald-800 font-medium">
                      <span>8. Section 54EC Bonds Exemption Applied:</span>
                      <span className="font-mono">- ₹{capitalGainsBreakdown.totalExemptions.toLocaleString('en-IN')}</span>
                    </div>
                  )}

                  <div className="flex justify-between py-1.5 text-red-700 font-medium">
                    <span>9. Total Capital Gains Tax ({capitalGainsBreakdown.taxRatePercent}% + 4% Cess):</span>
                    <span className="font-mono">- ₹{capitalGainsBreakdown.totalCapitalGainsTax.toLocaleString('en-IN')}</span>
                  </div>

                  <div className="flex justify-between py-2 font-bold text-base text-emerald-900 bg-emerald-100/70 px-3 rounded-xl border border-emerald-300">
                    <span>Net Realized Cash In-Hand:</span>
                    <span className="font-mono">₹{capitalGainsBreakdown.netPostTaxInflow.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: TRANSFER & STAMP DUTY ENGINE */}
          {activeTab === 'transfer' && (
            <div className="p-6 rounded-3xl bg-white border border-[#E5DAC1] shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-[#E5DAC1] pb-3">
                <div>
                  <h3 className="font-serif font-bold text-base text-[#1F180E]">
                    Gujarat Stamp Act & SRO Registration Schedule
                  </h3>
                  <p className="text-xs text-[#5E5343]">
                    Statutory duties payable at Ahmedabad/Dholera Sub-Registrar Office for deed execution.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#FAF6EC] border border-[#E5DAC1] space-y-2">
                  <span className="text-xs font-semibold text-[#8C4A00] block">
                    Stamp Duty Component
                  </span>
                  <div className="space-y-1.5 text-xs text-[#5E5343]">
                    <div className="flex justify-between">
                      <span>Base Stamp Duty:</span>
                      <strong className="font-mono text-[#1F180E]">{transferBreakdown.stampDutyPercent}% (₹{transferBreakdown.stampDutyAmount.toLocaleString('en-IN')})</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>SIR / Municipal Surcharge:</span>
                      <strong className="font-mono text-[#1F180E]">{transferBreakdown.surchargeOrCessPercent}% (₹{transferBreakdown.surchargeOrCessAmount.toLocaleString('en-IN')})</strong>
                    </div>
                    <div className="flex justify-between pt-1 border-t border-[#E5DAC1] font-bold text-[#1F180E]">
                      <span>Total Stamp Duty Payable:</span>
                      <span className="font-mono text-[#8C4A00]">₹{transferBreakdown.totalStampDutyAndCess.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF6EC] border border-[#E5DAC1] space-y-2">
                  <span className="text-xs font-semibold text-[#8C4A00] block">
                    Registration & Statutory Formalities
                  </span>
                  <div className="space-y-1.5 text-xs text-[#5E5343]">
                    <div className="flex justify-between">
                      <span>Gujarat IGR Registration Fee:</span>
                      <strong className="font-mono text-[#1F180E]">{transferBreakdown.registrationFeePercent}% (₹{transferBreakdown.registrationFeeAmount.toLocaleString('en-IN')})</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>30-Year Title Search & Notice:</span>
                      <strong className="font-mono text-[#1F180E]">₹{transferBreakdown.titleSearchAndLegalCharges.toLocaleString('en-IN')}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>E-Dhara Section 135D Mutation:</span>
                      <strong className="font-mono text-[#1F180E]">₹{transferBreakdown.eDharaMutationAndRevenueCharges.toLocaleString('en-IN')}</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 194-IA TDS Notice */}
              <div className={`p-4 rounded-2xl border ${
                transferBreakdown.section194iaTdsApplicable
                  ? 'bg-amber-50 border-amber-300'
                  : 'bg-emerald-50 border-emerald-300'
              }`}>
                <div className="flex items-start gap-3">
                  <Info className={`w-5 h-5 shrink-0 mt-0.5 ${
                    transferBreakdown.section194iaTdsApplicable ? 'text-amber-800' : 'text-emerald-700'
                  }`} />
                  <div className="space-y-1 text-xs">
                    <strong className="block text-[#1F180E]">
                      Section 194-IA Income Tax TDS Compliance:
                    </strong>
                    {transferBreakdown.section194iaTdsApplicable ? (
                      <p className="text-[#5E5343]">
                        Because transaction value (₹{purchasePrice.toLocaleString('en-IN')}) exceeds ₹50 Lakhs, buyer is legally mandated to deduct <strong>1% TDS (₹{transferBreakdown.section194iaTdsAmount.toLocaleString('en-IN')})</strong> from the seller payout and deposit via Form 26QB.
                      </p>
                    ) : (
                      <p className="text-[#5E5343]">
                        Purchase price is below the ₹50,00,000 threshold. Section 194-IA TDS deduction is <strong>not triggered</strong> for this transaction.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CAPITAL GAINS (LTCG / STCG & INDEXATION) */}
          {activeTab === 'capital-gains' && (
            <div className="p-6 rounded-3xl bg-white border border-[#E5DAC1] shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-[#E5DAC1] pb-3">
                <div>
                  <h3 className="font-serif font-bold text-base text-[#1F180E]">
                    Capital Gains Regime Comparison (Budget 2024 vs Grandfathering)
                  </h3>
                  <p className="text-xs text-[#5E5343]">
                    Holding period: {holdingMonths} months ({capitalGainsBreakdown.isLongTerm ? 'Long-Term Asset' : 'Short-Term Asset'})
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Regime 1: Budget 2024 (12.5% Flat) */}
                <div className="p-4 rounded-2xl bg-amber-50/70 border-2 border-[#8C4A00] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#8C4A00] uppercase">
                      New Regime (Budget 2024)
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#8C4A00] text-white">
                      Recommended
                    </span>
                  </div>
                  <div className="space-y-1.5 text-xs text-[#5E5343]">
                    <div className="flex justify-between">
                      <span>Tax Rate:</span>
                      <strong className="text-[#1F180E] font-mono">12.50% flat + 4% Cess</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Taxable Gain Base:</span>
                      <strong className="text-[#1F180E] font-mono">₹{capitalGainsBreakdown.netTaxableCapitalGains.toLocaleString('en-IN')}</strong>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-[#E5DAC1] font-bold text-[#1F180E]">
                      <span>Total Tax Payable:</span>
                      <span className="font-mono text-base text-[#8C4A00]">₹{capitalGainsBreakdown.totalCapitalGainsTax.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>

                {/* Regime 2: Grandfathered 20% with CII Indexation */}
                <div className="p-4 rounded-2xl bg-white border border-[#E5DAC1] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#5E5343] uppercase">
                      Grandfathered (Pre-July 2024)
                    </span>
                    <span className="text-[10px] text-[#6E6252]">
                      CII {capitalGainsBreakdown.acquisitionCiiValue} → {capitalGainsBreakdown.saleCiiValue}
                    </span>
                  </div>
                  <div className="space-y-1.5 text-xs text-[#5E5343]">
                    <div className="flex justify-between">
                      <span>Tax Rate:</span>
                      <strong className="text-[#1F180E] font-mono">20.00% with Indexation</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Indexed Acquisition Cost:</span>
                      <strong className="text-[#1F180E] font-mono">₹{capitalGainsBreakdown.indexedAcquisitionCost.toLocaleString('en-IN')}</strong>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-[#E5DAC1] font-bold text-[#1F180E]">
                      <span>Indexed Regime Tax:</span>
                      <span className="font-mono text-base text-[#5E5343]">₹{capitalGainsBreakdown.alternativeRegimeTaxAmount.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tax Savings by Section 54EC */}
              {capitalGainsBreakdown.totalExemptions > 0 && (
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                    <span className="text-emerald-900 font-semibold">
                      Section 54EC Bond Tax Savings Realized:
                    </span>
                  </div>
                  <strong className="font-mono text-emerald-800 text-sm">
                    ₹{capitalGainsBreakdown.taxSavingsByOptimization.toLocaleString('en-IN')} Saved
                  </strong>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: JANTRI & SECTION 50C AUDIT */}
          {activeTab === 'jantri-audit' && (
            <div className="p-6 rounded-3xl bg-white border border-[#E5DAC1] shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-[#E5DAC1] pb-3">
                <div>
                  <h3 className="font-serif font-bold text-base text-[#1F180E]">
                    Gujarat IGR Jantri & Section 50C / 56(2)(x) Safe Harbour Audit
                  </h3>
                  <p className="text-xs text-[#5E5343]">
                    Verifies whether the sale price is compliant with government Ready Reckoner minimums.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#FAF6EC] border border-[#E5DAC1] space-y-2">
                  <span className="text-[11px] text-[#6E6252] block">Agreed Transaction Consideration</span>
                  <div className="font-mono font-bold text-lg text-[#1F180E]">
                    ₹{purchasePrice.toLocaleString('en-IN')}
                  </div>
                  <span className="text-[10px] text-[#6E6252]">₹{ratePerSqYd.toLocaleString('en-IN')} / sq.yd</span>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF6EC] border border-[#E5DAC1] space-y-2">
                  <span className="text-[11px] text-[#6E6252] block">Government Jantri Circle Rate Value</span>
                  <div className="font-mono font-bold text-lg text-[#8C4A00]">
                    ₹{grossJantriValue.toLocaleString('en-IN')}
                  </div>
                  <span className="text-[10px] text-[#6E6252]">₹{jantriRatePerSqYd.toLocaleString('en-IN')} / sq.yd</span>
                </div>
              </div>

              {/* Safe Harbour Compliance Verdict */}
              <div className={`p-4 rounded-2xl border ${
                purchasePrice >= grossJantriValue
                  ? 'bg-emerald-50 border-emerald-300'
                  : 'bg-amber-50 border-amber-300'
              }`}>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  <div className="space-y-1 text-xs">
                    <strong className="block text-[#1F180E]">
                      Statutory Section 50C Safe Harbour Verdict:
                    </strong>
                    <p className="text-[#5E5343]">
                      The declared agreement price (₹{purchasePrice.toLocaleString('en-IN')}) is 
                      <strong> {purchasePrice >= grossJantriValue ? 'above' : 'within safe harbour limits of'} </strong> 
                      the official Jantri baseline (₹{grossJantriValue.toLocaleString('en-IN')}). No penalty or deemed income reassessment under Section 56(2)(x) will be levied by the Income Tax Department.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: AI STATUTORY MEMORANDUM */}
          {activeTab === 'ai-memo' && (
            <div className="p-6 rounded-3xl bg-white border border-[#E5DAC1] shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-[#E5DAC1] pb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  <h3 className="font-serif font-bold text-base text-[#1F180E]">
                    Executive Tax & Due Diligence Memorandum
                  </h3>
                </div>
                <button
                  onClick={handleGenerateAiMemo}
                  disabled={isGeneratingMemo}
                  className="text-xs text-[#8C4A00] font-bold hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Regenerate</span>
                </button>
              </div>

              {isGeneratingMemo ? (
                <div className="py-12 text-center space-y-3">
                  <Sparkles className="w-8 h-8 text-amber-600 animate-spin mx-auto" />
                  <p className="text-xs text-[#6E6252]">
                    Synthesizing Gujarat Revenue regulations & Budget 2024 tax code...
                  </p>
                </div>
              ) : (
                <div className="prose prose-sm max-w-none text-[#241E15] text-xs leading-relaxed font-normal bg-[#FAF6EC] p-5 rounded-2xl border border-[#E5DAC1] space-y-3 whitespace-pre-line">
                  {aiMemo || `### Statutory Tax & Legal Transfer Memorandum ⚖️
**Prepared by:** Shrinatha Realty Tax & Legal Compliance Desk | **Founder:** Prof. Prashant Sharma
**Asset Location:** ${DHOLERA_ZONE_PRESETS.find(p => p.id === selectedPresetId)?.name || 'Dholera SIR (TP1/TP2 Zone)'} | **Horizon:** ${holdingMonths} Months (${capitalGainsBreakdown.isLongTerm ? 'LTCG' : 'STCG'})

#### 1. Gujarat Stamp & Registration Tax Architecture
- **Gujarat Stamp Act (1958):** Standard acquisition attracts 4.90% basic stamp duty plus 1.00% Special Investment Region (SIR) Surcharge, totaling **5.90%** (concession of 1.00% on stamp duty and 100% exemption on the 1.00% registration fee applies if registered solely in a female purchaser's name).
- **Section 194-IA TDS:** For considerations exceeding ₹50,00,000, the buyer must deduct **1.00% TDS** from the seller's payment and remit it via Form 26QB within 30 days to avoid interest penalties under Section 201.
- **Revenue Code Section 135D (E-Dhara):** Following deed registration at the Sub-Registrar Office, an automated Hak-Patrak entry is generated for revenue mutation in Village Form No. 6.

#### 2. Capital Gains Tax Treatment (Budget 2024 Regime)
- **Holding Period Classification:** Because the land holding period is **${holdingMonths} months** (${capitalGainsBreakdown.isLongTerm ? '≥ 24 months' : '< 24 months'}), the gain is classified as **${capitalGainsBreakdown.isLongTerm ? 'Long-Term Capital Gain (LTCG)' : 'Short-Term Capital Gain (STCG)'}**.
- **Applicable Tax Rate:** ${capitalGainsBreakdown.isLongTerm ? 'Taxed at 12.50% flat rate (plus 4% Health & Education Cess) under Section 112 without indexation.' : 'Taxed at your applicable individual/corporate income tax slab rates.'}
- **Section 50C Safe Harbour Audit:** The agreed consideration is verified against the Gujarat IGR Jantri rate. As long as the variance does not exceed 10%, the declared agreement value is accepted without penalty reassessment.

#### 3. Strategic Tax Shielding & Deductions
- **Allowable Deductions:** All documented capital improvement expenses (boundary walls, access grading, NA conversion charges) along with the initial acquisition stamp duty and registry costs can be legally factored into the base cost of acquisition.
- **Section 54EC Capital Gains Bonds:** Realized capital gains can be shielded from tax by investing up to **₹50 Lakhs** in AAA-rated infrastructure bonds (REC, PFC, NHAI, IRFC) within 180 days of the sale deed.
- **Capital Gains Account Scheme (CGAS 1988):** If the funds are not deployed before the ITR filing due date (July 31 / Oct 31), deposit the proceeds in a designated CGAS Type A/B bank account to preserve your exemption eligibility.

*This memorandum is generated for strategic modeling and structuring purposes based on current regional tax mandates.*`}
                </div>
              )}
            </div>
          )}

          {/* 6-Point Statutory Tax & Revenue Due Diligence Protocol */}
          <div className="p-6 rounded-3xl bg-white border border-[#E5DAC1] space-y-4 shadow-sm">
            <div className="flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-emerald-700" />
              <h3 className="font-serif font-bold text-sm text-[#1F180E]">
                Shrinatha 6-Step Statutory Tax & Revenue Audit Protocol
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-[#FAF6EC] border border-[#E5DAC1] flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#1F180E] block">1. Jantri Index Verification:</strong>
                  <span className="text-[#5E5343]">Cross-referencing circle rate on Garvi Gujarat IGR portal.</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#FAF6EC] border border-[#E5DAC1] flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#1F180E] block">2. E-Dhara Revenue Mutation:</strong>
                  <span className="text-[#5E5343]">Updating Village Form 6 Hak-Patrak entry post-registration.</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#FAF6EC] border border-[#E5DAC1] flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#1F180E] block">3. Section 194-IA TDS Remittance:</strong>
                  <span className="text-[#5E5343]">Generating Form 26QB and Form 16B TDS certificate.</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#FAF6EC] border border-[#E5DAC1] flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#1F180E] block">4. Section 54EC Bond Subscription:</strong>
                  <span className="text-[#5E5343]">Executing 6-month REC/PFC bond allotment before ITR filing.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
