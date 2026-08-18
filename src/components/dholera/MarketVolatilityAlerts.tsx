import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  Sparkles, 
  Bell, 
  BellRing, 
  Zap, 
  ShieldCheck, 
  Cpu, 
  Plane, 
  Building2, 
  Activity, 
  Share2, 
  Copy, 
  Check, 
  ExternalLink, 
  RotateCcw, 
  SlidersHorizontal, 
  ArrowUpRight, 
  ArrowDownRight, 
  Calculator, 
  Info, 
  Flame,
  Layers,
  ChevronRight,
  Filter,
  CheckCircle2,
  Volume2,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export interface MonitoredSegment {
  id: string;
  name: string;
  zone: string;
  propertyType: string;
  currentAvgPrice: string;
  baseAnnualRoi: number; // Base %
  volatilityRating: 'HIGH' | 'MEDIUM' | 'STABLE';
  keyCatalyst: string;
  icon: React.ReactNode;
}

export interface VolatilityAlertItem {
  id: string;
  segmentId: string;
  segmentName: string;
  zone: string;
  newsHeadline: string;
  economicTrigger: string;
  newsSource: string;
  date: string;
  timestamp: string;
  severity: 'HIGH_SURGE' | 'MODERATE_GAIN' | 'STABILIZATION' | 'DOWNWARD_PRESSURE';
  roiShift: {
    previousRoiPercent: number;
    updatedRoiPercent: number;
    netShift: number; // e.g. +5.6%
    shiftDirection: 'surge' | 'increase' | 'neutral' | 'decrease';
    catalystType: 'Capex Inflow' | 'Expressway Transit' | 'Airport Cargo Testing' | 'Zoning Gazette' | 'Power Tariff';
  };
  projectedValueShift: {
    currentPricePerSqYd: string;
    projectedYear5Val: string;
    previousYear5Val: string;
  };
  advisorActionSummary: string;
  isRead: boolean;
}

export const DHOLERA_SEGMENTS: MonitoredSegment[] = [
  {
    id: 'tp1-res-plots',
    name: 'TP1 Residential Plotted Enclaves',
    zone: 'Town Planning 1 (TP1)',
    propertyType: 'Residential NA Plot',
    currentAvgPrice: '₹7,500 / sq.yd',
    baseAnnualRoi: 18.2,
    volatilityRating: 'HIGH',
    keyCatalyst: 'NH-751 Expressway Interchange 2 direct link & Tata Fab workforce housing demand',
    icon: <Building2 className="w-4 h-4 text-amber-500" />
  },
  {
    id: 'tp2-comm-expressway',
    name: 'TP2 Expressway Commercial Corridors',
    zone: 'Town Planning 2 (TP2)',
    propertyType: 'Commercial Showrooms & Offices',
    currentAvgPrice: '₹14,500 / sq.yd',
    baseAnnualRoi: 22.5,
    volatilityRating: 'HIGH',
    keyCatalyst: '55m Central Spine grade separation & high FSI commercial zoning approvals',
    icon: <TrendingUp className="w-4 h-4 text-emerald-500" />
  },
  {
    id: 'activation-industrial',
    name: 'Activation Zone (TP2) Industrial Logistics',
    zone: 'Activation Zone (22.5 Sq. Km)',
    propertyType: 'Industrial & Ancillary Warehousing',
    currentAvgPrice: '₹5,800 / sq.yd',
    baseAnnualRoi: 16.8,
    volatilityRating: 'MEDIUM',
    keyCatalyst: '100 MLD SCADA smart potable grid energized & CETP plug-and-play connections',
    icon: <Cpu className="w-4 h-4 text-rose-500" />
  },
  {
    id: 'airport-influence',
    name: 'Navagam Airport High-Tech Corridor',
    zone: 'Airport Influence Zone',
    propertyType: 'Aviation MRO & Mixed Use Land',
    currentAvgPrice: '₹10,200 / sq.yd',
    baseAnnualRoi: 24.0,
    volatilityRating: 'HIGH',
    keyCatalyst: '3,200m Code 4E cargo runway ILS calibration & 250m High Speed Metro line',
    icon: <Plane className="w-4 h-4 text-blue-500" />
  },
  {
    id: 'solar-park-green',
    name: '5,000 MW Solar Park Ancillary Zone',
    zone: 'Solar Park Zone',
    propertyType: 'Clean Energy & Data Center Land',
    currentAvgPrice: '₹3,600 / sq.yd',
    baseAnnualRoi: 14.5,
    volatilityRating: 'STABLE',
    keyCatalyst: 'Phase 3 (500 MW) 220kV grid synchronization & ₹2.40/kWh green power tariff',
    icon: <Zap className="w-4 h-4 text-amber-400" />
  }
];

