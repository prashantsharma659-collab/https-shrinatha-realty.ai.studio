import React, { useState, useEffect, useRef } from 'react';
import { 
  Bell, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  ExternalLink, 
  Filter, 
  SlidersHorizontal, 
  MapPin, 
  Zap, 
  Plane, 
  Cpu, 
  Droplet, 
  ShieldCheck, 
  Building2, 
  Share2, 
  X, 
  ChevronRight, 
  Check, 
  ArrowRight,
  TrendingUp,
  AlertTriangle,
  Info,
  Calendar,
  Flame,
  Calculator,
  BellRing,
  ArrowUpRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { 
  VolatilityAlertItem, 
  INITIAL_VOLATILITY_ALERTS, 
  DHOLERA_SEGMENTS 
} from '../dholera/MarketVolatilityAlerts';

export interface DholeraAlertItem {
  id: string;
  title: string;
  category: 'roads' | 'aviation' | 'semiconductor' | 'utilities' | 'zoning' | 'energy';
  zone: string;
  budgetTier: 'all' | 'budget' | 'mid' | 'premium';
  authority: string;
  gazetteRef: string;
  date: string;
  timestampDaysAgo: string;
  status: 'In Progress' | 'Target Met' | 'Critical Notice' | 'Upcoming';
  summary: string;
  impactOnValue: string;
  isRead: boolean;
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM';
}

export interface InvestmentPreferences {
  zones: string[];
  budgetTier: string;
  propertyTypes: string[];
  interestCategories: string[];
  receiveInstantWhatsApp: boolean;
  monitoredSegmentIds: string[];
  roiSensitivityThreshold: number;
  pushNotificationsEnabled: boolean;
}

const DEFAULT_PREFERENCES: InvestmentPreferences = {
  zones: ['TP1 (Town Planning 1)', 'TP2 (Town Planning 2)', 'Activation Zone'],
  budgetTier: 'mid', // 'budget' | 'mid' | 'premium' | 'all'
  propertyTypes: ['Residential Plot', 'Commercial Plot'],
  interestCategories: ['roads', 'aviation', 'semiconductor', 'utilities', 'zoning'],
  receiveInstantWhatsApp: true,
  monitoredSegmentIds: ['tp1-res-plots', 'tp2-comm-expressway', 'airport-influence'],
  roiSensitivityThreshold: 2.0,
  pushNotificationsEnabled: true
};

export const DHOLERA_PROJECT_UPDATES: DholeraAlertItem[] = [
  {
    id: 'upd-1',
    title: 'Tata Semiconductor ₹91,000 Cr Fab: Heavy Cleanroom Foundation Work Initiated',
    category: 'semiconductor',
    zone: 'Activation Zone',
    budgetTier: 'all',
    authority: 'Tata Electronics / India Semiconductor Mission',
    gazetteRef: 'MeitY/ISM/TATA-FAB/2026/01',
    date: 'August 2026',
    timestampDaysAgo: 'Today',
    status: 'Critical Notice',
    summary: 'Deep seismic pile foundation and anti-vibration slab pouring underway across 160 acres. First commercial microchip production target set for Q4 2026.',
    impactOnValue: 'Residential plot inquiries in adjoining TP1 & TP2 up 42% this month due to incoming vendor engineering workforce.',
    isRead: false,
    priority: 'CRITICAL',
  },
  {
    id: 'upd-2',
    title: 'Ahmedabad-Dholera Expressway: Grade-Separated Cloverleaf 2 Asphalt Paving Complete',
    category: 'roads',
    zone: 'TP1 (Town Planning 1)',
    budgetTier: 'mid',
    authority: 'NHAI / DSIRDA Town Planning Board',
    gazetteRef: 'NHAI/PIU-DHO/2026/03',
    date: 'August 2026',
    timestampDaysAgo: '1 day ago',
    status: 'In Progress',
    summary: 'Interchange 2 cloverleaf connecting NH-751 directly into TP1 55m central spine has finished final wear bituminous layer. Direct transit to SG Highway cut to 45 mins.',
    impactOnValue: 'Immediate appreciation for TP1 Highway frontage plots and plotted gated layouts.',
    isRead: false,
    priority: 'HIGH',
  },
  {
    id: 'upd-3',
    title: 'Dholera Navagam International Airport: 3,200m Cargo & Passenger Runway Calibration Complete',
    category: 'aviation',
    zone: 'Airport Influence Zone',
    budgetTier: 'premium',
    authority: 'Airports Authority of India (AAI) / DIACL',
    gazetteRef: 'AAI/DIACL/AIRPORT-DHO/04',
    date: 'August 2026',
    timestampDaysAgo: '3 days ago',
    status: 'Upcoming',
    summary: 'Instrument Landing System (ILS CAT-IIIB) flight calibration successfully concluded by AAI inspection aircraft. First cargo flights planned for late 2026.',
    impactOnValue: 'High appreciation recorded along the 250m High Speed Airport Metro & Logistics corridor.',
    isRead: false,
    priority: 'HIGH',
  },
  {
    id: 'upd-4',
    title: 'Water Supply Activation: 100 MLD SCADA Smart Potable Pipeline Live',
    category: 'utilities',
    zone: 'Activation Zone',
    budgetTier: 'budget',
    authority: 'Gujarat Water Infrastructure Ltd (GWIL) / DSIRDA',
    gazetteRef: 'GWIL/WTR-GRID/2026/89',
    date: 'August 2026',
    timestampDaysAgo: '5 days ago',
    status: 'Target Met',
    summary: 'Subterranean dual-grid pipeline transmitting Narmada canal potable water and treated recycled zero-discharge water connected to TP1 & TP2 distribution loops.',
    impactOnValue: 'Zero water dependency on tankers for new construction and residential possession.',
    isRead: true,
    priority: 'MEDIUM',
  },
  {
    id: 'upd-5',
    title: 'Town Planning 1 (TP1) Plotted Sector: Final Boundary Pegs & Collector NA Gazette Released',
    category: 'zoning',
    zone: 'TP1 (Town Planning 1)',
    budgetTier: 'mid',
    authority: 'Gujarat Revenue Department / DSIRDA TP Board',
    gazetteRef: 'GUJ/REV/TP1-DHO/2026/18',
    date: 'August 2026',
    timestampDaysAgo: '1 week ago',
    status: 'Target Met',
    summary: 'Revenue authority has issued Section 65 NA title confirmation and physical peg markers for all sanctioned private residential and commercial sub-plots in TP1.',
    impactOnValue: '100% legal immunity and immediate registry / builder sanction approval for plot owners.',
    isRead: true,
    priority: 'HIGH',
  },
  {
    id: 'upd-6',
    title: '5,000 MW Ultra Mega Solar Park: Phase 3 (500 MW Feeder) Synchronized to Grid',
    category: 'energy',
    zone: 'Solar Park Zone',
    budgetTier: 'all',
    authority: 'Gujarat Power Corporation Ltd (GPCL)',
    gazetteRef: 'GPCL/SOLAR-DHO/PH3',
    date: 'August 2026',
    timestampDaysAgo: '10 days ago',
    status: 'Target Met',
    summary: 'Transmission line from 220kV substation energized. Guarantees 100% clean green power tariff at ₹2.40/kWh for smart city residents and industrial data hubs.',
    impactOnValue: 'Positioning Dholera as Asia’s greenest smart city with lowest utility tariffs.',
    isRead: true,
    priority: 'MEDIUM',
  }
];

export const DholeraNotificationBell: React.FC = () => {
  const { setCurrentView, showToast } = useApp();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isPrefModalOpen, setIsPrefModalOpen] = useState<boolean>(false);
  const [activeFilterTab, setActiveFilterTab] = useState<'preference_match' | 'volatility' | 'critical' | 'all'>('preference_match');
  const [expandedAlertId, setExpandedAlertId] = useState<string | null>('upd-1');
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Load Saved Preferences from localStorage
  const [preferences, setPreferences] = useState<InvestmentPreferences>(() => {
    try {
      const saved = localStorage.getItem('shrinatha_dholera_investment_prefs');
      return saved ? { ...DEFAULT_PREFERENCES, ...JSON.parse(saved) } : DEFAULT_PREFERENCES;
    } catch {
      return DEFAULT_PREFERENCES;
    }
  });

  // Alerts state with read/unread tracking
  const [alerts, setAlerts] = useState<DholeraAlertItem[]>(() => {
    try {
      const saved = localStorage.getItem('shrinatha_dholera_alerts_state');
      return saved ? JSON.parse(saved) : DHOLERA_PROJECT_UPDATES;
    } catch {
      return DHOLERA_PROJECT_UPDATES;
    }
  });

  // Volatility Alerts state
  const [volatilityAlerts, setVolatilityAlerts] = useState<VolatilityAlertItem[]>(() => {
    try {
      const saved = localStorage.getItem('shrinatha_dholera_volatility_alerts');
      return saved ? JSON.parse(saved) : INITIAL_VOLATILITY_ALERTS;
    } catch {
      return INITIAL_VOLATILITY_ALERTS;
    }
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('shrinatha_dholera_alerts_state', JSON.stringify(alerts));
  }, [alerts]);

  useEffect(() => {
    localStorage.setItem('shrinatha_dholera_investment_prefs', JSON.stringify(preferences));
  }, [preferences]);

  useEffect(() => {
    localStorage.setItem('shrinatha_dholera_volatility_alerts', JSON.stringify(volatilityAlerts));
  }, [volatilityAlerts]);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Check if an alert matches user preferences
  const matchesPreferences = (alert: DholeraAlertItem) => {
    const zoneMatch = preferences.zones.some(z => 
      alert.zone.toLowerCase().includes(z.toLowerCase()) || z.toLowerCase().includes(alert.zone.toLowerCase())
    );
    const categoryMatch = preferences.interestCategories.includes(alert.category);
    const budgetMatch = preferences.budgetTier === 'all' || alert.budgetTier === 'all' || alert.budgetTier === preferences.budgetTier;
    
    return zoneMatch || categoryMatch || budgetMatch;
  };

  // Filter volatility alerts based on monitored segments and sensitivity
  const matchedVolatilityAlerts = volatilityAlerts.filter(v => {
    const isMonitored = (preferences.monitoredSegmentIds || []).includes(v.segmentId);
    const passesThreshold = Math.abs(v.roiShift.netShift) >= (preferences.roiSensitivityThreshold || 1.0);
    return isMonitored && passesThreshold;
  });

  // Filter alerts based on active tab
  const displayedAlerts = alerts.filter(alert => {
    if (activeFilterTab === 'critical') {
      return alert.priority === 'CRITICAL' || alert.status === 'Critical Notice';
    }
    if (activeFilterTab === 'preference_match') {
      return matchesPreferences(alert);
    }
    return true; // 'all'
  });

  const unreadMilestonesCount = alerts.filter(a => !a.isRead && matchesPreferences(a)).length;
  const unreadVolatilityCount = matchedVolatilityAlerts.filter(v => !v.isRead).length;
  const unreadCount = unreadMilestonesCount + unreadVolatilityCount;

  const markAllAsRead = () => {
    setAlerts(prev => prev.map(a => ({ ...a, isRead: true })));
    setVolatilityAlerts(prev => prev.map(v => ({ ...v, isRead: true })));
    showToast('All Dholera SIR project & volatility updates marked as read');
  };

  const markAsRead = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, isRead: true } : a));
  };

  const markVolatilityRead = (id: string) => {
    setVolatilityAlerts(prev => prev.map(v => v.id === id ? { ...v, isRead: true } : v));
  };

  const handleOpenDholeraHub = (alert: DholeraAlertItem) => {
    markAsRead(alert.id);
    setIsOpen(false);
    setCurrentView('dholera');
    showToast(`Navigating to Dholera SIR Hub for: ${alert.title}`);
  };

  const handleShareWhatsApp = (alert: DholeraAlertItem) => {
    const text = encodeURIComponent(
      `🏛️ *Dholera SIR Infrastructure Update:*\n\n` +
      `*${alert.title}*\n\n` +
      `📍 *Zone:* ${alert.zone}\n` +
      `🏛️ *Authority:* ${alert.authority}\n` +
      `📜 *Gazette Ref:* ${alert.gazetteRef}\n\n` +
      `💡 *Key Milestone:* ${alert.summary}\n\n` +
      `📈 *Investment Impact:* ${alert.impactOnValue}\n\n` +
      `Verified by Shrinatha Realty Dholera Intelligence Cell.`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
    showToast('Opening WhatsApp to share verified milestone bulletin');
  };

  const handleShareVolatilityWhatsApp = (vAlert: VolatilityAlertItem) => {
    markVolatilityRead(vAlert.id);
    const text = encodeURIComponent(
      `📊 *Dholera SIR Market Volatility Alert*\n\n` +
      `🏢 *Segment:* ${vAlert.segmentName}\n` +
      `⚡ *Trigger:* ${vAlert.newsHeadline}\n\n` +
      `📈 *Projected ROI Shift:* ${vAlert.roiShift.previousRoiPercent}% ➔ *${vAlert.roiShift.updatedRoiPercent}%* (+${vAlert.roiShift.netShift}%)\n` +
      `💰 *Updated 5-Yr Val Target:* ${vAlert.projectedValueShift.projectedYear5Val}\n\n` +
      `💡 *Actionable Advice:* ${vAlert.advisorActionSummary}\n\n` +
      `Verified by Shrinatha Realty Intelligence Cell.`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
    showToast('Opening WhatsApp with Market Volatility Bulletin');
  };

  const toggleZonePreference = (zone: string) => {
    setPreferences(prev => {
      const exists = prev.zones.includes(zone);
      return {
        ...prev,
        zones: exists ? prev.zones.filter(z => z !== zone) : [...prev.zones, zone]
      };
    });
  };

  const toggleCategoryPreference = (cat: string) => {
    setPreferences(prev => {
      const exists = prev.interestCategories.includes(cat);
      return {
        ...prev,
        interestCategories: exists ? prev.interestCategories.filter(c => c !== cat) : [...prev.interestCategories, cat]
      };
    });
  };

  const toggleSegmentPreference = (segId: string) => {
    setPreferences(prev => {
      const current = prev.monitoredSegmentIds || [];
      const exists = current.includes(segId);
      return {
        ...prev,
        monitoredSegmentIds: exists ? current.filter(s => s !== segId) : [...current, segId]
      };
    });
  };

  const getCategoryIcon = (category: DholeraAlertItem['category']) => {
    switch (category) {
      case 'semiconductor':
        return <Cpu className="w-3.5 h-3.5 text-rose-600" />;
      case 'roads':
        return <TrendingUp className="w-3.5 h-3.5 text-amber-600" />;
      case 'aviation':
        return <Plane className="w-3.5 h-3.5 text-blue-600" />;
      case 'utilities':
        return <Droplet className="w-3.5 h-3.5 text-cyan-600" />;
      case 'zoning':
        return <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />;
      case 'energy':
        return <Zap className="w-3.5 h-3.5 text-amber-500" />;
      default:
        return <Building2 className="w-3.5 h-3.5 text-slate-600" />;
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Bell Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        title="Dholera SIR Live Infrastructure & Milestone Alerts"
        aria-label="Dholera SIR Notifications"
        className={`relative p-2 rounded-xl border transition cursor-pointer flex items-center justify-center ${
          isOpen
            ? 'bg-amber-100 border-amber-400 text-amber-900 shadow-sm'
            : 'bg-white hover:bg-[#FAF3E0] text-[#5E5343] hover:text-[#1F180E] border-[#D8CAAB] shadow-xs'
        }`}
      >
        <Bell className={`w-4 h-4 ${unreadCount > 0 ? 'text-amber-700 animate-bounce' : 'text-slate-600'}`} />
        
        {/* Unread Badge */}
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full bg-gradient-to-r from-rose-600 to-amber-600 text-white text-[10px] font-bold flex items-center justify-center shadow-md animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {/* DROPDOWN MENU */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 md:w-[440px] bg-[#FFFDF7] border border-[#E5DAC1] rounded-2xl shadow-2xl z-50 overflow-hidden text-[#241E15] animate-fadeIn">
          {/* Top Header */}
          <div className="bg-[#FAF6EC] border-b border-[#E5DAC1] p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-amber-100 border border-amber-300 flex items-center justify-center text-[#8C4A00]">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="font-serif font-bold text-xs sm:text-sm text-[#1F180E]">
                    Dholera SIR Intelligence & Alerts
                  </h4>
                  <span className="px-1.5 py-0.2 rounded bg-amber-100 text-[#8C4A00] text-[9px] font-bold border border-amber-300">
                    Live Feed
                  </span>
                </div>
                <p className="text-[10px] text-[#6E6252]">
                  Milestones, Gazettes & Market Volatility ROI Shifts
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsPrefModalOpen(true)}
                title="Edit Investment Preferences & Target Zones"
                className="p-1.5 rounded-lg bg-white hover:bg-amber-50 border border-[#D8CAAB] text-[#8C4A00] text-xs font-semibold flex items-center gap-1 transition cursor-pointer"
              >
                <SlidersHorizontal className="w-3 h-3" />
                <span className="text-[10px]">Filter</span>
              </button>

              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  title="Mark all as read"
                  className="p-1.5 rounded-lg bg-white hover:bg-slate-100 border border-[#D8CAAB] text-slate-600 text-xs transition cursor-pointer"
                >
                  <Check className="w-3 h-3" />
                </button>
              )}

              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* User Investment Preference Chips Ribbon */}
          <div className="bg-[#F5EFE0] px-3.5 py-2 border-b border-[#E5DAC1] flex flex-wrap items-center justify-between gap-1.5 text-[11px]">
            <div className="flex items-center gap-1 overflow-x-auto py-0.5 no-scrollbar">
              <button
                onClick={() => setActiveFilterTab('preference_match')}
                className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition flex items-center gap-1 whitespace-nowrap cursor-pointer ${
                  activeFilterTab === 'preference_match'
                    ? 'bg-[#8C4A00] text-white shadow-xs'
                    : 'bg-white text-[#5E5343] hover:text-[#1F180E] border border-[#D8CAAB]'
                }`}
              >
                <span>🎯 Matched ({alerts.filter(matchesPreferences).length})</span>
              </button>

              <button
                onClick={() => setActiveFilterTab('volatility')}
                className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition flex items-center gap-1 whitespace-nowrap cursor-pointer ${
                  activeFilterTab === 'volatility'
                    ? 'bg-gradient-to-r from-amber-600 to-emerald-700 text-white shadow-xs'
                    : 'bg-white text-[#8C4A00] hover:text-[#1F180E] border border-amber-400/60'
                }`}
              >
                <Zap className="w-3 h-3 text-amber-500" />
                <span>⚡ Volatility ({matchedVolatilityAlerts.length})</span>
              </button>

              <button
                onClick={() => setActiveFilterTab('critical')}
                className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition flex items-center gap-1 whitespace-nowrap cursor-pointer ${
                  activeFilterTab === 'critical'
                    ? 'bg-rose-700 text-white shadow-xs'
                    : 'bg-white text-[#5E5343] hover:text-[#1F180E] border border-[#D8CAAB]'
                }`}
              >
                <span>🔥 Critical</span>
              </button>

              <button
                onClick={() => setActiveFilterTab('all')}
                className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition flex items-center gap-1 whitespace-nowrap cursor-pointer ${
                  activeFilterTab === 'all'
                    ? 'bg-[#1E3A8A] text-white shadow-xs'
                    : 'bg-white text-[#5E5343] hover:text-[#1F180E] border border-[#D8CAAB]'
                }`}
              >
                <span>All ({alerts.length})</span>
              </button>
            </div>

            <span className="text-[10px] text-[#8C4A00] font-medium hidden sm:inline truncate max-w-[110px]">
              {preferences.zones[0]}
            </span>
          </div>

          {/* VOLATILITY TAB RENDER */}
          {activeFilterTab === 'volatility' ? (
            <div className="max-h-[380px] overflow-y-auto divide-y divide-[#E5DAC1]/60">
              <div className="p-3 bg-gradient-to-r from-amber-500/10 to-emerald-500/10 border-b border-amber-200 text-xs text-[#5E5343] flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-amber-900 font-bold text-[11px]">
                  <Flame className="w-3.5 h-3.5 text-amber-600" />
                  <span>Macro Volatility & ROI Shift Alerts</span>
                </div>
                <span className="text-[10px] text-slate-500">
                  Threshold: ≥{preferences.roiSensitivityThreshold || 2.0}%
                </span>
              </div>

              {matchedVolatilityAlerts.length > 0 ? (
                matchedVolatilityAlerts.map(vAlert => {
                  return (
                    <div
                      key={vAlert.id}
                      className={`p-3.5 transition text-left ${
                        vAlert.isRead ? 'bg-[#FFFDF7]' : 'bg-amber-50/70 ring-1 ring-amber-300/50'
                      } hover:bg-[#FAF6EC]`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-amber-100 text-amber-900 border border-amber-300">
                            {vAlert.segmentName}
                          </span>

                          <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 text-[10px] font-bold font-mono">
                            <ArrowUpRight className="w-3 h-3 text-emerald-700" />
                            <span>+{vAlert.roiShift.netShift}% ROI Shift</span>
                          </span>

                          <span className="text-[10px] text-slate-400 font-mono">
                            {vAlert.timestamp}
                          </span>
                        </div>

                        <h5 className="font-serif font-bold text-xs text-[#1F180E] leading-snug">
                          {vAlert.newsHeadline}
                        </h5>

                        <p className="text-[11px] text-[#5E5343] leading-relaxed">
                          {vAlert.economicTrigger}
                        </p>

                        <div className="p-2 rounded-xl bg-white border border-[#D8CAAB] flex items-center justify-between text-xs">
                          <div className="space-y-0.5">
                            <span className="text-[10px] text-slate-500 block">5-Yr CAGR Shift:</span>
                            <div className="font-mono font-bold text-emerald-700 text-xs">
                              {vAlert.roiShift.previousRoiPercent}% ➔ {vAlert.roiShift.updatedRoiPercent}%/yr
                            </div>
                          </div>

                          <div className="text-right space-y-0.5">
                            <span className="text-[10px] text-slate-500 block">5-Yr Target Value:</span>
                            <span className="font-mono font-bold text-[#8C4A00] text-xs">
                              {vAlert.projectedValueShift.projectedYear5Val}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-1">
                          <button
                            onClick={() => {
                              markVolatilityRead(vAlert.id);
                              setIsOpen(false);
                              setCurrentView('roi-calculator');
                              showToast(`Opening ROI Calculator for ${vAlert.segmentName}`);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-[#8C4A00] hover:bg-[#733C00] text-white font-bold text-[10px] flex items-center gap-1 transition cursor-pointer"
                          >
                            <Calculator className="w-3 h-3" />
                            <span>Recalculate ROI</span>
                          </button>

                          <button
                            onClick={() => handleShareVolatilityWhatsApp(vAlert)}
                            className="px-2.5 py-1 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-[10px] flex items-center gap-1 transition cursor-pointer"
                          >
                            <Share2 className="w-3 h-3" />
                            <span>WhatsApp Bulletin</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="p-8 text-center text-slate-500 space-y-2">
                  <Zap className="w-6 h-6 text-amber-500 mx-auto" />
                  <p className="text-xs font-semibold text-slate-700">No Volatility Shocks Above Sensitivity</p>
                  <p className="text-[11px] text-slate-400">
                    Your monitored Dholera property segments are currently stable within baseline projections.
                  </p>
                </div>
              )}
            </div>
          ) : (
            /* STANDARD NOTIFICATIONS SCROLLABLE LIST */
            <div className="max-h-[360px] overflow-y-auto divide-y divide-[#E5DAC1]/60">
              {displayedAlerts.length > 0 ? (
                displayedAlerts.map(alert => {
                  const isExpanded = expandedAlertId === alert.id;
                  const isMatched = matchesPreferences(alert);

                  return (
                    <div
                      key={alert.id}
                      className={`p-3.5 transition text-left ${
                        alert.isRead ? 'bg-[#FFFDF7]' : 'bg-[#FAF3E0]/70'
                      } hover:bg-[#FAF6EC]`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2.5 flex-1">
                          <div className="w-7 h-7 rounded-lg bg-white border border-[#D8CAAB] flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                            {getCategoryIcon(alert.category)}
                          </div>

                          <div className="space-y-1 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="px-1.5 py-0.2 rounded text-[9px] font-bold uppercase bg-white border border-[#D8CAAB] text-[#5E5343]">
                                {alert.zone}
                              </span>
                              
                              {isMatched && (
                                <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-emerald-100 text-emerald-900 border border-emerald-300">
                                  Match
                                </span>
                              )}

                              {alert.priority === 'CRITICAL' && (
                                <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-rose-100 text-rose-900 border border-rose-300">
                                  Priority
                                </span>
                              )}

                              <span className="text-[10px] text-slate-400 font-mono ml-auto">
                                {alert.timestampDaysAgo}
                              </span>
                            </div>

                            <h5 
                              onClick={() => {
                                setExpandedAlertId(isExpanded ? null : alert.id);
                                markAsRead(alert.id);
                              }}
                              className="font-serif font-bold text-xs text-[#1F180E] hover:text-[#8C4A00] cursor-pointer leading-snug"
                            >
                              {alert.title}
                            </h5>

                            <p className="text-[11px] text-[#5E5343] leading-relaxed line-clamp-2">
                              {alert.summary}
                            </p>

                            {/* Expanded Details & Investment Impact */}
                            {isExpanded && (
                              <div className="mt-2.5 p-2.5 rounded-xl bg-white border border-[#D8CAAB] space-y-2 text-[11px] animate-fadeIn">
                                <div className="flex items-center justify-between text-[10px] text-[#6E6252] border-b border-slate-100 pb-1.5">
                                  <span>🏛️ Authority: <strong>{alert.authority}</strong></span>
                                  <span className="font-mono text-slate-400">{alert.gazetteRef}</span>
                                </div>

                                <div className="p-2 rounded-lg bg-amber-50/80 border border-amber-200/80 text-amber-900 space-y-0.5">
                                  <span className="font-bold text-[10px] uppercase tracking-wider block flex items-center gap-1">
                                    <TrendingUp className="w-3 h-3 text-amber-700" />
                                    <span>Land Value & Appreciation Impact:</span>
                                  </span>
                                  <p className="text-[11px] leading-relaxed">
                                    {alert.impactOnValue}
                                  </p>
                                </div>

                                <div className="flex items-center justify-between gap-2 pt-1">
                                  <button
                                    onClick={() => handleShareWhatsApp(alert)}
                                    className="px-2.5 py-1 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-[10px] flex items-center gap-1 transition cursor-pointer"
                                  >
                                    <Share2 className="w-3 h-3" />
                                    <span>WhatsApp Bulletin</span>
                                  </button>

                                  <button
                                    onClick={() => handleOpenDholeraHub(alert)}
                                    className="px-2.5 py-1 rounded-lg bg-[#8C4A00] hover:bg-[#A85807] text-white font-bold text-[10px] flex items-center gap-1 transition cursor-pointer"
                                  >
                                    <span>View on Dholera Hub</span>
                                    <ChevronRight className="w-3 h-3" />
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        {!alert.isRead && (
                          <div className="w-2 h-2 rounded-full bg-amber-600 shrink-0 mt-1.5" title="Unread update" />
                        )}
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="p-8 text-center text-slate-500 space-y-2">
                  <Info className="w-6 h-6 text-slate-400 mx-auto" />
                  <p className="text-xs font-semibold text-slate-700">No updates matching current filters</p>
                  <p className="text-[11px] text-slate-400">
                    Switch to "All" or customize your investment preference parameters below.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Bottom Footer Actions */}
          <div className="bg-[#FAF6EC] border-t border-[#E5DAC1] p-3 flex items-center justify-between text-xs">
            <button
              onClick={() => {
                setIsOpen(false);
                setCurrentView('dholera');
              }}
              className="text-[#8C4A00] hover:underline font-bold text-[11px] flex items-center gap-1 cursor-pointer"
            >
              <span>Open Dholera SIR Master Hub</span>
              <ArrowRight className="w-3 h-3" />
            </button>

            <button
              onClick={() => setIsPrefModalOpen(true)}
              className="text-[11px] text-[#5E5343] hover:text-[#1F180E] font-medium flex items-center gap-1 cursor-pointer"
            >
              <SlidersHorizontal className="w-3 h-3 text-amber-700" />
              <span>Configure Alerts</span>
            </button>
          </div>
        </div>
      )}

      {/* PREFERENCE & VOLATILITY CUSTOMIZATION MODAL */}
      {isPrefModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fadeIn">
          <div className="bg-[#FFFDF7] border border-[#E5DAC1] rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden text-[#241E15]">
            {/* Modal Header */}
            <div className="bg-[#FAF6EC] border-b border-[#E5DAC1] p-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-amber-100 border border-amber-300 flex items-center justify-center text-[#8C4A00]">
                  <SlidersHorizontal className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-sm text-[#1F180E]">
                    Dholera SIR Investment & Volatility Preferences
                  </h3>
                  <p className="text-[10px] text-[#6E6252]">
                    Configure real-time push notifications & monitored property segments
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsPrefModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Form */}
            <div className="p-5 space-y-4 text-xs max-h-[75vh] overflow-y-auto">
              {/* Monitored Property Segments for Volatility Engine */}
              <div className="p-3.5 rounded-xl bg-gradient-to-br from-[#FAF3E0] to-[#FAF6EC] border border-[#D8CAAB] space-y-2">
                <div className="flex items-center justify-between">
                  <label className="font-bold text-[#8C4A00] flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-amber-600" />
                    <span>Monitored Segments for Market Volatility Alerts</span>
                  </label>
                  <span className="text-[10px] text-emerald-800 font-bold bg-emerald-100 px-1.5 py-0.2 rounded border border-emerald-300">
                    Push Enabled
                  </span>
                </div>
                <p className="text-[10px] text-[#6E6252] leading-tight">
                  Select which Dholera property segments trigger instant notifications when major economic news shifts projected ROI:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  {DHOLERA_SEGMENTS.map(seg => {
                    const isMonitored = (preferences.monitoredSegmentIds || []).includes(seg.id);
                    return (
                      <button
                        key={seg.id}
                        type="button"
                        onClick={() => toggleSegmentPreference(seg.id)}
                        className={`p-2 rounded-xl border text-left transition cursor-pointer flex items-center justify-between text-[10px] ${
                          isMonitored
                            ? 'bg-[#FAF3E0] border-[#8C4A00] text-[#8C4A00] font-bold shadow-xs'
                            : 'bg-white hover:bg-slate-50 border-[#D8CAAB] text-[#5E5343]'
                        }`}
                      >
                        <span className="truncate pr-1">{seg.name}</span>
                        {isMonitored && <Check className="w-3 h-3 text-[#8C4A00] shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {/* Sensitivity Slider */}
                <div className="pt-2 border-t border-[#D8CAAB]/60 flex items-center justify-between text-[10px]">
                  <span className="text-[#5E5343]">ROI Shift Sensitivity Threshold:</span>
                  <div className="flex items-center gap-1">
                    {[1.0, 2.0, 4.0].map(val => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setPreferences(prev => ({ ...prev, roiSensitivityThreshold: val }))}
                        className={`px-2 py-0.5 rounded-md font-bold text-[9px] ${
                          preferences.roiSensitivityThreshold === val
                            ? 'bg-[#8C4A00] text-white'
                            : 'bg-white text-[#5E5343] border border-[#D8CAAB]'
                        }`}
                      >
                        ≥{val}%
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Target Zones */}
              <div className="space-y-2">
                <label className="font-bold text-[#1F180E] block">
                  1. Target Town Planning & Investment Zones
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    'TP1 (Town Planning 1)',
                    'TP2 (Town Planning 2)',
                    'Activation Zone',
                    'Airport Influence Zone',
                    'High Access Corridor',
                    'Solar Park Zone'
                  ].map(zone => {
                    const isSelected = preferences.zones.includes(zone);
                    return (
                      <button
                        key={zone}
                        type="button"
                        onClick={() => toggleZonePreference(zone)}
                        className={`p-2 rounded-xl border text-left transition cursor-pointer flex items-center justify-between text-[11px] ${
                          isSelected
                            ? 'bg-[#FAF3E0] border-[#8C4A00] text-[#8C4A00] font-bold shadow-xs'
                            : 'bg-white hover:bg-slate-50 border-[#D8CAAB] text-[#5E5343]'
                        }`}
                      >
                        <span>{zone}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#8C4A00]" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Infrastructure Topic Categories */}
              <div className="space-y-2">
                <label className="font-bold text-[#1F180E] block">
                  2. Infrastructure Topics of Interest
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'semiconductor', label: 'Tata Microchip Fab' },
                    { id: 'roads', label: 'Expressway & Bridges' },
                    { id: 'aviation', label: 'International Airport' },
                    { id: 'utilities', label: 'Water & SCADA' },
                    { id: 'zoning', label: 'Collector Title / NA' },
                    { id: 'energy', label: 'Green Solar Grid' },
                  ].map(cat => {
                    const isSelected = preferences.interestCategories.includes(cat.id);
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => toggleCategoryPreference(cat.id)}
                        className={`p-2 rounded-xl border text-center transition cursor-pointer text-[10px] ${
                          isSelected
                            ? 'bg-[#FAF3E0] border-[#8C4A00] text-[#8C4A00] font-bold'
                            : 'bg-white hover:bg-slate-50 border-[#D8CAAB] text-[#5E5343]'
                        }`}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Budget Focus Tier */}
              <div className="space-y-2">
                <label className="font-bold text-[#1F180E] block">
                  3. Target Investment Budget Tier
                </label>
                <div className="grid grid-cols-4 gap-2 text-center text-[10px]">
                  {[
                    { id: 'budget', label: 'Sub-₹25L', desc: 'Plotted Entry' },
                    { id: 'mid', label: '₹25L - ₹75L', desc: 'Prime Residential' },
                    { id: 'premium', label: '₹75L - ₹2.5Cr', desc: 'Highway Commercial' },
                    { id: 'all', label: 'All Budgets', desc: 'Institutional' }
                  ].map(b => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setPreferences(prev => ({ ...prev, budgetTier: b.id }))}
                      className={`p-2 rounded-xl border transition cursor-pointer ${
                        preferences.budgetTier === b.id
                          ? 'bg-[#8C4A00] text-white border-[#8C4A00] font-bold'
                          : 'bg-white hover:bg-slate-50 border-[#D8CAAB] text-[#5E5343]'
                      }`}
                    >
                      <span className="block font-bold">{b.label}</span>
                      <span className="text-[9px] opacity-80">{b.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-[#FAF6EC] border-t border-[#E5DAC1] p-4 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  setPreferences(DEFAULT_PREFERENCES);
                  showToast('Reset to default Dholera investment preferences');
                }}
                className="px-3 py-2 rounded-xl bg-white hover:bg-slate-100 border border-[#D8CAAB] text-[#5E5343] text-xs font-semibold cursor-pointer"
              >
                Reset Defaults
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsPrefModalOpen(false);
                  showToast('Dholera investment & volatility preferences saved! Feed updated.');
                }}
                className="px-4 py-2 rounded-xl bg-[#8C4A00] hover:bg-[#A85807] text-white text-xs font-bold transition flex items-center gap-1.5 shadow-sm cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Apply & Save Preferences</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
