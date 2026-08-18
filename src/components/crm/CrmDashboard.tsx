import React, { useState } from 'react';
import { 
  Briefcase, 
  Users, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  MessageSquare, 
  Plus, 
  ChevronRight, 
  Search, 
  Filter, 
  ShieldCheck, 
  Sparkles,
  Flame,
  Clock,
  CheckCircle2,
  AlertCircle,
  FileText,
  UserCheck,
  Star,
  Activity,
  Layers,
  TrendingUp,
  Gauge,
  BookOpen,
  HelpCircle,
  SlidersHorizontal,
  PieChart
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Lead, LeadStage, LeadScore } from '../../types';
import { ClientInteractionLogger } from './ClientInteractionLogger';
import { InvestorSentimentGauge } from './InvestorSentimentGauge';
import { InvestmentTerminologyModal } from './InvestmentTerminologyModal';
import { SmartPortfolioRebalancer } from './SmartPortfolioRebalancer';

export const CrmDashboard: React.FC = () => {
  const { 
    leads, 
    updateLeadStage, 
    addLeadNote, 
    currentUser, 
    siteVisits,
    clientInteractions,
    showToast 
  } = useApp();

  const [activeMainTab, setActiveMainTab] = useState<'kanban' | 'interactions' | 'sentiment' | 'rebalancer'>('kanban');
  const [selectedAgentFilter, setSelectedAgentFilter] = useState<string>('all');
  const [selectedScoreFilter, setSelectedScoreFilter] = useState<string>('all');
  const [searchLead, setSearchLead] = useState<string>('');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(leads[0] || null);
  const [newNoteText, setNewNoteText] = useState<string>('');

  // Investment Glossary Modal State
  const [isGlossaryOpen, setIsGlossaryOpen] = useState<boolean>(false);
  const [glossaryQuery, setGlossaryQuery] = useState<string>('');
  const [glossaryCategory, setGlossaryCategory] = useState<string>('all');

  const openGlossary = (query = '', category = 'all') => {
    setGlossaryQuery(query);
    setGlossaryCategory(category);
    setIsGlossaryOpen(true);
  };

  const leadStages: { key: LeadStage; label: string; color: string }[] = [
    { key: 'NEW', label: 'New Inquiries', color: 'border-blue-500' },
    { key: 'CONTACTED', label: 'Contacted', color: 'border-indigo-500' },
    { key: 'QUALIFIED', label: 'Qualified', color: 'border-purple-500' },
    { key: 'PROPERTY_MATCHED', label: 'Matched', color: 'border-cyan-500' },
    { key: 'SITE_VISIT_SCHEDULED', label: 'Visit Scheduled', color: 'border-amber-500' },
    { key: 'NEGOTIATION', label: 'Negotiation', color: 'border-orange-500' },
    { key: 'CLOSED', label: 'Deals Closed', color: 'border-emerald-500' },
  ];

  const filteredLeads = leads.filter(lead => {
    if (selectedAgentFilter !== 'all' && lead.assignedAgentId !== selectedAgentFilter) return false;
    if (selectedScoreFilter !== 'all' && lead.score !== selectedScoreFilter) return false;
    if (searchLead.trim()) {
      const q = searchLead.toLowerCase();
      if (!lead.name.toLowerCase().includes(q) && !lead.phone.includes(q) && !lead.location.toLowerCase().includes(q)) {
        return false;
      }
    }
    return true;
  });

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead || !newNoteText.trim()) return;
    addLeadNote(selectedLead.id, newNoteText.trim());
    setNewNoteText('');
  };

  const handleQuickWhatsApp = (lead: Lead) => {
    const text = encodeURIComponent(`Namaste ${lead.name} ji! This is ${currentUser.name} from Shrinatha Realty. Regarding your requirement for ${lead.propertyType} in ${lead.preferredLocation}, I have shortlisted verified options with clear title documentation. When is a convenient time to speak?`);
    window.open(`https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}?text=${text}`, '_blank');
    showToast(`Opening WhatsApp message for ${lead.name}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 text-slate-100">
      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-2">
            <Briefcase className="w-3.5 h-3.5" />
            <span>SHRINATHA PROPERTY NETWORK • CRM PLATFORM</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            Lead CRM & Sales Pipeline
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Active Consultant: <strong className="text-amber-300">{currentUser.name}</strong> ({currentUser.designation})
          </p>
        </div>

        {/* Top Summary Badges & Tab Switcher */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex p-1 bg-slate-900 border border-slate-800 rounded-xl">
            <button
              onClick={() => setActiveMainTab('kanban')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                activeMainTab === 'kanban'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Pipeline Kanban</span>
            </button>

            <button
              onClick={() => setActiveMainTab('interactions')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                activeMainTab === 'interactions'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>Interactions & Agenda</span>
              <span className="px-1.5 py-0.2 rounded-full bg-slate-950/80 text-amber-400 text-[10px] font-mono">
                {clientInteractions.length}
              </span>
            </button>

            <button
              onClick={() => setActiveMainTab('sentiment')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                activeMainTab === 'sentiment'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Gauge className="w-3.5 h-3.5" />
              <span>Investor Sentiment</span>
              <span className="px-1.5 py-0.2 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold">
                84/100 🔥
              </span>
            </button>

            <button
              onClick={() => setActiveMainTab('rebalancer')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                activeMainTab === 'rebalancer'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Portfolio Rebalancer</span>
              <span className="px-1.5 py-0.2 rounded-full bg-indigo-500/30 text-indigo-300 border border-indigo-500/40 text-[10px] font-bold">
                AI Tool 🚀
              </span>
            </button>
          </div>

          <button
            onClick={() => openGlossary('', 'all')}
            className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-amber-500/40 text-amber-300 hover:text-amber-200 text-xs font-bold flex items-center gap-2 transition cursor-pointer shadow-sm group"
            title="Open Dholera SIR & Real Estate Investment Terminology Glossary"
          >
            <BookOpen className="w-4 h-4 text-amber-400 group-hover:scale-110 transition" />
            <span className="hidden xs:inline">Investment Glossary</span>
            <span className="px-1.5 py-0.2 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-mono font-bold">
              16 Terms
            </span>
          </button>

          <div className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-center hidden sm:block">
            <span className="text-[10px] text-slate-400 block">Total Pipeline</span>
            <span className="font-serif font-bold text-sm text-white">{leads.length} Leads</span>
          </div>

          <div className="px-3.5 py-2 rounded-xl bg-slate-900 border border-amber-500/30 text-center hidden sm:block">
            <span className="text-[10px] text-slate-400 block">Hot Deals</span>
            <span className="font-serif font-bold text-sm text-amber-300">
              {leads.filter(l => l.score === 'HOT').length} Hot
            </span>
          </div>
        </div>
      </div>

      {/* RENDER ACTIVE TAB */}
      {activeMainTab === 'rebalancer' ? (
        <SmartPortfolioRebalancer />
      ) : activeMainTab === 'sentiment' ? (
        <InvestorSentimentGauge />
      ) : activeMainTab === 'interactions' ? (
        <ClientInteractionLogger 
          initialSelectedLead={selectedLead}
          onLeadSelect={(lead) => setSelectedLead(lead)}
        />
      ) : (
        <>
          {/* Quick Macro Sentiment & Rebalancing Hub Banner */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div 
              onClick={() => setActiveMainTab('sentiment')}
              className="p-3 rounded-2xl bg-gradient-to-r from-slate-900 via-amber-950/30 to-slate-900 border border-amber-500/30 hover:border-amber-400 flex items-center justify-between gap-3 cursor-pointer transition shadow-md group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0">
                  <Gauge className="w-4 h-4 group-hover:scale-110 transition" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white">Sentiment Index:</span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[11px] font-extrabold">
                      84 / 100 • Strongly Bullish
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 line-clamp-1">
                    Tata Fab cleanroom & NH-751 expressway driving high institutional demand.
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-amber-400 group-hover:translate-x-0.5 transition shrink-0" />
            </div>

            <div 
              onClick={() => setActiveMainTab('rebalancer')}
              className="p-3 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/40 hover:border-indigo-400 flex items-center justify-between gap-3 cursor-pointer transition shadow-md group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400 shrink-0">
                  <SlidersHorizontal className="w-4 h-4 group-hover:scale-110 transition" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white">Smart Portfolio Rebalancer:</span>
                    <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 text-[11px] font-extrabold">
                      AI Optimizer Active
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 line-clamp-1">
                    Calculate target TP1/TP2 allocations & simulate 5-year wealth compounding.
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-indigo-400 group-hover:translate-x-0.5 transition shrink-0" />
            </div>
          </div>

          {/* Filter Control Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchLead}
            onChange={(e) => setSearchLead(e.target.value)}
            placeholder="Search lead by name, phone, or location..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:border-amber-400 focus:outline-none"
          />
        </div>

        <div>
          <select
            value={selectedScoreFilter}
            onChange={(e) => setSelectedScoreFilter(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:border-amber-400 focus:outline-none"
          >
            <option value="all">AI Lead Score: All</option>
            <option value="HOT">🔥 HOT Priority</option>
            <option value="WARM">⚡ WARM</option>
            <option value="NURTURE">🌱 NURTURE</option>
          </select>
        </div>

        <div>
          <select
            value={selectedAgentFilter}
            onChange={(e) => setSelectedAgentFilter(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:border-amber-400 focus:outline-none"
          >
            <option value="all">Assigned Agent: All Agents</option>
            <option value="user-agent-1">Priya Dave</option>
            <option value="user-manager">Rajesh Verma</option>
            <option value="user-agent-2">Amit Patel (Dholera)</option>
          </select>
        </div>
      </div>

      {/* Main CRM Layout: Kanban Pipeline Columns + Active Lead Detail Drawer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Kanban Board (8 cols) */}
        <div className="lg:col-span-8 overflow-x-auto pb-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 min-w-[650px]">
            {leadStages.map(col => {
              const columnLeads = filteredLeads.filter(l => l.stage === col.key);
              return (
                <div 
                  key={col.key}
                  className="bg-slate-900/60 border border-slate-800 rounded-2xl p-3 space-y-3 flex flex-col min-h-[400px]"
                >
                  <div className={`flex items-center justify-between pb-2 border-b-2 ${col.color}`}>
                    <span className="font-semibold text-xs text-white uppercase tracking-wider">
                      {col.label}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-950 text-slate-400">
                      {columnLeads.length}
                    </span>
                  </div>

                  <div className="space-y-2.5 flex-1">
                    {columnLeads.map(lead => {
                      const isSelected = selectedLead?.id === lead.id;
                      return (
                        <div
                          key={lead.id}
                          onClick={() => setSelectedLead(lead)}
                          className={`p-3 rounded-xl border transition cursor-pointer space-y-2 ${
                            isSelected 
                              ? 'bg-slate-800 border-amber-400 shadow-md' 
                              : 'bg-slate-950/80 hover:bg-slate-900 border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <h4 className="font-semibold text-xs text-white truncate max-w-[130px]">
                              {lead.name}
                            </h4>
                            <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                              lead.score === 'HOT' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' :
                              lead.score === 'WARM' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' :
                              'bg-slate-800 text-slate-400'
                            }`}>
                              {lead.score}
                            </span>
                          </div>

                          <div className="text-[11px] text-slate-400 space-y-0.5">
                            <p className="truncate">📍 {lead.preferredLocation}</p>
                            <p className="text-amber-300 font-mono font-medium">
                              ₹{(lead.budgetMin / 100000).toFixed(0)}L - ₹{(lead.budgetMax / 100000).toFixed(0)}L
                            </p>
                          </div>

                          <div className="pt-1.5 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-400">
                            <span>{lead.assignedAgentName.split(' ')[0]}</span>
                            <div className="flex gap-1">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleQuickWhatsApp(lead);
                                }}
                                className="p-1 rounded bg-emerald-600/80 hover:bg-emerald-500 text-white"
                                title="Send WhatsApp"
                              >
                                <MessageSquare className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}

                    {columnLeads.length === 0 && (
                      <div className="h-24 flex items-center justify-center text-[11px] text-slate-400 border border-dashed border-slate-800 rounded-xl">
                        No leads in stage
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Lead Inspector Panel (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          {selectedLead ? (
            <div className="p-5 rounded-2xl bg-slate-900 border border-amber-500/30 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <h3 className="font-serif font-bold text-base text-white">
                    {selectedLead.name}
                  </h3>
                  <p className="text-xs text-slate-400">{selectedLead.location}</p>
                </div>
                <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                  selectedLead.score === 'HOT' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' :
                  selectedLead.score === 'WARM' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' :
                  'bg-slate-800 text-slate-400'
                }`}>
                  {selectedLead.score} PRIORITY
                </span>
              </div>

              {/* Contact Information */}
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5 text-xs">
                <p className="flex items-center justify-between">
                  <span className="text-slate-400">Phone:</span>
                  <a href={`tel:${selectedLead.phone}`} className="text-amber-400 hover:underline font-mono">{selectedLead.phone}</a>
                </p>
                <p className="flex items-center justify-between">
                  <span className="text-slate-400">Email:</span>
                  <span className="text-slate-200">{selectedLead.email}</span>
                </p>
                <p className="flex items-center justify-between">
                  <span className="text-slate-400">Source:</span>
                  <span className="text-slate-300">{selectedLead.source}</span>
                </p>
                <p className="flex items-center justify-between">
                  <span className="text-slate-400">Advisor:</span>
                  <span className="text-slate-200 font-semibold">{selectedLead.assignedAgentName}</span>
                </p>
              </div>

              {/* Requirement Profile */}
              <div className="space-y-1 text-xs">
                <p className="text-slate-400"><strong>Requirement:</strong> Looking for {selectedLead.propertyType} in {selectedLead.preferredLocation}</p>
                <p className="text-slate-400"><strong>Budget:</strong> ₹{(selectedLead.budgetMin / 100000).toFixed(1)}L to ₹{(selectedLead.budgetMax / 100000).toFixed(1)}L</p>
                <p className="text-slate-400"><strong>Timeline:</strong> {selectedLead.timeline}</p>
              </div>

              {/* Pipeline Stage Updater */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Update Lead Pipeline Stage
                </label>
                <select
                  value={selectedLead.stage}
                  onChange={(e) => updateLeadStage(selectedLead.id, e.target.value as LeadStage)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-slate-200 text-xs focus:border-amber-400 font-medium"
                >
                  <option value="NEW">New Inquiry</option>
                  <option value="CONTACTED">Contacted / Initial Call</option>
                  <option value="QUALIFIED">Qualified Requirement</option>
                  <option value="PROPERTY_MATCHED">Property Matched</option>
                  <option value="SITE_VISIT_SCHEDULED">Site Visit Scheduled</option>
                  <option value="SITE_VISIT_COMPLETED">Site Visit Completed</option>
                  <option value="NEGOTIATION">Price Negotiation</option>
                  <option value="DOCUMENTATION">Title Documentation Review</option>
                  <option value="CLOSED">Deal Closed / Registered</option>
                </select>
              </div>

              {/* Quick Actions & Interaction Logger CTA */}
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleQuickWhatsApp(selectedLead)}
                    className="py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </button>

                  <button
                    onClick={() => showToast(`Calling ${selectedLead.name} (${selectedLead.phone})`)}
                    className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs flex items-center justify-center gap-1.5 transition border border-slate-700 cursor-pointer"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Lead</span>
                  </button>
                </div>

                <button
                  onClick={() => setActiveMainTab('interactions')}
                  className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer shadow-md"
                >
                  <Sparkles className="w-3.5 h-3.5 text-slate-950" />
                  <span>Log Structured Interaction (Sentiment & Follow-up)</span>
                </button>

                <button
                  onClick={() => setActiveMainTab('rebalancer')}
                  className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer shadow-md border border-indigo-400/30"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-200" />
                  <span>Run Smart Portfolio Rebalancer for {selectedLead.name}</span>
                </button>
              </div>

              {/* Recent Structured Interactions for this Lead */}
              {clientInteractions.filter(i => i.leadId === selectedLead.id).length > 0 && (
                <div className="space-y-2 pt-2 border-t border-slate-800">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-semibold text-amber-300 flex items-center gap-1.5">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>Logged Client Interactions</span>
                    </h4>
                    <span className="text-[10px] text-slate-400">
                      {clientInteractions.filter(i => i.leadId === selectedLead.id).length} recorded
                    </span>
                  </div>

                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {clientInteractions
                      .filter(i => i.leadId === selectedLead.id)
                      .map(int => (
                        <div key={int.id} className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1 text-xs">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="font-semibold text-slate-200 flex items-center gap-1">
                              <span>{int.interactionType.replace(/_/g, ' ')}</span>
                              {int.sentimentScore >= 4 ? <span className="text-emerald-400">🟢 ({int.sentimentScore}/5)</span> : <span className="text-amber-400">🟡 ({int.sentimentScore}/5)</span>}
                            </span>
                            <span className="text-slate-400 text-[10px]">{int.interactionDate}</span>
                          </div>
                          <p className="text-slate-300 text-[11px] leading-relaxed">
                            {int.summary}
                          </p>
                          <div className="text-[10px] text-amber-300/90 pt-0.5 flex items-center gap-1">
                            <span>📅 Next Follow-up:</span>
                            <strong>{int.nextFollowUpDate}</strong>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {/* Activity Log & Quick Note */}
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <h4 className="text-xs font-semibold text-slate-300">
                  Timeline Activity Notes
                </h4>
                <div className="max-h-32 overflow-y-auto space-y-1 text-xs">
                  {selectedLead.notes.map((note, idx) => (
                    <div key={idx} className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-400 text-[11px]">
                      • {note}
                    </div>
                  ))}
                </div>

                <form onSubmit={handleAddNote} className="flex gap-2">
                  <input
                    type="text"
                    value={newNoteText}
                    onChange={(e) => setNewNoteText(e.target.value)}
                    placeholder="Quick raw note..."
                    className="flex-1 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:border-amber-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs cursor-pointer"
                  >
                    Add
                  </button>
                </form>
              </div>

              {/* Quick Legal & Glossary Terminology Reference */}
              <div className="p-3.5 rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950/20 border border-amber-500/30 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-amber-300 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Client Due Diligence Lexicon</span>
                  </span>
                  <button
                    onClick={() => openGlossary('', 'all')}
                    className="text-[10px] text-amber-400 hover:underline font-semibold"
                  >
                    View All (16)
                  </button>
                </div>
                <p className="text-[10px] text-slate-400 leading-tight">
                  Click any keyword to view plain-language definitions and due diligence checklists:
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {[
                    { label: 'OP vs FP', query: 'Original Plot', cat: 'dholera' },
                    { label: 'Sec 65 NA', query: 'Section 65', cat: 'legal' },
                    { label: '7/12 Extract', query: '7/12', cat: 'legal' },
                    { label: 'F-Form', query: 'F-Form', cat: 'dholera' },
                    { label: 'G-RERA', query: 'RERA', cat: 'regulatory' },
                    { label: 'Jantarri', query: 'Jantarri', cat: 'regulatory' }
                  ].map(item => (
                    <button
                      key={item.label}
                      onClick={() => openGlossary(item.query, item.cat)}
                      className="px-2 py-0.5 rounded-md bg-slate-900 hover:bg-amber-500/20 text-slate-300 hover:text-amber-300 text-[10px] border border-slate-700 hover:border-amber-500/40 transition cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <p className="text-xs text-slate-400">Select any lead to inspect details.</p>
          )}
        </div>
      </div>
    </>
  )}

  {/* Investment Terminology Glossary Modal */}
  <InvestmentTerminologyModal
    isOpen={isGlossaryOpen}
    onClose={() => setIsGlossaryOpen(false)}
    initialSearchQuery={glossaryQuery}
    initialCategory={glossaryCategory}
  />
</div>
);
};
