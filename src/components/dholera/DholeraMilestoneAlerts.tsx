import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  BellRing, 
  CheckCircle2, 
  Clock, 
  Send, 
  MessageSquare, 
  Mail, 
  Smartphone, 
  ShieldCheck, 
  AlertTriangle, 
  Sparkles, 
  ExternalLink, 
  RefreshCw, 
  Trash2, 
  Layers, 
  Calendar, 
  ChevronRight, 
  Activity, 
  Cpu, 
  Plane, 
  TrendingUp, 
  Droplet, 
  Zap, 
  Building2,
  SlidersHorizontal,
  Check
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export interface MilestoneTopic {
  id: string;
  title: string;
  category: 'roads' | 'utilities' | 'aviation' | 'semiconductor' | 'zoning' | 'energy';
  authority: string;
  currentMilestone: string;
  expectedDate: string;
  countdownDays: number;
  criticality: 'High' | 'Immediate' | 'Medium';
  description: string;
  impactMetric: string;
  gazetteRef: string;
}

export const MILESTONE_TOPICS: MilestoneTopic[] = [
  {
    id: 'road-phase-2',
    title: 'Phase 2 Road & Expressway Interchanges Completion',
    category: 'roads',
    authority: 'NHAI / DSIRDA Town Planning Board',
    currentMilestone: 'Final Bituminous Wear Layer & Grade-Separated Cloverleaf 2 at TP1/TP2',
    expectedDate: 'March 2026',
    countdownDays: 38,
    criticality: 'High',
    description: 'Completion of 109 km NH-751 final surface paving and opening of Interchange 2 directly linking Town Planning Schemes 1 & 2 to Ahmedabad.',
    impactMetric: 'Reduces commute from Ahmedabad SG Highway to 45 minutes.',
    gazetteRef: 'NHAI/PIU-DHO/2026/03'
  },
  {
    id: 'water-activation',
    title: 'Water Supply Activation & 100 MLD SCADA Grid',
    category: 'utilities',
    authority: 'DSIRDA / Gujarat Water Infrastructure Ltd (GWIL)',
    currentMilestone: 'Potable Master Balancing Reservoir & Zero-Liquid-Discharge Recycled Duct Commissioning',
    expectedDate: 'February 2026',
    countdownDays: 16,
    criticality: 'Immediate',
    description: 'Activation of subterranean 24x7 smart water metering pipelines and industrial recycled wastewater lines in the 22.5 sq. km Activation Zone.',
    impactMetric: 'Enables immediate plug-and-play water supply for industrial plots and residential schemes.',
    gazetteRef: 'DSIRDA/WTR-CIRCULAR/2026/89'
  },
  {
    id: 'airport-runway',
    title: 'Dholera Navagam Airport Runway Phase 1 Testing',
    category: 'aviation',
    authority: 'Airports Authority of India (AAI) / DIACL',
    currentMilestone: '3,200m Code 4E Runway Paving & Instrument Landing System (ILS) Calibration',
    expectedDate: 'May 2026',
    countdownDays: 82,
    criticality: 'High',
    description: 'Completion of wide-body cargo-ready runway paving and air traffic navigation radar testing at Navagam.',
    impactMetric: 'Unlocks high-value cargo logistics for wafer fabs and international business delegates.',
    gazetteRef: 'AAI/DIACL/AIRPORT-DHO/04'
  },
  {
    id: 'tata-cleanroom',
    title: 'Tata Semiconductor Fab Cleanroom Foundation',
    category: 'semiconductor',
    authority: 'Tata Electronics / India Semiconductor Mission',
    currentMilestone: 'Vibration-Isolated Foundation Slab & Heavy Cleanroom Equipment Ingress',
    expectedDate: 'June 2026',
    countdownDays: 114,
    criticality: 'High',
    description: 'Completion of structural seismic base for the ₹91,000 Cr wafer fab complex across 160 acres in Activation Zone.',
    impactMetric: 'Drives commercial leasing surge for 20,000+ engineers and allied supplier vendors.',
    gazetteRef: 'MeitY/ISM/TATA-FAB/2026/01'
  },
  {
    id: 'tp1-demarcation',
    title: 'Town Planning 1 (TP1) Final Boundary Pegs & Collector NA Gazette',
    category: 'zoning',
    authority: 'Revenue Dept & DSIRDA TP Board',
    currentMilestone: '55m Central Spine Final Utility Allocation & Title Search Gazettes',
    expectedDate: 'April 2026',
    countdownDays: 54,
    criticality: 'Medium',
    description: 'Final demarcated physical possession handovers for sanctioned plotted layouts along TP1 central 55m highway.',
    impactMetric: 'Provides crystal clear legal registry and boundary pegs for private plot owners.',
    gazetteRef: 'GUJ/REV/TP1-DHO/2026/18'
  },
  {
    id: 'solar-grid-500mw',
    title: '5,000 MW Ultra Mega Solar Park 500 MW Grid Synchronization',
    category: 'energy',
    authority: 'GSECL / GPCL',
    currentMilestone: '220kV Substation Transmission Synchronization to SIR Power Substation',
    expectedDate: 'March 2026',
    countdownDays: 45,
    criticality: 'Medium',
    description: 'Addition of 500 MW high-efficiency PV arrays feeding green zero-carbon power into Dholera industrial feeders.',
    impactMetric: 'Ensures 100% renewable low-tariff ESG compliance for tech plants.',
    gazetteRef: 'GPCL/SOLAR-DHO/PH3'
  }
];

