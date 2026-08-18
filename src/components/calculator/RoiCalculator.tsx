import React, { useState, useMemo, useEffect } from 'react';
import { 
  TrendingUp, 
  Coins, 
  Calendar, 
  Percent, 
  Building2, 
  ShieldCheck, 
  Sparkles, 
  Info, 
  ArrowRight, 
  CheckCircle2, 
  Layers, 
  HelpCircle, 
  Calculator, 
  RotateCcw, 
  Download, 
  Share2, 
  PhoneCall, 
  MessageSquare,
  DollarSign,
  PieChart as PieIcon,
  BarChart3,
  Zap,
  Flame,
  ArrowUpRight
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  CartesianGrid,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { VolatilityAlertItem, INITIAL_VOLATILITY_ALERTS } from '../dholera/MarketVolatilityAlerts';
import { DholeraTaxEstimator } from './DholeraTaxEstimator';
import { Scale } from 'lucide-react';

export const RoiCalculator: React.FC = () => {
  const { properties, setSelectedProperty, setIsSiteVisitModalOpen, showToast } = useApp();

  // Top Calculator Mode Switcher
  const [activeCalculatorTab, setActiveCalculatorTab] = useState<'roi' | 'tax'>('roi');

  // Basic Inputs
  const [purchasePrice, setPurchasePrice] = useState<number>(7500000); // 75 Lakhs default
  const [durationYears, setDurationYears] = useState<number>(10);
  const [annualAppreciationRate, setAnnualAppreciationRate] = useState<number>(11.5); // 11.5%

  // Rental Income Inputs
  const [includeRental, setIncludeRental] = useState<boolean>(true);
  const [rentalYieldRate, setRentalYieldRate] = useState<number>(3.5); // 3.5%
  const [rentalEscalationRate, setRentalEscalationRate] = useState<number>(5.0); // 5% yearly rent hike

  // Upfront & Tax Costs
  const [stampDutyRate, setStampDutyRate] = useState<number>(7.5); // 7.5%
  const [maintenanceAnnualRate, setMaintenanceAnnualRate] = useState<number>(0.5); // 0.5% property maintenance

  // Financing Mode
  const [isFinanced, setIsFinanced] = useState<boolean>(false);
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20);
  const [loanInterestRate, setLoanInterestRate] = useState<number>(8.6);
  const [loanTenureYears, setLoanTenureYears] = useState<number>(15);

  // Active View Tab inside Calculator
  const [chartType, setChartType] = useState<'area' | 'breakdown'>('area');
  const [selectedPreset, setSelectedPreset] = useState<string>('growth');

  // Format INR Currency nicely
  const formatINR = (val: number): string => {
    if (val >= 10000000) {
      return `₹${(val / 10000000).toFixed(2)} Cr`;
    } else if (val >= 100000) {
      return `₹${(val / 100000).toFixed(2)} Lakh`;
    } else {
      return `₹${Math.round(val).toLocaleString('en-IN')}`;
    }
  };

  // Quick Preset Handlers
  const handleApplyPreset = (presetKey: string) => {
    setSelectedPreset(presetKey);
    if (presetKey === 'conservative') {
      setAnnualAppreciationRate(7.5);
      setRentalYieldRate(3.0);
    } else if (presetKey === 'growth') {
      setAnnualAppreciationRate(11.5);
      setRentalYieldRate(3.5);
    } else if (presetKey === 'dholera') {
      setAnnualAppreciationRate(16.5);
      setRentalYieldRate(0.0); // Greenfield land usually zero rental initial
      setIncludeRental(false);
    } else if (presetKey === 'commercial') {
      setAnnualAppreciationRate(9.0);
      setRentalYieldRate(7.2);
      setIncludeRental(true);
    }
  };

  // Loan EMI Calculation
  const loanDetails = useMemo(() => {
    if (!isFinanced) {
      const upfrontCost = purchasePrice * (1 + stampDutyRate / 100);
      return {
        loanAmount: 0,
        monthlyEmi: 0,
        totalInterestPaid: 0,
        initialDownPayment: upfrontCost,
        totalCashOutflow: upfrontCost
      };
    }

    const downPaymentAmount = purchasePrice * (downPaymentPercent / 100);
    const stampDutyAmount = purchasePrice * (stampDutyRate / 100);
    const initialDownPayment = downPaymentAmount + stampDutyAmount;
    const loanAmount = purchasePrice - downPaymentAmount;

    const monthlyRate = (loanInterestRate / 100) / 12;
    const totalMonths = Math.min(loanTenureYears, 30) * 12;

    const emi = loanAmount * monthlyRate * (Math.pow(1 + monthlyRate, totalMonths)) / (Math.pow(1 + monthlyRate, totalMonths) - 1);
    const totalPayment = emi * totalMonths;
    const totalInterest = totalPayment - loanAmount;

    return {
      loanAmount,
      monthlyEmi: isNaN(emi) ? 0 : Math.round(emi),
      totalInterestPaid: isNaN(totalInterest) ? 0 : Math.round(totalInterest),
      initialDownPayment: Math.round(initialDownPayment),
      totalCashOutflow: Math.round(initialDownPayment + totalInterest + loanAmount)
    };
  }, [purchasePrice, isFinanced, downPaymentPercent, loanInterestRate, loanTenureYears, stampDutyRate]);

  // Year-by-Year Projections Data for Recharts
  const projectionData = useMemo(() => {
    const data = [];
    let currentAssetValue = purchasePrice;
    let initialTotalInvested = isFinanced 
      ? loanDetails.initialDownPayment 
      : purchasePrice * (1 + stampDutyRate / 100);

    let cumulativeRental = 0;
    let currentAnnualRent = includeRental ? purchasePrice * (rentalYieldRate / 100) : 0;
    let cumulativeEmiPaid = 0;
    let remainingLoanPrincipal = isFinanced ? loanDetails.loanAmount : 0;

    const monthlyInterestRate = (loanInterestRate / 100) / 12;

    // Year 0
    data.push({
      year: 0,
      label: 'Year 0',
      assetValue: Math.round(purchasePrice),
      totalInvested: Math.round(initialTotalInvested),
      cumulativeRental: 0,
      netWorth: Math.round(purchasePrice - (isFinanced ? loanDetails.loanAmount : 0)),
      netProfit: 0,
      growthGain: 0,
    });

    for (let yr = 1; yr <= durationYears; yr++) {
      // Appreciation
      currentAssetValue = currentAssetValue * (1 + annualAppreciationRate / 100);

      // Rental
      if (includeRental) {
        cumulativeRental += currentAnnualRent;
        currentAnnualRent = currentAnnualRent * (1 + rentalEscalationRate / 100);
      }

      // Loan amortisation for the year
      if (isFinanced && remainingLoanPrincipal > 0) {
        for (let m = 0; m < 12; m++) {
          if (remainingLoanPrincipal <= 0) break;
          const interestPortion = remainingLoanPrincipal * monthlyInterestRate;
          const principalPortion = Math.min(loanDetails.monthlyEmi - interestPortion, remainingLoanPrincipal);
          remainingLoanPrincipal = Math.max(0, remainingLoanPrincipal - principalPortion);
          cumulativeEmiPaid += loanDetails.monthlyEmi;
        }
      }

      const totalOutflowToDate = isFinanced 
        ? loanDetails.initialDownPayment + cumulativeEmiPaid 
        : initialTotalInvested;

      const equityInProperty = currentAssetValue - remainingLoanPrincipal;
      const netTotalWealth = equityInProperty + cumulativeRental;
      const netGain = netTotalWealth - totalOutflowToDate;
      const pureGrowth = currentAssetValue - purchasePrice;

      data.push({
        year: yr,
        label: `Yr ${yr}`,
        assetValue: Math.round(currentAssetValue),
        totalInvested: Math.round(totalOutflowToDate),
        cumulativeRental: Math.round(cumulativeRental),
        netWorth: Math.round(netTotalWealth),
        netProfit: Math.round(netGain),
        growthGain: Math.round(pureGrowth),
        remainingLoan: Math.round(remainingLoanPrincipal)
      });
    }

    return data;
  }, [
    purchasePrice, 
    durationYears, 
    annualAppreciationRate, 
    includeRental, 
    rentalYieldRate, 
    rentalEscalationRate, 
    stampDutyRate, 
    isFinanced, 
    loanDetails,
    loanInterestRate
  ]);

  // Final Summary Metrics
  const finalYear = projectionData[projectionData.length - 1];
  const finalAssetValue = finalYear?.assetValue || purchasePrice;
  const finalNetProfit = finalYear?.netProfit || 0;
  const finalTotalInvested = finalYear?.totalInvested || purchasePrice;
  const finalCumulativeRental = finalYear?.cumulativeRental || 0;
  const finalRoiPercent = finalTotalInvested > 0 
    ? ((finalNetProfit / finalTotalInvested) * 100).toFixed(1) 
    : '0.0';
  const wealthMultiplier = finalTotalInvested > 0 
    ? ((finalYear.netWorth / finalTotalInvested)).toFixed(2) 
    : '1.00';

  // Breakdown Data for Bar Chart
  const breakdownData = [
    {
      name: 'Initial Investment',
      amount: Math.round(isFinanced ? loanDetails.initialDownPayment : purchasePrice * (1 + stampDutyRate / 100)),
      color: '#3B82F6', // Blue
    },
    {
      name: 'Capital Appreciation',
      amount: Math.max(0, Math.round(finalAssetValue - purchasePrice)),
      color: '#10B981', // Emerald
    },
    ...(includeRental && finalCumulativeRental > 0 ? [{
      name: 'Cumulative Rent Yield',
      amount: Math.round(finalCumulativeRental),
      color: '#F59E0B', // Amber
    }] : []),
    {
      name: 'Total Net Wealth',
      amount: Math.round(finalYear?.netWorth || finalAssetValue),
      color: '#8B5CF6', // Purple
    }
  ];

  // Load an existing verified property into the calculator
  const handleSelectPropertyPreset = (propId: string) => {
    const p = properties.find(item => item.id === propId);
    if (p) {
      setPurchasePrice(p.price);
      if (p.dholeraCategory) {
        handleApplyPreset('dholera');
      } else if (p.type === 'Office' || p.type === 'Commercial') {
        handleApplyPreset('commercial');
      } else {
        handleApplyPreset('growth');
      }
      showToast(`Loaded ${p.title} (${p.priceDisplay}) into ROI Calculator`);
    }
  };

  const handleShareSummary = () => {
    const text = `Shrinatha Realty ROI Projection:\nInitial: ${formatINR(purchasePrice)}\nDuration: ${durationYears} Years\nAppreciation: ${annualAppreciationRate}% p.a.\nProjected Future Value: ${formatINR(finalAssetValue)}\nNet ROI: +${finalRoiPercent}% (${wealthMultiplier}x Multiple)\nConsult: https://shrinatharealty.com`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      showToast('ROI calculation summary copied to clipboard!');
    }
  };

  return (
    <div id="roi-calculator-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 text-[#E4E4E7]">
      {/* Top Universal Calculator Switcher Navigation */}
      <div className="bg-[#111112] border border-[#27272A] p-1.5 rounded-2xl flex flex-wrap items-center justify-between gap-3 shadow-md">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setActiveCalculatorTab('roi')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
              activeCalculatorTab === 'roi'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-[#A1A1AA] hover:text-white hover:bg-[#1C1C1F]'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>Property ROI & Appreciation Simulator</span>
          </button>

          <button
            onClick={() => setActiveCalculatorTab('tax')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
              activeCalculatorTab === 'tax'
                ? 'bg-[#8C4A00] text-white shadow-md'
                : 'text-[#A1A1AA] hover:text-white hover:bg-[#1C1C1F]'
            }`}
          >
            <Scale className="w-4 h-4" />
            <span>Dholera Land Tax & Stamp Duty Estimator</span>
            <span className="px-1.5 py-0.2 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/40 text-[10px] font-extrabold">
              Statutory Tool ⚖️
            </span>
          </button>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-[11px] text-[#71717A] pr-2">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
          <span>Gujarat Stamp Act (1958) & Section 54EC/54F Compliant</span>
        </div>
      </div>

      {activeCalculatorTab === 'tax' ? (
        <DholeraTaxEstimator />
      ) : (
        <>
          {/* Top Header & Context */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#27272A] pb-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/20 border border-blue-500/30 text-blue-400 text-xs font-semibold">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>FINANCIAL INTELLIGENCE ENGINE</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Property Return on Investment (ROI) Calculator
              </h1>
              <p className="text-xs sm:text-sm text-[#71717A] max-w-2xl font-light">
                Grounded mathematical modeling of capital appreciation, compounding rental yields, stamp duty overheads, and long-term wealth accumulation across Central India & Dholera SIR.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                id="roi-reset-btn"
                onClick={() => {
                  setPurchasePrice(7500000);
                  setDurationYears(10);
                  setAnnualAppreciationRate(11.5);
                  setIncludeRental(true);
                  setRentalYieldRate(3.5);
                  setIsFinanced(false);
                  setSelectedPreset('growth');
                  showToast('Calculator parameters reset to standard baseline');
                }}
                className="px-3 py-2 rounded-xl bg-[#111112] hover:bg-[#161618] border border-[#27272A] text-xs font-medium text-[#71717A] hover:text-white transition flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>

              <button
                id="roi-share-btn"
                onClick={handleShareSummary}
                className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition flex items-center gap-1.5 shadow-sm cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share Projection</span>
              </button>
            </div>
          </div>
        </>
      )}

      {activeCalculatorTab === 'roi' && (
        <>
          {/* Preset Strategy Selector */}
      <div className="bg-[#111112] border border-[#27272A] rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-bold text-white uppercase tracking-wider">Select Market Benchmark:</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            id="preset-conservative-btn"
            onClick={() => handleApplyPreset('conservative')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer border ${
              selectedPreset === 'conservative'
                ? 'bg-blue-600 text-white border-blue-400 shadow-md'
                : 'bg-[#161618] text-[#71717A] hover:text-white border-[#27272A]'
            }`}
          >
            Conservative (7.5% p.a.)
          </button>

          <button
            id="preset-growth-btn"
            onClick={() => handleApplyPreset('growth')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer border ${
              selectedPreset === 'growth'
                ? 'bg-amber-500 text-slate-950 font-bold border-amber-300 shadow-md'
                : 'bg-[#161618] text-[#71717A] hover:text-white border-[#27272A]'
            }`}
          >
            Corridor Growth (11.5% p.a.)
          </button>

          <button
            id="preset-dholera-btn"
            onClick={() => handleApplyPreset('dholera')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer border ${
              selectedPreset === 'dholera'
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold border-emerald-400 shadow-md'
                : 'bg-[#161618] text-emerald-400 border-emerald-500/30 hover:bg-[#1A1A1C]'
            }`}
          >
            Dholera SIR Greenfield (16.5% p.a.)
          </button>

          <button
            id="preset-commercial-btn"
            onClick={() => handleApplyPreset('commercial')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer border ${
              selectedPreset === 'commercial'
                ? 'bg-purple-600 text-white border-purple-400 shadow-md'
                : 'bg-[#161618] text-[#71717A] hover:text-white border-[#27272A]'
            }`}
          >
            Commercial Yield (9% + 7.2% Rent)
          </button>
        </div>

        {/* Quick Property Selector */}
        <div className="w-full sm:w-auto flex items-center gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#27272A]">
          <span className="text-[11px] text-[#71717A] whitespace-nowrap">Load Listing:</span>
          <select
            id="roi-property-selector"
            onChange={(e) => e.target.value && handleSelectPropertyPreset(e.target.value)}
            defaultValue=""
            className="w-full sm:w-56 px-2.5 py-1.5 rounded-xl bg-[#0D0D0E] border border-[#27272A] text-xs text-[#E4E4E7] focus:border-amber-400 focus:outline-none"
          >
            <option value="" disabled>Choose a verified property...</option>
            {properties.map(p => (
              <option key={p.id} value={p.id}>
                {p.title.length > 28 ? p.title.substring(0, 28) + '...' : p.title} ({p.priceDisplay})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Dholera Live Market Volatility & ROI Shift Banner */}
      <div className="bg-gradient-to-r from-amber-950/40 via-[#13100B] to-emerald-950/40 border border-amber-500/30 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-md">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center shrink-0 text-amber-400 mt-0.5">
            <Zap className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h3 className="font-serif font-bold text-sm text-white">
                Live Dholera SIR Volatility Shock Overlays
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold border border-emerald-500/30 animate-pulse">
                Active Economic Shocks
              </span>
            </div>
            <p className="text-xs text-[#A1A1AA]">
              Recent microchip fab and expressway gazettes have shifted baseline Dholera TP1/TP2 CAGR up to <strong className="text-emerald-400">23.8% p.a.</strong> Apply these live shifts directly into your calculator model.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            onClick={() => {
              setAnnualAppreciationRate(23.8);
              setSelectedPreset('custom');
              showToast('Applied Tata Fab 23.8% p.a. High-Catalyst CAGR rate');
            }}
            className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-600 to-emerald-600 hover:from-amber-500 hover:to-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 transition shadow-sm cursor-pointer"
          >
            <Flame className="w-3.5 h-3.5 text-amber-300" />
            <span>Apply Fab Shock (23.8% p.a.)</span>
          </button>

          <button
            onClick={() => {
              setAnnualAppreciationRate(18.5);
              setSelectedPreset('custom');
              showToast('Applied Airport Influence 18.5% p.a. CAGR rate');
            }}
            className="px-3 py-1.5 rounded-xl bg-[#161618] hover:bg-[#202024] border border-[#27272A] text-white font-medium text-xs flex items-center gap-1.5 transition cursor-pointer"
          >
            <span>Airport Shock (18.5%)</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Controls on Left (5 Cols), Charts & Outcomes on Right (7 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LEFT COLUMN: Controls & Input Parameters */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#111112] border border-[#27272A] rounded-2xl p-6 space-y-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-[#27272A] pb-3">
              <h2 className="font-serif font-bold text-base text-white flex items-center gap-2">
                <Calculator className="w-4 h-4 text-amber-400" />
                <span>Investment Parameters</span>
              </h2>
              <span className="text-[11px] text-[#71717A]">Step-by-step inputs</span>
            </div>

            {/* 1. Purchase Price */}
            <div className="space-y-2">
              <div className="flex justify-between items-baseline">
                <label className="text-xs font-semibold text-[#E4E4E7] flex items-center gap-1.5">
                  <span>1. Purchase Price / Capital</span>
                  <span className="text-[10px] text-[#71717A] font-normal">(Base Value)</span>
                </label>
                <span className="font-mono text-base font-bold text-amber-300">
                  {formatINR(purchasePrice)}
                </span>
              </div>

              <input
                id="roi-price-slider"
                type="range"
                min={1000000}
                max={50000000}
                step={250000}
                value={purchasePrice}
                onChange={(e) => setPurchasePrice(Number(e.target.value))}
                className="w-full h-1.5 bg-[#27272A] rounded-lg appearance-none cursor-pointer accent-amber-400"
              />

              {/* Quick Preset Buttons for Price */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {[
                  { label: '₹25L (Dholera Plot)', val: 2500000 },
                  { label: '₹65L (2 BHK)', val: 6500000 },
                  { label: '₹1.25 Cr (3 BHK)', val: 12500000 },
                  { label: '₹2.8 Cr (Villa)', val: 28000000 },
                ].map((chip) => (
                  <button
                    key={chip.label}
                    onClick={() => setPurchasePrice(chip.val)}
                    className={`px-2 py-1 rounded-lg text-[10px] font-medium border transition ${
                      purchasePrice === chip.val
                        ? 'bg-amber-400/20 text-amber-300 border-amber-400'
                        : 'bg-[#161618] text-[#71717A] border-[#27272A] hover:text-white'
                    }`}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Holding Period (Duration in Years) */}
            <div className="space-y-2 pt-3 border-t border-[#27272A]">
              <div className="flex justify-between items-baseline">
                <label className="text-xs font-semibold text-[#E4E4E7] flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-blue-400" />
                  <span>2. Investment Horizon</span>
                </label>
                <span className="font-mono text-base font-bold text-blue-400">
                  {durationYears} {durationYears === 1 ? 'Year' : 'Years'}
                </span>
              </div>

              <input
                id="roi-duration-slider"
                type="range"
                min={1}
                max={25}
                step={1}
                value={durationYears}
                onChange={(e) => setDurationYears(Number(e.target.value))}
                className="w-full h-1.5 bg-[#27272A] rounded-lg appearance-none cursor-pointer accent-blue-500"
              />

              <div className="flex justify-between text-[10px] text-[#71717A] font-mono">
                <span>1 Year</span>
                <span>5 Yrs</span>
                <span>10 Yrs</span>
                <span>15 Yrs</span>
                <span>25 Yrs</span>
              </div>
            </div>

            {/* 3. Projected Market Growth (Capital Appreciation Rate) */}
            <div className="space-y-2 pt-3 border-t border-[#27272A]">
              <div className="flex justify-between items-baseline">
                <label className="text-xs font-semibold text-[#E4E4E7] flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                  <span>3. Projected Capital Growth</span>
                </label>
                <span className="font-mono text-base font-bold text-emerald-400">
                  {annualAppreciationRate}% p.a.
                </span>
              </div>

              <input
                id="roi-growth-slider"
                type="range"
                min={3.0}
                max={25.0}
                step={0.5}
                value={annualAppreciationRate}
                onChange={(e) => {
                  setAnnualAppreciationRate(Number(e.target.value));
                  setSelectedPreset('custom');
                }}
                className="w-full h-1.5 bg-[#27272A] rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />

              <div className="flex justify-between text-[10px] text-[#71717A]">
                <span>3% (Inflation)</span>
                <span>8% (Index)</span>
                <span>12% (Corridor)</span>
                <span>25% (Greenfield High)</span>
              </div>
            </div>

            {/* 4. Rental Yield & Income Toggle */}
            <div className="space-y-3 pt-3 border-t border-[#27272A]">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-[#E4E4E7] flex items-center gap-1.5 cursor-pointer">
                  <Coins className="w-3.5 h-3.5 text-amber-400" />
                  <span>4. Rental Income & Yield</span>
                </label>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    id="roi-rental-toggle"
                    type="checkbox"
                    checked={includeRental}
                    onChange={(e) => setIncludeRental(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-[#27272A] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-amber-500"></div>
                </label>
              </div>

              {includeRental && (
                <div className="p-3.5 rounded-xl bg-[#0D0D0E] border border-[#27272A] space-y-3 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-[#71717A]">Expected Annual Rental Yield:</span>
                    <div className="flex items-center gap-1">
                      <input
                        type="number"
                        min={0.5}
                        max={15}
                        step={0.1}
                        value={rentalYieldRate}
                        onChange={(e) => setRentalYieldRate(Number(e.target.value))}
                        className="w-14 px-2 py-1 rounded bg-[#161618] border border-[#27272A] text-right font-mono text-amber-300 focus:outline-none"
                      />
                      <span className="text-[#71717A]">%</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-[#71717A]">Annual Rent Escalation:</span>
                    <div className="flex items-center gap-1">
                      <input
                        type="number"
                        min={0}
                        max={15}
                        step={1}
                        value={rentalEscalationRate}
                        onChange={(e) => setRentalEscalationRate(Number(e.target.value))}
                        className="w-14 px-2 py-1 rounded bg-[#161618] border border-[#27272A] text-right font-mono text-amber-300 focus:outline-none"
                      />
                      <span className="text-[#71717A]">%</span>
                    </div>
                  </div>

                  <p className="text-[10px] text-[#71717A] border-t border-[#27272A] pt-2">
                    Initial estimated gross rent: <strong className="text-white">{formatINR(purchasePrice * (rentalYieldRate / 100) / 12)}/month</strong>
                  </p>
                </div>
              )}
            </div>

            {/* 5. Financing / Home Loan Mode */}
            <div className="space-y-3 pt-3 border-t border-[#27272A]">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-[#E4E4E7] flex items-center gap-1.5 cursor-pointer">
                  <Building2 className="w-3.5 h-3.5 text-blue-400" />
                  <span>5. Home Loan Financing / Leverage</span>
                </label>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    id="roi-financing-toggle"
                    type="checkbox"
                    checked={isFinanced}
                    onChange={(e) => setIsFinanced(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-[#27272A] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              {isFinanced && (
                <div className="p-3.5 rounded-xl bg-[#0D0D0E] border border-[#27272A] space-y-3 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-[#71717A]">Down Payment (%):</span>
                    <div className="flex items-center gap-1">
                      <input
                        type="number"
                        min={10}
                        max={90}
                        step={5}
                        value={downPaymentPercent}
                        onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                        className="w-14 px-2 py-1 rounded bg-[#161618] border border-[#27272A] text-right font-mono text-blue-400 focus:outline-none"
                      />
                      <span className="text-[#71717A]">%</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-[#71717A]">Loan Interest Rate:</span>
                    <div className="flex items-center gap-1">
                      <input
                        type="number"
                        min={6.0}
                        max={15.0}
                        step={0.1}
                        value={loanInterestRate}
                        onChange={(e) => setLoanInterestRate(Number(e.target.value))}
                        className="w-14 px-2 py-1 rounded bg-[#161618] border border-[#27272A] text-right font-mono text-blue-400 focus:outline-none"
                      />
                      <span className="text-[#71717A]">%</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-[#71717A]">Loan Tenure:</span>
                    <div className="flex items-center gap-1">
                      <input
                        type="number"
                        min={5}
                        max={30}
                        step={1}
                        value={loanTenureYears}
                        onChange={(e) => setLoanTenureYears(Number(e.target.value))}
                        className="w-14 px-2 py-1 rounded bg-[#161618] border border-[#27272A] text-right font-mono text-blue-400 focus:outline-none"
                      />
                      <span className="text-[#71717A]">Yrs</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#27272A] flex justify-between text-[11px]">
                    <span className="text-[#71717A]">Estimated Monthly EMI:</span>
                    <span className="font-bold text-white font-mono">{formatINR(loanDetails.monthlyEmi)}/mo</span>
                  </div>
                </div>
              )}
            </div>

            {/* Stamp Duty & Statutory Fees */}
            <div className="pt-3 border-t border-[#27272A] flex items-center justify-between text-xs text-[#71717A]">
              <span>Stamp Duty & Reg. (~{stampDutyRate}%):</span>
              <span className="font-mono text-[#E4E4E7] font-medium">{formatINR(purchasePrice * (stampDutyRate / 100))}</span>
            </div>
          </div>

          {/* Academic Principle Note */}
          <div className="p-4 rounded-2xl bg-[#0D0D0E] border border-[#27272A] space-y-2 text-xs">
            <div className="flex items-center gap-2 text-amber-400 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Prof. Prashant Sharma's Advisory Rule</span>
            </div>
            <p className="text-[#71717A] text-[11px] leading-relaxed">
              "Never calculate real estate returns purely on peak market hype. Sound investments require stress-testing against 30-year infrastructure execution milestones, legal mutation clear titles, and conservative rental cashflows."
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN: Results Dashboard, Charts & Breakdown */}
        <div className="lg:col-span-7 space-y-6">
          {/* Key Metric Highlights (Bento Grid) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {/* Future Asset Value */}
            <div className="p-4 rounded-2xl bg-[#111112] border border-[#27272A] space-y-1">
              <span className="text-[10px] uppercase font-bold text-[#71717A] tracking-wider block">
                Future Asset Value
              </span>
              <div className="font-serif text-lg sm:text-xl font-bold text-white">
                {formatINR(finalAssetValue)}
              </div>
              <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-0.5">
                <TrendingUp className="w-3 h-3" /> +{formatINR(finalAssetValue - purchasePrice)}
              </span>
            </div>

            {/* Net Wealth Accumulated */}
            <div className="p-4 rounded-2xl bg-[#111112] border border-[#27272A] space-y-1">
              <span className="text-[10px] uppercase font-bold text-[#71717A] tracking-wider block">
                Net Wealth (Equity)
              </span>
              <div className="font-serif text-lg sm:text-xl font-bold text-amber-300">
                {formatINR(finalYear?.netWorth || finalAssetValue)}
              </div>
              <span className="text-[10px] text-[#71717A]">
                {isFinanced ? 'After debt settlement' : '100% Freehold'}
              </span>
            </div>

            {/* Total Return % */}
            <div className="p-4 rounded-2xl bg-[#111112] border border-[#27272A] space-y-1">
              <span className="text-[10px] uppercase font-bold text-[#71717A] tracking-wider block">
                Total ROI / Return
              </span>
              <div className="font-serif text-lg sm:text-xl font-bold text-emerald-400">
                +{finalRoiPercent}%
              </div>
              <span className="text-[10px] text-emerald-400 font-medium">
                {wealthMultiplier}x Wealth Multiple
              </span>
            </div>

            {/* Total Rental Income */}
            <div className="p-4 rounded-2xl bg-[#111112] border border-[#27272A] space-y-1">
              <span className="text-[10px] uppercase font-bold text-[#71717A] tracking-wider block">
                Cumulative Rent
              </span>
              <div className="font-serif text-lg sm:text-xl font-bold text-blue-400">
                {includeRental ? formatINR(finalCumulativeRental) : '₹0.00'}
              </div>
              <span className="text-[10px] text-[#71717A]">
                {includeRental ? `${durationYears} yrs cashflow` : 'Capital growth only'}
              </span>
            </div>
          </div>

          {/* Chart Card */}
          <div className="bg-[#111112] border border-[#27272A] rounded-2xl p-5 sm:p-6 space-y-4 shadow-sm">
            {/* Chart Title & Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#27272A] pb-4">
              <div>
                <h3 className="font-serif font-bold text-base text-white flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-blue-400" />
                  <span>Wealth Accumulation Over Time</span>
                </h3>
                <p className="text-xs text-[#71717A]">
                  Visualizing asset valuation vs cumulative invested capital over {durationYears} years
                </p>
              </div>

              <div className="flex items-center gap-1.5 bg-[#0D0D0E] p-1 rounded-xl border border-[#27272A]">
                <button
                  id="chart-tab-area"
                  onClick={() => setChartType('area')}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition ${
                    chartType === 'area'
                      ? 'bg-blue-600 text-white font-semibold shadow-sm'
                      : 'text-[#71717A] hover:text-white'
                  }`}
                >
                  Growth Curve
                </button>
                <button
                  id="chart-tab-breakdown"
                  onClick={() => setChartType('breakdown')}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition ${
                    chartType === 'breakdown'
                      ? 'bg-blue-600 text-white font-semibold shadow-sm'
                      : 'text-[#71717A] hover:text-white'
                  }`}
                >
                  Composition Bar
                </button>
              </div>
            </div>

            {/* Recharts Render Canvas */}
            <div className="h-72 sm:h-80 w-full pt-2">
              {chartType === 'area' ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={projectionData}
                    margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="colorAsset" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#10B981" stopOpacity={0.0}/>
                      </linearGradient>
                      <linearGradient id="colorNetWorth" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.35}/>
                        <stop offset="95%" stopColor="#F59E0B" stopOpacity={0.0}/>
                      </linearGradient>
                      <linearGradient id="colorInvested" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.25}/>
                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272A" vertical={false} />
                    <XAxis 
                      dataKey="label" 
                      stroke="#71717A" 
                      fontSize={11} 
                      tickLine={false} 
                    />
                    <YAxis 
                      stroke="#71717A" 
                      fontSize={11} 
                      tickLine={false}
                      tickFormatter={(val) => formatINR(val)}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#0D0D0E', 
                        borderColor: '#27272A',
                        borderRadius: '12px',
                        fontSize: '12px',
                        color: '#E4E4E7',
                        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)'
                      }}
                      formatter={(value: any, name: any) => {
                        const labelMap: Record<string, string> = {
                          assetValue: 'Property Market Value',
                          netWorth: 'Total Net Wealth',
                          totalInvested: 'Capital Outflow',
                          cumulativeRental: 'Total Rent Collected'
                        };
                        return [formatINR(Number(value)), labelMap[name] || name];
                      }}
                    />
                    <Legend 
                      wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                      formatter={(val) => {
                        const map: Record<string, string> = {
                          assetValue: 'Market Value',
                          netWorth: 'Net Equity / Wealth',
                          totalInvested: 'Invested Capital'
                        };
                        return <span className="text-[#E4E4E7]">{map[val] || val}</span>;
                      }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="assetValue" 
                      stroke="#10B981" 
                      strokeWidth={2.5}
                      fillOpacity={1} 
                      fill="url(#colorAsset)" 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="netWorth" 
                      stroke="#F59E0B" 
                      strokeWidth={2}
                      fillOpacity={1} 
                      fill="url(#colorNetWorth)" 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="totalInvested" 
                      stroke="#3B82F6" 
                      strokeWidth={1.5}
                      strokeDasharray="4 4"
                      fillOpacity={1} 
                      fill="url(#colorInvested)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={breakdownData}
                    margin={{ top: 20, right: 20, left: 10, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272A" vertical={false} />
                    <XAxis dataKey="name" stroke="#71717A" fontSize={11} tickLine={false} />
                    <YAxis 
                      stroke="#71717A" 
                      fontSize={11} 
                      tickLine={false}
                      tickFormatter={(val) => formatINR(val)}
                    />
                    <Tooltip
                      contentStyle={{ 
                        backgroundColor: '#0D0D0E', 
                        borderColor: '#27272A',
                        borderRadius: '12px',
                        fontSize: '12px',
                        color: '#E4E4E7'
                      }}
                      formatter={(val: any) => [formatINR(Number(val)), 'Amount']}
                    />
                    <Bar dataKey="amount" radius={[8, 8, 0, 0]}>
                      {breakdownData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>

            {/* Chart Summary Footnote */}
            <div className="pt-3 border-t border-[#27272A] flex flex-wrap items-center justify-between text-[11px] text-[#71717A]">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
                  <span>Asset Growth</span>
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
                  <span>Net Equity</span>
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block" />
                  <span>Principal Invested</span>
                </span>
              </div>

              <span>Calculated over {durationYears} continuous annual compounding cycles</span>
            </div>
          </div>

          {/* Year-by-Year Milestone Table */}
          <div className="bg-[#111112] border border-[#27272A] rounded-2xl p-5 space-y-3">
            <h4 className="font-serif font-bold text-sm text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-amber-400" />
              <span>Investment Growth Milestones</span>
            </h4>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#27272A] text-[#71717A]">
                    <th className="py-2.5 px-2 font-medium">Timeline</th>
                    <th className="py-2.5 px-2 font-medium">Property Value</th>
                    <th className="py-2.5 px-2 font-medium">Capital Gain</th>
                    {includeRental && <th className="py-2.5 px-2 font-medium">Cumulative Rent</th>}
                    <th className="py-2.5 px-2 font-medium text-right">Net Equity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#27272A] font-mono text-[11px]">
                  {projectionData
                    .filter((_, idx) => idx === 1 || idx === 3 || idx === 5 || idx === 10 || idx === durationYears || idx === projectionData.length - 1)
                    // unique items only
                    .filter((item, index, self) => index === self.findIndex((t) => t.year === item.year))
                    .map((item) => (
                      <tr key={item.year} className="hover:bg-[#161618]/50 transition">
                        <td className="py-2 px-2 text-white font-sans font-semibold">
                          {item.year === 0 ? 'Initial' : `Year ${item.year}`}
                        </td>
                        <td className="py-2 px-2 text-emerald-400 font-bold">
                          {formatINR(item.assetValue)}
                        </td>
                        <td className="py-2 px-2 text-[#E4E4E7]">
                          +{formatINR(item.growthGain)}
                        </td>
                        {includeRental && (
                          <td className="py-2 px-2 text-amber-300">
                            {formatINR(item.cumulativeRental)}
                          </td>
                        )}
                        <td className="py-2 px-2 text-right text-white font-bold">
                          {formatINR(item.netWorth)}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Book Inspection CTA */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-[#0D0D0E] via-[#161618] to-[#0D0D0E] border border-[#27272A] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <h4 className="font-serif font-bold text-white text-base">
                Ready to Verify Real Asset ROI in Person?
              </h4>
              <p className="text-xs text-[#71717A]">
                Schedule a guided site visit with official revenue land record scrutiny.
              </p>
            </div>

            <button
              id="roi-book-tour-btn"
              onClick={() => {
                setIsSiteVisitModalOpen(true);
              }}
              className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Ground Tour</span>
            </button>
          </div>
        </div>
      </div>
    </>
  )}
</div>
  );
};
