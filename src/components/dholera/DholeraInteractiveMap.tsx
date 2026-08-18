import React, { useState, useRef } from 'react';
import { 
  Plane, 
  TrendingUp, 
  Cpu, 
  Zap, 
  Layers, 
  Building2, 
  Navigation, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  ArrowRight, 
  ExternalLink, 
  Maximize2, 
  Minimize2, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Calendar, 
  ShieldCheck, 
  Info, 
  MapPin, 
  Compass, 
  ChevronRight,
  SlidersHorizontal,
  Route,
  Download,
  AlertCircle
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DholeraReportDownloadModal } from './DholeraReportDownloadModal';
import { 
  ProgressTimelineSlider, 
  TimelineMilestoneConfig 
} from './ProgressTimelineSlider';

export interface InfrastructureNode {
  id: string;
  name: string;
  category: 'aviation' | 'expressway' | 'semiconductor' | 'tp' | 'energy' | 'command';
  categoryLabel: string;
  authority: string;
  investmentOutlay: string;
  currentProgress: number; // 0 to 100
  targetMilestoneYear: number;
  targetMilestoneDate: string;
  milestonePhase: string;
  completionCategory: 'operational' | 'advanced' | 'mid' | 'early';
  coordinates: { x: number; y: number }; // Relative SVG percentage (0-100)
  highlightColor: string;
  statusBadge: string;
  tagline: string;
  description: string;
  keySpecs: { label: string; value: string }[];
  milestonesCheckpoints: { year: number; title: string; completed: boolean }[];
  realEstateImpact: string;
  verifiedOfficialSource: string;
  sourceUrl: string;
}

