import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  UserCheck, 
  Lock, 
  Mail, 
  Briefcase, 
  KeyRound, 
  CheckCircle2, 
  Sparkles,
  ArrowRight,
  Info
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import { MOCK_USERS } from '../../data/mockData';

export const LoginModal: React.FC = () => {
  const { 
    isLoginModalOpen, 
    setIsLoginModalOpen, 
    currentUser, 
    setCurrentUser, 
    setCurrentView, 
    showToast 
  } = useApp();

  const [email, setEmail] = useState('admin@shrinatharealty.com');
  const [password, setPassword] = useState('shrinatha2025');
  const [selectedRole, setSelectedRole] = useState<UserRole>('admin');
  const [activeTab, setActiveTab] = useState<'quick' | 'form'>('quick');

  if (!isLoginModalOpen) return null;

  const handleRoleQuickLogin = (role: UserRole) => {
    const user = MOCK_USERS.find(u => u.role === role) || MOCK_USERS[0];
    setCurrentUser(user);
    setIsLoginModalOpen(false);
    
    if (role === 'admin') {
      setCurrentView('admin');
      showToast(`Welcome, ${user.name}! Switched to Administrator Console.`);
    } else if (role === 'manager' || role === 'agent') {
      setCurrentView('crm');
      showToast(`Welcome, ${user.name}! Switched to Agent / Team CRM.`);
    } else {
      setCurrentView('properties');
      showToast(`Logged in as ${user.name} (Client / Investor).`);
    }
  };

  const handleFormLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const matchedUser = MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase()) || 
      MOCK_USERS.find(u => u.role === selectedRole) || 
      MOCK_USERS[0];

    setCurrentUser(matchedUser);
    setIsLoginModalOpen(false);

    if (matchedUser.role === 'admin') {
      setCurrentView('admin');
      showToast(`Logged in as ${matchedUser.name} (Admin Console Active)`);
    } else if (matchedUser.role === 'manager' || matchedUser.role === 'agent') {
      setCurrentView('crm');
      showToast(`Logged in as ${matchedUser.name} (Agent CRM Active)`);
    } else {
      setCurrentView('properties');
      showToast(`Logged in as ${matchedUser.name}`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-xl bg-[#FFFDF7] border border-[#E5DAC1] rounded-2xl shadow-xl overflow-hidden text-[#1F180E]">
        {/* Header Ribbon */}
        <div className="bg-[#FAF6EC] border-b border-[#E5DAC1] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 border border-amber-300 flex items-center justify-center text-[#8C4A00]">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-[#1F180E]">
                Staff & Admin Portal Login
              </h3>
              <p className="text-xs text-[#5E5343]">
                Shrinatha Realty • Role-Based Access Control & Console
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsLoginModalOpen(false)}
            className="p-1.5 rounded-lg bg-white hover:bg-[#FAF6EC] border border-[#D8CAAB] text-[#5E5343] hover:text-[#1F180E] transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Instructions Banner */}
        <div className="bg-amber-50 border-b border-amber-200 px-6 py-2.5 flex items-start gap-2.5 text-xs text-[#5E5343]">
          <Info className="w-4 h-4 text-[#8C4A00] shrink-0 mt-0.5" />
          <div>
            <strong className="text-[#8C4A00]">How to Login to the Admin Console:</strong>
            <p className="text-[#5E5343] text-[11px] mt-0.5">
              Click <strong>Prof. Prashant Sharma (Admin / Principal)</strong> below to immediately access the full <strong>Admin Console</strong> (manage inventory, AI tools, compliance, and user roles).
            </p>
          </div>
        </div>

        {/* Tab Toggle */}
        <div className="flex border-b border-[#E5DAC1] px-6 pt-3 gap-4 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('quick')}
            className={`pb-2.5 border-b-2 transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'quick' 
                ? 'border-[#8C4A00] text-[#8C4A00] font-bold' 
                : 'border-transparent text-[#7A6E5D] hover:text-[#1F180E]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>1-Click Instant Profile (Recommended)</span>
          </button>
          <button
            onClick={() => setActiveTab('form')}
            className={`pb-2.5 border-b-2 transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'form' 
                ? 'border-[#8C4A00] text-[#8C4A00] font-bold' 
                : 'border-transparent text-[#7A6E5D] hover:text-[#1F180E]'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Password Login Form</span>
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          {activeTab === 'quick' ? (
            <div className="space-y-3">
              <p className="text-xs text-[#5E5343] mb-1">
                Select your role to immediately open the corresponding console or dashboard:
              </p>

              {/* Admin Card */}
              <div 
                onClick={() => handleRoleQuickLogin('admin')}
                className="group p-3.5 rounded-xl bg-[#FAF6EC] hover:bg-[#F3ECD8] border-2 border-amber-400/80 hover:border-[#8C4A00] transition cursor-pointer flex items-center justify-between shadow-2xs"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#8C4A00] text-white flex items-center justify-center font-serif font-bold text-sm shadow-xs">
                    PS
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-sm text-[#1F180E] group-hover:text-[#8C4A00]">
                        Prof. Prashant Sharma
                      </h4>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-[#8C4A00] border border-amber-300 uppercase">
                        Admin Console Access
                      </span>
                    </div>
                    <p className="text-xs text-[#5E5343]">
                      Full Executive Access: Listings, Approvals, CRM, Dholera, AI Content Engine
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[#8C4A00] text-xs font-bold">
                  <span>Enter Console</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                </div>
              </div>

              {/* Sales Manager Card */}
              <div 
                onClick={() => handleRoleQuickLogin('manager')}
                className="group p-3.5 rounded-xl bg-white hover:bg-[#FAF6EC] border border-[#E5DAC1] hover:border-indigo-400 transition cursor-pointer flex items-center justify-between shadow-2xs"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-900 border border-indigo-200 flex items-center justify-center font-serif font-bold text-sm">
                    RV
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-sm text-[#1F180E] group-hover:text-indigo-900">
                        Rajesh Verma
                      </h4>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-50 text-indigo-800 border border-indigo-200 uppercase">
                        Regional Manager
                      </span>
                    </div>
                    <p className="text-xs text-[#5E5343]">
                      Team Leader Dashboard, Pipeline Analytics & Lead Dispatch
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-indigo-800 text-xs font-semibold">
                  <span>Enter</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                </div>
              </div>

              {/* Agent Card */}
              <div 
                onClick={() => handleRoleQuickLogin('agent')}
                className="group p-3.5 rounded-xl bg-white hover:bg-[#FAF6EC] border border-[#E5DAC1] hover:border-emerald-400 transition cursor-pointer flex items-center justify-between shadow-2xs"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200 flex items-center justify-center font-serif font-bold text-sm">
                    PD
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-sm text-[#1F180E] group-hover:text-emerald-900">
                        Priya Dave
                      </h4>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 uppercase">
                        Senior Consultant
                      </span>
                    </div>
                    <p className="text-xs text-[#5E5343]">
                      Agent App: My Leads, WhatsApp Automation, Site Visits Calendar
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-emerald-800 text-xs font-semibold">
                  <span>Enter</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                </div>
              </div>

              {/* Customer Card */}
              <div 
                onClick={() => handleRoleQuickLogin('client')}
                className="group p-3.5 rounded-xl bg-white hover:bg-[#FAF6EC] border border-[#E5DAC1] hover:border-stone-400 transition cursor-pointer flex items-center justify-between shadow-2xs"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-stone-100 text-stone-800 border border-stone-300 flex items-center justify-center font-serif font-bold text-sm">
                    AM
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-sm text-[#1F180E]">
                        Anand Mehta
                      </h4>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-stone-100 text-[#5E5343] border border-stone-300 uppercase">
                        Client / Investor
                      </span>
                    </div>
                    <p className="text-xs text-[#5E5343]">
                      Homebuyer Portal: Saved Properties, Comparison, Site Visits
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[#5E5343] text-xs font-semibold">
                  <span>Enter</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleFormLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#5E5343] mb-1">
                  Select Role Target
                </label>
                <select
                  value={selectedRole}
                  onChange={(e) => {
                    const role = e.target.value as UserRole;
                    setSelectedRole(role);
                    if (role === 'admin') setEmail('admin@shrinatharealty.com');
                    else if (role === 'manager') setEmail('manager@shrinatharealty.com');
                    else if (role === 'agent') setEmail('agent@shrinatharealty.com');
                    else setEmail('investor@example.com');
                  }}
                  className="w-full px-3 py-2 rounded-xl bg-[#FAF6EC] border border-[#D8CAAB] text-[#1F180E] text-xs focus:border-[#8C4A00] focus:outline-none"
                >
                  <option value="admin">Administrator / Principal (Prof. Prashant Sharma - Admin Console)</option>
                  <option value="manager">Regional Sales Manager (Rajesh Verma - CRM)</option>
                  <option value="agent">Senior Property Consultant (Priya Dave - CRM)</option>
                  <option value="client">Homebuyer / Investor (Anand Mehta)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#5E5343] mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#7A6E5D] absolute left-3 top-2.5" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#FAF6EC] border border-[#D8CAAB] text-[#1F180E] text-xs focus:border-[#8C4A00] focus:outline-none"
                    placeholder="Enter email address"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#5E5343] mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#7A6E5D] absolute left-3 top-2.5" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#FAF6EC] border border-[#D8CAAB] text-[#1F180E] text-xs focus:border-[#8C4A00] focus:outline-none"
                    placeholder="Enter password"
                  />
                </div>
                <p className="text-[10px] text-[#7A6E5D] mt-1">
                  Pre-filled demo password is valid for all testing accounts.
                </p>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#8C4A00] hover:bg-[#733C00] text-white font-bold text-xs transition cursor-pointer shadow-xs flex items-center justify-center gap-2"
              >
                <UserCheck className="w-4 h-4" />
                <span>Sign In to Console</span>
              </button>
            </form>
          )}

          {/* Current Active User Status */}
          <div className="pt-3 border-t border-[#E5DAC1] flex items-center justify-between text-xs text-[#5E5343]">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
              Currently Active: <strong className="text-[#1F180E]">{currentUser.name}</strong> ({currentUser.role})
            </span>
            <button
              onClick={() => {
                setIsLoginModalOpen(false);
                if (currentUser.role === 'admin') setCurrentView('admin');
                else if (currentUser.role === 'manager' || currentUser.role === 'agent') setCurrentView('crm');
                else setCurrentView('properties');
              }}
              className="text-[#8C4A00] font-bold hover:underline"
            >
              Open Console →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

