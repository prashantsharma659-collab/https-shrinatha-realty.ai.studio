import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Property, 
  DholeraProject, 
  Lead, 
  SiteVisit, 
  UserProfile, 
  UserRole, 
  PropertyPurpose,
  PropertyType,
  LeadStage,
  ValuationRequest,
  ClientInteraction
} from '../types';
import { 
  MOCK_PROPERTIES, 
  MOCK_DHOLERA_PROJECTS, 
  MOCK_LEADS, 
  MOCK_SITE_VISITS, 
  MOCK_USERS,
  MOCK_CLIENT_INTERACTIONS
} from '../data/mockData';

export type AppView = 
  | 'home'
  | 'properties'
  | 'dholera'
  | 'compare'
  | 'sell'
  | 'rent'
  | 'due-diligence'
  | 'academy'
  | 'founder'
  | 'crm'
  | 'admin'
  | 'agent-portal'
  | 'roi-calculator'
  | 'tax-calculator';

interface AppContextType {
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  currentUser: UserProfile;
  setCurrentUser: (user: UserProfile) => void;
  switchRole: (role: UserRole) => void;
  isLoginModalOpen: boolean;
  setIsLoginModalOpen: (open: boolean) => void;
  isMobileSimulator: boolean;
  setIsMobileSimulator: (isMobile: boolean) => void;
  
  // Properties State
  properties: Property[];
  savedPropertyIds: string[];
  toggleSaveProperty: (id: string) => void;
  comparedPropertyIds: string[];
  toggleCompareProperty: (id: string) => void;
  clearComparedProperties: () => void;
  selectedProperty: Property | null;
  setSelectedProperty: (prop: Property | null) => void;
  addProperty: (property: Property) => void;
  updatePropertyStatus: (id: string, status: Property['verificationStatus']) => void;
  
  // Dholera Projects
  dholeraProjects: DholeraProject[];
  selectedDholeraProject: DholeraProject | null;
  setSelectedDholeraProject: (proj: DholeraProject | null) => void;
  
  // CRM & Leads
  leads: Lead[];
  updateLeadStage: (leadId: string, newStage: LeadStage) => void;
  addLead: (lead: Omit<Lead, 'id' | 'createdAt' | 'assignedAgentId' | 'assignedAgentName'>) => void;
  addLeadNote: (leadId: string, note: string) => void;
  
  // Client Interactions & Follow-up Logger
  clientInteractions: ClientInteraction[];
  addClientInteraction: (interaction: Omit<ClientInteraction, 'id' | 'createdAt'>) => void;
  deleteClientInteraction: (id: string) => void;
  
  // Site Visits
  siteVisits: SiteVisit[];
  bookSiteVisit: (visit: Omit<SiteVisit, 'id' | 'createdAt' | 'assignedAgentId' | 'assignedAgentName' | 'status'>) => void;
  updateVisitStatus: (id: string, status: SiteVisit['status']) => void;
  isSiteVisitModalOpen: boolean;
  setIsSiteVisitModalOpen: (open: boolean) => void;
  siteVisitTargetProperty: Property | null;
  setSiteVisitTargetProperty: (prop: Property | null) => void;

  // Valuation Requests
  valuationRequests: ValuationRequest[];
  submitValuationRequest: (req: Omit<ValuationRequest, 'id' | 'createdAt'>) => void;

  // Search & Global Filter
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedPurpose: PropertyPurpose | 'all';
  setSelectedPurpose: (p: PropertyPurpose | 'all') => void;
  selectedType: PropertyType | 'all';
  setSelectedType: (t: PropertyType | 'all') => void;
  selectedLocation: string;
  setSelectedLocation: (loc: string) => void;
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;

  // AI Assistant Drawer
  isAiDrawerOpen: boolean;
  setIsAiDrawerOpen: (open: boolean) => void;

