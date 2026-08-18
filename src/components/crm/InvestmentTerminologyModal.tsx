import React, { useState, useMemo } from 'react';
import { 
  X, 
  Search, 
  BookOpen, 
  FileText, 
  ShieldCheck, 
  Building2, 
  Scale, 
  Zap, 
  Compass, 
  Sparkles, 
  Copy, 
  Check, 
  Share2, 
  Volume2, 
  HelpCircle,
  ExternalLink,
  ChevronRight,
  Info,
  CheckCircle2,
  Bookmark,
  Layers,
  ArrowRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export interface GlossaryTerm {
  id: string;
  term: string;
  gujaratiTerm?: string;
  acronym?: string;
  category: 'dholera' | 'legal' | 'regulatory' | 'infrastructure';
  categoryLabel: string;
  shortSummary: string;
  detailedExplanation: string;
  investorChecklist: string;
  legalAuthority: string;
  officialAct?: string;
  exampleScenario: string;
  tags: string[];
}

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'op-fp',
    term: 'Original Plot (OP) vs. Final Plot (FP)',
    gujaratiTerm: 'મૂળ પ્લોટ (OP) વિરુદ્ધ અંતિમ પ્લોટ (FP)',
    acronym: 'OP / FP',
    category: 'dholera',
    categoryLabel: 'Dholera SIR Specific',
    shortSummary: 'The Town Planning transformation where raw agricultural survey land (OP) is reconstituted into an infrastructure-ready freehold demarcated parcel (FP) with standard deductions for roads and utilities.',
    detailedExplanation: 'Under the Gujarat Town Planning and Urban Development Act & Gujarat SIR Act 2009, landowners pool their raw land into a Town Planning (TP) scheme. The authority deduces approximately 40% to 50% for 55m/70m express roads, parks, utility corridors, and social infrastructure, and hands back a reconstituted, legally demarcated "Final Plot" (FP) with clear physical boundaries, road access, and utility connections.',
    investorChecklist: 'Always verify the official F-Form issued by DSIRDA confirming the exact FP Number and reconstituted area. Never purchase land solely by survey number without cross-referencing the Final Plot allocation statement.',
    legalAuthority: 'DSIRDA Town Planning Division',
    officialAct: 'Gujarat SIR Act 2009 & GTPUDA 1976',
    exampleScenario: 'An investor holds an OP of 1,000 sq. meters in TP2. After a 50% TP deduction for infrastructure, they receive a clearly demarcated FP of 500 sq. meters with 18-meter road frontages and underground potable water lines.',
    tags: ['Town Planning', 'F-Form', 'Reconstitution', 'Demarcation', 'Plotting']
  },
  {
    id: 'f-form',
    term: 'F-Form (Town Planning Redistribution Statement)',
    gujaratiTerm: 'એફ-ફોર્મ (પુનર્ગઠન વિગતો)',
    acronym: 'F-Form',
    category: 'dholera',
    categoryLabel: 'Dholera SIR Specific',
    shortSummary: 'The official statutory certificate that maps an agricultural Survey Number / Original Plot to its newly alloted Final Plot number, net usable area, and compensation adjustments.',
    detailedExplanation: 'The F-Form is the core Town Planning redistribution register. It contains a tabular record detailing the Owner Name, Original Plot (OP) Area, percentage of Town Planning contribution deduction, Final Plot (FP) Area, betterment charges, and title validation remarks signed by the Senior Town Planner.',
    investorChecklist: 'Insist on seeing the certified True Copy of the F-Form stamped by the TP Officer. Confirm that the seller name matches column 3 of the F-Form and that no unresolved objections are recorded.',
    legalAuthority: 'Chief Town Planner, Gujarat Urban Development Authority',
    officialAct: 'Gujarat Town Planning Rules, Section 45',
    exampleScenario: 'Before executing a sale deed in Dholera TP1, the advocate inspects the F-Form to prove that FP No. 142 corresponds directly to Revenue Survey No. 89/1.',
    tags: ['F-Form', 'TP Scheme', 'Title Dossier', 'Revenue Record']
  },
  {
    id: 'sec-65-na',
    term: 'Section 65 Non-Agricultural (NA) Order',
    gujaratiTerm: 'કલમ ૬૫ બિનખેતી હુકમ (NA ઓર્ડર)',
    acronym: 'Section 65 NA',
    category: 'legal',
    categoryLabel: 'Legal & Land Records',
    shortSummary: 'Statutory clearance issued by the District Collector granting legal permission to use agricultural land for Residential, Commercial, or Industrial purposes.',
    detailedExplanation: 'Under the Gujarat Land Revenue Code 1879, agricultural land cannot be used for building construction or plotted townships without explicit conversion by the District Collector or authorized Deputy Collector under Section 65. The NA order specifies permitted floor space index (FSI), ground coverage, and payment of statutory conversion premium.',
    investorChecklist: 'Verify whether the land has an approved Collector NA Order with an official outward number (જા.નં.) and layout sanction seal. Beware of "agricultural plots" sold without NA permissions.',
    legalAuthority: 'District Collector / Sub-Divisional Magistrate (Revenue Department)',
    officialAct: 'Gujarat Land Revenue Code 1879 (Section 65 & 65-A)',
    exampleScenario: 'A plotted developer in Dholera submits layout plans, obtains Collector Section 65 NA order for Residential use, allowing individual buyers to immediately apply for residential building plan approvals.',
    tags: ['Collector NA', 'Revenue Code', 'Clear Title', 'Zoning']
  },
  {
    id: '7-12-extract',
    term: '7/12 & 8-A Revenue Extract (AnyRoR Gujarat)',
    gujaratiTerm: '૭/૧૨ તથા ૮-અ જમીન ઉતારો (AnyRoR)',
    acronym: '7/12 (Sat-Bara)',
    category: 'legal',
    categoryLabel: 'Legal & Land Records',
    shortSummary: 'The definitive government land ownership and tenancy register in Gujarat maintained digitally on the AnyRoR portal.',
    detailedExplanation: 'Village Form 7 (ગામ નમૂનો ૭) contains the name of the registered landholder, survey/block numbers, and total area in Hectare-Are-SqMeters. Village Form 12 (ગામ નમૂનો ૧૨) tracks crop cultivation and nature of land. Form 8-A reflects the khatedar (holding account) number and annual land revenue liability.',
    investorChecklist: 'Download a digitally signed 7/12 extract from AnyRoR Gujarat on the day of token or registration. Check for "Bojha" (liabilities like bank mortgages, agricultural loans, or court stay orders).',
    legalAuthority: 'Revenue Department, Government of Gujarat',
    officialAct: 'Gujarat Land Revenue Rules, 1972',
    exampleScenario: 'When auditing a land listing in Valinda or Kadipur village in Dholera, the consultant checks the 7/12 to confirm the tenure is "Old Tenure" (જૂની શરત) with no government restrictions on sale.',
    tags: ['7/12', 'AnyRoR', 'Khata', 'Revenue Record', 'Bojha']
  },
  {
    id: '6-hak-patrak',
    term: '6-Hak Patrak (Mutation Entry Register)',
    gujaratiTerm: '૬-હક પત્રક (નોંધણી રજિસ્ટર)',
    acronym: 'VF-6 Mutation',
    category: 'legal',
    categoryLabel: 'Legal & Land Records',
    shortSummary: 'Chronological record documenting every historical transaction, inheritance succession, partition, gift deed, or bank mortgage on a piece of land.',
    detailedExplanation: 'Village Form 6 captures the chronological chain of ownership title. Every time land is sold or inherited, a "Kachi Nondh" (provisional entry) is made, followed by a mandatory 30-day public notice period before the Mamlatdar confirms it as a "Pakki Nondh" (certified permanent entry).',
    investorChecklist: 'Ensure the 30-year mutation history (તમામ ફેરફાર નોંધો) shows clean succession without disputed or cancelled entries under disputed register (તકરારી રજિસ્ટર).',
    legalAuthority: 'Talati-cum-Mantri & Circle Officer / Mamlatdar',
    officialAct: 'Gujarat Land Revenue Code Section 135-D',
    exampleScenario: 'An advocate performing title due diligence reviews 24 mutation entries across 30 years to prove uninterrupted lawful succession leading to the current seller.',
    tags: ['Mutation', 'Hak Patrak', 'Title Search', '30-Year History']
  },
  {
    id: 'index-2',
    term: 'Index-II (Sub-Registrar Registration Document)',
    gujaratiTerm: 'ઇન્ડેક્સ-૨ (દસ્તાવેજ નોંધણી નકલ)',
    acronym: 'Index-II',
    category: 'legal',
    categoryLabel: 'Legal & Land Records',
    shortSummary: 'The certified summary slip issued by the Government Sub-Registrar confirming execution, stamp duty payment, and official registration of a property sale deed.',
    detailedExplanation: 'Index-II is an official registry abstract recording the Document Number, Year, Book Number, Seller Name, Buyer Name, Property Survey/Plot boundaries, Consideration Amount, and Stamp Duty & Registration Fees paid under the Indian Registration Act.',
    investorChecklist: 'The seller must produce original registered Index-II copies of their previous purchase. Always check that the document number matches the deed volume at the Sub-Registrar office.',
    legalAuthority: 'Inspector General of Registration & Superintendent of Stamps, Gujarat',
    officialAct: 'Registration Act 1908 & Gujarat Stamp Act 1958',
    exampleScenario: 'After paying stamp duty and signing the sale deed at Dholera / Dhandhuka Sub-Registrar office, the buyer is handed the sealed Index-II slip as proof of lawful transfer.',
    tags: ['Index-II', 'Sale Deed', 'Sub-Registrar', 'Stamp Duty']
  },
  {
    id: 'dsirda',
    term: 'DSIRDA (Dholera SIR Development Authority)',
    gujaratiTerm: 'ધોલેરા એસ.આઈ.આર. ડેવલપમેન્ટ ઓથોરિટી',
    acronym: 'DSIRDA',
    category: 'dholera',
    categoryLabel: 'Dholera SIR Specific',
    shortSummary: 'The apex statutory authority governing the 920 sq. km Dholera Special Investment Region master plan, Town Planning approvals, building permissions, and land infrastructure.',
    detailedExplanation: 'Established under the Gujarat Special Investment Region Act 2009, DSIRDA functions with comprehensive planning and municipal powers. It formulates the Development Plan, implements TP schemes 1 through 6, enforces zoning bylaws, and runs single-window environmental and industrial clearances.',
    investorChecklist: 'Verify that any proposed development project lies inside sanctioned TP boundaries with building permissions approved through the DSIRDA Online Single Window System (ODPS).',
    legalAuthority: 'Industries and Mines Department, Government of Gujarat',
    officialAct: 'Gujarat Special Investment Region (SIR) Act 2009',
    exampleScenario: 'When Tata Electronics required 160 acres of industrial land and expedited water/power clearances, DSIRDA acted as the single nodal statutory authority.',
    tags: ['DSIRDA', 'Master Plan', 'Town Planning', 'Single Window']
  },
  {
    id: 'activation-zone',
    term: 'Activation Zone (TP2 Area 22.5 Sq. Km)',
    gujaratiTerm: 'એક્ટિવેશન ઝોન (પ્રાથમિક વિકાસ ક્ષેત્ર)',
    acronym: 'Activation Zone',
    category: 'dholera',
    categoryLabel: 'Dholera SIR Specific',
    shortSummary: 'The 22.5 sq. km priority showcase zone inside TP2 where 100% of subterranean trunk infrastructure, roads, ABCD building, and ICT SCADA controls are fully operational.',
    detailedExplanation: 'To ensure phased development, DSIRDA prioritized an initial 22.5 sq. km parcel called the Activation Zone. It is equipped with 72 km of multi-lane roads, sensor-enabled LED lighting, underground utility ducts, 100 MLD potable water treatment, 10 MLD common effluent treatment (CETP), and integrated optical fiber communication.',
    investorChecklist: 'Plots and commercial projects within or immediately adjoining the Activation Zone enjoy earliest operational readiness and shortest timeline for immediate occupancy.',
    legalAuthority: 'Dholera Industrial City Development Limited (DICDL)',
    officialAct: 'National Industrial Corridor Development Programme (NICDC)',
    exampleScenario: 'Tata Electronics Semiconductor Fab and ReNew Power solar cell plants chose sites within the Activation Zone to immediately tap into live plug-and-play trunk utilities.',
    tags: ['Activation Zone', 'TP2', 'Infrastructure', 'DICDL', 'Plug-and-Play']
  },
  {
    id: 'abcd-building',
    term: 'ABCD Building (Command & Control Centre)',
    gujaratiTerm: 'એ.બી.સી.ડી. બિલ્ડિંગ (કમાન્ડ સેન્ટર)',
    acronym: 'ABCD Building',
    category: 'infrastructure',
    categoryLabel: 'Infrastructure & Smart City',
    shortSummary: 'Administrative and Business Centre for Dholera — the LEED Gold certified architectural headquarters housing DSIRDA and the Central Integrated Command & Control Centre (ICCC).',
    detailedExplanation: 'The ABCD building is the operational brain of Dholera Smart City. It houses the city administration offices, investor facilitation lounges, single-window clearance desks, and a centralized SCADA video wall managing citywide water pressure, traffic lights, air quality sensors, and flood mitigation gates in real-time.',
    investorChecklist: 'Consultants and investors visiting Dholera can inspect master plan 3D models and verify project zoning directly in the ABCD building investor facilitation gallery.',
    legalAuthority: 'DSIRDA & DICDL',
    officialAct: 'Smart Cities Mission & DMIC Project',
    exampleScenario: 'Delegations from Taiwan PSMC and global industrial suppliers meet DSIRDA officials at the ABCD building to finalize environmental clearances and land allocations.',
    tags: ['ABCD Building', 'Command Center', 'SCADA', 'LEED Gold']
  },
  {
    id: 'g-rera',
    term: 'G-RERA (Gujarat Real Estate Regulatory Authority)',
    gujaratiTerm: 'ગુજરાત રેરા (G-RERA)',
    acronym: 'RERA',
    category: 'regulatory',
    categoryLabel: 'Regulatory & Financial',
    shortSummary: 'The statutory body that protects property buyers, mandates transparent developer project disclosures, escrow accounts, and penalizes possession delays.',
    detailedExplanation: 'Every real estate plotting township, residential, or commercial scheme where land developed exceeds 500 sq. meters or 8 apartments must be registered with G-RERA. Promoters must deposit 70% of buyer receivables into a dedicated project escrow bank account and adhere to published delivery dates.',
    investorChecklist: 'Always verify the official G-RERA Registration Number (format: PR/GJ/AHMEDABAD/...) on the official gujrera.gujarat.gov.in portal to review approved layout drawings and quarterly compliance filings.',
    legalAuthority: 'Gujarat Real Estate Regulatory Authority (G-RERA)',
    officialAct: 'Real Estate (Regulation and Development) Act 2016',
    exampleScenario: 'An NRI investor buying a villa plot in Dholera checks the promoter’s RERA certificate to verify title legality, approved layout plans, and the scheduled possession milestone.',
    tags: ['G-RERA', 'Escrow', 'Buyer Protection', 'RERA Certificate']
  },
  {
    id: 'jantarri',
    term: 'Jantarri Rate / Annual Statement of Rates (ASR)',
    gujaratiTerm: 'જંત્રી દર (સરકારી લઘુત્તમ મૂલ્યાંકન)',
    acronym: 'Jantarri Rate',
    category: 'regulatory',
    categoryLabel: 'Regulatory & Financial',
    shortSummary: 'The minimum government-notified benchmark value per square yard or square meter used to calculate stamp duty and registration fees in Gujarat.',
    detailedExplanation: 'Also known as Circle Rate or Ready Reckoner Rate, Jantarri is periodically published by the Gujarat Revenue Department for every revenue survey number and town planning village. When registering a sale deed, stamp duty must be paid either on the declared sale consideration or the Jantarri valuation, whichever is higher.',
    investorChecklist: 'Calculate total acquisition cost by checking the official Garvi Gujarat Jantarri portal for the exact survey number before negotiating the final transaction price.',
    legalAuthority: 'Superintendent of Stamps, Revenue Department, Gujarat',
    officialAct: 'Gujarat Stamp Act, 1958 (Section 32-A)',
    exampleScenario: 'If the agreed transaction price is ₹3,000/sq.yd and government Jantarri is ₹1,800/sq.yd, stamp duty of 4.9% will be assessed on the actual ₹3,000/sq.yd market price.',
    tags: ['Jantarri', 'Stamp Duty', 'Circle Rate', 'Garvi Gujarat']
  },
  {
    id: 'trunk-utilities',
    term: 'Subterranean Multi-Utility Ducting',
    gujaratiTerm: 'ભૂગર્ભ મલ્ટિ-યુટિલિટી ડક્ટ સિસ્ટમ',
    acronym: 'Utility Ducts',
    category: 'infrastructure',
    categoryLabel: 'Infrastructure & Smart City',
    shortSummary: 'Underground reinforced concrete utility service corridors carrying high-voltage power, optical fiber, potable water, and gas, eliminating any future road digging.',
    detailedExplanation: 'In Dholera SIR, no overhead utility cables or open drainage trenches exist. All infrastructure runs beneath wide pedestrian sidewalks in dedicated concrete chambers with accessible service manholes every 100 meters for zero-disruption maintenance.',
    investorChecklist: 'Properties in developed TP schemes with operational utility duct interfaces command higher resale value due to immediate connection capability for electricity and water.',
    legalAuthority: 'DICDL Infrastructure Engineering Division',
    officialAct: 'Dholera SIR Infrastructure Master Plan',
    exampleScenario: 'When high-speed fiber internet and 24x7 treated potable water are connected to a new residential plot, technicians plug into the sidewalk duct box without cutting asphalt roads.',
    tags: ['Underground Utilities', 'SCADA', 'Smart City', 'Zero Road Cutting']
  },
  {
    id: 'fsi-far',
    term: 'FSI (Floor Space Index) & Purchasable FSI',
    gujaratiTerm: 'એફ.એસ.આઈ. (ફ્લોર સ્પેસ ઇન્ડેક્સ)',
    acronym: 'FSI / FAR',
    category: 'regulatory',
    categoryLabel: 'Regulatory & Financial',
    shortSummary: 'The ratio of maximum permissible total built-up floor area relative to the total plot area (e.g. FSI of 2.0 allows building 2,000 sq. ft on a 1,000 sq. ft plot).',
    detailedExplanation: 'The Dholera Comprehensive Development Plan (CDP) offers generous base FSI (ranging from 1.5 to 2.5) with provisions for purchasable premium FSI up to 4.0 or 5.0 along High Access Transit Corridors and Commercial Central Business Districts.',
    investorChecklist: 'For commercial and high-density residential investments, verify the maximum allowable FSI under DSIRDA General Development Control Regulations (GDCR).',
    legalAuthority: 'DSIRDA Urban Planning & GDCR Cell',
    officialAct: 'Dholera SIR Comprehensive Development Plan (CDP) 2040',
    exampleScenario: 'A hotel developer with a 2,000 sq. meter commercial plot in TP1 purchases additional premium FSI to build a 6-story boutique hotel with 6,000 sq. meters of total floor area.',
    tags: ['FSI', 'GDCR', 'Built-Up Area', 'Commercial Density']
  },
  {
    id: 'title-search',
    term: '30-Year Title Clearance & Search Report',
    gujaratiTerm: '૩૦ વર્ષનો ટાઈટલ ક્લિયરન્સ સર્ચ રિપોર્ટ',
    acronym: 'Title Search',
    category: 'legal',
    categoryLabel: 'Legal & Land Records',
    shortSummary: 'A formal legal audit conducted by an authorized High Court advocate certifying that the property title is 100% marketable, unencumbered, and free of disputes.',
    detailedExplanation: 'An advocate examines 30 years of revenue records, mutation entries, sub-registrar transaction registers, court litigation dockets, and publishes a public notice in local Gujarati newspapers allowing 14 days for any third-party claims before issuing the signed Title Clearance Certificate.',
    investorChecklist: 'Always request the complete Title Search Report with the original newspaper public notice cutting and advocate seal before signing the Agreement to Sale (Banakhat).',
    legalAuthority: 'Enrolled Advocates, Bar Council of Gujarat / High Court',
    officialAct: 'Transfer of Property Act 1882 & Specific Relief Act',
    exampleScenario: 'Before onboarding any project onto Shrinatha Realty’s platform, our legal team issues a comprehensive 30-year title audit guaranteeing zero legacy mortgage claims.',
    tags: ['Title Search', 'Legal Audit', 'Public Notice', 'Advocate Certificate']
  },
  {
    id: 'nh-751',
    term: 'NH-751 Ahmedabad-Dholera Expressway',
    gujaratiTerm: 'એન.એચ.-૭૫૧ અમદાવાદ-ધોલેરા એક્સપ્રેસવે',
    acronym: 'NH-751',
    category: 'infrastructure',
    categoryLabel: 'Infrastructure & Smart City',
    shortSummary: 'The 109 km 4-lane access-controlled greenfield expressway connecting Ahmedabad SG Highway / SP Ring Road to Dholera SIR and Navagam International Airport in 45 minutes.',
    detailedExplanation: 'Constructed by NHAI with an outlay of ₹4,200 Cr, NH-751 features dedicated cloverleaf interchanges connecting directly into TP1 and TP2 town planning arterial roads, linking Dholera to the Delhi-Mumbai Industrial Corridor and Bhavnagar ports.',
    investorChecklist: 'Properties located within 2 to 5 km of expressway Interchange 1 and Interchange 2 enjoy highest logistical velocity and accelerated commercial footfall.',
    legalAuthority: 'National Highways Authority of India (NHAI)',
    officialAct: 'National Highways Act 1956',
    exampleScenario: 'Executives commuting from Ahmedabad can reach their Dholera offices or semiconductor facilities in under 45 minutes, dramatically accelerating executive residential demand.',
    tags: ['Expressway', 'NH-751', 'NHAI', 'Connectivity', 'Transit Corridor']
  },
  {
    id: 'dholera-airport',
    term: 'Dholera International Cargo & Passenger Airport',
    gujaratiTerm: 'ધોલેરા આંતરરાષ્ટ્રીય એરપોર્ટ (નવાગામ)',
    acronym: 'Navagam Airport',
    category: 'infrastructure',
    categoryLabel: 'Infrastructure & Smart City',
    shortSummary: 'The 3,200-meter Code 4E wide-body cargo and passenger greenfield international airport developed at Navagam to handle semiconductor air freight and international passenger traffic.',
    detailedExplanation: 'Built on 1,426 hectares by Dholera International Airport Company Limited (DIACL) with equity from AAI (51%), Govt of Gujarat (33%), and NICDC (16%), the airport is designed to alleviate air traffic congestion at Ahmedabad and provide direct cold-chain air cargo for high-tech semiconductor chips and electronics exports.',
    investorChecklist: 'Aviation-linked industrial zones, MRO hubs, and logistics warehousing lands in nearby villages like Navagam and Pachham benefit from significant transit multiplier effects.',
    legalAuthority: 'Airports Authority of India (AAI) & DIACL',
    officialAct: 'Civil Aviation Policy & Greenfield Airport Guidelines',
    exampleScenario: 'Semiconductor wafers produced at the Tata-PSMC Fab will be packed in specialized climate-controlled containers and air-shipped to global OEMs via Dholera International Airport.',
    tags: ['Airport', 'Air Cargo', 'Navagam', 'DIACL', 'Logistics']
  }
];