const INFRASTRUCTURE_NODES: InfrastructureNode[] = [
  {
    id: 'dholera-airport',
    name: 'Dholera Greenfield International Airport',
    category: 'aviation',
    categoryLabel: 'Aviation & Multi-Modal Cargo',
    authority: 'DIACL (AAI, Govt of Gujarat & NICDC JV)',
    investmentOutlay: '₹1,305 Crore (Phase 1)',
    currentProgress: 78,
    targetMilestoneYear: 2026,
    targetMilestoneDate: 'Phase 1 Flight Testing 2026',
    milestonePhase: 'Phase 3: High-Tech Anchor (2025-2026)',
    completionCategory: 'advanced',
    coordinates: { x: 32, y: 24 },
    highlightColor: '#1E3A8A',
    statusBadge: 'Phase-1 Runway Execution Active',
    tagline: 'Multi-modal passenger & high-tech semiconductor cargo gateway for Western India',
    description: 'Developed across 1,426 hectares at Navagam, 15 km north of Dholera SIR. Features a 3,200m runway built to 4E standards capable of handling wide-body cargo jets and 1.5 million annual passengers in Phase 1.',
    keySpecs: [
      { label: 'Site Footprint', value: '1,426 Hectares (3,523 Acres)' },
      { label: 'Runway Length', value: '3,200m (Expandable to 4,000m)' },
      { label: 'Annual Cargo Capacity', value: '25,000 Metric Tonnes' },
      { label: 'ICAO Classification', value: 'Code 4E Wide-body Ready' }
    ],
    milestonesCheckpoints: [
      { year: 2021, title: 'Land Acquisition & Site Fencing Completed', completed: true },
      { year: 2023, title: 'AAI Civil Contract Award & Earth Grading', completed: true },
      { year: 2025, title: '3,200m Runway Paving & Air Traffic Tower Structure', completed: true },
      { year: 2026, title: 'Phase 1 Calibration Flights & Cargo Ops', completed: false },
      { year: 2028, title: 'Phase 2 Second Runway & International Terminal Expansion', completed: false }
    ],
    realEstateImpact: 'Accelerates aero-city hospitality, warehousing, and commercial zoning. Commercial plots adjacent to the 100m Airport Corridor have registered high institutional demand.',
    verifiedOfficialSource: 'Airports Authority of India (AAI) / DIACL Master Plan',
    sourceUrl: 'https://aai.aero'
  },
  {
    id: 'dholera-expressway',
    name: 'Ahmedabad-Dholera Expressway (NH-751)',
    category: 'expressway',
    categoryLabel: 'High-Speed Transit Spine',
    authority: 'National Highways Authority of India (NHAI)',
    investmentOutlay: '₹4,200+ Crore',
    currentProgress: 88,
    targetMilestoneYear: 2025,
    targetMilestoneDate: 'Final Paving & Interchanges 2025',
    milestonePhase: 'Phase 3: High-Tech Anchor (2025-2026)',
    completionCategory: 'advanced',
    coordinates: { x: 48, y: 16 },
    highlightColor: '#8C4A00',
    statusBadge: 'Advanced Paving & Interchanges',
    tagline: '109 km 4-lane access-controlled greenfield expressway slashing commute to 45 mins',
    description: 'Connects Sardar Patel Ring Road (Sarkhej, Ahmedabad) directly to Dholera SIR and further to Bhavnagar. Includes Dedicated Metro corridor reservation in the median and 4 major multi-level cloverleaf interchanges.',
    keySpecs: [
      { label: 'Total Corridor Length', value: '109 km (NH-751)' },
      { label: 'Travel Time', value: '45-50 min from Ahmedabad' },
      { label: 'Right of Way (ROW)', value: '120m (with Metro median)' },
      { label: 'Interchanges in SIR', value: '3 Grade-Separated Junctions' }
    ],
    milestonesCheckpoints: [
      { year: 2021, title: 'Expressway EPC Packages Awarded by NHAI', completed: true },
      { year: 2023, title: 'All Major River & Railway Overbridges Erected', completed: true },
      { year: 2024, title: 'Package 1 & 2 Concrete Base Layer Laid', completed: true },
      { year: 2025, title: 'Final Bituminous Surfacing & Cloverleaf Toll Plazas', completed: true },
      { year: 2026, title: 'Full Speed Commissioning (120 km/h Limit)', completed: false }
    ],
    realEstateImpact: 'Eliminates travel friction, turning Dholera into a viable satellite commute zone for Ahmedabad tech professionals and industrial executives.',
    verifiedOfficialSource: 'NHAI / MoRTH Expressway Status Reports',
    sourceUrl: 'https://nhai.gov.in'
  },
  {
    id: 'tata-semiconductor-fab',
    name: 'Tata Electronics Mega Semiconductor Fab',
    category: 'semiconductor',
    categoryLabel: 'Semiconductor Mega Fab',
    authority: 'Tata Electronics & PSMC (Taiwan) / India Semiconductor Mission',
    investmentOutlay: '₹91,000 Crore',
    currentProgress: 64,
    targetMilestoneYear: 2026,
    targetMilestoneDate: 'Cleanroom Fitout & Pilot Run 2026',
    milestonePhase: 'Phase 3: High-Tech Anchor (2025-2026)',
    completionCategory: 'mid',
    coordinates: { x: 56, y: 52 },
    highlightColor: '#7C2D12',
    statusBadge: 'Foundation & Cleanroom In-Progress',
    tagline: "India's first commercial wafer fab producing 28nm, 40nm, and 90nm chips",
    description: 'Located in Dholera Activation Zone across 160 acres. The mega semiconductor plant will manufacture chips for automotive, computing, wireless communications, and artificial intelligence, creating over 20,000 engineering jobs.',
    keySpecs: [
      { label: 'Total Planned Outlay', value: '₹91,000 Crore' },
      { label: 'Site Area', value: '160 Acres (Zone A)' },
      { label: 'Wafer Fab Output', value: '50,000 Wafers / Month' },
      { label: 'Node Technologies', value: '28nm, 40nm, 90nm High-Yield' }
    ],
    milestonesCheckpoints: [
      { year: 2024, title: 'Union Cabinet & ISM Approvals Sanctioned (₹91k Cr)', completed: true },
      { year: 2024, title: 'Bhoomi Pujan & 160-Acre Land Handover in Zone A', completed: true },
      { year: 2025, title: 'Substructure Civil Work & Vibration-Free Pilings', completed: true },
      { year: 2026, title: 'Cleanroom HVAC, Lithography Tool Ingress & Pilot Wafers', completed: false },
      { year: 2027, title: 'Commercial Volume Ramp (50,000 Wafers/Month)', completed: false }
    ],
    realEstateImpact: 'Massive spillover into executive residential rentals, corporate guesthouses, and micro-townships within a 5-10 km radius in TP1 and TP2.',
    verifiedOfficialSource: 'Ministry of Electronics and Information Technology (MeitY) / PIB',
    sourceUrl: 'https://pib.gov.in'
  },
  {
    id: 'abcd-command-center',
    name: 'ABCD Building & 22.5 sq. km Activation Zone',
    category: 'command',
    categoryLabel: 'Smart City Command Center',
    authority: 'DSIRDA / Dholera Industrial City Development Ltd (DICDL)',
    investmentOutlay: '₹3,000+ Crore Trunk Infra',
    currentProgress: 96,
    targetMilestoneYear: 2021,
    targetMilestoneDate: 'Fully Operational & Monitored',
    milestonePhase: 'Phase 1: Foundation (2016-2021)',
    completionCategory: 'operational',
    coordinates: { x: 52, y: 44 },
    highlightColor: '#047857',
    statusBadge: 'Operational CCCC Hub',
    tagline: 'Central Command and Control Centre running SCADA-monitored underground utilities',
    description: 'The iconic Administrative and Business Centre for Dholera (ABCD) houses the smart city brain: integrated traffic sensors, SCADA-automated potable/recycled water, subterranean PNG pipeline grids, and fiber ICT ducting.',
    keySpecs: [
      { label: 'Activation Area', value: '22.5 sq. km (Trunk Ready)' },
      { label: 'Underground Ducting', value: '100% Subterranean Utilities' },
      { label: 'Zero Liquid Discharge', value: '100% Wastewater Recycled' },
      { label: 'Green Rating', value: 'IGBC Platinum Certified City' }
    ],
    milestonesCheckpoints: [
      { year: 2017, title: 'Activation Zone Trunk Infra EPC Commenced', completed: true },
      { year: 2019, title: 'ABCD Iconic Building Inauguration', completed: true },
      { year: 2021, title: 'Integrated Command & Control Centre (CCCC) Go-Live', completed: true },
      { year: 2023, title: '100% SCADA Water & Underground Grid Activation', completed: true },
      { year: 2025, title: 'Expansion to Adjacent TP1 / TP2 Trunk Ducts', completed: true }
    ],
    realEstateImpact: 'Plug-and-play readiness eliminates road digging and utility downtime, setting the global benchmark for institutional property leases.',
    verifiedOfficialSource: 'DSIRDA Official Infrastructure Registry',
    sourceUrl: 'https://dholera.gujarat.gov.in'
  },
  {
    id: 'tp1-town-planning',
    name: 'Town Planning 1 (TP1) Residential & Commercial',
    category: 'tp',
    categoryLabel: 'Town Planning Scheme 1',
    authority: 'DSIRDA Town Planning Board',
    investmentOutlay: '₹7,200 - ₹11,000 / sq.yd',
    currentProgress: 82,
    targetMilestoneYear: 2025,
    targetMilestoneDate: 'Demarcated Gated Schemes 2025',
    milestonePhase: 'Phase 3: High-Tech Anchor (2025-2026)',
    completionCategory: 'advanced',
    coordinates: { x: 38, y: 42 },
    highlightColor: '#B45309',
    statusBadge: 'Demarcated Gated Schemes',
    tagline: 'Prime residential and social infrastructure zone along the 55m central spine',
    description: 'TP1 spans over 75 sq. km containing designated residential neighborhoods, city parks, high schools, multispecialty clinics, and neighborhood shopping centers with final town planning boundary pegs.',
    keySpecs: [
      { label: 'Zoned Land Area', value: 'Approx. 75 sq. km' },
      { label: 'Central Spine Road', value: '55m Wide Multi-Lane Corridor' },
      { label: 'Average NA Land Rate', value: '₹7,200 - ₹11,000 / sq.yd' },
      { label: 'Title Scrutiny', value: '100% Non-Agricultural (NA) Checked' }
    ],
    milestonesCheckpoints: [
      { year: 2020, title: 'Draft TP1 Scheme Sanctioned by Urban Dev Dept', completed: true },
      { year: 2022, title: 'Final Land Deduction (50:50 F-Form Allotment)', completed: true },
      { year: 2024, title: '55m Central Spine Grading & Drainage Ducts', completed: true },
      { year: 2025, title: 'Internal 18m/24m Road Demarcation & Boundary Pegs', completed: true },
      { year: 2026, title: 'Private Villa & Plotted Township Ground Breakings', completed: false }
    ],
    realEstateImpact: 'Top residential choice for end-users and investors seeking clear titles, high internal road widths (18m-30m), and immediate proximity to the Activation Zone.',
    verifiedOfficialSource: 'DSIRDA Town Planning Scheme 1 Registry',
    sourceUrl: 'https://dholera.gujarat.gov.in'
  },
  {
    id: 'tp2-town-planning',
    name: 'Town Planning 2 (TP2) High-Access Corridor',
    category: 'tp',
    categoryLabel: 'Town Planning Scheme 2',
    authority: 'DSIRDA Town Planning Board',
    investmentOutlay: '₹5,800 - ₹9,500 / sq.yd',
    currentProgress: 76,
    targetMilestoneYear: 2026,
    targetMilestoneDate: 'Road Alignment Pegs Active 2026',
    milestonePhase: 'Phase 3: High-Tech Anchor (2025-2026)',
    completionCategory: 'advanced',
    coordinates: { x: 68, y: 38 },
    highlightColor: '#D97706',
    statusBadge: 'Expressway Adjacent Corridor',
    tagline: 'High-density commercial hubs, IT parks, and mixed-use industrial knowledge corridors',
    description: 'Directly linked to NH-751 Expressway Interchange 2. Planned for corporate regional headquarters, technology parks, retail centers, and modern residential plotted communities.',
    keySpecs: [
      { label: 'Zoned Land Area', value: 'Approx. 78 sq. km' },
      { label: 'Access Point', value: 'NH-751 Expressway Interchange 2' },
      { label: 'Average NA Land Rate', value: '₹5,800 - ₹9,500 / sq.yd' },
      { label: 'Permissible FSI', value: 'Up to 2.0+ for Commercial Tech' }
    ],
    milestonesCheckpoints: [
      { year: 2021, title: 'Preliminary TP2 Scheme Sanction Notified', completed: true },
      { year: 2023, title: 'Interchange 2 Connection Link Finalized', completed: true },
      { year: 2025, title: 'Commercial Zone Demarcation & Collector NA Sanctions', completed: true },
      { year: 2026, title: 'Internal Road Asphalt Laying & Commercial Auctions', completed: false },
      { year: 2027, title: 'Tech Parks & Corporate Hubs Ingress', completed: false }
    ],
    realEstateImpact: 'Superior highway logistics and commercial zoning make TP2 the premier long-term growth corridor for institutional asset management.',
    verifiedOfficialSource: 'DSIRDA Town Planning Scheme 2 Registry',
    sourceUrl: 'https://dholera.gujarat.gov.in'
  },
  {
    id: 'solar-park-5000mw',
    name: '5,000 MW Dholera Ultra Mega Solar Park',
    category: 'energy',
    categoryLabel: 'Clean Energy & Net Zero Grid',
    authority: 'GSECL / GPCL / Ministry of New & Renewable Energy',
    investmentOutlay: '₹25,000+ Crore',
    currentProgress: 72,
    targetMilestoneYear: 2024,
    targetMilestoneDate: '1,000+ MW Commissioned 2024',
    milestonePhase: 'Phase 2: Connectivity (2022-2024)',
    completionCategory: 'mid',
    coordinates: { x: 74, y: 68 },
    highlightColor: '#EAB308',
    statusBadge: '1,000+ MW Operational Grid',
    tagline: "One of Asia's largest solar installations powering Dholera's zero-carbon pledge",
    description: 'Situated in the Coastal Regulation Zone buffer of Gulf of Khambhat. Supplies 100% green solar power directly into Dholera SIR grid to ensure low-carbon compliance for semiconductor fabs and data centers.',
    keySpecs: [
      { label: 'Target Total Capacity', value: '5,000 Megawatts (5 GW)' },
      { label: 'Operational Capacity', value: '1,000+ MW Synchronized' },
      { label: 'Area Footprint', value: '11,000 Hectares along Gulf' },
      { label: 'Green Energy Tariff', value: 'Subsidized Industrial Rates' }
    ],
    milestonesCheckpoints: [
      { year: 2019, title: 'Ministry of New & Renewable Energy Approval', completed: true },
      { year: 2022, title: 'Phase 1 300 MW Synchronized with GETCO Substation', completed: true },
      { year: 2024, title: 'Cumulative 1,000+ MW Commissioned across Blocks', completed: true },
      { year: 2026, title: 'Expansion to 2,500 MW with Battery Energy Storage', completed: false },
      { year: 2028, title: 'Full 5,000 MW Ultra-Mega Capacity Milestone', completed: false }
    ],
    realEstateImpact: 'Provides international tech MNCs with certified 100% renewable power, boosting global ESG institutional tenancy and land value stability.',
    verifiedOfficialSource: 'Gujarat Power Corporation Ltd (GPCL)',
    sourceUrl: 'https://gpcl.gujarat.gov.in'
  },
  {
    id: 'dholera-metro-mmlp',
    name: 'Dholera MRTS Metro & Multi-Modal Logistics Hub',
    category: 'expressway',
    categoryLabel: 'Rapid Mass Transit & Logistics',
    authority: 'Gujarat Metro Rail Corp (GMRC) & NICDC',
    investmentOutlay: '₹7,000 Crore Projected',
    currentProgress: 45,
    targetMilestoneYear: 2028,
    targetMilestoneDate: 'DPR & Alignment Finalized 2028',
    milestonePhase: 'Phase 4: Global Metropolis (2027+)',
    completionCategory: 'early',
    coordinates: { x: 42, y: 32 },
    highlightColor: '#4338CA',
    statusBadge: 'DPR & Alignment Finalized',
    tagline: 'Direct mass transit rail connection from Gandhinagar/Ahmedabad Metro to Dholera SIR',
    description: 'Runs parallel in the 120m median corridor of NH-751 Expressway. Includes freight rail feeder lines linking the Dedicated Freight Corridor (DFC) at Sanand/Viramgam to Dholera Container Depot.',
    keySpecs: [
      { label: 'Transit Corridor', value: 'Median Alignment on NH-751' },
      { label: 'Commuter Speed', value: '130-160 km/h Rapid Rail' },
      { label: 'Freight Intermodal', value: 'Direct DFC Linkage to Ports' },
      { label: 'Status', value: 'Right-of-Way Reserved & Pegged' }
    ],
    milestonesCheckpoints: [
      { year: 2022, title: 'Feasibility Report & 120m Right-of-Way Reservation', completed: true },
      { year: 2024, title: 'Detailed Project Report (DPR) Finalized by GMRC', completed: true },
      { year: 2026, title: 'Multi-Modal Logistics Hub Civil Groundbreaking', completed: false },
      { year: 2028, title: 'Rapid Metro Phase-1 Track Laying & Test Trains', completed: false },
      { year: 2030, title: 'Full Commercial High-Speed Passenger Commute', completed: false }
    ],
    realEstateImpact: 'Guarantees mass workforce transit without road congestion, ensuring high sustainable occupancy for affordable and mid-segment housing.',
    verifiedOfficialSource: 'National Industrial Corridor Development Corporation (NICDC)',
    sourceUrl: 'https://nicdc.in'
  },
  {
    id: 'water-desalination-plant',
    name: '100 MLD Sea Water Desalination Pipeline & WTP',
    category: 'energy',
    categoryLabel: 'Potable Water & Desalination',
    authority: 'Gujarat Water Infrastructure Ltd (GWIL) / DSIRDA',
    investmentOutlay: '₹1,100 Crore',
    currentProgress: 92,
    targetMilestoneYear: 2024,
    targetMilestoneDate: 'Operational Potable Network 2024',
    milestonePhase: 'Phase 2: Connectivity (2022-2024)',
    completionCategory: 'advanced',
    coordinates: { x: 78, y: 56 },
    highlightColor: '#0284C7',
    statusBadge: '100 MLD Operational Feeder',
    tagline: 'Dedicated uninterrupted potable & industrial water grid for semiconductor fabs & smart city',
    description: 'Supplies 100 million liters per day of treated desalinated water directly into the underground SCADA pipeline loop, ensuring zero groundwater depletion and 24x7 industrial water security.',
    keySpecs: [
      { label: 'Daily Capacity', value: '100 MLD (Million Litres/Day)' },
      { label: 'Pipeline Network', value: 'Dedicated Subterranean Ducts' },
      { label: 'Purity Standard', value: 'Ultra-Pure Deionized for Fabs' },
      { label: 'SCADA Monitoring', value: '100% Real-Time Automated' }
    ],
    milestonesCheckpoints: [
      { year: 2020, title: 'Plant Construction at Dahej/Gulf Marine Zone', completed: true },
      { year: 2022, title: 'Underground Supply Conduit Pipeline Laid to SIR', completed: true },
      { year: 2024, title: 'Integration with Master Balancing Reservoir & CCCC', completed: true },
      { year: 2025, title: 'Direct High-Purity Feeder Loop to Tata Semi Fab', completed: true }
    ],
    realEstateImpact: 'Solves water scarcity permanently, providing plotted townships with round-the-clock potable tap water from day one.',
    verifiedOfficialSource: 'Gujarat Water Infrastructure Limited (GWIL)',
    sourceUrl: 'https://gwil.gujarat.gov.in'
  }
];

