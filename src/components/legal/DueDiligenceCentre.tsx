import React, { useState } from 'react';
import { 
  ShieldCheck, 
  FileSearch, 
  Building, 
  Scale, 
  CheckCircle2, 
  ExternalLink, 
  AlertTriangle,
  Calculator,
  Lock
} from 'lucide-react';

export const DueDiligenceCentre: React.FC = () => {
  const [propertyCost, setPropertyCost] = useState<number>(6000000);
  const [buyerGender, setBuyerGender] = useState<'female' | 'male' | 'joint'>('joint');
  const [region, setRegion] = useState<'Indore' | 'Dholera'>('Indore');

  // MP Stamp duty rates
  // Male: 9.5% (approx 7.5% stamp duty + 2% municipal cess) | Female: 8.5% | Joint: 9.0%
  // Gujarat Dholera: approx 4.9% stamp duty + 1% reg
  const stampRate = region === 'Indore' 
    ? (buyerGender === 'female' ? 8.5 : buyerGender === 'joint' ? 9.0 : 9.5)
    : (buyerGender === 'female' ? 4.9 : 5.9);

  const calculatedStampDuty = Math.round(propertyCost * (stampRate / 100));
  const registrationFee = Math.round(propertyCost * 0.01);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 text-slate-100">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
          <Scale className="w-4 h-4 text-emerald-400" />
          <span>REAL ESTATE LEGAL & DUE DILIGENCE CENTRE</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white">
          Title Verification & Stamp Duty Advisory
        </h1>

        <p className="text-sm text-slate-300 max-w-2xl mx-auto">
          Clear titles, zero hidden encumbrances, and 100% statutory compliance under Madhya Pradesh RERA and Gujarat DSIRDA norms.
        </p>
      </div>

      {/* 7-Step Verification Workflow */}
      <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
        <h2 className="font-serif text-xl font-bold text-white flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          <span>The Shrinatha 7-Step Title Verification Protocol</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1.5">
            <span className="text-amber-400 font-bold font-mono">STEP 01</span>
            <h4 className="font-bold text-slate-200">30-Year Title Search</h4>
            <p className="text-slate-400">Exhaustive search of Sub-Registrar records to trace ownership chain and unencumbered title.</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1.5">
            <span className="text-amber-400 font-bold font-mono">STEP 02</span>
            <h4 className="font-bold text-slate-200">Khasra & Namantaran</h4>
            <p className="text-slate-400">Cross-verifying MP Bhulekh (Revenue Records) for correct mutation entry in the seller's name.</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1.5">
            <span className="text-amber-400 font-bold font-mono">STEP 03</span>
            <h4 className="font-bold text-slate-200">Town & Country (T&CP) Sanction</h4>
            <p className="text-slate-400">Vetting layout approval, setback clearances, and zoning permissions from IDA/T&CP.</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1.5">
            <span className="text-amber-400 font-bold font-mono">STEP 04</span>
            <h4 className="font-bold text-slate-200">RERA Registration Status</h4>
            <p className="text-slate-400">Verifying dedicated project bank escrow accounts and approved completion timeline.</p>
          </div>
        </div>
      </div>

      {/* Stamp Duty & Registration Estimator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-slate-900 border border-amber-500/20 space-y-4">
          <div className="flex items-center gap-2">
            <Calculator className="w-5 h-5 text-amber-400" />
            <h3 className="font-serif text-lg font-bold text-white">
              Official Stamp Duty & Registration Estimator
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Property Agreement Value (₹)
              </label>
              <input
                type="number"
                step="50000"
                value={propertyCost}
                onChange={(e) => setPropertyCost(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                State / Jurisdiction
              </label>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs"
              >
                <option value="Indore">Madhya Pradesh (Indore / Ujjain / Bhopal)</option>
                <option value="Dholera">Gujarat (Dholera SIR / Ahmedabad)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              Buyer Category (State Concessions)
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'female', label: 'Female Buyer' },
                { id: 'male', label: 'Male Buyer' },
                { id: 'joint', label: 'Joint (Male + Female)' },
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setBuyerGender(opt.id as any)}
                  className={`py-2 px-3 rounded-xl text-xs font-medium border transition ${
                    buyerGender === opt.id
                      ? 'bg-amber-500/20 text-amber-300 border-amber-400'
                      : 'bg-slate-950 border-slate-800 text-slate-400'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Output Card (5 cols) */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-slate-950 border border-amber-500/30 space-y-4 flex flex-col justify-between">
          <h4 className="font-serif text-sm font-bold text-amber-200 uppercase tracking-wider">
            Estimated Registry Outlay ({region})
          </h4>

          <div className="space-y-2 text-xs text-slate-300">
            <div className="flex justify-between py-1 border-b border-slate-800">
              <span className="text-slate-400">Stamp Duty ({stampRate}%):</span>
              <span className="font-mono font-bold text-white">₹{calculatedStampDuty.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800">
              <span className="text-slate-400">Registration Fee (1%):</span>
              <span className="font-mono">₹{registrationFee.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-800">
              <span className="text-slate-400">Total Statutory Taxes:</span>
              <span className="font-mono font-bold text-amber-300 text-sm">
                ₹{(calculatedStampDuty + registrationFee).toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-[11px] text-slate-400">
            *Final registry amounts may vary slightly depending on Nagar Nigam municipal ward guidelines and guideline rates.
          </div>
        </div>
      </div>
    </div>
  );
};
