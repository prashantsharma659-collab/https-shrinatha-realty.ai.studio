import React, { useState } from 'react';
import { 
  Briefcase, 
  Phone, 
  Mail, 
  MessageSquare, 
  MapPin, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Plus, 
  Search, 
  Filter, 
  Trash2, 
  ExternalLink, 
  Sparkles, 
  TrendingUp, 
  Flame, 
  Smile, 
  Meh, 
  Frown, 
  HeartHandshake, 
  Send, 
  Building2, 
  UserCheck, 
  Share2, 
  ChevronRight,
  ShieldCheck,
  Tag,
  Star,
  Check
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { 
  Lead, 
  LeadStage, 
  InteractionType, 
  SentimentRating, 
  ClientInteraction,
  Property 
} from '../../types';

interface ClientInteractionLoggerProps {
  initialSelectedLead?: Lead | null;
  onLeadSelect?: (lead: Lead) => void;
  compactMode?: boolean;
}

export const ClientInteractionLogger: React.FC<ClientInteractionLoggerProps> = ({
  initialSelectedLead,
  onLeadSelect,
  compactMode = false
}) => {
  const { 
    leads, 
    properties, 
    currentUser, 
    clientInteractions, 
    addClientInteraction, 
    deleteClientInteraction, 
    showToast 
  } = useApp();

  // Form State
  const [selectedLeadId, setSelectedLeadId] = useState<string>(
    initialSelectedLead ? initialSelectedLead.id : (leads[0]?.id || '')
  );
  const [interactionType, setInteractionType] = useState<InteractionType>('PHONE_CALL');
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>('');
  const [sentimentScore, setSentimentScore] = useState<number>(4);
  const [summary, setSummary] = useState<string>('');
  const [detailedNotes, setDetailedNotes] = useState<string>('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedObjections, setSelectedObjections] = useState<string[]>([]);
  
  // Follow-up state
  const defaultFollowUp = new Date();
  defaultFollowUp.setDate(defaultFollowUp.getDate() + 2);
  const [nextFollowUpDate, setNextFollowUpDate] = useState<string>(
    defaultFollowUp.toISOString().split('T')[0]
  );
  const [nextFollowUpTime, setNextFollowUpTime] = useState<string>('11:00 AM');
  const [followUpAction, setFollowUpAction] = useState<string>('Send Verified Legal Title Dossier & Price Breakdown');
  const [followUpPriority, setFollowUpPriority] = useState<'URGENT' | 'HIGH' | 'MEDIUM' | 'LOW'>('HIGH');
  const [updateStageTo, setUpdateStageTo] = useState<string>('keep_current');

  // Filter & Search State for Interaction Stream
  const [filterType, setFilterType] = useState<string>('all');
  const [filterSentiment, setFilterSentiment] = useState<string>('all');
  const [filterLeadId, setFilterLeadId] = useState<string>('all');
  const [searchStream, setSearchStream] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'log_form' | 'stream'>('log_form');

  // Find active lead object
  const activeLead = leads.find(l => l.id === selectedLeadId) || initialSelectedLead || leads[0];

  // Quick-Fill Preset Chips
  const presetTags = [
    'Loved Carpet Area & Light',
    'Pre-Approved HDFC Loan',
    '30-Yr Legal Title Audit Shared',
    'Dholera TP1 Zoning Inquired',
    'Corner Unit Preference',
    'East Facing / Vastu Compliant',
    'Senior Citizen Accessibility',
    'Ready for Token Advance'
  ];

  const presetObjections = [
    'Price per sqft perceived high',
    'Awaiting Family / Spouse Approval',
    'Comparing with Competitor Project',
    'Possession Timeline Concern',
    'Down payment cash flow planning'
  ];

  const presetFollowUpActions = [
    'Confirm physical site visit transport & timings',
    'Send Verified Legal Title Dossier & Price Breakdown',
    'Share comparative ROI matrix vs neighboring projects',
    'Connect with Shrinatha Panel Advocate for title consultation',
    'Prepare customized payment milestone schedule',
    'Arrange weekend coffee meeting at Indore office'
  ];

  // Helper for Sentiment Description
  const getSentimentDetails = (score: number): { rating: SentimentRating; label: string; color: string; bg: string; icon: any } => {
    switch (score) {
      case 5:
        return { rating: 'VERY_POSITIVE', label: 'Very High Intent (Hot to Close 🔥)', color: 'text-rose-400', bg: 'bg-rose-500/20 border-rose-500/40', icon: Flame };
      case 4:
        return { rating: 'POSITIVE', label: 'Positive & Receptive 🟢', color: 'text-emerald-400', bg: 'bg-emerald-500/20 border-emerald-500/40', icon: Smile };
      case 3:
        return { rating: 'NEUTRAL', label: 'Neutral (Fact Finding 🟡)', color: 'text-amber-400', bg: 'bg-amber-500/20 border-amber-500/40', icon: Meh };
      case 2:
        return { rating: 'HESITANT', label: 'Hesitant / Skeptical 🟠', color: 'text-orange-400', bg: 'bg-orange-500/20 border-orange-500/40', icon: Frown };
      case 1:
      default:
        return { rating: 'NEGATIVE', label: 'Cold / Uninterested 🔴', color: 'text-slate-400', bg: 'bg-slate-700/50 border-slate-600', icon: Frown };
    }
  };

  const currentSentiment = getSentimentDetails(sentimentScore);

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const toggleObjection = (obj: string) => {
    setSelectedObjections(prev => 
      prev.includes(obj) ? prev.filter(o => o !== obj) : [...prev, obj]
    );
  };

  const handleQuickDateShortcut = (daysToAdd: number) => {
    const d = new Date();
    d.setDate(d.getDate() + daysToAdd);
    setNextFollowUpDate(d.toISOString().split('T')[0]);
  };

  const handleSubmitInteraction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeLead) {
      showToast('Please select a valid client / lead');
      return;
    }
    if (!summary.trim()) {
      showToast('Please enter an interaction summary note');
      return;
    }

    const selectedProp = properties.find(p => p.id === selectedPropertyId);

    const newInteraction: Omit<ClientInteraction, 'id' | 'createdAt'> = {
      leadId: activeLead.id,
      leadName: activeLead.name,
      leadPhone: activeLead.phone,
      leadEmail: activeLead.email,
      propertyId: selectedPropertyId || undefined,
      propertyTitle: selectedProp?.title || (selectedPropertyId === 'dholera-general' ? 'Dholera SIR General Master Plan' : undefined),
      agentId: currentUser.id,
      agentName: currentUser.name,
      interactionType,
      interactionDate: new Date().toISOString().split('T')[0],
      interactionTime: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      sentimentRating: currentSentiment.rating,
      sentimentScore,
      summary: summary.trim(),
      detailedNotes: detailedNotes.trim() || undefined,
      keyTopics: selectedTags,
      objections: selectedObjections.length > 0 ? selectedObjections : undefined,
      nextFollowUpDate,
      nextFollowUpTime,
      followUpAction,
      followUpPriority,
      stageAtInteraction: activeLead.stage,
      newStageApplied: updateStageTo !== 'keep_current' ? (updateStageTo as LeadStage) : undefined,
    };

    addClientInteraction(newInteraction);

    // Reset Form fields for next interaction
    setSummary('');
    setDetailedNotes('');
    setSelectedTags([]);
    setSelectedObjections([]);
    setSelectedPropertyId('');
    setUpdateStageTo('keep_current');

    // Switch view to stream to see the logged note
    setActiveTab('stream');
  };

  const handleSendWhatsAppFollowUp = (interaction: ClientInteraction) => {
    const leadObj = leads.find(l => l.id === interaction.leadId);
    const phone = (leadObj?.phone || interaction.leadPhone || '').replace(/[^0-9]/g, '');
    if (!phone) {
      showToast('No phone number available for WhatsApp');
      return;
    }

    const message = encodeURIComponent(
      `Namaste ${interaction.leadName} ji! 🙏\n\n` +
      `Thank you for speaking with me today regarding Shrinatha Realty's verified properties.\n\n` +
      `📌 *Summary & Action Item:*\n` +
      `${interaction.followUpAction}\n\n` +
      `🗓️ *Scheduled Next Discussion:*\n` +
      `${interaction.nextFollowUpDate} at ${interaction.nextFollowUpTime || '11:00 AM'}\n\n` +
      `Please let me know if you require any specific legal search documents or layout drawings in advance.\n\n` +
      `Warm regards,\n` +
      `*${interaction.agentName}*\n` +
      `Shrinatha Realty | Tradition in Trust. Intelligence in Property.`
    );

    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
    showToast(`Opening WhatsApp follow-up for ${interaction.leadName}`);
  };

  // Filtered Interaction Stream
  const filteredInteractions = clientInteractions.filter(item => {
    if (filterType !== 'all' && item.interactionType !== filterType) return false;
    if (filterSentiment !== 'all' && item.sentimentRating !== filterSentiment) return false;
    if (filterLeadId !== 'all' && item.leadId !== filterLeadId) return false;
    if (searchStream.trim()) {
      const q = searchStream.toLowerCase();
      const matchLead = item.leadName.toLowerCase().includes(q);
      const matchSummary = item.summary.toLowerCase().includes(q);
      const matchAgent = item.agentName.toLowerCase().includes(q);
      const matchAction = item.followUpAction.toLowerCase().includes(q);
      if (!matchLead && !matchSummary && !matchAgent && !matchAction) return false;
    }
    return true;
  });

  // Calculate Metrics
  const avgSentiment = clientInteractions.length 
    ? (clientInteractions.reduce((acc, curr) => acc + curr.sentimentScore, 0) / clientInteractions.length).toFixed(1)
    : '0';

  const todayStr = new Date().toISOString().split('T')[0];
  const followUpsDueSoon = clientInteractions.filter(i => i.nextFollowUpDate <= todayStr).length;

  return (
    <div className="space-y-6 text-slate-100">
      {/* Header Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold">
            <Briefcase className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-semibold tracking-wider block">Logged Notes</span>
            <span className="text-lg font-bold font-serif text-white">{clientInteractions.length} Interactions</span>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-amber-500/30 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
            <Star className="w-5 h-5 fill-amber-400" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-semibold tracking-wider block">Avg Client Sentiment</span>
            <span className="text-lg font-bold font-serif text-amber-300">{avgSentiment} / 5.0</span>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-rose-500/30 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center font-bold">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-semibold tracking-wider block">Follow-ups Due Today</span>
            <span className="text-lg font-bold font-serif text-rose-300">{followUpsDueSoon} Pending</span>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-emerald-500/30 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-semibold tracking-wider block">Hot Inquiries</span>
            <span className="text-lg font-bold font-serif text-emerald-300">
              {clientInteractions.filter(i => i.sentimentScore >= 4).length} Ready to Advance
            </span>
          </div>
        </div>
      </div>

      {/* Main Tabs Navigation */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('log_form')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
              activeTab === 'log_form'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Record New Interaction</span>
          </button>

          <button
            onClick={() => setActiveTab('stream')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
              activeTab === 'stream'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Interaction History Timeline ({clientInteractions.length})</span>
          </button>
        </div>

        <div className="text-xs text-slate-400 hidden sm:block">
          Logged as Advisor: <strong className="text-amber-300">{currentUser.name}</strong>
        </div>
      </div>

      {/* TAB 1: INTERACTION LOGGER FORM */}
      {activeTab === 'log_form' && (
        <form onSubmit={handleSubmitInteraction} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div>
              <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Fast Client Interaction Logger</span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Quickly record notes, sentiment scores, and schedule follow-ups after property viewings or phone consultations.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[11px] text-slate-400">Target Lead:</span>
              <select
                value={selectedLeadId}
                onChange={(e) => {
                  setSelectedLeadId(e.target.value);
                  const found = leads.find(l => l.id === e.target.value);
                  if (found && onLeadSelect) onLeadSelect(found);
                }}
                className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-amber-300 font-semibold text-xs focus:border-amber-400 focus:outline-none"
              >
                {leads.map(lead => (
                  <option key={lead.id} value={lead.id}>
                    {lead.name} ({lead.preferredLocation} • ₹{(lead.budgetMin/100000).toFixed(0)}-{(lead.budgetMax/100000).toFixed(0)}L)
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Active Lead Header Badge */}
          {activeLead && (
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-300 font-bold flex items-center justify-center">
                  {activeLead.name.charAt(0)}
                </div>
                <div>
                  <span className="font-bold text-white block">{activeLead.name}</span>
                  <span className="text-[11px] text-slate-400">{activeLead.phone} • {activeLead.email}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-semibold">
                  Stage: {activeLead.stage.replace(/_/g, ' ')}
                </span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  activeLead.score === 'HOT' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' :
                  activeLead.score === 'WARM' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' :
                  'bg-slate-800 text-slate-400'
                }`}>
                  {activeLead.score} Lead
                </span>
              </div>
            </div>
          )}

          {/* Row 1: Interaction Channel & Associated Property */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">
                1. Interaction Channel / Type
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { key: 'PHONE_CALL', label: 'Phone Call', icon: Phone },
                  { key: 'SITE_VISIT', label: 'Site Viewing', icon: MapPin },
                  { key: 'WHATSAPP', label: 'WhatsApp', icon: MessageSquare },
                  { key: 'OFFICE_MEETING', label: 'In-Office', icon: Building2 },
                  { key: 'VIRTUAL_TOUR', label: 'Virtual Tour', icon: ExternalLink },
                  { key: 'EMAIL', label: 'Email / Offer', icon: Mail },
                ].map(item => {
                  const Icon = item.icon;
                  const isSelected = interactionType === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setInteractionType(item.key as InteractionType)}
                      className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                        isSelected
                          ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-sm'
                          : 'bg-slate-950 hover:bg-slate-800 border-slate-800 text-slate-400'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">
                2. Associated Property (Optional)
              </label>
              <select
                value={selectedPropertyId}
                onChange={(e) => setSelectedPropertyId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:border-amber-400 focus:outline-none"
              >
                <option value="">-- General Consultation (No Specific Property) --</option>
                <option value="dholera-general">🌐 Dholera SIR TP1/TP2 Master Plan Investment</option>
                {properties.map(p => (
                  <option key={p.id} value={p.id}>
                    🏡 {p.title} ({p.location.locality} - {p.priceDisplay})
                  </option>
                ))}
              </select>
              <p className="text-[10px] text-slate-400 mt-1">
                Links notes directly to property audit trail for seller & developer reporting.
              </p>
            </div>
          </div>

          {/* Row 2: Sentiment Score & Intent Gauge */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-amber-400" />
                <span>3. Client Sentiment & Purchase Intent Score</span>
              </label>

              <div className={`px-3 py-1 rounded-full text-xs font-bold border flex items-center gap-1.5 ${currentSentiment.bg} ${currentSentiment.color}`}>
                <span>{currentSentiment.label}</span>
                <span className="font-mono text-[11px] bg-slate-900/80 px-1.5 py-0.5 rounded">Score: {sentimentScore}/5</span>
              </div>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {[
                { score: 1, label: '1 - Cold', desc: 'Disqualified' },
                { score: 2, label: '2 - Hesitant', desc: 'Price barrier' },
                { score: 3, label: '3 - Neutral', desc: 'Exploring' },
                { score: 4, label: '4 - Warm', desc: 'High Interest' },
                { score: 5, label: '5 - Hot 🔥', desc: 'Ready to Close' },
              ].map(lvl => {
                const isSelected = sentimentScore === lvl.score;
                return (
                  <button
                    key={lvl.score}
                    type="button"
                    onClick={() => setSentimentScore(lvl.score)}
                    className={`py-2 px-1 text-center rounded-xl border transition cursor-pointer ${
                      isSelected
                        ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-md'
                        : 'bg-slate-900 hover:bg-slate-850 border-slate-800 text-slate-300 text-xs'
                    }`}
                  >
                    <span className="block text-xs font-bold">{lvl.label}</span>
                    <span className={`block text-[10px] ${isSelected ? 'text-slate-900' : 'text-slate-400'}`}>
                      {lvl.desc}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Row 3: Summary Note and Detailed Logs */}
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                4. Executive Interaction Summary (Required)
              </label>
              <input
                type="text"
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="e.g. Conducted site tour of Tower 4 corner 3 BHK. Client loved layout and asked for legal title dossier."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs focus:border-amber-400 focus:outline-none placeholder-slate-400"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Detailed Discussion Notes, Family Preferences & Financial Readiness
              </label>
              <textarea
                value={detailedNotes}
                onChange={(e) => setDetailedNotes(e.target.value)}
                rows={3}
                placeholder="Add specific details: spouse preferences, bank pre-approval status (HDFC/SBI), timeline to advance token, interior modifications requested..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs focus:border-amber-400 focus:outline-none placeholder-slate-400"
              />
            </div>
          </div>

          {/* Row 4: Fast-Click Smart Tags & Objections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-amber-400" />
                <span>Positive Signals & Client Highlights</span>
              </label>
              <div className="flex flex-wrap gap-1.5">
                {presetTags.map(tag => {
                  const isChecked = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] border transition cursor-pointer flex items-center gap-1 ${
                        isChecked
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-semibold'
                          : 'bg-slate-950 text-slate-400 hover:text-slate-200 border-slate-800'
                      }`}
                    >
                      {isChecked && <Check className="w-3 h-3 text-emerald-400" />}
                      <span>{tag}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
                <span>Client Objections & Consideration Factors</span>
              </label>
              <div className="flex flex-wrap gap-1.5">
                {presetObjections.map(obj => {
                  const isChecked = selectedObjections.includes(obj);
                  return (
                    <button
                      key={obj}
                      type="button"
                      onClick={() => toggleObjection(obj)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] border transition cursor-pointer flex items-center gap-1 ${
                        isChecked
                          ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 font-semibold'
                          : 'bg-slate-950 text-slate-400 hover:text-slate-200 border-slate-800'
                      }`}
                    >
                      {isChecked && <Check className="w-3 h-3 text-rose-400" />}
                      <span>{obj}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Row 5: Actionable Follow-Up Scheduling & Stage Transition */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
            <h4 className="text-xs font-semibold text-amber-300 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>5. Next Follow-Up Agenda & Pipeline Progression</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] text-slate-400 mb-1 font-medium">
                  Follow-up Date
                </label>
                <input
                  type="date"
                  value={nextFollowUpDate}
                  onChange={(e) => setNextFollowUpDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 text-xs focus:border-amber-400"
                  required
                />
                <div className="flex gap-1.5 mt-1.5">
                  <button
                    type="button"
                    onClick={() => handleQuickDateShortcut(1)}
                    className="px-2 py-0.5 rounded bg-slate-850 hover:bg-slate-800 text-[10px] text-slate-400 hover:text-white"
                  >
                    +1 Day
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickDateShortcut(3)}
                    className="px-2 py-0.5 rounded bg-slate-850 hover:bg-slate-800 text-[10px] text-slate-400 hover:text-white"
                  >
                    +3 Days
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickDateShortcut(7)}
                    className="px-2 py-0.5 rounded bg-slate-850 hover:bg-slate-800 text-[10px] text-slate-400 hover:text-white"
                  >
                    +1 Week
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1 font-medium">
                  Follow-up Time & Priority
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={nextFollowUpTime}
                    onChange={(e) => setNextFollowUpTime(e.target.value)}
                    placeholder="11:00 AM"
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 text-xs focus:border-amber-400"
                  />
                  <select
                    value={followUpPriority}
                    onChange={(e) => setFollowUpPriority(e.target.value as any)}
                    className="w-full px-2 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 text-xs focus:border-amber-400 font-semibold"
                  >
                    <option value="URGENT">🔥 Urgent</option>
                    <option value="HIGH">⚡ High</option>
                    <option value="MEDIUM">⚖️ Medium</option>
                    <option value="LOW">🌱 Low</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1 font-medium">
                  Update Lead Pipeline Stage
                </label>
                <select
                  value={updateStageTo}
                  onChange={(e) => setUpdateStageTo(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 text-xs focus:border-amber-400 font-semibold"
                >
                  <option value="keep_current">Keep Current Stage ({activeLead?.stage})</option>
                  <option value="CONTACTED">Advance to: Contacted / Discovery Call</option>
                  <option value="QUALIFIED">Advance to: Qualified Requirement</option>
                  <option value="PROPERTY_MATCHED">Advance to: Property Matched</option>
                  <option value="SITE_VISIT_SCHEDULED">Advance to: Site Visit Scheduled</option>
                  <option value="SITE_VISIT_COMPLETED">Advance to: Site Visit Completed</option>
                  <option value="NEGOTIATION">Advance to: Price Negotiation</option>
                  <option value="DOCUMENTATION">Advance to: Title Documentation Review</option>
                  <option value="CLOSED">Advance to: Deal Closed / Registered</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] text-slate-400 mb-1 font-medium">
                Action Item / Follow-up Deliverable
              </label>
              <input
                type="text"
                value={followUpAction}
                onChange={(e) => setFollowUpAction(e.target.value)}
                placeholder="e.g. Share legal title search certificate & arrange callback with Founder"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 text-xs focus:border-amber-400"
              />

              <div className="flex flex-wrap gap-1.5 mt-2">
                {presetFollowUpActions.slice(0, 3).map(action => (
                  <button
                    key={action}
                    type="button"
                    onClick={() => setFollowUpAction(action)}
                    className="px-2 py-0.5 rounded bg-slate-850 hover:bg-slate-800 text-[10px] text-slate-400 hover:text-amber-300 transition"
                  >
                    + {action}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Action Submission Buttons */}
          <div className="flex flex-wrap items-center justify-end gap-3 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={() => {
                setSummary('');
                setDetailedNotes('');
                setSelectedTags([]);
                setSelectedObjections([]);
              }}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition"
            >
              Clear Form
            </button>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-xs font-bold transition flex items-center gap-2 shadow-lg shadow-amber-500/20 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4 text-slate-950" />
              <span>Save & Log Client Interaction</span>
            </button>
          </div>
        </form>
      )}

      {/* TAB 2: INTERACTION STREAM & AUDIT TRAIL */}
      {activeTab === 'stream' && (
        <div className="space-y-4">
          {/* Stream Filter Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 p-4 rounded-2xl bg-slate-900 border border-slate-800">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchStream}
                onChange={(e) => setSearchStream(e.target.value)}
                placeholder="Search notes, client, or advisor..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:border-amber-400 focus:outline-none"
              >
                <option value="all">Channel: All Channels</option>
                <option value="SITE_VISIT">🚗 Site Viewings</option>
                <option value="PHONE_CALL">📞 Phone Calls</option>
                <option value="WHATSAPP">💬 WhatsApp Chats</option>
                <option value="OFFICE_MEETING">🏢 In-Office Meetings</option>
                <option value="VIRTUAL_TOUR">💻 Virtual Tours</option>
                <option value="EMAIL">✉️ Email Exchanges</option>
              </select>
            </div>

            <div>
              <select
                value={filterSentiment}
                onChange={(e) => setFilterSentiment(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:border-amber-400 focus:outline-none"
              >
                <option value="all">Sentiment: All Scores</option>
                <option value="VERY_POSITIVE">🔥 Very Positive (Hot)</option>
                <option value="POSITIVE">🟢 Positive</option>
                <option value="NEUTRAL">🟡 Neutral</option>
                <option value="HESITANT">🟠 Hesitant</option>
                <option value="NEGATIVE">🔴 Cold / Disqualified</option>
              </select>
            </div>

            <div>
              <select
                value={filterLeadId}
                onChange={(e) => setFilterLeadId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:border-amber-400 focus:outline-none"
              >
                <option value="all">Client: All Clients</option>
                {leads.map(lead => (
                  <option key={lead.id} value={lead.id}>
                    {lead.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Chronological Stream List */}
          <div className="space-y-3">
            {filteredInteractions.map(interaction => {
              const sentimentInfo = getSentimentDetails(interaction.sentimentScore);
              return (
                <div
                  key={interaction.id}
                  className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition space-y-3"
                >
                  {/* Top Bar: Lead Name, Channel, Sentiment Badge & Date */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center font-bold text-white">
                        {interaction.interactionType === 'SITE_VISIT' && <MapPin className="w-4 h-4 text-amber-400" />}
                        {interaction.interactionType === 'PHONE_CALL' && <Phone className="w-4 h-4 text-indigo-400" />}
                        {interaction.interactionType === 'WHATSAPP' && <MessageSquare className="w-4 h-4 text-emerald-400" />}
                        {interaction.interactionType === 'OFFICE_MEETING' && <Building2 className="w-4 h-4 text-purple-400" />}
                        {interaction.interactionType === 'VIRTUAL_TOUR' && <ExternalLink className="w-4 h-4 text-cyan-400" />}
                        {interaction.interactionType === 'EMAIL' && <Mail className="w-4 h-4 text-blue-400" />}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-serif font-bold text-sm text-white">
                            {interaction.leadName}
                          </h4>
                          <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-950 text-slate-300 border border-slate-800">
                            {interaction.interactionType.replace(/_/g, ' ')}
                          </span>
                          {interaction.propertyTitle && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/30 truncate max-w-[200px]">
                              📍 {interaction.propertyTitle}
                            </span>
                          )}
                        </div>

                        <div className="text-[11px] text-slate-400 flex items-center gap-2 mt-0.5">
                          <span>Logged by <strong>{interaction.agentName}</strong></span>
                          <span>•</span>
                          <span>{interaction.interactionDate} at {interaction.interactionTime || '11:00 AM'}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className={`px-2.5 py-1 rounded-full text-xs font-bold border flex items-center gap-1.5 ${sentimentInfo.bg} ${sentimentInfo.color}`}>
                        <span>{sentimentInfo.label}</span>
                      </div>

                      <button
                        onClick={() => deleteClientInteraction(interaction.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition"
                        title="Delete log entry"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Summary & Detailed Content */}
                  <div className="space-y-1.5 text-xs text-slate-200">
                    <p className="font-semibold text-slate-100">
                      {interaction.summary}
                    </p>
                    {interaction.detailedNotes && (
                      <p className="text-slate-400 leading-relaxed bg-slate-950 p-3 rounded-xl border border-slate-850">
                        {interaction.detailedNotes}
                      </p>
                    )}
                  </div>

                  {/* Positive Tags & Objections */}
                  {(interaction.keyTopics.length > 0 || (interaction.objections && interaction.objections.length > 0)) && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {interaction.keyTopics.map(t => (
                        <span key={t} className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-[10px]">
                          ✓ {t}
                        </span>
                      ))}
                      {interaction.objections?.map(obj => (
                        <span key={obj} className="px-2 py-0.5 rounded-md bg-rose-500/10 text-rose-300 border border-rose-500/20 text-[10px]">
                          ⚠️ {obj}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Follow-Up Card Bar with Direct WhatsApp Trigger */}
                  <div className="p-3 rounded-xl bg-slate-950/90 border border-amber-500/20 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-amber-400" />
                      <span className="text-slate-400">Next Action:</span>
                      <span className="font-semibold text-white">{interaction.followUpAction}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        interaction.followUpPriority === 'URGENT' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' :
                        interaction.followUpPriority === 'HIGH' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' :
                        'bg-slate-800 text-slate-300'
                      }`}>
                        {interaction.followUpPriority} PRIORITY
                      </span>

                      <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-amber-300 font-mono text-[11px]">
                        📅 {interaction.nextFollowUpDate} ({interaction.nextFollowUpTime || '11:00 AM'})
                      </span>

                      <button
                        onClick={() => handleSendWhatsAppFollowUp(interaction)}
                        className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] flex items-center gap-1.5 transition cursor-pointer shadow-sm"
                        title="Send formal follow-up on WhatsApp"
                      >
                        <MessageSquare className="w-3 h-3" />
                        <span>Send WhatsApp</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}

            {filteredInteractions.length === 0 && (
              <div className="p-12 text-center rounded-2xl bg-slate-900 border border-dashed border-slate-800 text-slate-400 space-y-2">
                <Briefcase className="w-8 h-8 text-slate-400 mx-auto opacity-40" />
                <h4 className="font-serif font-bold text-sm text-slate-300">No interaction logs matched the filter</h4>
                <p className="text-xs text-slate-400">
                  Switch filters or click "Record New Interaction" to log a viewing or phone inquiry.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
