export type PropertyPurpose = 'buy' | 'rent' | 'sell' | 'lease' | 'investment';

export type PropertyType = 
  | 'Apartment'
  | 'House'
  | 'Villa'
  | 'Plot'
  | 'Land'
  | 'Shop'
  | 'Office'
  | 'Warehouse'
  | 'Industrial'
  | 'Commercial'
  | 'Township';

export type VerificationStatus = 
  | 'DRAFT'
  | 'DOCUMENTS_RECEIVED'
  | 'UNDER_REVIEW'
  | 'VERIFIED'
  | 'PUBLISHED'
  | 'EXPIRED'
  | 'ARCHIVED';

export type LeadStage = 
  | 'NEW'
  | 'CONTACTED'
  | 'QUALIFIED'
  | 'PROPERTY_MATCHED'
  | 'SITE_VISIT_SCHEDULED'
  | 'SITE_VISIT_COMPLETED'
  | 'NEGOTIATION'
  | 'DOCUMENTATION'
  | 'CLOSED'
  | 'POST_SALE';

export type LeadScore = 'HOT' | 'WARM' | 'NURTURE';

export type UserRole = 'admin' | 'manager' | 'agent' | 'client';

export interface Property {
  id: string;
  title: string;
  tagline?: string;
  purpose: PropertyPurpose;
  type: PropertyType;
  location: {
    city: string;
    area: string;
    locality: string;
    landmark?: string;
    pinCode: string;
    coordinates: { lat: number; lng: number };
    address: string;
  };
  price: number; // in INR
  priceDisplay: string;
  pricePerSqFt: number;
  areaSqFt: number;
  carpetAreaSqFt?: number;
  bedrooms?: number;
  bathrooms?: number;
  parkingSpots?: number;
  furnishingStatus?: 'Unfurnished' | 'Semi-Furnished' | 'Fully Furnished';
  possessionStatus: 'Ready to Move' | 'Under Construction' | 'Immediate' | 'Within 6 Months';
  possessionDate?: string;
  reraId?: string;
  verificationStatus: VerificationStatus;
  verificationSource?: string;
  lastVerifiedDate: string;
  verifiedBy?: string;
  images: string[];
  videoUrl?: string;
  virtualTourUrl?: string;
  description: string;
  features: string[];
  nearby: {
    schools?: string;
    hospitals?: string;
    transport?: string;
    airport?: string;
    highway?: string;
  };
  documentsAvailable: string[];
  featured?: boolean;
  dholeraCategory?: boolean;
  agentId?: string;
  listedDate: string;
}

export interface DholeraProject {
  id: string;
  projectName: string;
  developer: string;
  zone: 'Town Planning 1 (TP1)' | 'Town Planning 2 (TP2)' | 'Activation Zone' | 'High Access Corridor' | 'Solar Park Zone' | 'Knowledge & IT Zone';
  propertyType: 'Residential Plot' | 'Commercial Plot' | 'Industrial Land' | 'Township Project';
  plotSizeRange: string;
  priceRange: string;
  pricePerSqYd: number;
  developmentStatus: 'Infrastructure Ready' | 'Roads & Utilities In-Progress' | 'Planning Approved';
  reraNumber?: string;
  verificationStatus: 'Verified' | 'Needs Verification' | 'Archived';
  lastVerifiedDate: string;
  sourceLink: string;
  distanceFromExpressway: string;
  distanceFromAirport: string;
  distanceFromActivationZone: string;
  description: string;
  amenities: string[];
  imageUrl: string;
  coordinates: { lat: number; lng: number };
  legalApprovals: string[];
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  location: string;
  budgetMin: number;
  budgetMax: number;
  purpose: PropertyPurpose;
  propertyType: PropertyType;
  preferredLocation: string;
  timeline: 'Immediate' | '1-3 Months' | '3-6 Months' | 'Exploring';
  source: 'Website Search' | 'Dholera Campaign' | 'WhatsApp' | 'Referral' | 'Social Media' | 'Direct';
  assignedAgentId: string;
  assignedAgentName: string;
  stage: LeadStage;
  score: LeadScore;
  notes: string[];
  lastContactDate: string;
  nextFollowUpDate: string;
  interestedPropertyIds: string[];
  createdAt: string;
}