export const INITIAL_VOLATILITY_ALERTS: VolatilityAlertItem[] = [
  {
    id: 'vol-01',
    segmentId: 'tp1-res-plots',
    segmentName: 'TP1 Residential Plotted Enclaves',
    zone: 'Town Planning 1 (TP1)',
    newsHeadline: 'Tata Electronics Fast-Tracks Fab Cleanroom civil base across 160 acres in Activation Zone',
    economicTrigger: '₹91,000 Cr Semiconductor Mega Outlay & 20,000+ incoming tech engineer housing inflow',
    newsSource: 'India Semiconductor Mission / MeitY Press Gazette',
    date: '18 Aug 2026',
    timestamp: '1 hour ago',
    severity: 'HIGH_SURGE',
    roiShift: {
      previousRoiPercent: 18.2,
      updatedRoiPercent: 23.8,
      netShift: 5.6,
      shiftDirection: 'surge',
      catalystType: 'Capex Inflow'
    },
    projectedValueShift: {
      currentPricePerSqYd: '₹7,500 / sq.yd',
      projectedYear5Val: '₹21,800 / sq.yd',
      previousYear5Val: '₹17,300 / sq.yd'
    },
    advisorActionSummary: 'Accelerate plotted acquisition in TP1 sectors within 2 km of central 55m highway before the next quarterly circle rate (Jantarri) hike.',
    isRead: false
  },
  {
    id: 'vol-02',
    segmentId: 'tp2-comm-expressway',
    segmentName: 'TP2 Expressway Commercial Corridors',
    zone: 'Town Planning 2 (TP2)',
    newsHeadline: 'NHAI Confirms 45-Min Commute Benchmark as NH-751 Cloverleaf 2 Finishes Final Asphalt Layer',
    economicTrigger: 'Transit Compression to SG Highway Ahmedabad unlocks high-density corporate leasing',
    newsSource: 'National Highways Authority of India (NHAI) Bulletin',
    date: '17 Aug 2026',
    timestamp: 'Yesterday',
    severity: 'HIGH_SURGE',
    roiShift: {
      previousRoiPercent: 22.5,
      updatedRoiPercent: 27.4,
      netShift: 4.9,
      shiftDirection: 'surge',
      catalystType: 'Expressway Transit'
    },
    projectedValueShift: {
      currentPricePerSqYd: '₹14,500 / sq.yd',
      projectedYear5Val: '₹48,600 / sq.yd',
      previousYear5Val: '₹39,800 / sq.yd'
    },
    advisorActionSummary: 'Recommend commercial plot parcels with approved 2.5–4.0 FSI along Interchange 2 for corporate park pre-leasing.',
    isRead: false
  },
  {
    id: 'vol-03',
    segmentId: 'airport-influence',
    segmentName: 'Navagam Airport High-Tech Corridor',
    zone: 'Airport Influence Zone',
    newsHeadline: 'Airports Authority Completes ILS CAT-IIIB Flight Calibration for 3,200m Cargo Runway',
    economicTrigger: 'Direct air cargo capability for semiconductor chip exports and cold-chain electronics',
    newsSource: 'AAI Flight Inspection Unit / DIACL',
    date: '15 Aug 2026',
    timestamp: '3 days ago',
    severity: 'MODERATE_GAIN',
    roiShift: {
      previousRoiPercent: 24.0,
      updatedRoiPercent: 28.2,
      netShift: 4.2,
      shiftDirection: 'increase',
      catalystType: 'Airport Cargo Testing'
    },
    projectedValueShift: {
      currentPricePerSqYd: '₹10,200 / sq.yd',
      projectedYear5Val: '₹35,300 / sq.yd',
      previousYear5Val: '₹30,000 / sq.yd'
    },
    advisorActionSummary: 'Target logistics and warehousing land in Navagam-Pachham belt before international freight carrier allocations begin.',
    isRead: true
  },
  {
    id: 'vol-04',
    segmentId: 'solar-park-green',
    segmentName: '5,000 MW Solar Park Ancillary Zone',
    zone: 'Solar Park Zone',
    newsHeadline: 'Gujarat Energy Commission Fixes 10-Year Subsidized Green Tariff at ₹2.40/kWh for Dholera Data Hubs',
    economicTrigger: '100% renewable power mandate attracts hyperscale AI data centers and green hydrogen units',
    newsSource: 'GERC / Gujarat Power Corp Gazette',
    date: '12 Aug 2026',
    timestamp: '6 days ago',
    severity: 'MODERATE_GAIN',
    roiShift: {
      previousRoiPercent: 14.5,
      updatedRoiPercent: 17.3,
      netShift: 2.8,
      shiftDirection: 'increase',
      catalystType: 'Power Tariff'
    },
    projectedValueShift: {
      currentPricePerSqYd: '₹3,600 / sq.yd',
      projectedYear5Val: '₹8,000 / sq.yd',
      previousYear5Val: '₹7,100 / sq.yd'
    },
    advisorActionSummary: 'Ideal for ESG-focused institutional investors seeking low entry-ticket acreage with fixed renewable utility economics.',
    isRead: true
  }
];

