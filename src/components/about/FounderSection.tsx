import React from 'react';
import { 
  ShieldCheck, 
  Award, 
  BookOpen, 
  HeartHandshake, 
  Sparkles, 
  CheckCircle2, 
  Users, 
  Compass,
  ArrowRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const FounderSection: React.FC = () => {
  const { setCurrentView } = useApp();

  const fivePillars = [
    {
      sanskrit: "विश्वास (Vishwas)",
      english: "Trust as Capital",
      desc: "Trust is not a marketing tagline; it is our principal capital. Every property listed is vetted with 30-year title searches.",
    },
    {
      sanskrit: "सत्य (Satya)",
      english: "Uncompromising Truth",
      desc: "Accurate super-built vs carpet area disclosure, real government guideline rates, and zero hidden escalation clauses.",
    },
    {
      sanskrit: "सेवा (Seva)",
      english: "Selfless Service",
      desc: "We treat client investments with the sanctity of family savings, guiding with honesty over quick commission closure.",
    },
    {
      sanskrit: "सम्बन्ध (Sambandh)",
      english: "Lifelong Relationships",
      desc: "Our bond extends beyond registration—assisting in rental management, legal mutations, and tax filing advisory.",
    },
    {
      sanskrit: "समृद्धि (Samriddhi)",
      english: "Mutual Prosperity",
      desc: "Creating sustainable generational wealth for homebuyers, businesses, and investors through smart infrastructure corridors.",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 text-[#E4E4E7]">
      {/* Founder Profile Hero */}
      <div className="p-8 sm:p-12 rounded-2xl bg-gradient-to-r from-[#0D0D0E] via-[#111112] to-[#0D0D0E] border border-[#27272A] shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Founder Bio (8 cols) */}
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
              <Award className="w-4 h-4 text-amber-400" />
              <span>LEADERSHIP & PHILOSOPHICAL FOUNDATION</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Prof. Prashant Sharma
            </h1>
            <p className="text-amber-300 font-serif italic text-base">
              Founder & Chief Mentor, Shrinatha Realty
            </p>

            <p className="text-xs sm:text-sm text-[#71717A] leading-relaxed font-light">
              "Real estate in India is not merely an asset class of concrete and land; it represents the lifelong dreams, sweat, and future security of families. Shrinatha Realty was founded on the conviction that property advisory must combine the intellectual rigor of academic research with the unshakeable ethics of ancient Indian dharma."
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-4 rounded-xl bg-[#0D0D0E] border border-[#27272A] text-center">
                <span className="font-serif text-xl font-bold text-white">20+ Yrs</span>
                <p className="text-[10px] text-[#71717A]">Academic & Industry Mentorship</p>
              </div>
              <div className="p-4 rounded-xl bg-[#0D0D0E] border border-[#27272A] text-center">
                <span className="font-serif text-xl font-bold text-amber-300">100%</span>
                <p className="text-[10px] text-[#71717A]">Verified Title Commitment</p>
              </div>
              <div className="p-4 rounded-xl bg-[#0D0D0E] border border-[#27272A] text-center">
                <span className="font-serif text-xl font-bold text-emerald-400">₹500Cr+</span>
                <p className="text-[10px] text-[#71717A]">Client Capital Advised Safely</p>
              </div>
            </div>
          </div>

          {/* Portrait Placeholder Card (4 cols) */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="p-1 rounded-2xl bg-gradient-to-b from-[#27272A] to-transparent shadow-xl">
              <div className="w-64 h-80 rounded-2xl overflow-hidden bg-[#0D0D0E] border border-[#27272A] flex flex-col items-center justify-center p-6 text-center space-y-3">
                <div className="w-20 h-20 rounded-full bg-[#161618] border-2 border-amber-400/60 flex items-center justify-center text-amber-300 font-serif text-3xl font-bold shadow-lg">
                  PS
                </div>
                <div>
                  <h3 className="font-serif font-bold text-white text-base">Prof. Prashant Sharma</h3>
                  <p className="text-xs text-amber-300 font-medium">Founder & Academician</p>
                </div>
                <p className="text-[11px] text-[#71717A] leading-normal">
                  "Tradition in Trust. Intelligence in Property."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* The 5 Pillars of Shrinatha Realty */}
      <div className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            The 5 Pillars of Our Professional Dharma
          </h2>
          <p className="text-xs text-[#71717A] max-w-xl mx-auto">
            Grounded in timeless Indian values, driving modern proptech transparency.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {fivePillars.map((pillar, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-[#111112] border border-[#27272A] hover:border-amber-400/40 transition space-y-2 flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-mono font-bold text-amber-400 block mb-1">
                  PILLAR 0{idx + 1}
                </span>
                <h3 className="font-serif font-bold text-sm text-white">
                  {pillar.sanskrit}
                </h3>
                <h4 className="text-xs font-semibold text-amber-300 mb-2">
                  {pillar.english}
                </h4>
                <p className="text-xs text-[#71717A] leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