export interface SiteVisit {
  id: string;
  propertyId: string;
  propertyTitle: string;
  customerName: string;
  phone: string;
  email: string;
  visitDate: string;
  visitTime: string;
  attendeesCount: number;
  transportRequired: boolean;
  specialRequests?: string;
  assignedAgentId: string;
  assignedAgentName: string;
  status: 'Requested' | 'Confirmed' | 'Completed' | 'Rescheduled' | 'Cancelled';
  feedback?: string;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  designation: string;
  phone: string;
  avatarUrl: string;
  assignedDealsCount?: number;
  rating?: number;
  specialization?: string;
}

export interface AcademyCourse {
  id: string;
  title: string;
  category: string;
  duration: string;
  modulesCount: number;
  description: string;
  thumbnail: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  quizQuestions: {
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
  }[];
}

export interface ValuationRequest {
  id: string;
  ownerName: string;
  phone: string;
  email: string;
  propertyType: PropertyType;
  location: string;
  areaSqFt: number;
  expectedPrice: number;
  propertyStatus: string;
  preferredContactTime: string;
  notes?: string;
  createdAt: string;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface MarketIntelligenceItem {
  id: string;
  title: string;
  category: 'Semiconductor & Tech' | 'Expressway & Metro' | 'Aviation & Cargo' | 'Land Pricing & TP' | 'Renewable Energy' | 'Policy & DSIRDA';
  date: string;
  summary: string;
  keyMetrics: { label: string; value: string }[];
  impactLevel: 'High Growth' | 'Transformational' | 'Stable Milestone' | 'Strategic Policy';
  realEstateImplication: string;
  keyTakeaway: string;
  sources: GroundingSource[];
  isLiveSearched?: boolean;
}

export interface MarketIntelligenceResponse {
  lastUpdated: string;
  totalArticles: number;
  source: string;
  groundingQueries?: string[];
  searchGrounded: boolean;
  marketOverview: {
    summary: string;
    tp1RateAvg: string;
    tp2RateAvg: string;
    semiconductorStatus: string;
    expresswayTarget: string;
    airportPhase1: string;
  };
  items: MarketIntelligenceItem[];
}

export type InteractionType = 
  | 'SITE_VISIT'
  | 'PHONE_CALL'
  | 'WHATSAPP'
  | 'OFFICE_MEETING'
  | 'VIRTUAL_TOUR'
  | 'EMAIL';

export type SentimentRating = 
  | 'VERY_POSITIVE'
  | 'POSITIVE'
  | 'NEUTRAL'
  | 'HESITANT'
  | 'NEGATIVE';

export interface ClientInteraction {
  id: string;
  leadId: string;
  leadName: string;
  leadPhone?: string;
  leadEmail?: string;
  propertyId?: string;
  propertyTitle?: string;
  agentId: string;
  agentName: string;
  interactionType: InteractionType;
  interactionDate: string;
  interactionTime?: string;
  sentimentRating: SentimentRating;
  sentimentScore: number; // 1 to 5
  summary: string;
  detailedNotes?: string;
  keyTopics: string[];
  objections?: string[];
  nextFollowUpDate: string;
  nextFollowUpTime?: string;
  followUpAction: string;
  followUpPriority: 'URGENT' | 'HIGH' | 'MEDIUM' | 'LOW';
  stageAtInteraction?: LeadStage;
  newStageApplied?: LeadStage;
  createdAt: string;
}

export type RiskProfileType = 'CONSERVATIVE' | 'BALANCED' | 'AGGRESSIVE' | 'CUSTOM';

export type RebalanceActionType = 'STRONG_BUY' | 'ACCUMULATE' | 'HOLD' | 'TRIM' | 'EXIT';

export interface PortfolioAssetClass {
  id: string;
  name: string;
  zone: string;
  category: 'Residential' | 'Commercial' | 'Industrial' | 'Logistics' | 'Aero-City' | 'Speculative';
  currentAllocation: number; // in %
  targetAllocation: number; // in %
  variance: number; // target - current in %
  currentRateRange: string;
  projectedCagr: number; // e.g. 28.5%
  riskLevel: 'LOW' | 'MODERATE' | 'HIGH' | 'VERY_HIGH';
  liquidityScore: number; // 1 to 100
  recommendedAction: RebalanceActionType;
  catalyst: string;
  suggestedActionAmount: number; // in INR (+ve = buy, -ve = sell)
  matchedPropertyCount: number;
}

export interface PortfolioRebalanceScenario {
  clientName: string;
  clientPhone?: string;
  leadId?: string;
  totalCapital: number;
  horizonYears: number;
  riskProfile: RiskProfileType;
  expectedPortfolioCagr: number;
  currentPortfolioCagr: number;
  projectedFinalValue: number;
  projectedAlphaGain: number;
  riskScore: number; // 1-100
  liquidityIndex: number; // 1-100
  assetAllocations: PortfolioAssetClass[];
  keyMarketTrendsImpact: string[];
  actionSteps: string[];
  aiThesis?: string;
  generatedAt: string;
}

export type BuyerDemographic = 'INDIVIDUAL_MALE' | 'INDIVIDUAL_FEMALE' | 'JOINT_MALE_FEMALE' | 'CORPORATE_OR_LLP' | 'NRI_PIO';

export type TaxRegimeChoice = 'BUDGET_2024_NEW' | 'GRANDFATHERED_INDEXED';

export interface TransferCostBreakdown {
  purchasePrice: number;
  buyerType: BuyerDemographic;
  stampDutyPercent: number; // e.g. 4.90% base + 1.00% cess = 5.90% (or 4.90% female)
  stampDutyAmount: number;
  surchargeOrCessPercent: number;
  surchargeOrCessAmount: number;
  totalStampDutyAndCess: number;
  registrationFeePercent: number; // 1.00% standard, 0% for women in Gujarat
  registrationFeeAmount: number;
  section194iaTdsApplicable: boolean;
  section194iaTdsAmount: number; // 1% if purchase price >= ₹50,00,000
  titleSearchAndLegalCharges: number; // e.g. ₹25,000
  eDharaMutationAndRevenueCharges: number; // e.g. ₹7,500
  brokerageOrFacilitationPercent: number;
  brokerageOrFacilitationAmount: number;
  totalAcquisitionOverheads: number;
  effectiveAcquisitionCost: number; // Base price + overheads (without TDS which is an advance credit)
}

export interface CapitalGainsBreakdown {
  acquisitionCost: number;
  holdingMonths: number;
  isLongTerm: boolean; // >= 24 months
  grossSaleConsideration: number;
  jantriCircleRateValue: number;
  isSection50cTriggered: boolean; // If sale price < 90% of jantri
  deemedSaleConsideration: number;
  allowableTransferExpenses: number; // Brokerage, legal on sale
  allowableImprovementCosts: number; // Boundary wall, leveling, NA conversion
  totalDeductibleExpenses: number;
  
