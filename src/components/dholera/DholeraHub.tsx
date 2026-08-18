import React, { useState } from 'react';
import { 
  Compass, 
  ShieldCheck, 
  MapPin, 
  Building2, 
  Zap, 
  Plane, 
  CheckCircle2, 
  AlertTriangle, 
  Calculator, 
  ExternalLink, 
  Calendar, 
  PhoneCall, 
  MessageSquare,
  FileCheck,
  TrendingUp,
  Cpu,
  Layers,
  Map,
  ArrowRight,
  BellRing,
  FileText,
  Download,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DholeraProject } from '../../types';
import { DholeraInteractiveMap } from './DholeraInteractiveMap';
import { DholeraMilestoneAlerts } from './DholeraMilestoneAlerts';
import { DholeraReportDownloadModal } from './DholeraReportDownloadModal';

export const DholeraHub: React.FC = () => {
  const { 
    dholeraProjects, 
    setIsSiteVisitModalOpen, 
    setSiteVisitTargetProperty,
    properties,
    showToast 
  } = useApp();

  const [activeZone, setActiveZone] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'Verified' | 'Needs Verification'>('all');
  const [isPdfModalOpen, setIsPdfModalOpen] = useState<boolean>(false);

  // Calculator State
  const [plotPrice, setPlotPrice] = useState<number>(1800000);
  const [stampDutyPercent, setStampDutyPercent] = useState<number>(5.9);
  const [developmentCost, setDevelopmentCost] = useState<number>(150000);
  const [holdingYears, setHoldingYears] = useState<number>(5);
  const [maintenancePerYear, setMaintenancePerYear] = useState<number>(12000);
  const [projectedExitPrice, setProjectedExitPrice] = useState<number>(3200000);

  // Calculator Math
  const stampDutyCost = Math.round(plotPrice * (stampDutyPercent / 100));
  const registrationFees = Math.round(plotPrice * 0.01);
  const totalAcquisitionCost = plotPrice + stampDutyCost + registrationFees + developmentCost;
  const totalHoldingCost = maintenancePerYear * holdingYears;
  const totalInvestment = totalAcquisitionCost + totalHoldingCost;
  const estimatedGrossGain = projectedExitPrice - totalInvestment;
  const estimatedCagr = totalInvestment > 0 && holdingYears > 0 
    ? ((Math.pow(projectedExitPrice / totalInvestment, 1 / holdingYears) - 1) * 100).toFixed(1)
    : '0.0';

  const filteredProjects = dholeraProjects.filter(p => {
    if (activeZone !== 'all' && p.zone !== activeZone) return false;
    if (statusFilter !== 'all' && p.verificationStatus !== statusFilter) return false;
    return true;
  });

  const handleBookDholeraVisit = () => {
    const dholeraProp = properties.find(p => p.dholeraCategory) || properties[0];
    setSiteVisitTargetProperty(dholeraProp);
    setIsSiteVisitModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 text-[#1F180E]">
      {/* Hero Section */}
      <div className="relative rounded-3xl overflow-hidden bg-white border border-[#E5DAC1] p-8 sm:p-12 shadow-sm">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 border border-amber-300 text-[#8C4A00] text-xs font-bold shadow-2xs">
            <Compass className="w-4 h-4 text-[#8C4A00]" />
            <span>DHOLERA SPECIAL INVESTMENT REGION (SIR) VERTICAL</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#1F180E] leading-tight">
            DHOLERA SIR <br />
            <span className="text-[#8C4A00]">
              India's Premier Greenfield Smart City
            </span>
          </h1>

          <p className="text-sm sm:text-base text-[#5E5343] font-light leading-relaxed">
            A platinum-rated greenfield industrial smart city under the Delhi-Mumbai Industrial Corridor (DMIC). Shrinatha Realty provides 
            <strong> 100% verified non-agricultural (NA) land intelligence</strong> with verified zoning, DSIRDA compliance, and transparent risks.
          </p>

          {/* Factual Disclaimer Banner */}
          <div className="p-3.5 rounded-xl bg-[#FAF6EC] border border-[#D8CAAB] text-xs text-[#5E5343] flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            <p>
              <strong className="text-[#1F180E]">Shrinatha Verification Mandate:</strong> We never fabricate project details, never claim guaranteed appreciation, and only list projects with verified DSIRDA land-use compliance and Collector NA clearance.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={handleBookDholeraVisit}
              className="px-5 py-2.5 rounded-xl bg-[#8C4A00] hover:bg-[#733C00] text-white font-bold text-xs transition cursor-pointer shadow-xs flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Dholera Ground Tour</span>
            </button>
            <button
              onClick={() => setIsPdfModalOpen(true)}
              className="px-5 py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 border border-amber-300 text-[#8C4A00] font-bold text-xs transition flex items-center gap-2 shadow-2xs cursor-pointer"
            >
              <Download className="w-4 h-4 text-[#8C4A00]" />
              <span>Download Roadmap PDF Report</span>
            </button>
            <a
              href="#dholera-interactive-map"
              className="px-5 py-2.5 rounded-xl bg-[#FAF6EC] hover:bg-[#F3ECD8] border border-[#D8CAAB] text-[#8C4A00] font-semibold text-xs transition flex items-center gap-2 shadow-2xs"
            >
              <Map className="w-4 h-4 text-[#8C4A00]" />
              <span>Interactive Infrastructure Map</span>
            </a>
            <a
              href="#dholera-milestone-alerts"
              className="px-5 py-2.5 rounded-xl bg-[#FAF6EC] hover:bg-[#F3ECD8] border border-[#D8CAAB] text-[#8C4A00] font-semibold text-xs transition flex items-center gap-2 shadow-2xs"
            >
              <BellRing className="w-4 h-4 text-[#8C4A00]" />
              <span>Subscribe Milestone Alerts</span>
            </a>
            <a
              href="#calculator"
              className="px-5 py-2.5 rounded-xl bg-white hover:bg-[#FAF6EC] border border-[#D8CAAB] text-[#5E5343] font-semibold text-xs transition flex items-center gap-2 shadow-2xs"
            >
              <Calculator className="w-4 h-4 text-[#8C4A00]" />
              <span>Holding Cost Calculator</span>
            </a>
          </div>
        </div>
      </div>

      {/* Interactive Infrastructure & Connectivity Map Component */}
      <DholeraInteractiveMap />

      {/* Automated Real-Time Milestone Alerts Component */}
      <DholeraMilestoneAlerts />

      {/* Infrastructure & Anchor Catalysts */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#1F180E]">
              Verified Infrastructure & Economic Catalysts
            </h2>
            <p className="text-xs text-[#5E5343]">
              Real-time factual progress on Dholera’s mega connectivity and industrial ecosystem.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Card 1: Tata Fab */}
          <div className="p-5 rounded-2xl bg-white border border-[#E5DAC1] hover:border-[#8C4A00]/40 transition space-y-3 shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-800">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-base text-[#1F180E]">
              Tata Semiconductor Fab
            </h3>
            <p className="text-xs text-[#5E5343] leading-relaxed">
              India's first commercial semiconductor manufacturing fab facility in partnership with PSMC (Taiwan), spanning over ₹91,000 Crore investment in Dholera SIR.
            </p>
            <div className="text-[11px] text-emerald-800 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
              <span>Civil construction underway</span>
            </div>
          </div>

          {/* Card 2: Expressway & Airport */}
          <div className="p-5 rounded-2xl bg-white border border-[#E5DAC1] hover:border-[#8C4A00]/40 transition space-y-3 shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-[#8C4A00]">
              <Plane className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-base text-[#1F180E]">
              109 km Expressway & Airport
            </h3>
            <p className="text-xs text-[#5E5343] leading-relaxed">
              Ahmedabad-Dholera 4-lane access controlled expressway linking Ahmedabad in 45 minutes, plus the Dholera International Airport at Navagam.
            </p>
            <div className="text-[11px] text-emerald-800 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
              <span>Phase 1 runway execution active</span>
            </div>
          </div>

          {/* Card 3: Activation Zone */}
          <div className="p-5 rounded-2xl bg-white border border-[#E5DAC1] hover:border-[#8C4A00]/40 transition space-y-3 shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-800">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-base text-[#1F180E]">
              22.5 sq. km Activation Zone
            </h3>
            <p className="text-xs text-[#5E5343] leading-relaxed">
              Plug-and-play trunk infrastructure completed with underground ICT ducts, recycled water grids, 5,000 MW Solar Park, and ABCD administrative center.
            </p>
            <div className="text-[11px] text-emerald-800 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
              <span>ABCD Building Operational</span>
            </div>
          </div>
        </div>
      </div>

      {/* Dholera Project Directory */}
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5DAC1] pb-4">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#1F180E]">
              Dholera Verified Project Directory
            </h2>
            <p className="text-xs text-[#5E5343]">
              Filtered by Town Planning (TP) scheme and legal verification status.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={activeZone}
              onChange={(e) => setActiveZone(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-[#FAF6EC] border border-[#D8CAAB] text-xs text-[#1F180E] focus:border-[#8C4A00] focus:outline-none"
            >
              <option value="all">All Zones</option>
              <option value="Town Planning 1 (TP1)">Town Planning 1 (TP1)</option>
              <option value="Town Planning 2 (TP2)">Town Planning 2 (TP2)</option>
              <option value="High Access Corridor">High Access Corridor</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="px-3 py-1.5 rounded-xl bg-[#FAF6EC] border border-[#D8CAAB] text-xs text-[#1F180E] focus:border-[#8C4A00] focus:outline-none"
            >
              <option value="all">Status: All</option>
              <option value="Verified">Verified Only</option>
              <option value="Needs Verification">Needs Verification</option>
            </select>
          </div>
        </div>

        {/* Projects Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map(proj => (
            <div 
              key={proj.id}
              className="p-5 rounded-2xl bg-white border border-[#E5DAC1] hover:border-[#8C4A00]/40 transition space-y-4 flex flex-col justify-between shadow-2xs"
            >
              <div className="space-y-3">
                <div className="relative aspect-video rounded-xl overflow-hidden bg-[#FAF6EC]">
                  <img src={proj.imageUrl} alt={proj.projectName} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  <span className={`absolute top-2 left-2 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    proj.verificationStatus === 'Verified'
                      ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                      : 'bg-amber-100 text-amber-900 border border-amber-300'
                  }`}>
                    {proj.verificationStatus}
                  </span>
                  <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded text-[10px] bg-white/90 text-[#8C4A00] font-semibold border border-[#D8CAAB]">
                    {proj.zone}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif font-bold text-base text-[#1F180E]">
                    {proj.projectName}
                  </h3>
                  <p className="text-xs text-[#5E5343]">by {proj.developer}</p>
                </div>

                <div className="p-3 rounded-xl bg-[#FAF6EC] border border-[#E5DAC1] text-xs space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-[#7A6E5D]">Plot Sizes:</span>
                    <strong className="text-[#1F180E]">{proj.plotSizeRange}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#7A6E5D]">Price Range:</span>
                    <strong className="text-[#8C4A00] font-serif">{proj.priceRange}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#7A6E5D]">Rate / Sq. Yd:</span>
                    <span className="text-[#1F180E] font-mono">₹{proj.pricePerSqYd.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Connectivity distances */}
                <div className="text-[11px] text-[#5E5343] space-y-1">
                  <p>🛣️ <strong>Expressway:</strong> {proj.distanceFromExpressway}</p>
                  <p>✈️ <strong>Airport:</strong> {proj.distanceFromAirport}</p>
                  <p>🏭 <strong>Activation Zone:</strong> {proj.distanceFromActivationZone}</p>
                </div>

                {/* Verified Metadata */}
                <div className="p-2 rounded bg-[#FAF6EC] border border-[#E5DAC1] text-[10px] text-[#7A6E5D]">
                  <p><strong>Verification Record:</strong> {proj.sourceLink}</p>
                  <p><strong>Last Verified:</strong> {proj.lastVerifiedDate}</p>
                </div>
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  onClick={handleBookDholeraVisit}
                  className="flex-1 py-2 px-3 rounded-xl bg-[#8C4A00] hover:bg-[#733C00] text-white font-bold text-xs transition flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Site Visit</span>
                </button>
                <button
                  onClick={() => {
                    const text = encodeURIComponent(`Namaste Shrinatha Realty! Please share DSIRDA zoning details and title search for Dholera project: "${proj.projectName}" (ID: ${proj.id}).`);
                    window.open(`https://wa.me/919826012345?text=${text}`, '_blank');
                  }}
                  className="p-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white transition cursor-pointer shadow-2xs"
                >
                  <MessageSquare className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dholera Holding Cost & Gain Calculator */}
      <div id="calculator" className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E5DAC1] space-y-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5DAC1] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 border border-amber-300 flex items-center justify-center text-[#8C4A00]">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1F180E]">
                Dholera Investment & Holding Cost Calculator
              </h2>
              <p className="text-xs text-[#5E5343]">
                Educational modeling tool for acquisition, holding expenses, and annualized return.
              </p>
            </div>
          </div>
        </div>

        {/* Mandatory Educational Disclaimer */}
        <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-[#5E5343] text-xs flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-[#8C4A00] shrink-0 mt-0.5" />
          <p>
            <strong className="text-[#8C4A00]">Mandatory Advisory Notice:</strong> Illustrative calculation only. This is not a guarantee of future returns or appreciation. Real estate values are subject to market factors, infrastructure commissioning timelines, and government policies.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Inputs (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#5E5343] mb-1">
                  Purchase Price of Plot (₹)
                </label>
                <input
                  type="number"
                  step="50000"
                  value={plotPrice}
                  onChange={(e) => setPlotPrice(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-[#FAF6EC] border border-[#D8CAAB] text-[#1F180E] text-xs font-mono focus:border-[#8C4A00] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#5E5343] mb-1">
                  Stamp Duty & Registry ({stampDutyPercent}%)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={stampDutyPercent}
                  onChange={(e) => setStampDutyPercent(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-[#FAF6EC] border border-[#D8CAAB] text-[#1F180E] text-xs font-mono focus:border-[#8C4A00] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#5E5343] mb-1">
                  Initial Boundary & Legal Verification Cost (₹)
                </label>
                <input
                  type="number"
                  step="10000"
                  value={developmentCost}
                  onChange={(e) => setDevelopmentCost(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-[#FAF6EC] border border-[#D8CAAB] text-[#1F180E] text-xs font-mono focus:border-[#8C4A00] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#5E5343] mb-1">
                  Annual Maintenance / Society Dues (₹/year)
                </label>
                <input
                  type="number"
                  step="1000"
                  value={maintenancePerYear}
                  onChange={(e) => setMaintenancePerYear(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-[#FAF6EC] border border-[#D8CAAB] text-[#1F180E] text-xs font-mono focus:border-[#8C4A00] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#5E5343] mb-1">
                  Holding Horizon: {holdingYears} Years
                </label>
                <input
                  type="range"
                  min="3"
                  max="15"
                  value={holdingYears}
                  onChange={(e) => setHoldingYears(Number(e.target.value))}
                  className="w-full accent-[#8C4A00]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#5E5343] mb-1">
                  Illustrative Exit Selling Price (₹)
                </label>
                <input
                  type="number"
                  step="100000"
                  value={projectedExitPrice}
                  onChange={(e) => setProjectedExitPrice(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-[#FAF6EC] border border-[#D8CAAB] text-[#1F180E] text-xs font-mono focus:border-[#8C4A00] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Outputs (5 cols) */}
          <div className="lg:col-span-5 bg-[#FAF6EC] p-5 rounded-2xl border border-[#E5DAC1] space-y-4 flex flex-col justify-between">
            <h3 className="font-serif text-sm font-bold text-[#8C4A00] uppercase tracking-wider">
              Financial Breakdown Summary
            </h3>

            <div className="space-y-2 text-xs text-[#5E5343]">
              <div className="flex justify-between py-1 border-b border-[#E5DAC1]">
                <span>Plot Base Cost:</span>
                <span className="font-mono text-[#1F180E]">₹{plotPrice.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#E5DAC1]">
                <span>Stamp Duty + Registry:</span>
                <span className="font-mono text-[#1F180E]">₹{(stampDutyCost + registrationFees).toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#E5DAC1]">
                <span>Total Acquisition Outlay:</span>
                <span className="font-mono font-bold text-[#1F180E]">₹{totalAcquisitionCost.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#E5DAC1]">
                <span>Cumulative Holding Cost ({holdingYears} yrs):</span>
                <span className="font-mono text-[#1F180E]">₹{totalHoldingCost.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#E5DAC1] font-semibold text-[#1F180E]">
                <span>Net Total Capital Invested:</span>
                <span className="font-mono text-[#8C4A00]">₹{totalInvestment.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white border border-[#E5DAC1] text-center space-y-1 shadow-2xs">
              <span className="text-[11px] text-[#7A6E5D] block">Illustrative Gross Net Gain</span>
              <span className="font-serif text-2xl font-bold text-emerald-800">
                ₹{estimatedGrossGain.toLocaleString('en-IN')}
              </span>
              <p className="text-[10px] text-[#5E5343]">
                Estimated CAGR: <strong className="text-[#8C4A00] font-mono">{estimatedCagr}% p.a.</strong>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Executive PDF Report Download Showcase Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#FAF6EC] via-white to-[#FAF6EC] border-2 border-[#8C4A00]/30 shadow-md relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-[#8C4A00] text-[11px] font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Official Research Publication • Prof. Prashant Sharma</span>
          </div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1F180E]">
            Download Dholera Investment Roadmap & Infrastructure Dossier (PDF)
          </h2>
          <p className="text-xs sm:text-sm text-[#5E5343] leading-relaxed">
            Get instant access to the complete 4-page print-ready executive briefing covering the <strong>Tata ₹91k Cr Semiconductor Fab</strong> timeline, <strong>Navagam Airport</strong> commissioning, <strong>Town Planning 1-6 price benchmarks</strong>, and <strong>statutory due-diligence legal audits</strong>.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full md:w-auto">
          <button
            onClick={() => setIsPdfModalOpen(true)}
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-[#8C4A00] hover:bg-[#733C00] text-white font-bold text-xs transition cursor-pointer shadow-md flex items-center justify-center gap-2 hover:scale-[1.02]"
          >
            <Download className="w-4 h-4" />
            <span>Download Clean PDF Dossier</span>
          </button>
        </div>
      </div>

      {/* Due Diligence Checklist for Dholera Land */}
      <div className="p-6 rounded-3xl bg-white border border-[#E5DAC1] space-y-4 shadow-sm">
        <div className="flex items-center gap-2">
          <FileCheck className="w-5 h-5 text-emerald-700" />
          <h2 className="font-serif text-xl font-bold text-[#1F180E]">
            Dholera SIR 7-Point Land Due-Diligence Checklist
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-[#FAF6EC] border border-[#E5DAC1]">
            <strong className="text-[#8C4A00] block mb-1">1. Non-Agricultural (NA) Order</strong>
            <p className="text-[#5E5343]">Verify Section 65 NA order issued by District Collector for residential/commercial conversion.</p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#FAF6EC] border border-[#E5DAC1]">
            <strong className="text-[#8C4A00] block mb-1">2. DSIRDA Zoning Conformity</strong>
            <p className="text-[#5E5343]">Confirm plot falls in Town Planning scheme 1 to 6 and does not violate buffer zones.</p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#FAF6EC] border border-[#E5DAC1]">
            <strong className="text-[#8C4A00] block mb-1">3. Gujarat RERA Verification</strong>
            <p className="text-[#5E5343]">Verify promoter registration number on official gujrera.gujarat.gov.in portal.</p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#FAF6EC] border border-[#E5DAC1]">
            <strong className="text-[#8C4A00] block mb-1">4. Title Clearance Certificate</strong>
            <p className="text-[#5E5343]">30-year search report published in local news gazette clearing adverse claims.</p>
          </div>
        </div>
      </div>

      {/* Report Download Modal */}
      <DholeraReportDownloadModal
        isOpen={isPdfModalOpen}
        onClose={() => setIsPdfModalOpen(false)}
      />
    </div>
  );
};