export const DholeraInteractiveMap: React.FC = () => {
  const { 
    setIsAiDrawerOpen, 
    setIsSiteVisitModalOpen, 
    setSiteVisitTargetProperty, 
    properties,
    setCurrentView 
  } = useApp();

  const [selectedNodeId, setSelectedNodeId] = useState<string>('dholera-airport');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');
  const [mapViewMode, setMapViewMode] = useState<'master' | 'satellite' | 'rates' | 'connectivity'>('master');
  const [isHoveredNodeId, setIsHoveredNodeId] = useState<string | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  
  // Interactive Route Estimator State
  const [routeOrigin, setRouteOrigin] = useState<string>('ahmedabad-ring-road');
  const [routeDestination, setRouteDestination] = useState<string>('dholera-airport');
  const [isPdfModalOpen, setIsPdfModalOpen] = useState<boolean>(false);

  // Timeline & Milestone Slider State
  const [timelineConfig, setTimelineConfig] = useState<TimelineMilestoneConfig>({
    selectedYear: 2026,
    minProgressThreshold: 0,
    activeStatusFilter: 'all',
    showGhostedUnreached: true,
    filterMode: 'year'
  });

  // Check if a node matches the active timeline / progress criteria
  const isNodeMatchingTimeline = (node: InfrastructureNode): boolean => {
    // Check status filter first
    if (timelineConfig.activeStatusFilter !== 'all') {
      if (timelineConfig.activeStatusFilter === 'operational' && node.currentProgress < 95) return false;
      if (timelineConfig.activeStatusFilter === 'advanced' && (node.currentProgress < 75 || node.currentProgress >= 95)) return false;
      if (timelineConfig.activeStatusFilter === 'mid' && (node.currentProgress < 50 || node.currentProgress >= 75)) return false;
      if (timelineConfig.activeStatusFilter === 'early' && node.currentProgress >= 50) return false;
    }

    if (timelineConfig.filterMode === 'year') {
      return node.targetMilestoneYear <= timelineConfig.selectedYear;
    } else {
      return node.currentProgress >= timelineConfig.minProgressThreshold;
    }
  };

  // Filtered nodes considering category and ghosting setting
  const filteredNodes = INFRASTRUCTURE_NODES.filter(node => {
    if (activeCategoryFilter !== 'all' && node.category !== activeCategoryFilter) {
      return false;
    }

    if (!timelineConfig.showGhostedUnreached) {
      return isNodeMatchingTimeline(node);
    }
    return true;
  });

  const activeMatchingCount = INFRASTRUCTURE_NODES.filter(n => isNodeMatchingTimeline(n)).length;
  const operationalCount = INFRASTRUCTURE_NODES.filter(n => n.currentProgress >= 95).length;

  const selectedNode = INFRASTRUCTURE_NODES.find(n => n.id === selectedNodeId) || INFRASTRUCTURE_NODES[0];

  const handleZoomIn = () => setZoomLevel(prev => Math.min(prev + 0.25, 2.5));
  const handleZoomOut = () => setZoomLevel(prev => Math.max(prev - 0.25, 0.75));
  const handleResetMap = () => {
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - panOffset.x, y: e.clientY - panOffset.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPanOffset({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleBookGroundVisit = (projectName: string) => {
    const dholeraProp = properties.find(p => p.dholeraCategory) || properties[0];
    setSiteVisitTargetProperty(dholeraProp);
    setIsSiteVisitModalOpen(true);
  };

  const handleAskAIAboutProject = (nodeName: string) => {
    setIsAiDrawerOpen(true);
  };

  // Route metrics calculation helper
  const getRouteMetrics = () => {
    if (routeOrigin === 'ahmedabad-ring-road' && routeDestination === 'dholera-airport') {
      return { distance: '85 km', time: '42 mins', speed: '110 km/h via NH-751 Expressway' };
    } else if (routeOrigin === 'ahmedabad-ring-road' && routeDestination === 'tata-semiconductor-fab') {
      return { distance: '102 km', time: '48 mins', speed: '110 km/h via NH-751 & Activation Spine' };
    } else if (routeOrigin === 'ahmedabad-ring-road' && routeDestination === 'tp1-town-planning') {
      return { distance: '94 km', time: '45 mins', speed: '110 km/h via Interchange 2' };
    } else if (routeOrigin === 'dholera-airport' && routeDestination === 'tata-semiconductor-fab') {
      return { distance: '18 km', time: '14 mins', speed: '80 km/h via 100m Airport Spine' };
    } else if (routeOrigin === 'bhavnagar-port' && routeDestination === 'tata-semiconductor-fab') {
      return { distance: '68 km', time: '52 mins', speed: '85 km/h via Coastal Highway' };
    } else {
      return { distance: '15 km', time: '12 mins', speed: '75 km/h via DSIRDA Internal Grid' };
    }
  };

  const routeMetrics = getRouteMetrics();
  const isSelectedNodeActive = isNodeMatchingTimeline(selectedNode);

  return (
    <div id="dholera-interactive-map" className="space-y-6">
      {/* Header & Controls Strip */}
      <div className="bg-white border border-[#E5DAC1] rounded-2xl p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5DAC1] pb-5">
          <div className="space-y-1 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-[#8C4A00] text-xs font-bold shadow-2xs">
              <Compass className="w-3.5 h-3.5 text-[#8C4A00]" />
              <span>INTERACTIVE MASTER PLAN & PROGRESS TIMELINE VISUALIZER</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F180E] tracking-tight">
              Dholera SIR Infrastructure & Connectivity Map
            </h2>
            <p className="text-xs sm:text-sm text-[#5E5343] leading-relaxed">
              Explore key catalysts shaping India's first platinum smart city. Use the interactive <strong>Progress Timeline Slider</strong> below to scrub through development years or filter by construction execution milestones.
            </p>
          </div>

          {/* Quick Action Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsPdfModalOpen(true)}
              className="px-3.5 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 border border-amber-300 text-xs font-bold text-[#8C4A00] flex items-center gap-1.5 transition cursor-pointer shadow-2xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF Roadmap</span>
            </button>
            <div className="px-3 py-1.5 rounded-xl bg-[#FAF6EC] border border-[#D8CAAB] text-xs text-[#5E5343] flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Total SIR Area: <strong>920 sq. km</strong></span>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-[#FAF6EC] border border-[#D8CAAB] text-xs text-[#5E5343] flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
              <span>DSIRDA Master Plan 2040</span>
            </div>
          </div>
        </div>

        {/* Dynamic Progress Timeline Slider Integration */}
        <ProgressTimelineSlider
          timelineConfig={timelineConfig}
          onConfigChange={setTimelineConfig}
          totalProjectsCount={INFRASTRUCTURE_NODES.length}
          activeMatchingCount={activeMatchingCount}
          operationalCount={operationalCount}
        />

        {/* Filters and View Mode Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'all', label: 'All Projects', icon: Layers },
              { id: 'aviation', label: 'International Airport', icon: Plane },
              { id: 'expressway', label: 'NH-751 Expressway & Metro', icon: TrendingUp },
              { id: 'semiconductor', label: 'Tata Semi Fab', icon: Cpu },
              { id: 'tp', label: 'Town Planning (TP1/TP2)', icon: Building2 },
              { id: 'energy', label: 'Energy & Desalination', icon: Zap },
              { id: 'command', label: 'ABCD Smart Hub', icon: ShieldCheck },
            ].map(tab => {
              const Icon = tab.icon;
              const isActive = activeCategoryFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategoryFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#8C4A00] text-white font-bold shadow-2xs'
                      : 'bg-[#FAF6EC] hover:bg-[#F3ECD8] text-[#5E5343] hover:text-[#1F180E] border border-[#D8CAAB]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Map Layer Mode */}
          <div className="flex items-center gap-1 bg-[#FAF6EC] p-1 rounded-xl border border-[#D8CAAB]">
            <button
              onClick={() => setMapViewMode('master')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                mapViewMode === 'master'
                  ? 'bg-white text-[#8C4A00] shadow-2xs font-bold'
                  : 'text-[#5E5343] hover:text-[#1F180E]'
              }`}
            >
              Master Zoning
            </button>
            <button
              onClick={() => setMapViewMode('connectivity')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                mapViewMode === 'connectivity'
                  ? 'bg-white text-[#8C4A00] shadow-2xs font-bold'
                  : 'text-[#5E5343] hover:text-[#1F180E]'
              }`}
            >
              Expressway Spine
            </button>
            <button
              onClick={() => setMapViewMode('rates')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                mapViewMode === 'rates'
                  ? 'bg-white text-[#8C4A00] shadow-2xs font-bold'
                  : 'text-[#5E5343] hover:text-[#1F180E]'
              }`}
            >
              Land Rates ₹/yd²
            </button>
          </div>
        </div>
      </div>

      {/* Main Interactive Map Stage & Project Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 Columns: Interactive Vector Canvas */}
        <div className="lg:col-span-7 bg-[#FFFDF7] border border-[#E5DAC1] rounded-2xl p-4 shadow-sm flex flex-col justify-between relative overflow-hidden select-none">
          {/* Map Controls Floating Overlay */}
          <div className="absolute top-6 left-6 z-20 flex flex-col gap-1.5 bg-white/90 backdrop-blur-md p-1.5 rounded-xl border border-[#D8CAAB] shadow-md">
            <button
              onClick={handleZoomIn}
              title="Zoom In"
              className="p-2 rounded-lg hover:bg-[#FAF6EC] text-[#5E5343] hover:text-[#8C4A00] transition cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={handleZoomOut}
              title="Zoom Out"
              className="p-2 rounded-lg hover:bg-[#FAF6EC] text-[#5E5343] hover:text-[#8C4A00] transition cursor-pointer"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              onClick={handleResetMap}
              title="Reset View"
              className="p-2 rounded-lg hover:bg-[#FAF6EC] text-[#5E5343] hover:text-[#8C4A00] transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Map Compass & North Indicator */}
          <div className="absolute top-6 right-6 z-20 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-[#D8CAAB] shadow-sm flex items-center gap-2 text-xs font-semibold text-[#8C4A00]">
            <Navigation className="w-3.5 h-3.5 -rotate-45 text-[#8C4A00] fill-[#8C4A00]" />
            <span>N (Ahmedabad 109 km ↑)</span>
          </div>

          {/* Active Filter Horizon Floating Badge on Canvas */}
          <div className="absolute bottom-16 left-6 z-20 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl border border-[#D8CAAB] shadow-md flex items-center gap-2 text-xs">
            <span className="w-2 h-2 rounded-full bg-[#8C4A00] animate-ping" />
            <span className="text-[#5E5343] font-medium text-[11px]">
              {timelineConfig.filterMode === 'year' ? (
                <>Horizon: <strong className="text-[#8C4A00]">Year {timelineConfig.selectedYear}</strong> ({activeMatchingCount} Active Projects)</>
              ) : (
                <>Filter: <strong className="text-[#8C4A00]">≥ {timelineConfig.minProgressThreshold}% Completed</strong></>
              )}
            </span>
          </div>

          {/* SVG Map Canvas Container */}
          <div 
            className="w-full aspect-[4/3] sm:aspect-[16/11] relative overflow-hidden rounded-xl bg-[#FAF5E6] border border-[#E5DAC1] cursor-grab active:cursor-grabbing"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            <div 
              className="w-full h-full transition-transform duration-100 ease-out"
              style={{
                transform: `scale(${zoomLevel}) translate(${panOffset.x / zoomLevel}px, ${panOffset.y / zoomLevel}px)`,
                transformOrigin: 'center center'
              }}
            >
              <svg 
                viewBox="0 0 1000 750" 
                className="w-full h-full"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  {/* Grid Pattern */}
                  <pattern id="dholeraGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E8DCBE" strokeWidth="0.75" />
                  </pattern>

                  {/* Gulf Water Pattern */}
                  <linearGradient id="gulfGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#CBE4F9" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.9" />
                  </linearGradient>

                  {/* Activation Zone Pattern */}
                  <linearGradient id="activationZoneGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ECFDF5" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#D1FAE5" stopOpacity="0.9" />
                  </linearGradient>

                  {/* TP1 Pattern */}
                  <linearGradient id="tp1Grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FEF3C7" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#FDE68A" stopOpacity="0.8" />
                  </linearGradient>

                  {/* TP2 Pattern */}
                  <linearGradient id="tp2Grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFEDD5" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#FED7AA" stopOpacity="0.8" />
                  </linearGradient>

                  {/* Solar Park Pattern */}
                  <linearGradient id="solarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#FACC15" stopOpacity="0.7" />
                  </linearGradient>

                  {/* Glow Filter for Active Routes */}
                  <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Base Background Grid */}
                <rect width="1000" height="750" fill="#FAF5E6" />
                <rect width="1000" height="750" fill="url(#dholeraGrid)" />

                {/* Gulf of Khambhat / Arabian Sea Coastal Waterway */}
                <path 
                  d="M 680 750 Q 720 560 820 480 Q 920 420 1000 400 L 1000 750 Z" 
                  fill="url(#gulfGradient)" 
                  stroke="#60A5FA" 
                  strokeWidth="1.5"
                />
                <text x="830" y="660" fill="#1E3A8A" fontSize="13" fontWeight="bold" opacity="0.6" transform="rotate(-25 830 660)">
                  Gulf of Khambhat (Arabian Sea)
                </text>

                {/* Bhadar River & Coastal Ecology Buffer */}
                <path 
                  d="M 120 750 Q 280 620 440 600 Q 640 590 760 750" 
                  fill="none" 
                  stroke="#93C5FD" 
                  strokeWidth="9" 
                  strokeLinecap="round"
                  opacity="0.8"
                />
                <text x="320" y="630" fill="#2563EB" fontSize="10" fontWeight="bold" opacity="0.7">
                  Bhadar River Basin & Eco-Buffer
                </text>

                {/* 5,000 MW Solar Park Zone */}
                <path 
                  d="M 680 500 L 860 440 L 920 540 L 750 630 Z" 
                  fill="url(#solarGrad)" 
                  stroke="#CA8A04" 
                  strokeWidth="1.5" 
                  strokeDasharray="4 2"
                />
                <text x="730" y="520" fill="#854D0E" fontSize="11" fontWeight="bold">
                  5,000 MW Solar Park
                </text>
                <text x="730" y="535" fill="#713F12" fontSize="9">
                  (1,000+ MW Operational)
                </text>

                {/* Town Planning Scheme 1 (TP1) Polygons */}
                <path 
                  d="M 280 260 L 460 250 L 490 410 L 290 420 Z" 
                  fill="url(#tp1Grad)" 
                  stroke="#D97706" 
                  strokeWidth="1.5" 
                />
                <text x="310" y="320" fill="#92400E" fontSize="12" fontWeight="bold">
                  TP 1 (Town Planning 1)
                </text>
                <text x="310" y="338" fill="#78350F" fontSize="10">
                  Residential NA: ₹7,200 - ₹11,000/yd²
                </text>

                {/* Town Planning Scheme 2 (TP2) Polygons */}
                <path 
                  d="M 580 230 L 790 220 L 780 430 L 590 420 Z" 
                  fill="url(#tp2Grad)" 
                  stroke="#EA580C" 
                  strokeWidth="1.5" 
                />
                <text x="610" y="300" fill="#9A3412" fontSize="12" fontWeight="bold">
                  TP 2 (Town Planning 2)
                </text>
                <text x="610" y="318" fill="#7C2D12" fontSize="10">
                  Commercial & High Access: ₹5,800 - ₹9,500/yd²
                </text>

                {/* 22.5 sq. km Activation Zone (Center) */}
                <path 
                  d="M 450 360 L 650 350 L 660 520 L 440 530 Z" 
                  fill="url(#activationZoneGrad)" 
                  stroke="#059669" 
                  strokeWidth="2" 
                />
                <text x="470" y="400" fill="#065F46" fontSize="12" fontWeight="bold">
                  Activation Zone (22.5 sq. km)
                </text>
                <text x="470" y="416" fill="#047857" fontSize="9">
                  100% Underground SCADA Trunk Infra
                </text>

                {/* Tata Semiconductor Fab Site (Zone A) */}
                <rect 
                  x="510" 
                  y="460" 
                  width="110" 
                  height="50" 
                  rx="6" 
                  fill="#FEE2E2" 
                  stroke="#DC2626" 
                  strokeWidth="1.5"
                />
                <text x="520" y="482" fill="#991B1B" fontSize="10" fontWeight="bold">
                  Tata Semi Fab
                </text>
                <text x="520" y="497" fill="#7F1D1D" fontSize="8.5">
                  160 Acres • ₹91k Cr
                </text>

                {/* Dholera International Airport Zone (Navagam, North-West) */}
                <rect 
                  x="220" 
                  y="120" 
                  width="200" 
                  height="110" 
                  rx="8" 
                  fill="#DBEAFE" 
                  stroke="#2563EB" 
                  strokeWidth="2" 
                  strokeDasharray="4 2"
                />
                {/* Runway Line */}
                <line 
                  x1="240" 
                  y1="190" 
                  x2="390" 
                  y2="150" 
                  stroke="#1E3A8A" 
                  strokeWidth="6" 
                  strokeLinecap="round"
                />
                <line 
                  x1="245" 
                  y1="189" 
                  x2="385" 
                  y2="151" 
                  stroke="#FFFFFF" 
                  strokeWidth="1.5" 
                  strokeDasharray="6 4"
                />
                <text x="235" y="142" fill="#1E40AF" fontSize="11" fontWeight="bold">
                  Navagam International Airport
                </text>
                <text x="235" y="218" fill="#1D4ED8" fontSize="9">
                  3,200m Code 4E Runway (Phase 1 Testing 2026)
                </text>

                {/* Ahmedabad-Dholera 109 km Expressway (NH-751) Spine */}
                <path 
                  d="M 500 0 Q 510 160 520 280 Q 530 450 540 750" 
                  fill="none" 
                  stroke="#8C4A00" 
                  strokeWidth="7" 
                  strokeLinecap="round"
                  filter="url(#glow)"
                />
                {/* Center Road Marking */}
                <path 
                  d="M 500 0 Q 510 160 520 280 Q 530 450 540 750" 
                  fill="none" 
                  stroke="#FEF3C7" 
                  strokeWidth="1.5" 
                  strokeDasharray="8 6"
                />
                <text x="515" y="40" fill="#78350F" fontSize="10" fontWeight="bold" transform="rotate(84 515 40)">
                  NH-751 Expressway (Ahmedabad 45 min ↑)
                </text>

                {/* 100m Airport High Access Link Corridor */}
                <path 
                  d="M 400 170 Q 470 190 515 220" 
                  fill="none" 
                  stroke="#2563EB" 
                  strokeWidth="4" 
                  strokeDasharray="4 3"
                />
                <text x="420" y="195" fill="#1D4ED8" fontSize="8.5" fontWeight="bold">
                  Airport 100m Spine
                </text>

                {/* 55m TP1 Central Town Planning Spine */}
                <path 
                  d="M 320 250 L 380 430 L 460 480" 
                  fill="none" 
                  stroke="#D97706" 
                  strokeWidth="3.5" 
                  strokeLinecap="round"
                />

                {/* Interchanges Markings */}
                <circle cx="510" cy="120" r="9" fill="#FEF3C7" stroke="#8C4A00" strokeWidth="2.5" />
                <text x="525" y="125" fill="#78350F" fontSize="9" fontWeight="bold">
                  Interchange 1 (Pipli/Airport Link)
                </text>

                <circle cx="522" cy="300" r="9" fill="#FEF3C7" stroke="#8C4A00" strokeWidth="2.5" />
                <text x="538" y="305" fill="#78350F" fontSize="9" fontWeight="bold">
                  Interchange 2 (TP1 / TP2 Central)
                </text>

                <circle cx="532" cy="480" r="9" fill="#FEF3C7" stroke="#8C4A00" strokeWidth="2.5" />
                <text x="548" y="485" fill="#78350F" fontSize="9" fontWeight="bold">
                  Interchange 3 (Activation / Tata Fab)
                </text>

                {/* Render Interactive Nodes / Hotspot Markers with Timeline Filtering & Progress Gauges */}
                {filteredNodes.map(node => {
                  const isSelected = selectedNodeId === node.id;
                  const isHovered = isHoveredNodeId === node.id;
                  const isMatching = isNodeMatchingTimeline(node);
                  const posX = node.coordinates.x * 10;
                  const posY = node.coordinates.y * 7.5;

                  return (
                    <g 
                      key={node.id} 
                      className={`cursor-pointer transition-all duration-300 ${!isMatching ? 'opacity-35 hover:opacity-75' : 'opacity-100'}`}
                      onClick={() => setSelectedNodeId(node.id)}
                      onMouseEnter={() => setIsHoveredNodeId(node.id)}
                      onMouseLeave={() => setIsHoveredNodeId(null)}
                    >
                      {/* Pulse Ring when selected */}
                      {isSelected && isMatching && (
                        <circle 
                          cx={posX} 
                          cy={posY} 
                          r="26" 
                          fill={node.highlightColor} 
                          opacity="0.25"
                          className="animate-ping origin-center"
                        />
                      )}

                      {/* Outer Circular Progress Track Gauge */}
                      <circle 
                        cx={posX} 
                        cy={posY} 
                        r="18" 
                        fill="none"
                        stroke={isMatching ? "#E5DAC1" : "#D4D4D8"}
                        strokeWidth="3.5"
                        opacity={isMatching ? "0.8" : "0.4"}
                      />

                      {/* Filled Progress Arc */}
                      <circle 
                        cx={posX} 
                        cy={posY} 
                        r="18" 
                        fill="none"
                        stroke={node.highlightColor}
                        strokeWidth="3.5"
                        strokeDasharray={`${(node.currentProgress / 100) * 113} 113`}
                        strokeLinecap="round"
                        transform={`rotate(-90 ${posX} ${posY})`}
                        opacity={isMatching ? "1" : "0.5"}
                        className="transition-all duration-500"
                      />

                      {/* Main Node Circle */}
                      <circle 
                        cx={posX} 
                        cy={posY} 
                        r={isSelected || isHovered ? "14" : "11"} 
                        fill={node.highlightColor} 
                        stroke="#FFFFFF" 
                        strokeWidth="2.5"
                        className="transition-all duration-300 shadow-md"
                      />

                      {/* Inner Dot / Status Glyph */}
                      <circle 
                        cx={posX} 
                        cy={posY} 
                        r="4" 
                        fill="#FFFFFF" 
                      />

                      {/* Completion Percentage Flag Badge */}
                      <g transform={`translate(${posX + 18}, ${posY - 14})`}>
                        <rect 
                          x="-2" 
                          y="-10" 
                          width={node.name.length * 6.2 + 48} 
                          height="24" 
                          rx="6" 
                          fill="#1F180E" 
                          stroke={isSelected ? node.highlightColor : isMatching ? '#E5DAC1' : '#71717A'} 
                          strokeWidth={isSelected ? '1.5' : '0.75'}
                          opacity={isSelected || isHovered ? "0.98" : isMatching ? "0.88" : "0.5"}
                        />
                        <text 
                          x="6" 
                          y="6" 
                          fill="#FFFFFF" 
                          fontSize="9.5" 
                          fontWeight="bold"
                        >
                          {node.name.split(' ')[0]} {node.name.split(' ')[1] || ''}
                        </text>
                        {/* Progress % Chip inside label */}
                        <rect
                          x={node.name.split(' ')[0].length * 6.2 + 20}
                          y="-7"
                          width="32"
                          height="18"
                          rx="4"
                          fill={isMatching ? (node.currentProgress >= 95 ? '#059669' : '#8C4A00') : '#52525B'}
                        />
                        <text
                          x={node.name.split(' ')[0].length * 6.2 + 24}
                          y="5"
                          fill="#FFFFFF"
                          fontSize="8.5"
                          fontWeight="bold"
                        >
                          {node.currentProgress}%
                        </text>
                      </g>

                      {/* Future Milestone Ghost Indicator */}
                      {!isMatching && (
                        <g transform={`translate(${posX - 24}, ${posY + 26})`}>
                          <rect 
                            x="0" 
                            y="0" 
                            width="68" 
                            height="16" 
                            rx="4" 
                            fill="#F4F4F5" 
                            stroke="#A1A1AA" 
                            strokeWidth="1"
                            opacity="0.9"
                          />
                          <text 
                            x="4" 
                            y="11" 
                            fill="#52525B" 
                            fontSize="8" 
                            fontWeight="bold"
                          >
                            Target {node.targetMilestoneYear}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Bottom Interactive Legend Strip */}
          <div className="mt-3 pt-3 border-t border-[#E5DAC1] flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#5E5343]">
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-1.5 font-medium">
                <span className="w-2.5 h-2.5 rounded-full bg-[#1E3A8A]"></span> Airport & Navagam (78%)
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <span className="w-2.5 h-2.5 rounded-full bg-[#8C4A00]"></span> NH-751 Expressway (88%)
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <span className="w-2.5 h-2.5 rounded-full bg-[#7C2D12]"></span> Tata Semi Fab (64%)
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <span className="w-2.5 h-2.5 rounded-full bg-[#047857]"></span> ABCD Hub (96%)
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0284C7]"></span> Desalination & Solar
              </span>
            </div>

            <div className="text-[10px] text-[#7A6E5D]">
              *Circular rings on markers represent verified construction progress %
            </div>
          </div>
        </div>

        {/* Right 5 Columns: Selected Project Inspector HUD */}
        <div className="lg:col-span-5 space-y-4">
          {/* Main Inspection Card */}
          <div className="bg-white border-2 border-[#8C4A00]/40 rounded-2xl p-5 shadow-sm space-y-4 relative overflow-hidden">
            {/* Top Badge Strip */}
            <div className="flex items-center justify-between gap-2 border-b border-[#E5DAC1] pb-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-[#8C4A00] text-[11px] font-bold">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                <span>{selectedNode.categoryLabel}</span>
              </span>

              <div className="flex items-center gap-1.5">
                <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-[#FAF6EC] border border-[#E5DAC1] text-[#8C4A00]">
                  Year {selectedNode.targetMilestoneYear}
                </span>
                <span className="text-[11px] font-mono text-[#7A6E5D] bg-[#FAF6EC] px-2 py-0.5 rounded border border-[#E5DAC1]">
                  DSIRDA #{selectedNode.id.toUpperCase().slice(0, 8)}
                </span>
              </div>
            </div>

            {/* Title & Tagline */}
            <div className="space-y-1">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1F180E] leading-snug">
                  {selectedNode.name}
                </h3>
                <span className={`px-2 py-1 rounded-lg text-xs font-extrabold shrink-0 ${
                  selectedNode.currentProgress >= 95 
                    ? 'bg-emerald-100 text-emerald-900 border border-emerald-300' 
                    : 'bg-amber-100 text-[#8C4A00] border border-amber-300'
                }`}>
                  {selectedNode.currentProgress}% Ready
                </span>
              </div>
              <p className="text-xs text-[#8C4A00] font-medium leading-relaxed">
                {selectedNode.tagline}
              </p>
            </div>

            {/* Construction / Execution Progress Dial */}
            <div className="p-3.5 rounded-xl bg-[#FAF6EC] border border-[#E5DAC1] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#5E5343] flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#8C4A00]" />
                  <span>Execution Milestone ({selectedNode.milestonePhase}):</span>
                </span>
                <strong className="text-emerald-800 font-bold">{selectedNode.currentProgress}% Completed</strong>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2.5 rounded-full bg-stone-200 overflow-hidden relative">
                <div 
                  className="h-full bg-gradient-to-r from-amber-500 to-[#8C4A00] rounded-full transition-all duration-500"
                  style={{ width: `${selectedNode.currentProgress}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[10px] text-[#7A6E5D]">
                <span>Status: <strong className="text-[#1F180E]">{selectedNode.statusBadge}</strong></span>
                <span>Target: <strong>{selectedNode.targetMilestoneDate}</strong></span>
              </div>
            </div>

            {/* Summary Description */}
            <p className="text-xs text-[#5E5343] leading-relaxed">
              {selectedNode.description}
            </p>

            {/* Milestone Roadmap Checkpoints Checklist */}
            <div className="p-3.5 rounded-xl bg-[#FAF6EC] border border-[#E5DAC1] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4A00] flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-[#8C4A00]" /> Verified Milestone Timeline Checkpoints
                </span>
                <span className="text-[10px] text-[#7A6E5D]">
                  {selectedNode.milestonesCheckpoints.filter(m => m.completed).length} / {selectedNode.milestonesCheckpoints.length} Done
                </span>
              </div>

              <div className="space-y-1.5 pt-1">
                {selectedNode.milestonesCheckpoints.map((cp, cIdx) => (
                  <div 
                    key={cIdx} 
                    className={`flex items-start gap-2 p-1.5 rounded-lg text-[11px] transition ${
                      cp.completed 
                        ? 'bg-emerald-50/70 border border-emerald-200 text-emerald-950' 
                        : 'bg-white border border-[#E5DAC1] text-[#5E5343]'
                    }`}
                  >
                    <span className="shrink-0 mt-0.5">
                      {cp.completed ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                      ) : (
                        <Clock className="w-3.5 h-3.5 text-amber-600" />
                      )}
                    </span>
                    <div className="flex-1 min-w-0">
                      <span className="font-bold mr-1.5 text-[10px] px-1.5 py-0.2 rounded bg-stone-100 border border-stone-200 text-stone-800">
                        {cp.year}
                      </span>
                      <span>{cp.title}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Numeric Metrics Grid */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              {selectedNode.keySpecs.map((spec, sIdx) => (
                <div key={sIdx} className="p-2.5 rounded-xl bg-[#FAF6EC] border border-[#E5DAC1] text-xs">
                  <span className="text-[10px] uppercase font-bold text-[#7A6E5D] block truncate">{spec.label}</span>
                  <strong className="text-[#1F180E] font-semibold block truncate mt-0.5">{spec.value}</strong>
                </div>
              ))}
            </div>

            {/* Real Estate / Investor Implication Callout */}
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C4A00] flex items-center gap-1">
                <TrendingUp className="w-3 h-3 text-[#8C4A00]" /> Real Estate & Micro-Market Impact
              </span>
              <p className="text-[11px] text-[#4A3B2C] leading-relaxed">
                {selectedNode.realEstateImpact}
              </p>
            </div>

            {/* Authority / Source Citation */}
            <div className="flex items-center justify-between text-[11px] text-[#5E5343] pt-1">
              <span className="truncate max-w-[240px]">
                Authority: <strong>{selectedNode.authority}</strong>
              </span>
              <a 
                href={selectedNode.sourceUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#8C4A00] hover:underline flex items-center gap-1 font-semibold"
              >
                <span>Official Portal</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 pt-2 border-t border-[#E5DAC1]">
              <button
                onClick={() => handleAskAIAboutProject(selectedNode.name)}
                className="flex-1 py-2.5 px-3 rounded-xl bg-[#FAF6EC] hover:bg-[#F3ECD8] border border-[#D8CAAB] text-[#8C4A00] text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-700" />
                <span>Ask Shri AI</span>
              </button>

              <button
                onClick={() => handleBookGroundVisit(selectedNode.name)}
                className="flex-1 py-2.5 px-3 rounded-xl bg-[#8C4A00] hover:bg-[#733C00] text-white text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Ground Tour</span>
              </button>
            </div>
          </div>

          {/* Interactive Route & Commute Estimator Widget */}
          <div className="bg-white border border-[#E5DAC1] rounded-2xl p-4 shadow-sm space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-[#1F180E] border-b border-[#E5DAC1] pb-2">
              <div className="flex items-center gap-1.5 text-[#8C4A00]">
                <Route className="w-4 h-4 text-[#8C4A00]" />
                <span>NH-751 Expressway Transit Estimator</span>
              </div>
              <span className="text-[10px] text-[#7A6E5D] font-normal">Real-Time Distance Calculation</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <label className="text-[10px] uppercase font-bold text-[#7A6E5D] block mb-1">From Origin</label>
                <select
                  value={routeOrigin}
                  onChange={(e) => setRouteOrigin(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-[#FAF6EC] border border-[#D8CAAB] text-xs text-[#1F180E] focus:outline-none focus:border-[#8C4A00]"
                >
                  <option value="ahmedabad-ring-road">Ahmedabad (SP Ring Road)</option>
                  <option value="dholera-airport">Navagam Airport</option>
                  <option value="bhavnagar-port">Bhavnagar Port</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-[#7A6E5D] block mb-1">To Destination</label>
                <select
                  value={routeDestination}
                  onChange={(e) => setRouteDestination(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-[#FAF6EC] border border-[#D8CAAB] text-xs text-[#1F180E] focus:outline-none focus:border-[#8C4A00]"
                >
                  <option value="dholera-airport">Dholera Int'l Airport</option>
                  <option value="tata-semiconductor-fab">Tata Semiconductor Fab</option>
                  <option value="tp1-town-planning">TP1 Residential Zone</option>
                </select>
              </div>
            </div>

            {/* Calculated Metrics Result Strip */}
            <div className="p-3 rounded-xl bg-[#FAF6EC] border border-[#E5DAC1] flex items-center justify-between text-xs">
              <div>
                <span className="text-[10px] text-[#7A6E5D] block">Est. Drive Time</span>
                <strong className="text-[#8C4A00] font-serif text-base">{routeMetrics.time}</strong>
              </div>
              <div className="text-center">
                <span className="text-[10px] text-[#7A6E5D] block">Expressway Distance</span>
                <strong className="text-[#1F180E] font-semibold">{routeMetrics.distance}</strong>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-[#7A6E5D] block">Corridor Type</span>
                <span className="text-[11px] text-emerald-800 font-bold">Access-Controlled NH-751</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dholera SIR Development Horizon Timeline */}
      <div className="bg-white border border-[#E5DAC1] rounded-2xl p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5DAC1] pb-3">
          <div>
            <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1F180E]">
              Dholera SIR Strategic Development Horizon & Milestones
            </h3>
            <p className="text-xs text-[#5E5343]">
              Track the multi-phase evolution from master plan notification to commercial chip fabrication.
            </p>
          </div>

          <span className="text-xs text-[#8C4A00] font-bold bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
            Current Phase: Infrastructure & Fab Execution (2025-2026)
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
          {[
            {
              phase: 'Phase 1: Foundation (2016 - 2021)',
              status: 'Completed (100%)',
              statusColor: 'text-emerald-800 bg-emerald-100 border-emerald-300',
              points: [
                'DSIRDA Master Plan 2040 gazetted',
                'ABCD Building & Command Centre constructed',
                '22.5 sq. km Activation Zone underground trunk ducts complete',
                'Water treatment & SCADA networks operational'
              ]
            },
            {
              phase: 'Phase 2: Connectivity (2022 - 2024)',
              status: 'Completed (100%)',
              statusColor: 'text-emerald-800 bg-emerald-100 border-emerald-300',
              points: [
                'NH-751 109 km Expressway major bridge spans erected',
                'Navagam Airport land acquisition & 3,200m runway grading',
                '1,000+ MW commissioned at 5,000 MW Solar Park',
                'TP1 & TP2 draft town planning schemes sanctioned'
              ]
            },
            {
              phase: 'Phase 3: High-Tech Anchor (2025 - 2026)',
              status: 'Active Execution',
              statusColor: 'text-[#8C4A00] bg-amber-100 border-amber-300 animate-pulse',
              points: [
                'Tata Electronics ₹91,000 Cr Semiconductor Fab civil & cleanroom fitout',
                'Ahmedabad-Dholera Expressway final surfacing & opening',
                'Dholera International Airport Phase 1 flight/cargo testing',
                'Plotted residential colonies handover in TP1 & TP2'
              ]
            },
            {
              phase: 'Phase 4: Global Metropolis (2027+)',
              status: 'Planned Horizon',
              statusColor: 'text-blue-900 bg-blue-100 border-blue-300',
              points: [
                'Commercial semiconductor wafer production (50k/mo)',
                'Ahmedabad-Dholera Rapid Rail Transit System (RRTS)',
                'Aero-City commercial and luxury hospitality boom',
                'Projected 2 million+ resident population ecosystem'
              ]
            }
          ].map((item, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-[#FAF6EC] border border-[#E5DAC1] space-y-2.5 flex flex-col justify-between">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${item.statusColor}`}>
                    {item.status}
                  </span>
                  <span className="text-[10px] font-bold text-[#7A6E5D]">Stage {idx + 1}</span>
                </div>
                <h4 className="font-serif font-bold text-sm text-[#1F180E] leading-snug">
                  {item.phase}
                </h4>
              </div>

              <ul className="space-y-1.5 text-xs text-[#5E5343] pt-1">
                {item.points.map((pt, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-1.5 text-[11px]">
                    <CheckCircle2 className="w-3 h-3 text-emerald-700 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* PDF Download Modal */}
      <DholeraReportDownloadModal
        isOpen={isPdfModalOpen}
        onClose={() => setIsPdfModalOpen(false)}
      />
    </div>
  );
};