  // Indexation specific (for grandfathering)
  acquisitionCiiYear: number;
  saleCiiYear: number;
  acquisitionCiiValue: number;
  saleCiiValue: number;
  indexedAcquisitionCost: number;
  indexedImprovementCost: number;
  
  // Gains
  grossCapitalGains: number;
  indexedCapitalGains: number;
  
  // Exemptions
  section54ecBondsReinvestment: number; // Max ₹50,00,000
  section54fResidentialReinvestment: number;
  totalExemptions: number;
  netTaxableCapitalGains: number;
  
  // Tax calculations
  taxRatePercent: number;
  baseTaxAmount: number;
  surchargePercent: number;
  surchargeAmount: number;
  cessPercent: number; // 4% Health & Education Cess
  cessAmount: number;
  totalCapitalGainsTax: number;
  
  // Comparison
  alternativeRegimeTaxAmount: number; // For comparison between 12.5% flat vs 20% indexed
  preferredRegime: TaxRegimeChoice;
  taxSavingsByOptimization: number;
  
  // Final Net Cash Flow
  netPostTaxInflow: number;
  absoluteNetProfit: number;
  postTaxCagr: number;
}

export interface DholeraTaxZonePreset {
  id: string;
  name: string;
  zone: string;
  category: 'Residential NA' | 'Commercial NA' | 'Industrial NA' | 'Aviation & Logistics';
  typicalRatePerSqYd: number;
  jantriRatePerSqYd: number;
  standardPlotSqYd: number;
  description: string;
  projectedAnnualAppreciation: number;
}