interface Props {
  isOpen: boolean;
  onClose: () => void;
  initialSearchQuery?: string;
  initialCategory?: string;
}

export const InvestmentTerminologyModal: React.FC<Props> = ({
  isOpen,
  onClose,
  initialSearchQuery = '',
  initialCategory = 'all'
}) => {
  const { showToast } = useApp();

  const [searchQuery, setSearchQuery] = useState<string>(initialSearchQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedTermId, setSelectedTermId] = useState<string>(GLOSSARY_TERMS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  // Sync initial props
  React.useEffect(() => {
    if (initialSearchQuery) setSearchQuery(initialSearchQuery);
    if (initialCategory) setSelectedCategory(initialCategory);
  }, [initialSearchQuery, initialCategory]);

  // Categories config
  const categories = [
    { id: 'all', label: 'All Terms', count: GLOSSARY_TERMS.length },
    { id: 'dholera', label: 'Dholera SIR Specific', count: GLOSSARY_TERMS.filter(t => t.category === 'dholera').length },
    { id: 'legal', label: 'Legal & Land Records', count: GLOSSARY_TERMS.filter(t => t.category === 'legal').length },
    { id: 'regulatory', label: 'Regulatory & Financial', count: GLOSSARY_TERMS.filter(t => t.category === 'regulatory').length },
    { id: 'infrastructure', label: 'Infrastructure & Smart City', count: GLOSSARY_TERMS.filter(t => t.category === 'infrastructure').length }
  ];

  // Filtered terms list
  const filteredTerms = useMemo(() => {
    return GLOSSARY_TERMS.filter(term => {
      const matchesCategory = selectedCategory === 'all' || term.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchesCategory;

      const matchesSearch = 
        term.term.toLowerCase().includes(q) ||
        (term.gujaratiTerm && term.gujaratiTerm.toLowerCase().includes(q)) ||
        (term.acronym && term.acronym.toLowerCase().includes(q)) ||
        term.shortSummary.toLowerCase().includes(q) ||
        term.detailedExplanation.toLowerCase().includes(q) ||
        term.tags.some(tag => tag.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  // Set selected term if current one is filtered out
  React.useEffect(() => {
    if (filteredTerms.length > 0) {
      const exists = filteredTerms.some(t => t.id === selectedTermId);
      if (!exists) {
        setSelectedTermId(filteredTerms[0].id);
      }
    }
  }, [filteredTerms, selectedTermId]);

  const activeTerm = useMemo(() => {
    return GLOSSARY_TERMS.find(t => t.id === selectedTermId) || filteredTerms[0] || GLOSSARY_TERMS[0];
  }, [selectedTermId, filteredTerms]);

  if (!isOpen) return null;

  const handleCopyTerm = (term: GlossaryTerm) => {
    const text = `📖 *${term.term}* (${term.gujaratiTerm || ''})\n\n` +
      `*Summary:* ${term.shortSummary}\n\n` +
      `*Detailed Meaning:* ${term.detailedExplanation}\n\n` +
      `*Investor Due Diligence Tip:* ${term.investorChecklist}\n\n` +
      `*Statutory Authority:* ${term.legalAuthority} (${term.officialAct || 'Government of Gujarat'})\n\n` +
      `_From Shrinatha Realty Investment Terminology Dossier._`;

    navigator.clipboard.writeText(text);
    setCopiedId(term.id);
    showToast(`Copied "${term.term}" explanation to clipboard!`);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleShareWhatsApp = (term: GlossaryTerm) => {
    const message = encodeURIComponent(
      `📖 *Real Estate Glossary • ${term.term}*\n` +
      `${term.gujaratiTerm ? `_${term.gujaratiTerm}_\n\n` : '\n'}` +
      `*Definition:* ${term.shortSummary}\n\n` +
      `💡 *Investor Due Diligence Tip:* ${term.investorChecklist}\n\n` +
      `🏛️ *Statutory Authority:* ${term.legalAuthority}\n\n` +
      `Verified by Shrinatha Realty Advisory Desk.`
    );
    window.open(`https://wa.me/?text=${message}`, '_blank');
    showToast('Opening WhatsApp to share glossary definition');
  };

  const handleReadAloud = (term: GlossaryTerm) => {
    if (!('speechSynthesis' in window)) {
      showToast('Speech synthesis not supported in this browser environment');
      return;
    }

    if (speakingId === term.id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const textToSpeak = `${term.term}. ${term.shortSummary}. Investor tip: ${term.investorChecklist}`;
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.rate = 0.95;
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);

    setSpeakingId(term.id);
    window.speechSynthesis.speak(utterance);
    showToast(`Reading "${term.term}" aloud...`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="bg-slate-900 border border-amber-500/40 rounded-3xl shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden text-slate-100 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Glow Accent */}
        <div className="absolute top-0 right-0 w-80 h-32 bg-amber-500/10 blur-3xl pointer-events-none" />

        {/* MODAL HEADER */}
        <div className="p-5 sm:p-6 border-b border-slate-800 flex items-start justify-between gap-4 relative z-10 bg-slate-950/60">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 uppercase tracking-wider">
                  Dholera SIR & Legal Due Diligence Lexicon
                </span>
                <span className="text-xs text-slate-400 font-mono hidden sm:inline">
                  {GLOSSARY_TERMS.length} Verified Terms
                </span>
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-white tracking-tight mt-1">
                Real Estate & Investment Terminology Glossary
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Understand land revenue records, Town Planning statutory terms, 7/12 extracts, and Dholera infrastructure jargon with plain English explanations and practical investor due diligence tips.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer border border-slate-700"
            title="Close Glossary"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* SEARCH & CATEGORY FILTER BAR */}
        <div className="px-5 sm:px-6 py-3 border-b border-slate-800 bg-slate-950/40 flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by term (e.g. OP vs FP, 7/12, NA Order, Jantarri, F-Form, Activation Zone)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-8 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-amber-400 transition"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Category Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer flex items-center gap-1.5 ${
                  selectedCategory === cat.id
                    ? 'bg-amber-500 text-slate-950 shadow-xs font-bold'
                    : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                <span>{cat.label}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  selectedCategory === cat.id ? 'bg-slate-950/20 text-slate-950 font-mono font-bold' : 'bg-slate-800 text-slate-400'
                }`}>
                  {cat.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* MODAL BODY (TWO COLUMNS: LIST + DETAIL) */}
        <div className="flex-1 overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-0">
          {/* LEFT COLUMN: TERM LIST (5 cols) */}
          <div className="lg:col-span-5 border-r border-slate-800 overflow-y-auto p-3 sm:p-4 space-y-2 max-h-[60vh] lg:max-h-full">
            {filteredTerms.length === 0 ? (
              <div className="p-8 text-center text-slate-500 space-y-2">
                <HelpCircle className="w-8 h-8 mx-auto text-slate-600" />
                <p className="text-xs font-medium">No matching investment terms found.</p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="text-xs text-amber-400 hover:underline"
                >
                  Clear filters & show all terms
                </button>
              </div>
            ) : (
              filteredTerms.map(term => {
                const isSelected = term.id === activeTerm?.id;
                return (
                  <div
                    key={term.id}
                    onClick={() => setSelectedTermId(term.id)}
                    className={`p-3.5 rounded-2xl border transition cursor-pointer ${
                      isSelected
                        ? 'bg-slate-800/90 border-amber-500/60 shadow-md ring-1 ring-amber-500/30'
                        : 'bg-slate-950/60 hover:bg-slate-800/40 border-slate-800'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[9px] font-bold uppercase tracking-wider text-amber-400/90">
                          {term.categoryLabel}
                        </span>
                        <h4 className="font-serif font-bold text-sm text-white mt-0.5">
                          {term.term}
                        </h4>
                        {term.gujaratiTerm && (
                          <p className="text-[11px] text-slate-400 font-medium mt-0.5">
                            {term.gujaratiTerm}
                          </p>
                        )}
                      </div>
                      {term.acronym && (
                        <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300 text-[10px] font-mono font-bold shrink-0">
                          {term.acronym}
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                      {term.shortSummary}
                    </p>

                    <div className="flex items-center justify-between pt-2 mt-2 border-t border-slate-800/60">
                      <span className="text-[10px] text-slate-400 truncate max-w-[180px]">
                        🏛️ {term.legalAuthority}
                      </span>
                      <span className="text-[10px] text-amber-400 font-medium flex items-center gap-0.5">
                        <span>Details</span>
                        <ChevronRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* RIGHT COLUMN: EXPANDED DOSSIER (7 cols) */}
          <div className="lg:col-span-7 overflow-y-auto p-5 sm:p-6 space-y-5 bg-slate-950/70 max-h-[60vh] lg:max-h-full">
            {activeTerm && (
              <>
                {/* Header of Active Term */}
                <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 relative overflow-hidden">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 uppercase">
                          {activeTerm.categoryLabel}
                        </span>
                        {activeTerm.acronym && (
                          <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300 text-[10px] font-mono">
                            {activeTerm.acronym}
                          </span>
                        )}
                      </div>

                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mt-1.5">
                        {activeTerm.term}
                      </h3>
                      {activeTerm.gujaratiTerm && (
                        <p className="text-xs text-amber-400/90 font-medium mt-0.5">
                          ગુજરાતી: {activeTerm.gujaratiTerm}
                        </p>
                      )}
                    </div>

                    {/* Action Hub */}
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleReadAloud(activeTerm)}
                        className={`p-2 rounded-xl border transition cursor-pointer ${
                          speakingId === activeTerm.id
                            ? 'bg-amber-500 text-slate-950 border-amber-400 animate-pulse'
                            : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
                        }`}
                        title="Listen to definition"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => handleShareWhatsApp(activeTerm)}
                        className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1 transition cursor-pointer shadow-xs"
                        title="Share definition on WhatsApp"
                      >
                        <Share2 className="w-4 h-4" />
                        <span className="hidden sm:inline">WhatsApp</span>
                      </button>

                      <button
                        onClick={() => handleCopyTerm(activeTerm)}
                        className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs flex items-center gap-1 transition cursor-pointer"
                        title="Copy full explanation"
                      >
                        {copiedId === activeTerm.id ? (
                          <Check className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                        <span className="hidden sm:inline">Copy</span>
                      </button>
                    </div>
                  </div>

                  {/* High Level Definition Callout */}
                  <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-200 leading-relaxed">
                    <strong className="text-amber-300">Executive Summary: </strong>
                    {activeTerm.shortSummary}
                  </div>
                </div>

                {/* Detailed Legal & Engineering Breakdown */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-amber-400" />
                    <span>In-Depth Regulatory & Technical Definition</span>
                  </h4>
                  <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-xs text-slate-300 leading-relaxed">
                    {activeTerm.detailedExplanation}
                  </div>
                </div>

                {/* Due Diligence Checklist Callout */}
                <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-950/30 via-slate-900 to-slate-950 border border-emerald-500/40 space-y-2 shadow-sm">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <ShieldCheck className="w-4 h-4" />
                    <h4 className="font-serif font-bold text-xs uppercase tracking-wider">
                      Investor Due Diligence Audit Checklist
                    </h4>
                  </div>
                  <p className="text-xs text-emerald-100/90 leading-relaxed">
                    {activeTerm.investorChecklist}
                  </p>
                </div>

                {/* Practical Scenario / Real-World Case */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Practical Application & Real-World Example</span>
                  </h4>
                  <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-xs text-slate-300 leading-relaxed italic">
                    "{activeTerm.exampleScenario}"
                  </div>
                </div>

                {/* Statutory Reference Badge Footer */}
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">
                      Governing Authority
                    </span>
                    <span className="font-semibold text-white">
                      {activeTerm.legalAuthority}
                    </span>
                  </div>

                  {activeTerm.officialAct && (
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 font-bold uppercase block">
                        Statute / Governing Act
                      </span>
                      <span className="font-mono text-amber-300 text-[11px]">
                        {activeTerm.officialAct}
                      </span>
                    </div>
                  )}
                </div>

                {/* Related Tags */}
                <div className="flex flex-wrap items-center gap-1.5 pt-2">
                  <span className="text-[10px] text-slate-400 font-semibold mr-1">
                    Related Tags:
                  </span>
                  {activeTerm.tags.map(tag => (
                    <span
                      key={tag}
                      onClick={() => setSearchQuery(tag)}
                      className="px-2 py-0.5 rounded-md bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-amber-300 text-[10px] border border-slate-800 transition cursor-pointer"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* MODAL FOOTER */}
        <div className="p-4 border-t border-slate-800 bg-slate-950 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-400">
            <Info className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              All glossary definitions are cross-referenced with the <strong>Gujarat SIR Act 2009</strong> and <strong>G-RERA statutory guidelines</strong>.
            </span>
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition cursor-pointer shadow-md"
          >
            Done Reading
          </button>
        </div>
      </div>
    </div>
  );
};