const STORAGE_KEY_MONITORED = 'shrinatha_dholera_monitored_segments';
const STORAGE_KEY_VOLATILITY = 'shrinatha_dholera_volatility_alerts';
const STORAGE_KEY_PUSH_CONFIG = 'shrinatha_dholera_push_config';

export const MarketVolatilityAlerts: React.FC = () => {
  const { showToast, setCurrentView } = useApp();

  // Monitored Segments Selection
  const [monitoredSegmentIds, setMonitoredSegmentIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_MONITORED);
      return saved ? JSON.parse(saved) : ['tp1-res-plots', 'tp2-comm-expressway', 'airport-influence'];
    } catch {
      return ['tp1-res-plots', 'tp2-comm-expressway', 'airport-influence'];
    }
  });

  // Volatility Alerts List
  const [volatilityAlerts, setVolatilityAlerts] = useState<VolatilityAlertItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_VOLATILITY);
      return saved ? JSON.parse(saved) : INITIAL_VOLATILITY_ALERTS;
    } catch {
      return INITIAL_VOLATILITY_ALERTS;
    }
  });

  // Push Notification & Sensitivity Settings
  const [pushEnabled, setPushEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PUSH_CONFIG);
      return saved ? JSON.parse(saved).pushEnabled : true;
    } catch {
      return true;
    }
  });

  const [roiThreshold, setRoiThreshold] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PUSH_CONFIG);
      return saved ? JSON.parse(saved).roiThreshold : 2.0; // 2.0% threshold
    } catch {
      return 2.0;
    }
  });

  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>('default');
  const [selectedFilterSeverity, setSelectedFilterSeverity] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [selectedAlertForDetail, setSelectedAlertForDetail] = useState<VolatilityAlertItem | null>(null);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_MONITORED, JSON.stringify(monitoredSegmentIds));
  }, [monitoredSegmentIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_VOLATILITY, JSON.stringify(volatilityAlerts));
  }, [volatilityAlerts]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PUSH_CONFIG, JSON.stringify({ pushEnabled, roiThreshold }));
  }, [pushEnabled, roiThreshold]);

  // Check browser Notification API permission
  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setNotificationPermission(Notification.permission);
    }
  }, []);

  const handleRequestPushPermission = async () => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      try {
        const perm = await Notification.requestPermission();
        setNotificationPermission(perm);
        if (perm === 'granted') {
          showToast('🔔 Browser Push Notifications Enabled for Dholera Market Volatility Alerts');
          // Send sample test push
          new Notification('📈 Shrinatha Realty Market Volatility Guard', {
            body: 'You will receive real-time push alerts whenever major economic shifts impact your monitored Dholera property ROI.',
            icon: '/favicon.ico'
          });
        } else {
          showToast('Push permission denied. In-app volatility toasts will still be displayed.');
        }
      } catch (err) {
        showToast('Browser notification request not supported in this iframe environment.');
      }
    } else {
      showToast('Notifications are active via in-app dashboard alerts.');
    }
  };

  const toggleSegmentMonitor = (segmentId: string) => {
    setMonitoredSegmentIds(prev => {
      const exists = prev.includes(segmentId);
      const updated = exists ? prev.filter(id => id !== segmentId) : [...prev, segmentId];
      showToast(exists ? 'Removed segment from real-time volatility monitoring' : 'Added segment to real-time volatility monitoring');
      return updated;
    });
  };

  // Filter alerts matching monitored segments & threshold
  const displayedAlerts = volatilityAlerts.filter(alert => {
    const isMonitored = monitoredSegmentIds.includes(alert.segmentId);
    const passesThreshold = Math.abs(alert.roiShift.netShift) >= roiThreshold;
    const passesSeverity = selectedFilterSeverity === 'all' || alert.severity === selectedFilterSeverity;
    return isMonitored && passesThreshold && passesSeverity;
  });

  const unreadCount = displayedAlerts.filter(a => !a.isRead).length;

  const markAllRead = () => {
    setVolatilityAlerts(prev => prev.map(a => ({ ...a, isRead: true })));
    showToast('All Market Volatility Alerts marked as read');
  };

  const handleCopyMemo = (alert: VolatilityAlertItem) => {
    const memo = `📊 *SHRINATHA REALTY • MARKET VOLATILITY ALERT*\n\n` +
      `🏢 *Segment:* ${alert.segmentName} (${alert.zone})\n` +
      `⚡ *News Trigger:* ${alert.newsHeadline}\n` +
      `🏛️ *Economic Catalyst:* ${alert.economicTrigger}\n` +
      `📈 *ROI Shift Impact:* ${alert.roiShift.previousRoiPercent}% ➔ ${alert.roiShift.updatedRoiPercent}% (${alert.roiShift.netShift > 0 ? '+' : ''}${alert.roiShift.netShift}% Shift)\n` +
      `💰 *5-Yr Projected Valuation:* ${alert.projectedValueShift.projectedYear5Val} (previously ${alert.projectedValueShift.previousYear5Val})\n\n` +
      `💡 *Strategic Investor Recommendation:* ${alert.advisorActionSummary}\n\n` +
      `Verified by Shrinatha Realty Dholera Intelligence Desk.`;

    navigator.clipboard.writeText(memo);
    setCopiedId(alert.id);
    showToast('Volatility Memo copied to clipboard!');
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleShareWhatsApp = (alert: VolatilityAlertItem) => {
    const message = encodeURIComponent(
      `📊 *Dholera SIR Market Volatility Alert*\n\n` +
      `🏢 *Asset Segment:* ${alert.segmentName}\n` +
      `⚡ *Breaking Catalyst:* ${alert.newsHeadline}\n\n` +
      `📈 *Projected 5-Yr ROI Shift:* ${alert.roiShift.previousRoiPercent}% ➔ *${alert.roiShift.updatedRoiPercent}%* (+${alert.roiShift.netShift}%)\n` +
      `💰 *Updated 5-Yr Value Forecast:* ${alert.projectedValueShift.projectedYear5Val}\n\n` +
      `💡 *Actionable Advice:* ${alert.advisorActionSummary}\n\n` +
      `Verified by Shrinatha Realty Intelligence Cell.`
    );
    window.open(`https://wa.me/?text=${message}`, '_blank');
    showToast('Opening WhatsApp with Market Volatility Bulletin');
  };

  // Simulate a live breaking economic news shift
  const handleTriggerSimulatedVolatility = (scenarioIndex: number) => {
    setIsSimulating(true);

    const simulationScenarios: Omit<VolatilityAlertItem, 'id' | 'isRead' | 'timestamp'>[] = [
      {
        segmentId: 'tp1-res-plots',
        segmentName: 'TP1 Residential Plotted Enclaves',
        zone: 'Town Planning 1 (TP1)',
        newsHeadline: 'Taiwan PSMC & Tata Finalize ₹12,000 Cr Tier-1 Chemical & Gas Supplier Cluster in SIR',
        economicTrigger: 'Over 14 Japanese & Taiwanese anchor component vendors acquire contiguous land parcels',
        newsSource: 'Gujarat Industrial Extension Bureau (iNDEXTb)',
        date: 'Just Now',
        severity: 'HIGH_SURGE',
        roiShift: {
          previousRoiPercent: 23.8,
          updatedRoiPercent: 29.5,
          netShift: 5.7,
          shiftDirection: 'surge',
          catalystType: 'Capex Inflow'
        },
        projectedValueShift: {
          currentPricePerSqYd: '₹7,500 / sq.yd',
          projectedYear5Val: '₹27,400 / sq.yd',
          previousYear5Val: '₹21,800 / sq.yd'
        },
        advisorActionSummary: 'Supply scarcity expected in TP1 demarcated residential plots within 90 days. High capital influx anticipated.'
      },
      {
        segmentId: 'airport-influence',
        segmentName: 'Navagam Airport High-Tech Corridor',
        zone: 'Airport Influence Zone',
        newsHeadline: 'Ministry of Civil Aviation Issues Phase 1 International Cargo Operations Gazette for Navagam',
        economicTrigger: 'Designated Special Air Cargo Zone with zero-customs dwell time for electronics exports',
        newsSource: 'MoCA / Airports Authority of India',
        date: 'Just Now',
        severity: 'HIGH_SURGE',
        roiShift: {
          previousRoiPercent: 28.2,
          updatedRoiPercent: 34.0,
          netShift: 5.8,
          shiftDirection: 'surge',
          catalystType: 'Airport Cargo Testing'
        },
        projectedValueShift: {
          currentPricePerSqYd: '₹10,200 / sq.yd',
          projectedYear5Val: '₹44,200 / sq.yd',
          previousYear5Val: '₹35,300 / sq.yd'
        },
        advisorActionSummary: 'Immediate yield spike for land parcels along 250m Expressway Metro corridor.'
      },
      {
        segmentId: 'tp2-comm-expressway',
        segmentName: 'TP2 Expressway Commercial Corridors',
        zone: 'Town Planning 2 (TP2)',
        newsHeadline: 'DSIRDA Approves Additional 1.5 Purchasable FSI for Commercial IT Parks along NH-751 Spine',
        economicTrigger: 'Developers allowed to construct up to 4.0 FSI, increasing commercial floor rental yield density by 38%',
        newsSource: 'DSIRDA Urban Planning & GDCR Board',
        date: 'Just Now',
        severity: 'HIGH_SURGE',
        roiShift: {
          previousRoiPercent: 27.4,
          updatedRoiPercent: 33.6,
          netShift: 6.2,
          shiftDirection: 'surge',
          catalystType: 'Zoning Gazette'
        },
        projectedValueShift: {
          currentPricePerSqYd: '₹14,500 / sq.yd',
          projectedYear5Val: '₹59,200 / sq.yd',
          previousYear5Val: '₹48,600 / sq.yd'
        },
        advisorActionSummary: 'Commercial floor plate valuations leapfrog baseline projections. Premium corporate developers acquiring frontage plots.'
      }
    ];

    const selectedScenario = simulationScenarios[scenarioIndex % simulationScenarios.length];

    setTimeout(() => {
      const newAlert: VolatilityAlertItem = {
        ...selectedScenario,
        id: `vol-sim-${Date.now()}`,
        timestamp: 'Just now',
        isRead: false
      };

      setVolatilityAlerts(prev => [newAlert, ...prev]);
      setIsSimulating(false);

      // Trigger Push Notification if enabled
      if (pushEnabled && typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
        try {
          new Notification(`📈 VOLATILITY ALERT: ${newAlert.segmentName}`, {
            body: `${newAlert.newsHeadline} ➔ Projected ROI shifted by +${newAlert.roiShift.netShift}%!`,
            icon: '/favicon.ico'
          });
        } catch {
          // Ignore iframe sandbox error
        }
      }

      showToast(`⚡ Breaking Market Volatility Alert Dispatched for ${newAlert.segmentName} (+${newAlert.roiShift.netShift}% ROI Shift)`);
    }, 800);
  };

  const getSeverityBadge = (severity: VolatilityAlertItem['severity']) => {
    switch (severity) {
      case 'HIGH_SURGE':
        return { label: 'HIGH ROI SURGE 🔥', bg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' };
      case 'MODERATE_GAIN':
        return { label: 'MODERATE YIELD GAIN 📈', bg: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40' };
      case 'STABILIZATION':
        return { label: 'VALUE CONSOLIDATION ⚖️', bg: 'bg-amber-500/20 text-amber-300 border-amber-500/40' };
      case 'DOWNWARD_PRESSURE':
        return { label: 'SUPPLY PRESSURE ⚠️', bg: 'bg-rose-500/20 text-rose-300 border-rose-500/40' };
    }
  };

  return (
    <div className="space-y-6 text-slate-100">
      {/* HERO BANNER */}
      <div className="p-6 rounded-3xl bg-slate-900/95 border border-amber-500/40 shadow-2xl relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-amber-500/15 via-emerald-500/10 to-transparent blur-3xl pointer-events-none" />

        <div className="flex flex-wrap items-start justify-between gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold mb-2">
              <Zap className="w-3.5 h-3.5" />
              <span>REAL-TIME MACRO ECONOMIC GUARD • PUSH NOTIFICATION ENGINE</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Market Volatility & ROI Shift Alerts
            </h2>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
              Monitors major economic gazettes, semiconductor capex releases, and expressway milestones. Instantly triggers push notifications when macro news shifts the projected 5-Year CAGR of your monitored Dholera property segments.
            </p>
          </div>

          {/* Quick Push Status Toggle & Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleRequestPushPermission}
              className={`px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-2 transition cursor-pointer shadow-sm ${
                notificationPermission === 'granted'
                  ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                  : 'bg-amber-500 hover:bg-amber-400 text-slate-950 border-amber-400'
              }`}
            >
              <BellRing className="w-4 h-4" />
              <span>{notificationPermission === 'granted' ? 'Push Alerts Active' : 'Enable Push Notifications'}</span>
            </button>

            {unreadCount > 0 && (
              <button
                onClick={markAllRead}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition cursor-pointer text-xs flex items-center gap-1.5"
                title="Mark all as read"
              >
                <Check className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Mark All Read</span>
              </button>
            )}
          </div>
        </div>

        {/* MONITORED SEGMENTS QUICK SELECTOR */}
        <div className="mt-6 pt-5 border-t border-slate-800/80">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-amber-400" />
              <span>Your Monitored Property Segments ({monitoredSegmentIds.length} Selected):</span>
            </span>
            <span className="text-[11px] text-slate-400">
              Click to toggle real-time volatility tracking
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {DHOLERA_SEGMENTS.map(segment => {
              const isMonitored = monitoredSegmentIds.includes(segment.id);
              return (
                <div
                  key={segment.id}
                  onClick={() => toggleSegmentMonitor(segment.id)}
                  className={`p-3 rounded-2xl border transition cursor-pointer flex flex-col justify-between ${
                    isMonitored
                      ? 'bg-slate-800/90 border-amber-500/60 shadow-md ring-1 ring-amber-500/30'
                      : 'bg-slate-950/60 hover:bg-slate-800/40 border-slate-800 opacity-60'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="w-6 h-6 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center">
                        {segment.icon}
                      </div>
                      <span className={`px-1.5 py-0.2 rounded text-[9px] font-bold ${
                        isMonitored ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-400'
                      }`}>
                        {isMonitored ? 'TRACKING' : 'OFF'}
                      </span>
                    </div>

                    <h4 className="font-bold text-xs text-white leading-snug">
                      {segment.name}
                    </h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      {segment.currentAvgPrice}
                    </p>
                  </div>

                  <div className="mt-2 pt-2 border-t border-slate-800/60 flex items-center justify-between text-[10px]">
                    <span className="text-slate-400">Base 5-Yr ROI:</span>
                    <span className="font-mono font-bold text-amber-400">{segment.baseAnnualRoi}%/yr</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SENSITIVITY THRESHOLD & SIMULATION CONTROLS */}
        <div className="mt-5 p-4 rounded-2xl bg-slate-950/80 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <Filter className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-xs font-bold text-slate-300">ROI Shift Sensitivity:</span>
            </div>

            <div className="flex items-center gap-1.5">
              {[
                { label: 'All Shifts (≥1.0%)', val: 1.0 },
                { label: 'Significant (≥2.0%)', val: 2.0 },
                { label: 'Macro Shocks (≥4.0%)', val: 4.0 }
              ].map(opt => (
                <button
                  key={opt.val}
                  onClick={() => {
                    setRoiThreshold(opt.val);
                    showToast(`Alert sensitivity updated: notifying for shifts ≥ ${opt.val}%`);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                    roiThreshold === opt.val
                      ? 'bg-amber-500 text-slate-950 shadow-xs'
                      : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-700'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Test News Simulation Buttons */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-slate-400 font-semibold hidden md:inline">
              Test Real-Time Engine:
            </span>
            <button
              onClick={() => handleTriggerSimulatedVolatility(0)}
              disabled={isSimulating}
              className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-600 to-emerald-600 hover:from-amber-500 hover:to-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 transition cursor-pointer shadow-md disabled:opacity-50"
            >
              <Zap className={`w-3.5 h-3.5 ${isSimulating ? 'animate-spin' : ''}`} />
              <span>{isSimulating ? 'Simulating...' : 'Simulate Tata Fab Expansion (+5.7% ROI)'}</span>
            </button>

            <button
              onClick={() => handleTriggerSimulatedVolatility(1)}
              disabled={isSimulating}
              className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-blue-300 hover:text-white font-bold text-xs border border-blue-500/40 flex items-center gap-1.5 transition cursor-pointer disabled:opacity-50"
            >
              <Plane className="w-3.5 h-3.5 text-blue-400" />
              <span>Simulate Airport Cargo Notice (+5.8%)</span>
            </button>
          </div>
        </div>
      </div>

      {/* ACTIVE VOLATILITY ALERTS STREAM */}
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-amber-400" />
            <h3 className="font-serif font-bold text-lg text-white">
              Live Market Volatility & ROI Shift Feed
            </h3>
            <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-mono font-bold">
              {displayedAlerts.length} Active Events
            </span>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={selectedFilterSeverity}
              onChange={(e) => setSelectedFilterSeverity(e.target.value)}
              className="px-3 py-1 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-300 focus:outline-hidden cursor-pointer"
            >
              <option value="all">All Volatility Severities</option>
              <option value="HIGH_SURGE">High ROI Surge Only</option>
              <option value="MODERATE_GAIN">Moderate Yield Gain</option>
              <option value="STABILIZATION">Value Consolidation</option>
            </select>
          </div>
        </div>

        {displayedAlerts.length === 0 ? (
          <div className="p-12 rounded-3xl bg-slate-900/60 border border-slate-800 text-center space-y-3">
            <ShieldCheck className="w-10 h-10 mx-auto text-emerald-400" />
            <h4 className="font-serif font-bold text-base text-white">
              No Volatility Alerts for Current Filters
            </h4>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Either your monitored segments have not experienced ROI shifts exceeding {roiThreshold}%, or all segments are currently stable. Click a simulation button above to test.
            </p>
          </div>
        ) : (
          <div className="space-y-3.5">
            {displayedAlerts.map(alert => {
              const severityBadge = getSeverityBadge(alert.severity);
              const isPositive = alert.roiShift.netShift > 0;

              return (
                <div
                  key={alert.id}
                  className={`p-5 rounded-3xl border transition ${
                    alert.isRead
                      ? 'bg-slate-900/90 border-slate-800'
                      : 'bg-gradient-to-r from-slate-900 via-amber-950/20 to-slate-900 border-amber-500/50 shadow-xl ring-1 ring-amber-500/30'
                  }`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    {/* Left & Center: Details & Trigger */}
                    <div className="space-y-3 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${severityBadge.bg}`}>
                          {severityBadge.label}
                        </span>

                        <span className="px-2 py-0.5 rounded-md bg-slate-800 border border-slate-700 text-slate-300 text-[10px] font-bold">
                          {alert.segmentName}
                        </span>

                        <span className="text-[11px] text-slate-400 font-mono">
                          📅 {alert.date} • {alert.timestamp}
                        </span>

                        {!alert.isRead && (
                          <span className="px-1.5 py-0.2 rounded-full bg-amber-500 text-slate-950 font-bold text-[9px] animate-pulse">
                            NEW ALERT
                          </span>
                        )}
                      </div>

                      <h4 className="font-serif font-bold text-base sm:text-lg text-white leading-snug">
                        {alert.newsHeadline}
                      </h4>

                      <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-300 space-y-1">
                        <div className="flex items-center gap-1.5 text-amber-400 font-bold text-[11px]">
                          <Zap className="w-3.5 h-3.5" />
                          <span>Economic Shift Mechanism:</span>
                        </div>
                        <p className="text-slate-300 text-xs leading-relaxed">
                          {alert.economicTrigger}
                        </p>
                        <div className="text-[10px] text-slate-400 pt-1">
                          Source Gazette: <span className="font-mono text-slate-300">{alert.newsSource}</span>
                        </div>
                      </div>

                      {/* Strategic Recommendation */}
                      <div className="text-xs text-slate-300 flex items-start gap-2">
                        <span className="font-bold text-emerald-400 shrink-0">💡 Recommendation:</span>
                        <span className="leading-relaxed">{alert.advisorActionSummary}</span>
                      </div>
                    </div>

                    {/* Right: ROI Impact Metric Box */}
                    <div className="lg:w-80 shrink-0 p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col justify-between space-y-3">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                          Projected 5-Yr CAGR Impact
                        </span>
                        
                        <div className="flex items-baseline justify-between">
                          <div className="space-y-0.5">
                            <span className="text-xs text-slate-400 line-through">
                              {alert.roiShift.previousRoiPercent}%/yr
                            </span>
                            <div className="font-serif font-extrabold text-2xl text-emerald-400 flex items-baseline gap-1">
                              <span>{alert.roiShift.updatedRoiPercent}%</span>
                              <span className="text-xs font-sans font-semibold text-emerald-300">/ yr</span>
                            </div>
                          </div>

                          <div className="text-right">
                            <span className="inline-flex items-center gap-0.5 px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-mono font-extrabold">
                              <ArrowUpRight className="w-4 h-4" />
                              <span>+{alert.roiShift.netShift}%</span>
                            </span>
                            <span className="text-[9px] text-slate-400 block mt-0.5">Net Surge</span>
                          </div>
                        </div>
                      </div>

                      {/* Valuation Change */}
                      <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-[11px] space-y-1">
                        <div className="flex items-center justify-between text-slate-400">
                          <span>Current Rate:</span>
                          <span className="font-mono text-white">{alert.projectedValueShift.currentPricePerSqYd}</span>
                        </div>
                        <div className="flex items-center justify-between text-slate-400">
                          <span>Updated 5-Yr Target:</span>
                          <span className="font-mono font-bold text-emerald-400">{alert.projectedValueShift.projectedYear5Val}</span>
                        </div>
                      </div>

                      {/* Action Hub Buttons */}
                      <div className="flex items-center gap-1.5 pt-1">
                        <button
                          onClick={() => {
                            setCurrentView('roi-calculator');
                            showToast(`Opening ROI Calculator for ${alert.segmentName}`);
                          }}
                          className="flex-1 py-2 px-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer shadow-xs"
                        >
                          <Calculator className="w-3.5 h-3.5" />
                          <span>Recalculate ROI</span>
                        </button>

                        <button
                          onClick={() => handleShareWhatsApp(alert)}
                          className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center transition cursor-pointer"
                          title="Share Volatility Bulletin on WhatsApp"
                        >
                          <Share2 className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => handleCopyMemo(alert)}
                          className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition cursor-pointer"
                          title="Copy memo text"
                        >
                          {copiedId === alert.id ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
