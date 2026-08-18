import React, { useState } from 'react';
import { 
  Briefcase, 
  Building2, 
  ShieldCheck, 
  Users, 
  Calendar, 
  Sparkles, 
  FileText, 
  BarChart3, 
  Settings, 
  Plus, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  Compass, 
  Copy, 
  RefreshCw,
  Eye,
  Filter,
  Check,
  Send
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Property, VerificationStatus, PropertyType, PropertyPurpose } from '../../types';

export const AdminConsole: React.FC = () => {
  const { 
    properties, 
    addProperty, 
    updatePropertyStatus, 
    dholeraProjects, 
    leads, 
    siteVisits, 
    currentUser,
    updateVisitStatus,
    showToast 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'properties' | 'dholera' | 'visits' | 'ai-content' | 'analytics'>('overview');

  // Add Property Form State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCity, setNewCity] = useState('Indore');
  const [newArea, setNewArea] = useState('Super Corridor');
  const [newLocality, setNewLocality] = useState('Near TCS Campus');
  const [newPrice, setNewPrice] = useState<number>(5500000);
  const [newAreaSqFt, setNewAreaSqFt] = useState<number>(1350);
  const [newType, setNewType] = useState<PropertyType>('Apartment');
  const [newPurpose, setNewPurpose] = useState<PropertyPurpose>('buy');
  const [newBedrooms, setNewBedrooms] = useState<number>(3);
  const [newRera, setNewRera] = useState('P-IND-24-9102');
  const [newStatus, setNewStatus] = useState<VerificationStatus>('VERIFIED');
  const [newVerificationSource, setNewVerificationSource] = useState('MP RERA Portal & Indore Municipal Corporation verified');
  const [newDescription, setNewDescription] = useState('Premium residential opportunity vetted by Shrinatha legal desk with 100% clear title.');

  // AI Content Generator State
  const [contentType, setContentType] = useState('Property Description');
  const [targetPropId, setTargetPropId] = useState<string>(properties[0]?.id || '');
  const [targetAudience, setTargetAudience] = useState('First-time homebuyers seeking safety and high quality');
  const [tone, setTone] = useState('Trustworthy, prestigious, data-backed');
  const [generatedContent, setGeneratedContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleCreateProperty = (e: React.FormEvent) => {
    e.preventDefault();
    const newProp: Property = {
      id: `prop-${Date.now()}`,
      title: newTitle,
      purpose: newPurpose,
      type: newType,
      location: {
        city: newCity,
        area: newArea,
        locality: newLocality,
        pinCode: '452010',
        coordinates: { lat: 22.75, lng: 75.88 },
        address: `${newLocality}, ${newArea}, ${newCity}`,
      },
      price: newPrice,
      priceDisplay: newPrice >= 10000000 ? `₹${(newPrice / 10000000).toFixed(2)} Cr` : `₹${(newPrice / 100000).toFixed(1)} Lakh`,
      pricePerSqFt: Math.round(newPrice / newAreaSqFt),
      areaSqFt: newAreaSqFt,
      bedrooms: newBedrooms,
      bathrooms: newBedrooms,
      possessionStatus: 'Ready to Move',
      reraId: newRera,
      verificationStatus: newStatus,
      verificationSource: newVerificationSource,
      lastVerifiedDate: new Date().toISOString().split('T')[0],
      verifiedBy: currentUser.name,
      images: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80',
      ],
      description: newDescription,
      features: ['24/7 Gated Security', 'Covered Parking', 'Clear Title Sanction'],
      nearby: { schools: '1.5 km', hospitals: '3.0 km', airport: '12 km' },
      documentsAvailable: ['Registry Deed', 'RERA Certificate', '30-Year Search Report'],
      listedDate: new Date().toISOString().split('T')[0],
    };

    addProperty(newProp);
    setIsAddModalOpen(false);
    setNewTitle('');
  };

  const handleGenerateContent = async () => {
    setIsGenerating(true);
    const selectedProp = properties.find(p => p.id === targetPropId) || properties[0];

    try {
      const res = await fetch('/api/gemini/content-generator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contentType,
          propertyData: {
            title: selectedProp.title,
            location: `${selectedProp.location.area}, ${selectedProp.location.city}`,
            price: selectedProp.priceDisplay,
            specs: `${selectedProp.bedrooms || ''} ${selectedProp.type}, ${selectedProp.areaSqFt} sq ft`,
            rera: selectedProp.reraId,
          },
          targetAudience,
          tone,
        }),
      });

      const data = await res.json();
      setGeneratedContent(data.content || 'Content generated successfully.');
      showToast('Marketing copy generated by AI Content Engine!');
    } catch (err) {
      console.error(err);
      showToast('Error generating AI content');
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedContent);
    showToast('Copied content to clipboard!');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 text-slate-100">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-950 border border-amber-500/30 rounded-3xl p-6 sm:p-8 flex flex-wrap items-center justify-between gap-6 shadow-2xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400 text-amber-300 text-xs font-bold mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>EXECUTIVE CONSOLE • FOUNDER DESK</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-4xl font-bold text-white">
            Principal Admin & Verification Hub
          </h1>
          <p className="text-xs text-slate-300 mt-1">
            Governed by <strong>Prof. Prashant Sharma</strong> • End-to-End Control Over Listings, Approvals & CRM
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs transition cursor-pointer shadow-lg flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Property Listing</span>
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-slate-800 gap-2 overflow-x-auto pb-2 text-xs font-semibold">
        {[
          { id: 'overview', label: 'Executive Overview', icon: <BarChart3 className="w-4 h-4" /> },
          { id: 'properties', label: 'Listings & Verification', icon: <Building2 className="w-4 h-4" /> },
          { id: 'dholera', label: 'Dholera Projects', icon: <Compass className="w-4 h-4" /> },
          { id: 'visits', label: 'Site Visits Dispatcher', icon: <Calendar className="w-4 h-4" /> },
          { id: 'ai-content', label: 'AI Content Engine', icon: <Sparkles className="w-4 h-4 text-amber-400" /> },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2.5 rounded-xl transition cursor-pointer flex items-center gap-2 shrink-0 ${
              activeTab === tab.id
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab: Overview */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Key Executive KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
              <span className="text-xs text-slate-400">Total Active Properties</span>
              <div className="font-serif text-3xl font-bold text-white">{properties.length}</div>
              <p className="text-[11px] text-emerald-400 font-medium">
                {properties.filter(p => p.verificationStatus === 'VERIFIED').length} 100% Document Verified
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
              <span className="text-xs text-slate-400">Active CRM Inquiries</span>
              <div className="font-serif text-3xl font-bold text-amber-300">{leads.length}</div>
              <p className="text-[11px] text-amber-400 font-medium">
                {leads.filter(l => l.score === 'HOT').length} High-Intent Buyers
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
              <span className="text-xs text-slate-400">Scheduled Site Visits</span>
              <div className="font-serif text-3xl font-bold text-indigo-300">{siteVisits.length}</div>
              <p className="text-[11px] text-indigo-300 font-medium">All assigned to certified agents</p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
              <span className="text-xs text-slate-400">Dholera Projects Directory</span>
              <div className="font-serif text-3xl font-bold text-emerald-300">{dholeraProjects.length}</div>
              <p className="text-[11px] text-emerald-400 font-medium">DSIRDA Master Plan 2040 Vetted</p>
            </div>
          </div>

          {/* Recent Site Visits Table */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
            <h3 className="font-serif text-base font-bold text-white">
              Recent Site Visits & Client Engagements
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-slate-300">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 text-left">
                    <th className="pb-2">Customer</th>
                    <th className="pb-2">Property</th>
                    <th className="pb-2">Date & Time</th>
                    <th className="pb-2">Assigned Agent</th>
                    <th className="pb-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {siteVisits.map(v => (
                    <tr key={v.id} className="hover:bg-slate-950/40">
                      <td className="py-3 font-semibold text-white">{v.customerName}</td>
                      <td className="py-3 text-slate-300 truncate max-w-xs">{v.propertyTitle}</td>
                      <td className="py-3 font-mono text-amber-300">{v.visitDate} @ {v.visitTime}</td>
                      <td className="py-3 text-slate-300">{v.assignedAgentName}</td>
                      <td className="py-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-400">
                          {v.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Properties & Verification Workflow */}
      {activeTab === 'properties' && (
        <div className="space-y-6">
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
            <h3 className="font-serif text-base font-bold text-white">
              7-Stage Listing Verification Pipeline
            </h3>
            <span className="text-xs text-slate-400">
              Stages: DRAFT → DOCUMENTS_RECEIVED → UNDER_REVIEW → VERIFIED → PUBLISHED
            </span>
          </div>

          <div className="space-y-3">
            {properties.map(prop => (
              <div
                key={prop.id}
                className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-wrap items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <img src={prop.images[0]} alt={prop.title} referrerPolicy="no-referrer" className="w-16 h-12 rounded-lg object-cover" />
                  <div>
                    <h4 className="font-semibold text-sm text-white">{prop.title}</h4>
                    <p className="text-xs text-slate-400">{prop.location.area}, {prop.location.city} • {prop.priceDisplay}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right text-xs">
                    <span className="text-[10px] text-slate-400 block">Verification Status</span>
                    <select
                      value={prop.verificationStatus}
                      onChange={(e) => updatePropertyStatus(prop.id, e.target.value as VerificationStatus)}
                      className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-xs font-bold text-amber-300"
                    >
                      <option value="DRAFT">DRAFT</option>
                      <option value="DOCUMENTS_RECEIVED">DOCS RECEIVED</option>
                      <option value="UNDER_REVIEW">UNDER REVIEW</option>
                      <option value="VERIFIED">VERIFIED</option>
                      <option value="PUBLISHED">PUBLISHED</option>
                      <option value="ARCHIVED">ARCHIVED</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: AI Content Engine (Section 46 & 47) */}
      {activeTab === 'ai-content' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Controls (5 cols) */}
          <div className="lg:col-span-5 bg-slate-900 p-6 rounded-3xl border border-amber-500/20 space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
              <h3 className="font-serif text-base font-bold text-white">
                AI Real Estate Content Engine
              </h3>
            </div>
            <p className="text-xs text-slate-400">
              Generate factually verified marketing copy, social campaigns, and brochures using Gemini 3.7 Flash.
            </p>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Target Property Subject
              </label>
              <select
                value={targetPropId}
                onChange={(e) => setTargetPropId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:border-amber-400"
              >
                {properties.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.title} ({p.priceDisplay})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Content Format / Deliverable
              </label>
              <select
                value={contentType}
                onChange={(e) => setContentType(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:border-amber-400"
              >
                <option value="Property Description">High-Converting Property Description</option>
                <option value="Instagram Post">Instagram Showcase & Caption</option>
                <option value="YouTube Walkthrough Script">YouTube Video Walkthrough Script</option>
                <option value="WhatsApp Broadcast">WhatsApp Client Broadcast</option>
                <option value="SEO Locality Guide">SEO Locality & Infrastructure Guide</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Target Audience Persona
              </label>
              <input
                type="text"
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Brand Tone
              </label>
              <input
                type="text"
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:border-amber-400"
              />
            </div>

            <button
              onClick={handleGenerateContent}
              disabled={isGenerating}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs transition cursor-pointer shadow-lg flex items-center justify-center gap-2"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Generating Truthful Copy...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Content via AI Engine</span>
                </>
              )}
            </button>
          </div>

          {/* Generated Result Output (7 cols) */}
          <div className="lg:col-span-7 bg-slate-950 p-6 rounded-3xl border border-slate-800 space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                  Generated Output Preview
                </span>
                {generatedContent && (
                  <button
                    onClick={copyToClipboard}
                    className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs flex items-center gap-1.5 transition"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Text</span>
                  </button>
                )}
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 min-h-[300px] text-xs text-slate-200 font-sans whitespace-pre-line leading-relaxed overflow-y-auto">
                {generatedContent || 'Click "Generate Content" on the left to create tailored marketing copy.'}
              </div>
            </div>

            <p className="text-[10px] text-slate-400 border-t border-slate-800 pt-2">
              *All AI-generated content enforces Shrinatha Reality rules: no fabricated dimensions, no ROI claims, strictly factual.
            </p>
          </div>
        </div>
      )}

      {/* Add Property Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-2xl bg-slate-900 border border-amber-500/30 rounded-3xl p-6 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto">
            <h3 className="font-serif text-lg font-bold text-amber-200">
              Add New Verified Property Listing
            </h3>

            <form onSubmit={handleCreateProperty} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 mb-1">Property Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Shrinatha Horizon - 3 BHK Penthouse"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1">Area / Locality</label>
                  <input
                    type="text"
                    required
                    value={newArea}
                    onChange={(e) => setNewArea(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">Price (₹)</label>
                  <input
                    type="number"
                    required
                    value={newPrice}
                    onChange={(e) => setNewPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1">Super Built-up Area (Sq.Ft.)</label>
                  <input
                    type="number"
                    required
                    value={newAreaSqFt}
                    onChange={(e) => setNewAreaSqFt(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">RERA Number</label>
                  <input
                    type="text"
                    value={newRera}
                    onChange={(e) => setNewRera(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold"
                >
                  Publish Listing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