  // Toast Notification
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [currentUser, setCurrentUser] = useState<UserProfile>(MOCK_USERS[0]); // default admin
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);
  const [isMobileSimulator, setIsMobileSimulator] = useState<boolean>(false);

  // Data states
  const [properties, setProperties] = useState<Property[]>(() => {
    const saved = localStorage.getItem('shrinatha_properties');
    return saved ? JSON.parse(saved) : MOCK_PROPERTIES;
  });

  const [dholeraProjects, setDholeraProjects] = useState<DholeraProject[]>(() => {
    const saved = localStorage.getItem('shrinatha_dholera_projects');
    return saved ? JSON.parse(saved) : MOCK_DHOLERA_PROJECTS;
  });

  const [leads, setLeads] = useState<Lead[]>(() => {
    const saved = localStorage.getItem('shrinatha_leads');
    return saved ? JSON.parse(saved) : MOCK_LEADS;
  });

  const [siteVisits, setSiteVisits] = useState<SiteVisit[]>(() => {
    const saved = localStorage.getItem('shrinatha_site_visits');
    return saved ? JSON.parse(saved) : MOCK_SITE_VISITS;
  });

  const [clientInteractions, setClientInteractions] = useState<ClientInteraction[]>(() => {
    const saved = localStorage.getItem('shrinatha_client_interactions');
    return saved ? JSON.parse(saved) : MOCK_CLIENT_INTERACTIONS;
  });

  const [valuationRequests, setValuationRequests] = useState<ValuationRequest[]>([]);
  const [savedPropertyIds, setSavedPropertyIds] = useState<string[]>(['prop-1', 'prop-6']);
  const [comparedPropertyIds, setComparedPropertyIds] = useState<string[]>(['prop-1', 'prop-2']);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [selectedDholeraProject, setSelectedDholeraProject] = useState<DholeraProject | null>(null);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedPurpose, setSelectedPurpose] = useState<PropertyPurpose | 'all'>('all');
  const [selectedType, setSelectedType] = useState<PropertyType | 'all'>('all');
  const [selectedLocation, setSelectedLocation] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 20000000]);

  // Site visit modal state
  const [isSiteVisitModalOpen, setIsSiteVisitModalOpen] = useState<boolean>(false);
  const [siteVisitTargetProperty, setSiteVisitTargetProperty] = useState<Property | null>(null);

  // AI Assistant drawer
  const [isAiDrawerOpen, setIsAiDrawerOpen] = useState<boolean>(false);

  // Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Local storage persistence
  useEffect(() => {
    localStorage.setItem('shrinatha_properties', JSON.stringify(properties));
  }, [properties]);

  useEffect(() => {
    localStorage.setItem('shrinatha_leads', JSON.stringify(leads));
  }, [leads]);

  useEffect(() => {
    localStorage.setItem('shrinatha_site_visits', JSON.stringify(siteVisits));
  }, [siteVisits]);

  useEffect(() => {
    localStorage.setItem('shrinatha_client_interactions', JSON.stringify(clientInteractions));
  }, [clientInteractions]);

  const switchRole = (role: UserRole) => {
    const found = MOCK_USERS.find(u => u.role === role) || MOCK_USERS[0];
    setCurrentUser(found);
    if (role === 'admin') {
      showToast(`Switched to Administrator Console (Logged in as ${found.name})`);
    } else if (role === 'manager' || role === 'agent') {
      showToast(`Switched to Agent / Team Dashboard (${found.name} - ${found.designation})`);
    } else {
      showToast(`Switched to Homebuyer / Investor View (${found.name})`);
    }
  };

  const toggleSaveProperty = (id: string) => {
    setSavedPropertyIds(prev => {
      const exists = prev.includes(id);
      if (exists) {
        showToast('Property removed from saved shortlist');
        return prev.filter(item => item !== id);
      } else {
        showToast('Property added to saved shortlist');
        return [...prev, id];
      }
    });
  };

  const toggleCompareProperty = (id: string) => {
    setComparedPropertyIds(prev => {
      if (prev.includes(id)) {
        return prev.filter(item => item !== id);
      }
      if (prev.length >= 4) {
        showToast('You can compare up to 4 properties at a time.');
        return prev;
      }
      showToast('Property added to comparison table');
      return [...prev, id];
    });
  };

  const clearComparedProperties = () => {
    setComparedPropertyIds([]);
    showToast('Cleared comparison matrix');
  };

  const addProperty = (newProp: Property) => {
    setProperties(prev => [newProp, ...prev]);
    showToast(`Property "${newProp.title}" listed successfully with status ${newProp.verificationStatus}!`);
  };

  const updatePropertyStatus = (id: string, status: Property['verificationStatus']) => {
    setProperties(prev => prev.map(p => p.id === id ? { ...p, verificationStatus: status, lastVerifiedDate: new Date().toISOString().split('T')[0] } : p));
    showToast(`Property verification status updated to ${status}`);
  };

  const updateLeadStage = (leadId: string, newStage: LeadStage) => {
    setLeads(prev => prev.map(l => {
      if (l.id === leadId) {
        const updatedNotes = [...l.notes, `Stage progressed to ${newStage} on ${new Date().toLocaleDateString('en-IN')}`];
        return { ...l, stage: newStage, notes: updatedNotes, lastContactDate: new Date().toISOString().split('T')[0] };
      }
      return l;
    }));
    showToast(`Lead pipeline updated to: ${newStage.replace(/_/g, ' ')}`);
  };

  const addLead = (leadData: Omit<Lead, 'id' | 'createdAt' | 'assignedAgentId' | 'assignedAgentName'>) => {
    const agents = MOCK_USERS.filter(u => u.role === 'agent' || u.role === 'manager');
    const assigned = agents[Math.floor(Math.random() * agents.length)];
    const newLead: Lead = {
      ...leadData,
      id: `lead-${Date.now()}`,
      assignedAgentId: assigned.id,
      assignedAgentName: assigned.name,
      createdAt: new Date().toISOString().split('T')[0],
      notes: [`Inquiry registered via ${leadData.source}`],
    };
    setLeads(prev => [newLead, ...prev]);
    showToast(`Thank you! Your requirement has been assigned to our senior advisor ${assigned.name}.`);
  };

  const addLeadNote = (leadId: string, note: string) => {
    setLeads(prev => prev.map(l => {
      if (l.id === leadId) {
        return {
          ...l,
          notes: [...l.notes, `${note} (${new Date().toLocaleDateString('en-IN')})`],
          lastContactDate: new Date().toISOString().split('T')[0],
        };
      }
      return l;
    }));
    showToast('Activity note logged in CRM');
  };

  const addClientInteraction = (interactionData: Omit<ClientInteraction, 'id' | 'createdAt'>) => {
    const newInteraction: ClientInteraction = {
      ...interactionData,
      id: `int-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };

    setClientInteractions(prev => [newInteraction, ...prev]);

    // Synchronize and update corresponding lead record
    setLeads(prev => prev.map(lead => {
      if (lead.id === interactionData.leadId) {
        const updatedNotes = [
          ...lead.notes,
          `[${interactionData.interactionType.replace(/_/g, ' ')}] ${interactionData.summary} (Sentiment: ${interactionData.sentimentScore}/5 - ${new Date().toLocaleDateString('en-IN')})`
        ];

        // Determine updated score if sentiment is very positive
        let updatedScore = lead.score;
        if (interactionData.sentimentScore >= 4) {
          updatedScore = 'HOT';
        } else if (interactionData.sentimentScore === 3 && lead.score !== 'HOT') {
          updatedScore = 'WARM';
        }

        return {
          ...lead,
          notes: updatedNotes,
          lastContactDate: interactionData.interactionDate || new Date().toISOString().split('T')[0],
          nextFollowUpDate: interactionData.nextFollowUpDate || lead.nextFollowUpDate,
          stage: interactionData.newStageApplied || lead.stage,
          score: updatedScore,
        };
      }
      return lead;
    }));

    showToast(`Interaction logged for ${interactionData.leadName}! Follow-up scheduled for ${interactionData.nextFollowUpDate}.`);
  };

  const deleteClientInteraction = (id: string) => {
    setClientInteractions(prev => prev.filter(item => item.id !== id));
    showToast('Interaction record removed');
  };

  const bookSiteVisit = (visitData: Omit<SiteVisit, 'id' | 'createdAt' | 'assignedAgentId' | 'assignedAgentName' | 'status'>) => {
    const assignedAgent = MOCK_USERS.find(u => u.role === 'agent') || MOCK_USERS[0];
    const newVisit: SiteVisit = {
      ...visitData,
      id: `visit-${Date.now()}`,
      assignedAgentId: assignedAgent.id,
      assignedAgentName: assignedAgent.name,
      status: 'Confirmed',
      createdAt: new Date().toISOString().split('T')[0],
    };
    setSiteVisits(prev => [newVisit, ...prev]);
    setIsSiteVisitModalOpen(false);
    showToast(`Site visit confirmed for ${visitData.visitDate} at ${visitData.visitTime}! Advisor ${assignedAgent.name} will coordinate.`);
  };

  const updateVisitStatus = (id: string, status: SiteVisit['status']) => {
    setSiteVisits(prev => prev.map(v => v.id === id ? { ...v, status } : v));
    showToast(`Site visit status updated to ${status}`);
  };

  const submitValuationRequest = (req: Omit<ValuationRequest, 'id' | 'createdAt'>) => {
    const newReq: ValuationRequest = {
      ...req,
      id: `val-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setValuationRequests(prev => [newReq, ...prev]);
    
    // Also create lead in CRM
    addLead({
      name: req.ownerName,
      phone: req.phone,
      email: req.email,
      location: req.location,
      budgetMin: req.expectedPrice * 0.9,
      budgetMax: req.expectedPrice * 1.1,
      purpose: 'sell',
      propertyType: req.propertyType,
      preferredLocation: req.location,
      timeline: 'Immediate',
      source: 'Website Search',
      stage: 'NEW',
      score: 'HOT',
      notes: [`Valuation requested for ${req.propertyType} in ${req.location}. Expected: ₹${(req.expectedPrice / 100000).toFixed(1)}L`],
      lastContactDate: new Date().toISOString().split('T')[0],
      nextFollowUpDate: new Date().toISOString().split('T')[0],
      interestedPropertyIds: [],
    });
    
    showToast('Valuation & Listing request received! Our valuation manager will contact you.');
  };

  return (
    <AppContext.Provider value={{
      currentView,
      setCurrentView,
      currentUser,
      setCurrentUser,
      switchRole,
      isLoginModalOpen,
      setIsLoginModalOpen,
      isMobileSimulator,
      setIsMobileSimulator,
      properties,
      savedPropertyIds,
      toggleSaveProperty,
      comparedPropertyIds,
      toggleCompareProperty,
      clearComparedProperties,
      selectedProperty,
      setSelectedProperty,
      addProperty,
      updatePropertyStatus,
      dholeraProjects,
      selectedDholeraProject,
      setSelectedDholeraProject,
      leads,
      updateLeadStage,
      addLead,
      addLeadNote,
      clientInteractions,
      addClientInteraction,
      deleteClientInteraction,
      siteVisits,
      bookSiteVisit,
      updateVisitStatus,
      isSiteVisitModalOpen,
      setIsSiteVisitModalOpen,
      siteVisitTargetProperty,
      setSiteVisitTargetProperty,
      valuationRequests,
      submitValuationRequest,
      searchQuery,
      setSearchQuery,
      selectedPurpose,
      setSelectedPurpose,
      selectedType,
      setSelectedType,
      selectedLocation,
      setSelectedLocation,
      priceRange,
      setPriceRange,
      isAiDrawerOpen,
      setIsAiDrawerOpen,
      toastMessage,
      showToast,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