export interface UserSubscription {
  id: string;
  name: string;
  phone: string;
  email: string;
  selectedTopics: string[];
  channels: {
    whatsapp: boolean;
    email: boolean;
    sms: boolean;
    browserPush: boolean;
  };
  frequency: 'instant' | 'weekly' | 'critical_only';
  createdDate: string;
  isActive: boolean;
}

export interface DispatchedAlertItem {
  id: string;
  topicId: string;
  topicTitle: string;
  headline: string;
  summary: string;
  timestamp: string;
  sourceAuthority: string;
  officialRef: string;
  channel: 'WhatsApp' | 'Email' | 'SMS' | 'Push';
  verifiedStatus: 'Verified DSIRDA Notice' | 'NHAI Executive Circular' | 'Statutory Gazette';
}

const STORAGE_KEY = 'shrinatha_dholera_milestone_alerts_sub';

export const DholeraMilestoneAlerts: React.FC = () => {
  const { showToast, currentUser } = useApp();

  // Form State
  const [name, setName] = useState(currentUser.name || 'Investor / Homebuyer');
  const [phone, setPhone] = useState(currentUser.phone || '+91 98260 12345');
  const [email, setEmail] = useState(currentUser.email || 'investor@example.com');
  const [selectedTopicIds, setSelectedTopicIds] = useState<string[]>([
    'road-phase-2',
    'water-activation',
    'airport-runway'
  ]);
  const [channels, setChannels] = useState({
    whatsapp: true,
    email: true,
    sms: false,
    browserPush: true
  });
  const [frequency, setFrequency] = useState<'instant' | 'weekly' | 'critical_only'>('instant');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasSubscribed, setHasSubscribed] = useState(false);

  // Active Subscriptions
  const [activeSubscriptions, setActiveSubscriptions] = useState<UserSubscription[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Failed to load saved subscriptions', e);
    }
    return [
      {
        id: 'sub-default-1',
        name: currentUser.name || 'Investor / Buyer',
        phone: currentUser.phone || '+91 98260 12345',
        email: currentUser.email || 'investor@example.com',
        selectedTopics: ['road-phase-2', 'water-activation', 'airport-runway'],
        channels: { whatsapp: true, email: true, sms: false, browserPush: true },
        frequency: 'instant',
        createdDate: '18 Feb 2026',
        isActive: true
      }
    ];
  });

  // Dispatched Alerts History Log
  const [dispatchedAlerts, setDispatchedAlerts] = useState<DispatchedAlertItem[]>([
    {
      id: 'alert-01',
      topicId: 'water-activation',
      topicTitle: 'Water Supply Activation',
      headline: 'Water Pipeline Pressure Testing Completed in Activation Zone',
      summary: 'DSIRDA engineering division verified full hydraulic test of 100 MLD trunk potable network. Potable tap connections open for zoned TP1 plots.',
      timestamp: '2 hours ago',
      sourceAuthority: 'DSIRDA Smart Infrastructure Division',
      officialRef: 'DSIRDA/ENG-HYD/2026/89',
      channel: 'WhatsApp',
      verifiedStatus: 'Verified DSIRDA Notice'
    },
    {
      id: 'alert-02',
      topicId: 'road-phase-2',
      topicTitle: 'Phase 2 Road Completion',
      headline: 'NH-751 Expressway Package 2 Surface Paving 94% Achieved',
      summary: 'Final asphalt surface completed between Interchange 1 (Pipli) and Central Spine. Speed test trials permitted for authorized inspection convoys.',
      timestamp: 'Yesterday at 04:30 PM',
      sourceAuthority: 'NHAI Project Implementation Unit (PIU)',
      officialRef: 'NHAI/DHO-PKG2/STATUS',
      channel: 'Email',
      verifiedStatus: 'NHAI Executive Circular'
    },
    {
      id: 'alert-03',
      topicId: 'tata-cleanroom',
      topicTitle: 'Tata Semiconductor Mega Fab',
      headline: '220kV Dedicated Dual-Feeder Substation Energized at Fab Zone A',
      summary: 'Gujarat Energy Transmission Corp (GETCO) commissioned uninterrupted 220kV power transmission for high-precision cleanroom HVAC commissioning.',
      timestamp: '3 days ago',
      sourceAuthority: 'GETCO / DICDL Power Command',
      officialRef: 'GETCO/DHO-SUB/2026',
      channel: 'Push',
      verifiedStatus: 'Statutory Gazette'
    }
  ]);

  // Live simulation alert modal state
  const [simulatedAlert, setSimulatedAlert] = useState<DispatchedAlertItem | null>(null);

  // Active Tab inside Component
  const [activeTab, setActiveTab] = useState<'subscribe' | 'live_feed' | 'my_alerts'>('subscribe');

  // Save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(activeSubscriptions));
    } catch (e) {
      console.warn('Failed to save subscriptions', e);
    }
  }, [activeSubscriptions]);

  const handleToggleTopic = (topicId: string) => {
    setSelectedTopicIds(prev => 
      prev.includes(topicId) 
        ? prev.filter(id => id !== topicId)
        : [...prev, topicId]
    );
  };

  const handleSelectAllTopics = () => {
    if (selectedTopicIds.length === MILESTONE_TOPICS.length) {
      setSelectedTopicIds([]);
    } else {
      setSelectedTopicIds(MILESTONE_TOPICS.map(t => t.id));
    }
  };

  const handleSubmitSubscription = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedTopicIds.length === 0) {
      showToast('Please select at least one milestone topic to monitor.');
      return;
    }

    if (!channels.whatsapp && !channels.email && !channels.sms && !channels.browserPush) {
      showToast('Please enable at least one notification channel.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const newSub: UserSubscription = {
        id: `sub-${Date.now()}`,
        name,
        phone,
        email,
        selectedTopics: selectedTopicIds,
        channels,
        frequency,
        createdDate: 'Today, Just now',
        isActive: true
      };

      setActiveSubscriptions(prev => [newSub, ...prev]);
      setIsSubmitting(false);
      setHasSubscribed(true);
      showToast(`Subscribed! Real-time alerts activated for ${selectedTopicIds.length} Dholera SIR milestones.`);

      // Trigger automatic welcome dispatch preview
      const firstTopic = MILESTONE_TOPICS.find(t => t.id === selectedTopicIds[0]) || MILESTONE_TOPICS[0];
      const welcomeAlert: DispatchedAlertItem = {
        id: `alert-${Date.now()}`,
        topicId: firstTopic.id,
        topicTitle: firstTopic.title,
        headline: `Subscription Confirmed: Real-time Milestones Active for ${firstTopic.title}`,
        summary: `Welcome to Shrinatha Realty Automated Milestone Intelligence. You will receive verified notifications within 1 hour of official DSIRDA / NHAI / DIACL gazette circulars.`,
        timestamp: 'Just now',
        sourceAuthority: 'Shrinatha Automated Intelligence Gateway',
        officialRef: `SR-VERIFIED-ALERT-${Date.now().toString().slice(-4)}`,
        channel: channels.whatsapp ? 'WhatsApp' : 'Email',
        verifiedStatus: 'Verified DSIRDA Notice'
      };

      setDispatchedAlerts(prev => [welcomeAlert, ...prev]);
    }, 600);
  };

  const handleSimulateLiveAlert = (topic: MilestoneTopic) => {
    const channelsList: ('WhatsApp' | 'Email' | 'SMS' | 'Push')[] = ['WhatsApp', 'Email', 'Push'];
    const randomChannel = channelsList[Math.floor(Math.random() * channelsList.length)];

    const newAlert: DispatchedAlertItem = {
      id: `alert-${Date.now()}`,
      topicId: topic.id,
      topicTitle: topic.title,
      headline: `Official Milestone Update: ${topic.title}`,
      summary: `DSIRDA & Nodal Authority confirmed progress milestone: "${topic.currentMilestone}". Target estimated completion on track for ${topic.expectedDate}.`,
      timestamp: 'Just now',
      sourceAuthority: topic.authority,
      officialRef: topic.gazetteRef,
      channel: randomChannel,
      verifiedStatus: 'Verified DSIRDA Notice'
    };

    setDispatchedAlerts(prev => [newAlert, ...prev]);
    setSimulatedAlert(newAlert);
    showToast(`Incoming ${randomChannel} alert received: ${topic.title}!`);
  };

  const handleDeleteSubscription = (id: string) => {
    setActiveSubscriptions(prev => prev.filter(s => s.id !== id));
    showToast('Subscription preference removed.');
  };

  const handleToggleSubActive = (id: string) => {
    setActiveSubscriptions(prev => prev.map(s => s.id === id ? { ...s, isActive: !s.isActive } : s));
  };

  return (
    <div id="dholera-milestone-alerts" className="bg-white border border-[#E5DAC1] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 text-[#1F180E]">
      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5DAC1] pb-5">
        <div className="space-y-1 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-[#8C4A00] text-xs font-bold shadow-2xs">
            <BellRing className="w-3.5 h-3.5 text-[#8C4A00] animate-bounce" />
            <span>AUTOMATED REAL-TIME MILESTONE ALERT SYSTEM</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F180E] tracking-tight">
            Subscribe to Dholera SIR Project Milestone Alerts
          </h2>
          <p className="text-xs sm:text-sm text-[#5E5343] leading-relaxed">
            Never miss critical infrastructure catalysts. Receive automated notifications directly via WhatsApp, Email, or SMS when major milestones like <strong>Phase 2 Road Completion</strong>, <strong>Water Supply Activation</strong>, or <strong>Airport Runway Testing</strong> are gazetted.
          </p>
        </div>

        {/* Live Status Badge */}
        <div className="flex flex-col sm:items-end gap-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#FAF6EC] border border-[#D8CAAB] text-xs font-semibold text-emerald-800">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>DSIRDA & NHAI Automated Feeds Active</span>
          </div>
          <span className="text-[10px] text-[#7A6E5D]">
            6 Monitored Catalysts • Real-Time Gazette Sync
          </span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5DAC1] pb-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('subscribe')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'subscribe'
                ? 'bg-[#8C4A00] text-white shadow-2xs font-bold'
                : 'bg-[#FAF6EC] text-[#5E5343] hover:text-[#1F180E] border border-[#D8CAAB]'
            }`}
          >
            <Bell className="w-3.5 h-3.5" />
            <span>Customize Alert Subscription</span>
          </button>

          <button
            onClick={() => setActiveTab('live_feed')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'live_feed'
                ? 'bg-[#8C4A00] text-white shadow-2xs font-bold'
                : 'bg-[#FAF6EC] text-[#5E5343] hover:text-[#1F180E] border border-[#D8CAAB]'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Live Milestone Feed ({dispatchedAlerts.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('my_alerts')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'my_alerts'
                ? 'bg-[#8C4A00] text-white shadow-2xs font-bold'
                : 'bg-[#FAF6EC] text-[#5E5343] hover:text-[#1F180E] border border-[#D8CAAB]'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>My Active Subscriptions ({activeSubscriptions.length})</span>
          </button>
        </div>

        {/* Fast Action */}
        <button
          onClick={() => handleSimulateLiveAlert(MILESTONE_TOPICS[0])}
          className="px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-300 text-[#8C4A00] text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow-2xs"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#8C4A00]" />
          <span>Simulate Test Dispatch</span>
        </button>
      </div>

      {/* TAB 1: Customize Alert Subscription */}
      {activeTab === 'subscribe' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column (7 cols): Milestone Topic Selection */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-serif text-lg font-bold text-[#1F180E]">
                  1. Select Milestone Topics to Track
                </h3>
                <p className="text-xs text-[#5E5343]">
                  Choose which infrastructure and zoning catalysts trigger automated notifications.
                </p>
              </div>

              <button
                type="button"
                onClick={handleSelectAllTopics}
                className="text-xs text-[#8C4A00] hover:underline font-semibold cursor-pointer"
              >
                {selectedTopicIds.length === MILESTONE_TOPICS.length ? 'Deselect All' : 'Select All (6)'}
              </button>
            </div>

            {/* Topics Cards Grid */}
            <div className="space-y-3">
              {MILESTONE_TOPICS.map(topic => {
                const isSelected = selectedTopicIds.includes(topic.id);
                return (
                  <div
                    key={topic.id}
                    onClick={() => handleToggleTopic(topic.id)}
                    className={`p-4 rounded-2xl border transition cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-[#FAF6EC] border-[#8C4A00] shadow-2xs'
                        : 'bg-white hover:bg-[#FAF6EC]/60 border-[#E5DAC1]'
                    }`}
                  >
                    <div className="flex items-start gap-3 flex-1">
                      {/* Checkbox Icon */}
                      <div className={`w-5 h-5 rounded-md border mt-0.5 flex items-center justify-center shrink-0 transition ${
                        isSelected
                          ? 'bg-[#8C4A00] border-[#8C4A00] text-white'
                          : 'border-[#D8CAAB] bg-white'
                      }`}>
                        {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>

                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-serif font-bold text-sm text-[#1F180E]">
                            {topic.title}
                          </h4>
                          <span className={`text-[10px] px-2 py-0.2 rounded-full font-bold border ${
                            topic.criticality === 'Immediate'
                              ? 'bg-red-50 text-red-800 border-red-200'
                              : topic.criticality === 'High'
                              ? 'bg-amber-100 text-[#8C4A00] border-amber-300'
                              : 'bg-blue-50 text-blue-800 border-blue-200'
                          }`}>
                            {topic.criticality} Priority
                          </span>
                        </div>

                        <p className="text-xs text-[#5E5343] leading-relaxed">
                          <strong>Active Milestone:</strong> {topic.currentMilestone}
                        </p>

                        <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#7A6E5D] pt-0.5">
                          <span>Authority: <strong className="text-[#1F180E]">{topic.authority}</strong></span>
                          <span>•</span>
                          <span>Est. Completion: <strong className="text-[#8C4A00]">{topic.expectedDate}</strong></span>
                        </div>
                      </div>
                    </div>

                    {/* Countdown Pill & Test Trigger */}
                    <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-2 border-t sm:border-t-0 pt-2 sm:pt-0 border-[#E5DAC1]">
                      <span className="text-[11px] px-2.5 py-1 rounded-lg bg-white border border-[#D8CAAB] text-[#8C4A00] font-mono font-bold whitespace-nowrap">
                        ~{topic.countdownDays} Days
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSimulateLiveAlert(topic);
                        }}
                        title="Simulate immediate sample alert for this topic"
                        className="text-[10px] text-[#8C4A00] hover:underline font-semibold flex items-center gap-1"
                      >
                        <span>Test Alert</span>
                        <Send className="w-2.5 h-2.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column (5 cols): Contact Channels & Subscription Submission */}
          <div className="lg:col-span-5 space-y-4">
            <form onSubmit={handleSubmitSubscription} className="p-5 rounded-2xl bg-[#FAF6EC] border border-[#E5DAC1] space-y-4 shadow-sm">
              <div className="border-b border-[#E5DAC1] pb-3">
                <h3 className="font-serif text-lg font-bold text-[#1F180E]">
                  2. Contact & Delivery Preferences
                </h3>
                <p className="text-xs text-[#5E5343]">
                  Configure where and how fast milestone notifications are dispatched.
                </p>
              </div>

              {/* Name Input */}
              <div>
                <label className="block text-xs font-semibold text-[#5E5343] mb-1">
                  Full Name / Entity Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="e.g. Dr. Ramesh Patel"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CAAB] text-xs text-[#1F180E] focus:border-[#8C4A00] focus:outline-none"
                />
              </div>

              {/* WhatsApp / Phone Input */}
              <div>
                <label className="block text-xs font-semibold text-[#5E5343] mb-1">
                  WhatsApp Number (with country code)
                </label>
                <div className="relative">
                  <MessageSquare className="w-4 h-4 text-emerald-700 absolute left-3 top-2.5" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    placeholder="+91 98260 12345"
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border border-[#D8CAAB] text-xs text-[#1F180E] focus:border-[#8C4A00] focus:outline-none"
                  />
                </div>
              </div>

              {/* Email Input */}
              <div>
                <label className="block text-xs font-semibold text-[#5E5343] mb-1">
                  Executive Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#7A6E5D] absolute left-3 top-2.5" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="investor@example.com"
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border border-[#D8CAAB] text-xs text-[#1F180E] focus:border-[#8C4A00] focus:outline-none"
                  />
                </div>
              </div>

              {/* Notification Channel Toggles */}
              <div className="space-y-2 pt-1">
                <label className="block text-xs font-semibold text-[#5E5343]">
                  Enabled Delivery Channels
                </label>

                <div className="grid grid-cols-2 gap-2">
                  <label className={`p-2.5 rounded-xl border flex items-center gap-2 cursor-pointer transition ${
                    channels.whatsapp ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-white border-[#D8CAAB] text-[#5E5343]'
                  }`}>
                    <input
                      type="checkbox"
                      checked={channels.whatsapp}
                      onChange={(e) => setChannels({ ...channels, whatsapp: e.target.checked })}
                      className="hidden"
                    />
                    <MessageSquare className="w-4 h-4 text-emerald-700" />
                    <span className="text-xs font-bold">WhatsApp</span>
                  </label>

                  <label className={`p-2.5 rounded-xl border flex items-center gap-2 cursor-pointer transition ${
                    channels.email ? 'bg-amber-50 border-amber-300 text-amber-900' : 'bg-white border-[#D8CAAB] text-[#5E5343]'
                  }`}>
                    <input
                      type="checkbox"
                      checked={channels.email}
                      onChange={(e) => setChannels({ ...channels, email: e.target.checked })}
                      className="hidden"
                    />
                    <Mail className="w-4 h-4 text-[#8C4A00]" />
                    <span className="text-xs font-bold">Email Digest</span>
                  </label>

                  <label className={`p-2.5 rounded-xl border flex items-center gap-2 cursor-pointer transition ${
                    channels.browserPush ? 'bg-blue-50 border-blue-300 text-blue-900' : 'bg-white border-[#D8CAAB] text-[#5E5343]'
                  }`}>
                    <input
                      type="checkbox"
                      checked={channels.browserPush}
                      onChange={(e) => setChannels({ ...channels, browserPush: e.target.checked })}
                      className="hidden"
                    />
                    <Bell className="w-4 h-4 text-blue-700" />
                    <span className="text-xs font-bold">Browser Push</span>
                  </label>

                  <label className={`p-2.5 rounded-xl border flex items-center gap-2 cursor-pointer transition ${
                    channels.sms ? 'bg-purple-50 border-purple-300 text-purple-900' : 'bg-white border-[#D8CAAB] text-[#5E5343]'
                  }`}>
                    <input
                      type="checkbox"
                      checked={channels.sms}
                      onChange={(e) => setChannels({ ...channels, sms: e.target.checked })}
                      className="hidden"
                    />
                    <Smartphone className="w-4 h-4 text-purple-700" />
                    <span className="text-xs font-bold">SMS Flash</span>
                  </label>
                </div>
              </div>

              {/* Frequency Selector */}
              <div>
                <label className="block text-xs font-semibold text-[#5E5343] mb-1">
                  Dispatch Frequency
                </label>
                <select
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CAAB] text-xs text-[#1F180E] focus:border-[#8C4A00] focus:outline-none"
                >
                  <option value="instant">Instant Flash (Within 1 hour of DSIRDA / NHAI Gazette)</option>
                  <option value="weekly">Weekly Consolidated Executive Summary</option>
                  <option value="critical_only">Critical Gazettes & NA Orders Only</option>
                </select>
              </div>

              {/* Legal / Privacy Guarantee */}
              <div className="p-2.5 rounded-xl bg-white border border-[#E5DAC1] text-[11px] text-[#5E5343] flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>Zero spam guarantee. Official DSIRDA, NHAI & Gujarat Government progress notices only. Unsubscribe at any time.</span>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-xl bg-[#8C4A00] hover:bg-[#733C00] text-white font-bold text-xs transition cursor-pointer shadow-md flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Synchronizing Subscription...</span>
                  </>
                ) : (
                  <>
                    <BellRing className="w-4 h-4" />
                    <span>Activate Real-Time Milestone Alerts ({selectedTopicIds.length} Topics)</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* TAB 2: Live Milestone Feed & History */}
      {activeTab === 'live_feed' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif text-lg font-bold text-[#1F180E]">
                Recent Dispatched Milestone Alerts & Gazettes
              </h3>
              <p className="text-xs text-[#5E5343]">
                Chronological log of verified infrastructure circulars transmitted to subscribed investors.
              </p>
            </div>

            <span className="text-xs text-[#8C4A00] font-bold bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
              Live Feed Connected
            </span>
          </div>

          <div className="space-y-3">
            {dispatchedAlerts.map(alert => (
              <div
                key={alert.id}
                className="p-5 rounded-2xl bg-[#FAF6EC] border border-[#E5DAC1] hover:border-[#8C4A00]/40 transition space-y-2.5 shadow-2xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5DAC1] pb-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-900 border border-emerald-300">
                      {alert.verifiedStatus}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white text-[#8C4A00] border border-[#D8CAAB]">
                      via {alert.channel}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-[11px] text-[#7A6E5D]">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{alert.timestamp}</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <h4 className="font-serif font-bold text-base text-[#1F180E]">
                    {alert.headline}
                  </h4>
                  <p className="text-xs text-[#5E5343] leading-relaxed">
                    {alert.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#5E5343] pt-1">
                  <span>Source Authority: <strong>{alert.sourceAuthority}</strong></span>
                  <span className="font-mono text-[#8C4A00] bg-white px-2 py-0.5 rounded border border-[#D8CAAB]">
                    Gazette Ref: {alert.officialRef}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: My Active Subscriptions Management */}
      {activeTab === 'my_alerts' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif text-lg font-bold text-[#1F180E]">
                Active Alert Profiles & Subscriptions
              </h3>
              <p className="text-xs text-[#5E5343]">
                Manage recipient contact numbers, frequency thresholds, or toggle alert monitoring.
              </p>
            </div>

            <button
              onClick={() => setActiveTab('subscribe')}
              className="px-3.5 py-1.5 rounded-xl bg-[#8C4A00] text-white text-xs font-bold shadow-xs cursor-pointer"
            >
              + Add Another Recipient
            </button>
          </div>

          <div className="space-y-3">
            {activeSubscriptions.map(sub => (
              <div
                key={sub.id}
                className="p-5 rounded-2xl bg-[#FAF6EC] border border-[#E5DAC1] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-2xs"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-serif font-bold text-base text-[#1F180E]">
                      {sub.name}
                    </h4>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                      sub.isActive
                        ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                        : 'bg-stone-100 text-stone-600 border-stone-300'
                    }`}>
                      {sub.isActive ? 'Active Monitoring' : 'Paused'}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#5E5343]">
                    <span>📱 <strong>{sub.phone}</strong></span>
                    <span>•</span>
                    <span>📧 <strong>{sub.email}</strong></span>
                    <span>•</span>
                    <span>Frequency: <strong className="capitalize">{sub.frequency.replace('_', ' ')}</strong></span>
                  </div>

                  {/* Monitored Topics Badges */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {sub.selectedTopics.map(tId => {
                      const topicObj = MILESTONE_TOPICS.find(t => t.id === tId);
                      return (
                        <span key={tId} className="px-2 py-0.5 rounded-md bg-white border border-[#D8CAAB] text-[10px] text-[#8C4A00] font-semibold">
                          {topicObj?.title.split(' ')[0]} {topicObj?.title.split(' ')[1] || ''}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 w-full md:w-auto justify-end border-t md:border-t-0 pt-3 md:pt-0 border-[#E5DAC1]">
                  <button
                    onClick={() => handleToggleSubActive(sub.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                      sub.isActive
                        ? 'bg-white hover:bg-stone-100 border-[#D8CAAB] text-[#5E5343]'
                        : 'bg-emerald-700 hover:bg-emerald-800 border-emerald-800 text-white font-bold'
                    }`}
                  >
                    {sub.isActive ? 'Pause Alerts' : 'Resume Alerts'}
                  </button>

                  <button
                    onClick={() => handleDeleteSubscription(sub.id)}
                    className="p-2 rounded-xl bg-white hover:bg-red-50 border border-[#D8CAAB] hover:border-red-300 text-red-600 transition cursor-pointer"
                    title="Delete Subscription"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Simulated Live Alert Pop-up Modal */}
      {simulatedAlert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-md bg-[#FFFDF7] border-2 border-[#8C4A00] rounded-2xl shadow-2xl p-6 space-y-4 text-[#1F180E]">
            <div className="flex items-center justify-between border-b border-[#E5DAC1] pb-3">
              <div className="flex items-center gap-2 text-[#8C4A00] font-bold text-xs">
                <BellRing className="w-4 h-4 animate-bounce" />
                <span>Simulated {simulatedAlert.channel} Push Alert</span>
              </div>
              <span className="text-[10px] bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded-full font-bold border border-emerald-300">
                Verified
              </span>
            </div>

            <div className="p-4 rounded-xl bg-[#FAF6EC] border border-[#E5DAC1] space-y-2">
              <span className="text-[10px] uppercase font-bold text-[#8C4A00]">
                {simulatedAlert.topicTitle}
              </span>
              <h4 className="font-serif font-bold text-base text-[#1F180E]">
                {simulatedAlert.headline}
              </h4>
              <p className="text-xs text-[#5E5343] leading-relaxed">
                {simulatedAlert.summary}
              </p>
              <div className="text-[10px] text-[#7A6E5D] pt-1 flex justify-between border-t border-[#E5DAC1]">
                <span>Source: <strong>{simulatedAlert.sourceAuthority}</strong></span>
                <span>Ref: <strong>{simulatedAlert.officialRef}</strong></span>
              </div>
            </div>

            <button
              onClick={() => setSimulatedAlert(null)}
              className="w-full py-2.5 rounded-xl bg-[#8C4A00] hover:bg-[#733C00] text-white font-bold text-xs transition cursor-pointer shadow-xs"
            >
              Acknowledge & Close Alert Preview
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
