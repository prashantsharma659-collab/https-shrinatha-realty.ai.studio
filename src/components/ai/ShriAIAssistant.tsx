import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  X, 
  Send, 
  Bot, 
  User, 
  ShieldCheck, 
  Building2, 
  Calendar, 
  Compass, 
  RefreshCw, 
  ChevronRight,
  MessageSquare
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export const ShriAIAssistant: React.FC = () => {
  const { 
    isAiDrawerOpen, 
    setIsAiDrawerOpen, 
    properties, 
    dholeraProjects, 
    setCurrentView,
    setSelectedProperty,
    setIsSiteVisitModalOpen,
    setSiteVisitTargetProperty
  } = useApp();

  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm-1',
      role: 'assistant',
      content: `**Namaste! I am Shri AI**, your intelligent property assistant at Shrinatha Realty (*Tradition in Trust. Intelligence in Property.*).

Under the leadership of **Prof. Prashant Sharma**, I provide verified, data-backed guidance:
- 🏡 **Find Verified Properties:** 2 & 3 BHK flats on Bypass, luxury villas on Super Corridor, or commercial offices in Indore.
- 🏗️ **Dholera SIR Intelligence:** NA plots in TP1/TP2, Tata Semiconductor Fab updates & expressway connectivity.
- 📜 **Legal Due Diligence:** RERA checks, 30-year search reports & carpet area verification.

How can I help shape your property decision today?`,
      timestamp: 'Just now',
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isAiDrawerOpen) {
      scrollToBottom();
    }
  }, [messages, isAiDrawerOpen]);

  if (!isAiDrawerOpen) return null;

  const quickPrompts = [
    "2 BHK in Indore under ₹50 Lakh with parking",
    "Tell me about Dholera TP1 NA plots & Tata Fab",
    "What documents should I verify before buying a flat?",
    "Compare Shrinatha Royal Heights vs The Gulmohar Enclave",
    "How does Shrinatha Realty verify property titles?",
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputMessage;
    if (!query.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setLoading(true);

    try {
      // Build lightweight context
      const contextSnapshot = {
        availableProperties: properties.map(p => ({
          id: p.id,
          title: p.title,
          price: p.priceDisplay,
          location: `${p.location.locality}, ${p.location.city}`,
          type: p.type,
          rera: p.reraId,
          verified: p.verificationStatus,
        })),
        dholeraProjects: dholeraProjects.map(d => ({
          name: d.projectName,
          zone: d.zone,
          price: d.priceRange,
          status: d.verificationStatus,
        })),
      };

      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(m => ({ role: m.role, content: m.content })),
          context: contextSnapshot,
        }),
      });

      const data = await res.json();
      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: data.reply || 'Thank you for your inquiry. Our property desk is at your service.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (err) {
      console.error('Chat Error:', err);
      setMessages(prev => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: 'I am currently operating in offline advisory mode. You can speak directly with our senior advisor at **+91 98260 12345** or browse our verified property listings!',
          timestamp: 'Just now',
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-[480px] bg-slate-950/98 backdrop-blur-xl border-l border-amber-500/30 shadow-2xl flex flex-col text-slate-100 animate-slideInRight">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-950 border-b border-amber-500/20 p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-800 border border-indigo-400 flex items-center justify-center text-amber-300 shadow-md">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-serif font-bold text-base text-white">Shri AI</h3>
              <span className="px-1.5 py-0.2 rounded text-[10px] font-bold bg-amber-400/20 text-amber-300 border border-amber-400/40">
                PROPETECH
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Your Intelligent Real Estate Assistant
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsAiDrawerOpen(false)}
          className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Trust & Non-Legal Notice */}
      <div className="bg-amber-500/10 border-b border-amber-500/20 px-4 py-2 text-[10px] text-amber-200/90 flex items-center gap-2">
        <ShieldCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" />
        <span>Values: Vishwas • Satya • Seva. Real verified data only.</span>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map(msg => {
          const isAssistant = msg.role === 'assistant';
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 ${isAssistant ? 'justify-start' : 'justify-end'}`}
            >
              {isAssistant && (
                <div className="w-7 h-7 rounded-lg bg-indigo-900/80 border border-indigo-400 flex items-center justify-center text-amber-300 shrink-0 mt-0.5">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[85%] rounded-2xl p-3.5 text-xs leading-relaxed ${
                  isAssistant
                    ? 'bg-slate-900 border border-slate-800 text-slate-200 shadow-md'
                    : 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-medium'
                }`}
              >
                <div className="whitespace-pre-line space-y-1.5">
                  {msg.content}
                </div>
                <span className={`block text-[9px] mt-2 ${isAssistant ? 'text-slate-400' : 'text-slate-900/80'}`}>
                  {msg.timestamp}
                </span>
              </div>

              {!isAssistant && (
                <div className="w-7 h-7 rounded-lg bg-amber-500/20 border border-amber-400 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-amber-300 bg-slate-900/60 p-3 rounded-xl border border-slate-800 w-fit">
            <RefreshCw className="w-4 h-4 animate-spin text-amber-400" />
            <span>Shri AI is analyzing verified property records...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Question Chips */}
      <div className="p-3 border-t border-slate-800 bg-slate-950/60 space-y-1.5">
        <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider block">
          Quick Prompts:
        </span>
        <div className="flex gap-2 overflow-x-auto pb-1 text-[11px]">
          {quickPrompts.slice(0, 3).map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(prompt)}
              className="px-2.5 py-1 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 hover:border-amber-400 shrink-0 transition text-left"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="p-3 bg-slate-900 border-t border-slate-800 flex items-center gap-2"
      >
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          placeholder="Ask Shri AI anything about properties, Dholera..."
          className="flex-1 px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:border-amber-400 focus:outline-none"
        />
        <button
          type="submit"
          disabled={!inputMessage.trim() || loading}
          className="p-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 transition cursor-pointer shadow-md"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
