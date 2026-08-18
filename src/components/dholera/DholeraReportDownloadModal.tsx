import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  CheckCircle2, 
  ShieldCheck, 
  Building2, 
  MapPin, 
  TrendingUp, 
  X, 
  Calendar, 
  User, 
  Sparkles,
  Printer,
  Share2,
  Lock
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { generateDholeraInvestmentReport, ReportOptions } from '../../utils/dholeraPdfGenerator';

interface DholeraReportDownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DholeraReportDownloadModal: React.FC<DholeraReportDownloadModalProps> = ({ isOpen, onClose }) => {
  const { currentUser, dholeraProjects } = useApp();

  const [investorName, setInvestorName] = useState<string>(currentUser?.name || 'Valued Investor');
  const [investorType, setInvestorType] = useState<ReportOptions['investorType']>('HNI / Private Wealth');
  const [targetBudget, setTargetBudget] = useState<string>('₹25 Lakh - ₹50 Lakh');
  const [preferredZone, setPreferredZone] = useState<string>('Town Planning 1 (TP1)');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [downloadSuccess, setDownloadSuccess] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleDownload = () => {
    setIsGenerating(true);
    setDownloadSuccess(false);

    try {
      setTimeout(() => {
        const doc = generateDholeraInvestmentReport({
          investorName,
          investorType,
          targetBudget,
          preferredZone,
          selectedProjects: dholeraProjects,
          includeFinancialModel: true,
        });

        const filename = `Dholera_Investment_Roadmap_${investorName.replace(/[^a-zA-Z0-9]/g, '_')}_ShrinathaRealty.pdf`;
        doc.save(filename);
        setIsGenerating(false);
        setDownloadSuccess(true);
      }, 500);
    } catch (err) {
      console.error('Failed to generate PDF:', err);
      setIsGenerating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl bg-[#FAF6EC] border border-[#E5DAC1] rounded-3xl shadow-2xl overflow-hidden text-[#1F180E] max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-6 pb-4 border-b border-[#E5DAC1] bg-white flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#FAF6EC] border border-[#D8CAAB] flex items-center justify-center text-[#8C4A00] shadow-xs">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-[#8C4A00] text-[10px] font-bold tracking-wider uppercase mb-1">
                <ShieldCheck className="w-3 h-3" />
                <span>Verified Research Dossier</span>
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1F180E]">
                Dholera SIR Investment Roadmap PDF
              </h2>
              <p className="text-xs text-[#5E5343]">
                Comprehensive 4-page executive intelligence report & due-diligence audit.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#7A6E5D] hover:bg-[#FAF6EC] transition cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs">
          {/* Executive Overview Highlight */}
          <div className="p-4 rounded-2xl bg-white border border-[#E5DAC1] space-y-3 shadow-2xs">
            <h3 className="font-serif font-bold text-sm text-[#8C4A00] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#8C4A00]" />
              <span>What is Included in This 4-Page Executive Report:</span>
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[#5E5343]">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                <span><strong>Tata ₹91,000 Cr Semiconductor Fab</strong> & Airport status</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                <span><strong>Town Planning 1 to 6</strong> zoning & price benchmark benchmarks</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                <span><strong>7-Point Due Diligence Checklist</strong> (Collector NA, RERA, Title)</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                <span><strong>Transparent Holding Cost Model</strong> (Stamp duty 5.9%, 7-yr CAGR)</span>
              </div>
            </div>
          </div>

          {/* Customization Options */}
          <div className="space-y-4">
            <h4 className="font-serif font-bold text-sm text-[#1F180E]">
              Customize Your Report Header & Advisory Context
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#5E5343] mb-1">
                  Investor / Entity Name
                </label>
                <input
                  type="text"
                  value={investorName}
                  onChange={(e) => setInvestorName(e.target.value)}
                  placeholder="e.g. Dr. Rajesh Mehta / Family Trust"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D8CAAB] text-[#1F180E] focus:border-[#8C4A00] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5E5343] mb-1">
                  Investor Profile Category
                </label>
                <select
                  value={investorType}
                  onChange={(e) => setInvestorType(e.target.value as ReportOptions['investorType'])}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D8CAAB] text-[#1F180E] focus:border-[#8C4A00] focus:outline-none"
                >
                  <option value="HNI / Private Wealth">HNI / Private Wealth</option>
                  <option value="NRI Investor">NRI Investor (USA / UAE / UK / Singapore)</option>
                  <option value="Institutional / Corporate">Institutional / Corporate Land Allocation</option>
                  <option value="Retail Plot Buyer">Retail Plotted Enclave Buyer</option>
                  <option value="General Investor">General Strategic Investor</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5E5343] mb-1">
                  Target Investment Bracket
                </label>
                <select
                  value={targetBudget}
                  onChange={(e) => setTargetBudget(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D8CAAB] text-[#1F180E] focus:border-[#8C4A00] focus:outline-none"
                >
                  <option value="₹15 Lakh - ₹25 Lakh">₹15 Lakh - ₹25 Lakh (150-250 sq. yds)</option>
                  <option value="₹25 Lakh - ₹50 Lakh">₹25 Lakh - ₹50 Lakh (300-500 sq. yds)</option>
                  <option value="₹50 Lakh - ₹1 Crore">₹50 Lakh - ₹1 Crore (TP1 / High Density)</option>
                  <option value="₹1 Crore - ₹5 Crore+">₹1 Crore - ₹5 Crore+ (Commercial / Industrial)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5E5343] mb-1">
                  Preferred Focus Zone
                </label>
                <select
                  value={preferredZone}
                  onChange={(e) => setPreferredZone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D8CAAB] text-[#1F180E] focus:border-[#8C4A00] focus:outline-none"
                >
                  <option value="Town Planning 1 (TP1)">Town Planning 1 (TP1) — Residential Priority</option>
                  <option value="Town Planning 2 (TP2)">Town Planning 2 (TP2) — Expressway Corridor</option>
                  <option value="High Access Corridor">High Access Central Spine Corridor</option>
                  <option value="Industrial & Logistic Zone">Industrial & Logistics Zone (TP3/TP4)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Shrinatha Fiduciary Seal Note */}
          <div className="p-4 rounded-xl bg-[#FAF6EC] border border-[#D8CAAB] flex items-start gap-3">
            <Lock className="w-4 h-4 text-[#8C4A00] shrink-0 mt-0.5" />
            <p className="text-[11px] text-[#5E5343] leading-relaxed">
              <strong className="text-[#1F180E]">Fiduciary Guarantee:</strong> This report adheres to Shrinatha Realty’s strict transparency mandate under Prof. Prashant Sharma. All figures reflect official gazettes from DSIRDA, GUJRERA, and District Collector records.
            </p>
          </div>

          {/* Download Success Notice */}
          {downloadSuccess && (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center justify-between animate-in fade-in duration-150">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span className="font-semibold text-xs">PDF generated and downloaded to your device successfully!</span>
              </div>
              <button
                onClick={handleDownload}
                className="text-[11px] font-bold text-emerald-800 underline hover:text-emerald-950 cursor-pointer"
              >
                Download Again
              </button>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-6 pt-4 border-t border-[#E5DAC1] bg-white flex flex-wrap items-center justify-between gap-3">
          <div className="text-[11px] text-[#7A6E5D]">
            <span>Format: </span>
            <strong className="text-[#1F180E]">Print-Ready High-Res Vector PDF (A4)</strong>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-[#D8CAAB] text-[#5E5343] hover:bg-[#FAF6EC] font-semibold text-xs transition cursor-pointer"
            >
              Close
            </button>
            <button
              onClick={handleDownload}
              disabled={isGenerating}
              className="px-6 py-2.5 rounded-xl bg-[#8C4A00] hover:bg-[#733C00] text-white font-bold text-xs transition cursor-pointer shadow-xs flex items-center gap-2 disabled:opacity-50"
            >
              <Download className={`w-4 h-4 ${isGenerating ? 'animate-bounce' : ''}`} />
              <span>{isGenerating ? 'Compiling PDF...' : 'Download Executive PDF Report'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
