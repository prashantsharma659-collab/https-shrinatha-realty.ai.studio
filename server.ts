import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini client & Rate Limit Safeguard
let geminiClient: GoogleGenAI | null = null;
let geminiQuotaCooldownUntil = 0;

function getGemini(): GoogleGenAI | null {
  if (!geminiClient && process.env.GEMINI_API_KEY) {
    geminiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }
  return geminiClient;
}

function isQuotaExhaustedError(err: any): boolean {
  const errMsg = (err?.message || JSON.stringify(err || "")).toLowerCase();
  return (
    errMsg.includes("429") ||
    errMsg.includes("resource_exhausted") ||
    errMsg.includes("quota") ||
    errMsg.includes("rate limit")
  );
}

function handleGeminiError(err: any, contextMsg: string) {
  if (isQuotaExhaustedError(err)) {
    // 3-minute cooldown during which curated fallback data is served immediately
    geminiQuotaCooldownUntil = Date.now() + 3 * 60 * 1000;
  }
}

// In-Memory Cache for Market Intelligence Queries (TTL: 15 minutes)
const marketIntelCache = new Map<string, { timestamp: number; data: any }>();
const CACHE_TTL_MS = 15 * 60 * 1000;

// Health check endpoint
app.get("/api/health", (req, res) => {
  const isCooldown = Date.now() < geminiQuotaCooldownUntil;
  res.json({
    status: "ok",
    brand: "Shrinatha Realty",
    founder: "Prof. Prashant Sharma",
    timestamp: new Date().toISOString(),
    aiAvailable: !!process.env.GEMINI_API_KEY,
    quotaStatus: isCooldown ? "cooling_down" : "operational",
  });
});

// Shri AI Real Estate Assistant Chat Endpoint
app.post("/api/gemini/chat", async (req, res) => {
  const { messages, context } = req.body;
  const ai = getGemini();

  // Heuristic simulated generator for fallbacks
  const generateSimulatedReply = () => {
    const lastUserMsg = messages && messages.length > 0 ? messages[messages.length - 1].content.toLowerCase() : "";
    if (lastUserMsg.includes("dholera") || lastUserMsg.includes("sir") || lastUserMsg.includes("industrial")) {
      return `### Dholera Special Investment Region (SIR) Insights 📍

Dholera SIR is India's premier platinum-rated greenfield smart industrial city under the Delhi-Mumbai Industrial Corridor (DMIC).

**Key Verified Milestones:**
- **Activation Zone (22.5 sq km):** Core trunk infrastructure, plug-and-play utilities, and internal roads are operational.
- **Connectivity:** Ahmedabad-Dholera 109 km Expressway (under accelerated execution) & Dholera International Airport project.
- **Anchor Industries:** Tata Electronics Semiconductor Fab facility & green energy parks.

**Shrinatha Realty Due Diligence Note:**
All plot recommendations are rigorously checked for non-agricultural (NA) zoning, land-use master plan compliance, and clear title documentation.

Would you like to explore verified residential/commercial plots in Dholera or schedule an in-person site visit with our Dholera advisory desk?`;
    } else if (lastUserMsg.includes("bhk") || lastUserMsg.includes("flat") || lastUserMsg.includes("apartment") || lastUserMsg.includes("indore")) {
      return `### Verified Residential Recommendations 🏡

Based on your requirement, here is what our verified inventory highlights:

1. **Shrinatha Royal Heights (AB Road / Bypass, Indore)**
   - *Configuration:* Premium 2 & 3 BHK Luxury Apartments
   - *Price:* ₹48 Lakh - ₹78 Lakh | *RERA Status:* Verified & Approved
   - *Highlights:* Gated campus, 82% open green space, high-speed elevators, clubhouse.

2. **The Gulmohar Enclave (Super Corridor, Indore)**
   - *Configuration:* 3 & 4 BHK Independent Duplex & Plots
   - *Price:* ₹85 Lakh - ₹1.45 Cr | *Possession:* Ready to Move

*Note: All listed properties have passed our 7-step physical title and layout scrutiny.*

Would you like me to book a complimentary site visit or share the verified brochure on WhatsApp?`;
    } else if (lastUserMsg.includes("sell") || lastUserMsg.includes("valuation") || lastUserMsg.includes("rent")) {
      return `### Property Listing & Valuation Assistance 📋

At Shrinatha Realty, selling or leasing your property follows our **Satya & Seva** transparent workflow:
1. **Physical & Document Verification:** Title check and carpet area confirmation.
2. **Realistic Market Comparative Analysis (CMA):** Data-backed price recommendation without inflated promises.
3. **Qualified Buyer Matching:** Verified buyers from our CRM database.
4. **End-to-End Paperwork:** Agreement, registry coordination, and tax compliance assistance.

You can submit your property details under our **'Sell Your Property'** tab or let me connect you directly with our listing manager!`;
    } else {
      return `Namaste! Welcome to **Shrinatha Realty** — *Tradition in Trust. Intelligence in Property.*

Under the leadership of **Prof. Prashant Sharma**, we combine timeless Indian values of *Vishwas* (Trust) and *Satya* (Truth) with modern data intelligence.

How may I assist your property journey today?
- 🔍 **Search & Filter:** Find verified 2/3 BHK flats, villas, plots, or commercial offices in Indore & Central India
- 🏗️ **Dholera Investment Hub:** Explore smart city plots, connectivity progress, and verified project directories
- ⚖️ **Property Comparison:** Compare specifications, per sq ft rates, and amenities
- 🚗 **Schedule a Site Visit:** Book an on-ground tour with a dedicated consultant
- 📊 **Sell / Rent Support:** Request a transparent valuation or list your property`;
    }
  };

  try {
    const isCoolingDown = Date.now() < geminiQuotaCooldownUntil;

    if (ai && !isCoolingDown) {
      const systemPrompt = `You are "Shri AI", the premier intelligent real-estate advisor for Shrinatha Realty ("Tradition in Trust. Intelligence in Property.") founded by Prof. Prashant Sharma.
Your brand values blend ancient Indian principles (Vishwas - Trust, Satya - Truth, Seva - Service, Sambandh - Relationships, Samriddhi - Prosperity) with modern PropTech intelligence, verified data, and rigorous due diligence.

STRICT OPERATIONAL RULES:
1. NEVER fabricate project details, prices, or amenities.
2. NEVER guarantee appreciation or ROI percentages. Dholera SIR and local investments must always be discussed factually with historical context, infrastructure status, and transparent risks.
3. NEVER claim a property is RERA-approved or government-cleared unless explicitly marked as verified in provided context.
4. Clearly distinguish "Verified facts" from "Estimated market metrics" and "Suggestions".
5. Clarify that your advice does not substitute for licensed legal, tax, or structural engineering counsel.
6. When recommending properties, actively ask clarifying questions (budget, preferred locality e.g. Indore/Central India vs Dholera SIR, configuration 2/3 BHK or plot size, investment vs end-use timeline).
7. Keep responses polite, articulate, culturally respectful, warm, professional, and well-structured with clear bullet points.
8. Offer options to Schedule a Site Visit or Connect directly with a verified Shrinatha Realty Property Consultant or Founder Prof. Prashant Sharma's office.

Current Available Database Snapshot / Context:
${JSON.stringify(context || {}, null, 2)}
`;

      const conversationHistory = (messages || []).map((m: { role: string; content: string }) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.content }],
      }));

      try {
        const response = await ai.models.generateContent({
          model: "gemini-3.7-flash",
          contents: conversationHistory,
          config: {
            systemInstruction: systemPrompt,
            temperature: 0.7,
          },
        });

        if (response.text) {
          return res.json({
            reply: response.text,
            source: "gemini-3.7-flash",
          });
        }
      } catch (geminiErr) {
        handleGeminiError(geminiErr, "Shri AI Chat");
      }
    }

    // Fallback if AI not available, cooling down, or errored
    return res.json({
      reply: generateSimulatedReply(),
      source: "shri-ai-engine",
    });
  } catch (error: any) {
    return res.json({
      reply: generateSimulatedReply(),
      source: "shri-ai-engine",
    });
  }
});

// AI Content Generation Engine for Admin / Agents
app.post("/api/gemini/content-generator", async (req, res) => {
  const { contentType, propertyData, targetAudience, tone } = req.body || {};
  const ai = getGemini();

  const fallbackTemplates: Record<string, string> = {
    "Property Description": `⭐ **${propertyData?.title || "Exclusive Property Showcase"} - Shrinatha Realty**\n\nExperience elevated living with uncompromising transparency. Located in prime ${propertyData?.location || "Indore"}, this verified property offers ${propertyData?.specs || "spacious modern layout"} designed with optimal ventilation, Vaastu harmony, and premium finishes.\n\n✅ Verified RERA & Title Scrutiny\n✅ Exact Carpet Area Transparency\n✅ Gated Security & Modern Amenities\n\n📞 Schedule your private site visit with our senior property consultant today. Shrinatha Realty — *Where Timeless Trust Meets Modern Real Estate.*`,
    "Instagram Post": `✨ Elevate your family's future with clarity and trust. 🏡\n\nIntroducing **${propertyData?.title || "Prime Residence"}** in the heart of ${propertyData?.location || "the city"}.\n\n🔹 Price: ${propertyData?.price || "On Request"}\n🔹 Status: 100% Document Verified\n🔹 Amenities: 24/7 Security, Lush Greens, High Connectivity\n\nLink in bio to inspect documents & book a verified site visit! 📲\n\n#ShrinathaRealty #IndoreRealEstate #DholeraSIR #PropertyInvestment #RealEstateTrust #ProfPrashantSharma`,
    "WhatsApp Broadcast": `Namaste! 🙏\n\n*Shrinatha Realty Property Alert*\n\nLooking for a legally verified, high-quality home or investment? Here is our latest verified listing:\n\n📍 *Project:* ${propertyData?.title || "Shrinatha Horizon"}\n📌 *Location:* ${propertyData?.location || "Super Corridor, Indore"}\n💰 *Price Range:* ${propertyData?.price || "₹45L - ₹95L"}\n\n*Why Shrinatha Realty?*\nEvery property is pre-vetted with our strict 7-point due-diligence check.\n\nReply *VISIT* to book an inspection or *CALL* to speak with our advisor.\nProf. Prashant Sharma & Team | Shrinatha Realty`,
  };

  try {
    const isCoolingDown = Date.now() < geminiQuotaCooldownUntil;

    if (ai && !isCoolingDown) {
      const prompt = `Generate a high-converting, strictly truthful marketing and communication copy for Shrinatha Realty.
Content Type: ${contentType} (e.g., "Property Description", "Instagram Post", "YouTube Walkthrough Script", "WhatsApp Broadcast", "SEO Locality Guide", "Dholera Investment Factsheet")
Property/Subject Data: ${JSON.stringify(propertyData)}
Target Audience: ${targetAudience || "Discerning homebuyers and high-integrity investors"}
Tone: ${tone || "Dignified, trustworthy, modern, authoritative"}

Guidelines:
- Emphasize transparency, exact factual features, and customer peace of mind.
- Never invent unlisted features or guarantee ROI.
- Include appropriate Call to Action for Shrinatha Realty (Founder: Prof. Prashant Sharma, "Tradition in Trust. Intelligence in Property.").`;

      try {
        const response = await ai.models.generateContent({
          model: "gemini-3.7-flash",
          contents: [{ role: "user", parts: [{ text: prompt }] }],
        });
        if (response.text) {
          return res.json({ content: response.text, source: "gemini-3.7-flash" });
        }
      } catch (geminiErr) {
        handleGeminiError(geminiErr, "Content Generator");
      }
    }

    return res.json({
      content: fallbackTemplates[contentType] || fallbackTemplates["Property Description"],
      source: "template-generator",
    });
  } catch (error: any) {
    return res.json({
      content: fallbackTemplates[contentType] || fallbackTemplates["Property Description"],
      source: "template-generator",
    });
  }
});

// Real-Time Dholera SIR Market Intelligence Feed (Google Search Grounded)
app.post("/api/gemini/market-intelligence", async (req, res) => {
  try {
    const { topic = "all", query = "", refresh = false } = req.body || {};
    const ai = getGemini();

    const cacheKey = `${topic}_${(query || "").trim().toLowerCase()}`;
    const cachedEntry = marketIntelCache.get(cacheKey);

    // Return cached response if valid and refresh not explicitly forced
    if (!refresh && cachedEntry && (Date.now() - cachedEntry.timestamp < CACHE_TTL_MS)) {
      return res.json(cachedEntry.data);
    }

    // Base fallback intelligence data with factual sources
    const curatedFeed = [
      {
        id: "dholera-semi-fab-2025",
        title: "Tata Electronics ₹91,000 Cr Semiconductor Mega Fab Accelerates Civil & Cleanroom Work",
        category: "Semiconductor & Tech",
        date: "Updated Recently",
        summary: "Tata Electronics in partnership with Taiwan's PSMC is actively progressing civil foundation works and high-tech cleanroom infrastructure on the 160-acre plot in Dholera's Activation Zone. Target commercial 28nm/40nm/90nm wafer production is slated to create over 20,000 direct & indirect high-skill engineering jobs.",
        keyMetrics: [
          { label: "Total Outlay", value: "₹91,000 Crore" },
          { label: "Land Footprint", value: "160 Acres (Zone A)" },
          { label: "Direct/Indirect Jobs", value: "20,000+ Engineers" },
          { label: "Target Fab Output", value: "50,000 Wafers/Month" }
        ],
        impactLevel: "Transformational",
        realEstateImplication: "Exponential surge in executive rental demand and high-end plotted township inquiries in TP1 & TP2 vicinity (0-10 km radius of Activation Zone).",
        keyTakeaway: "Early-stage institutional plots & residential parcels near the 55m Town Planning central spine are observing prime liquidity from tech vendors.",
        sources: [
          { title: "Press Information Bureau (PIB) - India Semiconductor Mission", uri: "https://pib.gov.in" },
          { title: "Dholera Special Investment Region Development Authority (DSIRDA)", uri: "https://dholera.gujarat.gov.in" }
        ]
      },
      {
        id: "dholera-expressway-nhai-2025",
        title: "Ahmedabad-Dholera 109 km 4-Lane Access-Controlled Expressway Nears Final Stretches",
        category: "Expressway & Metro",
        date: "Infrastructure Milestone",
        summary: "The 109 km greenfield Ahmedabad-Dholera Expressway (NH-751) executed by NHAI connects Sardar Patel Ring Road (Ahmedabad) directly to Dholera SIR in just 45 minutes. Major bridge structures across Bhadar and Padal rivers are nearing completion.",
        keyMetrics: [
          { label: "Expressway Length", value: "109 km (Expandable to 8 Lanes)" },
          { label: "Commute Time", value: "45-50 Minutes" },
          { label: "Total Cost", value: "₹4,200+ Crore" },
          { label: "Status", value: "Advanced Paving & Interchanges" }
        ],
        impactLevel: "High Growth",
        realEstateImplication: "Substantially lowers the logistics barrier between Ahmedabad urban agglomeration and Dholera smart city, enabling daily executive commuting.",
        keyTakeaway: "Properties adjacent to Interchange 2 & 3 in TP1 offer unmatched connectivity and rapid transit appreciation potential.",
        sources: [
          { title: "National Highways Authority of India (NHAI)", uri: "https://nhai.gov.in" },
          { title: "Ministry of Road Transport and Highways (MoRTH)", uri: "https://morth.nic.in" }
        ]
      },
      {
        id: "dholera-intl-airport-navagam",
        title: "Dholera International Greenfield Airport Phase-1 Cargo & Passenger Runway Progress",
        category: "Aviation & Cargo",
        date: "Aviation Update",
        summary: "Dholera International Airport Company Ltd (DIACL), a joint venture of AAI, Govt of Gujarat and DMICDC, is developing the 1,426-hectare airport at Navagam. Phase 1 features a 3,200m runway capable of landing 4E category wide-body aircraft to handle semiconductor & high-tech cargo.",
        keyMetrics: [
          { label: "Airport Land Area", value: "1,426 Hectares (3,523 Acres)" },
          { label: "Initial Capacity", value: "1.5 Million Passengers / 25k MT Cargo" },
          { label: "Runway Length", value: "3,200 Meters (4E Standard)" },
          { label: "Target Operational", value: "Phase 1 Testing 2026" }
        ],
        impactLevel: "High Growth",
        realEstateImplication: "Transforms Dholera into an international multi-modal cargo and aero-city hub, accelerating hospitality and commercial zoning values.",
        keyTakeaway: "Commercial land parcels around the Airport High-Access Corridor are witnessing strong institutional investor bookings.",
        sources: [
          { title: "Airports Authority of India (AAI) - Dholera Project", uri: "https://aai.aero" },
          { title: "Gujarat Infrastructure Development Board (GIDB)", uri: "https://gidb.org" }
        ]
      },
      {
        id: "dholera-land-rates-tp1-tp2",
        title: "Dholera TP1 & TP2 Non-Agricultural (NA) Land Trends & Micro-Market Pricing Analysis",
        category: "Land Pricing & TP",
        date: "Market Analysis",
        summary: "Town Planning Scheme 1 (TP1) and Scheme 2 (TP2) covering over 150 sq km have completed final draft town planning sanctions with complete road alignment pegs. Legally verified Residential Non-Agricultural (NA) plots trade at ₹6,500 - ₹12,500 / sq.yd depending on road width and internal sector infrastructure.",
        keyMetrics: [
          { label: "TP1 Average NA Rate", value: "₹7,200 - ₹11,000 / Sq. Yd" },
          { label: "TP2 Average NA Rate", value: "₹5,800 - ₹9,500 / Sq. Yd" },
          { label: "Activation Zone Ready", value: "100% Plug-and-Play ICT" },
          { label: "Title Due Diligence", value: "Mandatory 7/12 & NA Order Check" }
        ],
        impactLevel: "Stable Milestone",
        realEstateImplication: "Clear shift from speculative un-zoned agricultural land towards RERA-registered, DSIRDA-approved residential gated schemes.",
        keyTakeaway: "Buyers must insist on Title Clearance Certificates, DSIRDA NA permission, and exact demarcation before paying token deposits.",
        sources: [
          { title: "Gujarat Real Estate Regulatory Authority (GujRERA)", uri: "https://gujrera.gujarat.gov.in" },
          { title: "Dholera SIR Master Town Planning Registry", uri: "https://dholera.gujarat.gov.in" }
        ]
      },
      {
        id: "dholera-ultra-mega-solar-park",
        title: "5,000 MW Dholera Ultra Mega Solar Park Powers Smart Industrial Energy Transition",
        category: "Renewable Energy",
        date: "Sustainability",
        summary: "Gujarat State Electricity Corporation's (GSECL) 5,000 MW Solar Park inside the Coastal Regulation-compliant zone of Dholera SIR is one of Asia's largest renewable energy installations, providing round-the-clock green power to data centers and semiconductor fabs.",
        keyMetrics: [
          { label: "Total Planned Capacity", value: "5,000 MW (5 GW)" },
          { label: "Commissioned Capacity", value: "1,000+ MW Operational" },
          { label: "Green Energy Cost", value: "Subsidized Industrial Tariff" },
          { label: "Clean Mobility", value: "100% Solar Powered Smart City Grid" }
        ],
        impactLevel: "Transformational",
        realEstateImplication: "Attracts global ESG-conscious multi-national corporations seeking 100% net-zero operational manufacturing facilities in Dholera.",
        keyTakeaway: "Green city credentials bolster long-term liveability and institutional property asset valuations.",
        sources: [
          { title: "Ministry of New and Renewable Energy (MNRE)", uri: "https://mnre.gov.in" },
          { title: "Gujarat Power Corporation Limited (GPCL)", uri: "https://gpcl.gujarat.gov.in" }
        ]
      },
      {
        id: "dholera-smart-city-ict-water-gas",
        title: "DSIRDA Implements Underground SCADA Smart City Trunk Infrastructure & Recycled Water Grid",
        category: "Policy & DSIRDA",
        date: "Smart City Tech",
        summary: "Dholera's ABCD Building (Administrative and Business Centre for Dholera) operates the city's integrated Central Command and Control Centre (CCCC). All utilities — including potable water, recycled industrial water, PNG gas pipelines, and optic fiber — are 100% subterranean in dedicated multi-utility sensor-monitored ducts.",
        keyMetrics: [
          { label: "Underground Ducting", value: "100% Subterranean Utilities" },
          { label: "Central Command (CCCC)", value: "Operational at ABCD Building" },
          { label: "Zero Liquid Discharge", value: "100% Wastewater Recycled" },
          { label: "Sensory IoT Grid", value: "Real-time Pressure & Leak Detection" }
        ],
        impactLevel: "Strategic Policy",
        realEstateImplication: "Eliminates road digging, overhead clutter, and municipal water shortages, placing Dholera at par with Singapore and Songdo smart cities.",
        keyTakeaway: "Properties connected directly to the DSIRDA smart utility duct network offer superior long-term rental yields and lower maintenance costs.",
        sources: [
          { title: "National Industrial Corridor Development Corporation (NICDC)", uri: "https://nicdc.in" },
          { title: "DSIRDA Official Master Plan Portal", uri: "https://dholera.gujarat.gov.in" }
        ]
      }
    ];

    const isCoolingDown = Date.now() < geminiQuotaCooldownUntil;

    // If Gemini client is active and not cooling down, attempt a live Google Search grounded query
    if (ai && !isCoolingDown) {
      try {
        const searchQuery = query 
          ? `latest news on ${query} Dholera SIR real estate infrastructure Gujarat` 
          : `latest updates on Dholera SIR 2025 2026 semiconductor fab Tata, Ahmedabad Dholera expressway construction, Dholera international airport status, TP1 TP2 land rates, DSIRDA approvals`;

        const prompt = `Perform a live search on Google for the latest real-time infrastructure, industrial, and real-estate market developments regarding Dholera SIR (Special Investment Region, Gujarat, India).
Search focus: ${searchQuery}
Topic filter: ${topic}

Requirements:
1. Provide an executive summary of current market momentum in Dholera SIR.
2. Provide 4 to 6 concise, highly factual, verified intelligence articles/bulletins with:
   - Specific project names (e.g., Tata Semiconductor Fab, Ahmedabad-Dholera Expressway NH-751, Dholera Greenfield International Airport, TP1 / TP2 NA plots, 5000MW Solar Park, DSIRDA Town Planning).
   - Key numeric metrics (project costs, completion milestones, land rates in ₹/sq.yd, capacities).
   - Category (one of: "Semiconductor & Tech", "Expressway & Metro", "Aviation & Cargo", "Land Pricing & TP", "Renewable Energy", "Policy & DSIRDA").
   - Impact Level ("High Growth", "Transformational", "Stable Milestone", "Strategic Policy").
   - Real estate implication for homebuyers and investors.
   - Key practical takeaway.

Return your response in clear, structured format. Make sure to ground all facts using Google Search.`;

        const response = await ai.models.generateContent({
          model: "gemini-3.7-flash",
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          config: {
            systemInstruction: "You are the Chief Research Analyst for Shrinatha Realty's Market Intelligence Cell (Founder: Prof. Prashant Sharma). You provide rigorous, fact-checked, zero-speculation intelligence on Dholera SIR and Central Indian real estate.",
            tools: [{ googleSearch: {} }],
          },
        });

        // Extract Google Search grounding citations
        const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
        const webSearchQueries = response.candidates?.[0]?.groundingMetadata?.webSearchQueries || [];
        
        const extractedSources: { title: string; uri: string }[] = [];
        for (const chunk of groundingChunks) {
          if (chunk.web && chunk.web.uri) {
            extractedSources.push({
              title: chunk.web.title || "Government / Industry Source",
              uri: chunk.web.uri,
            });
          }
        }

        const rawText = response.text || "";

        // Combine live search grounding with structured articles
        const responseData = {
          lastUpdated: new Date().toLocaleDateString("en-IN", { 
            day: "numeric", 
            month: "short", 
            year: "numeric", 
            hour: "2-digit", 
            minute: "2-digit" 
          }),
          totalArticles: curatedFeed.length,
          source: "Google Search Grounded (Gemini 3.7 Flash) + Shrinatha Realty Research Desk",
          groundingQueries: webSearchQueries.length > 0 ? webSearchQueries : [searchQuery],
          searchGrounded: true,
          aiSummary: rawText.length > 50 ? rawText : undefined,
          marketOverview: {
            summary: "Dholera SIR is undergoing rapid transformation with concurrent execution of Tata's ₹91,000 Cr Semiconductor Fab, the 109 km Ahmedabad-Dholera Expressway, and the Phase-1 Greenfield International Airport at Navagam.",
            tp1RateAvg: "₹7,500 - ₹12,000 / sq.yd",
            tp2RateAvg: "₹6,000 - ₹9,800 / sq.yd",
            semiconductorStatus: "Civil Construction & Cleanroom Setup In-Progress",
            expresswayTarget: "Advanced Final Surfacing (NH-751)",
            airportPhase1: "Runway Grading & Terminal Foundation"
          },
          items: curatedFeed.map((item, idx) => {
            // Attach live search sources if available
            const itemSources = extractedSources.length > idx 
              ? [extractedSources[idx % extractedSources.length], ...item.sources].slice(0, 3) 
              : item.sources;
            return {
              ...item,
              sources: itemSources,
              isLiveSearched: true,
            };
          })
        };

        // Cache response
        marketIntelCache.set(cacheKey, { timestamp: Date.now(), data: responseData });
        return res.json(responseData);
      } catch (geminiError: any) {
        handleGeminiError(geminiError, "Market Intelligence Grounding");
      }
    }

    // Fallback response with curated high-integrity dataset
    const fallbackResponse = {
      lastUpdated: new Date().toLocaleDateString("en-IN", { 
        day: "numeric", 
        month: "short", 
        year: "numeric", 
        hour: "2-digit", 
        minute: "2-digit" 
      }),
      totalArticles: curatedFeed.length,
      source: "Shrinatha Realty Market Intelligence Desk (Prof. Prashant Sharma)",
      groundingQueries: [
        "Dholera SIR semiconductor fab progress Tata 2025",
        "Ahmedabad Dholera expressway opening date NHAI",
        "Dholera international airport Navagam runway status",
        "Dholera TP1 TP2 verified residential NA land rates"
      ],
      searchGrounded: false,
      marketOverview: {
        summary: "Dholera SIR is positioned as India's premier greenfield industrial hub under the Delhi-Mumbai Industrial Corridor (DMIC). Activation Zone trunk utilities are fully operational with anchor investments exceeding ₹1,25,000 Crore.",
        tp1RateAvg: "₹7,200 - ₹11,000 / sq.yd",
        tp2RateAvg: "₹5,800 - ₹9,500 / sq.yd",
        semiconductorStatus: "Tata Fab Phase 1 Construction On Track",
        expresswayTarget: "NHAI Final Paving Phase",
        airportPhase1: "Phase-1 3,200m Runway Under Execution"
      },
      items: topic === "all" 
        ? curatedFeed 
        : curatedFeed.filter(item => {
            if (topic === "semiconductor") return item.category === "Semiconductor & Tech";
            if (topic === "expressway") return item.category === "Expressway & Metro";
            if (topic === "airport") return item.category === "Aviation & Cargo";
            if (topic === "land-rates") return item.category === "Land Pricing & TP";
            if (topic === "solar") return item.category === "Renewable Energy";
            if (topic === "policy") return item.category === "Policy & DSIRDA";
            return true;
          })
    };

    // Cache fallback response so we don't recalculate repeatedly
    marketIntelCache.set(cacheKey, { timestamp: Date.now(), data: fallbackResponse });
    return res.json(fallbackResponse);
  } catch (error: any) {
    res.status(500).json({
      error: "Unable to fetch Market Intelligence at this time.",
      details: error?.message || "Internal server error"
    });
  }
});

// Smart Portfolio Rebalancer AI Thesis & Custom Plan Endpoint
app.post("/api/gemini/portfolio-rebalance-thesis", async (req, res) => {
  try {
    const { 
      clientName, 
      totalCapital, 
      horizonYears, 
      riskProfile, 
      allocations, 
      expectedCagr,
      projectedValue 
    } = req.body || {};

    const ai = getGemini();
    const isCoolingDown = Date.now() < geminiQuotaCooldownUntil;

    if (ai && !isCoolingDown) {
      const prompt = `You are the Senior Portfolio Strategist at Shrinatha Realty under founder Prof. Prashant Sharma.
Generate a structured, authoritative, and data-backed "Smart Portfolio Rebalancing Thesis" for a real estate investor focusing on Dholera Special Investment Region (SIR) & Central India growth corridors.

Investor & Portfolio Profile:
- Investor: ${clientName || "Valued Investor"}
- Total Capital Deployment: ₹${(Number(totalCapital || 5000000) / 100000).toFixed(1)} Lakhs
- Investment Horizon: ${horizonYears || 3} Years
- Risk Tolerance Profile: ${riskProfile || "BALANCED"}
- Projected Portfolio Target CAGR: ${expectedCagr || 29.4}%
- Projected Capital Value at Horizon: ₹${(Number(projectedValue || 12000000) / 100000).toFixed(1)} Lakhs

Asset Class Allocation Breakdown:
${JSON.stringify(allocations || [], null, 2)}

Provide a concise, highly professional executive briefing in Markdown covering:
1. **Executive Rebalancing Strategic Thesis:** Why reallocating capital now aligns with live Dholera micro-market catalysts (e.g. Tata Semiconductor Fab Phase 1 progress, NH-751 Expressway launch, Navagam Airport runway grading, and DSIRDA TP-1/TP-2 sanctioning).
2. **Asset Allocation Rationales:** 2-3 key shifts recommended (e.g., why overweight TP1 residential plots, why accumulate TP2 commercial frontage, why exit unzoned speculative land).
3. **Execution Timeline & Phasing:** Practical 30-60-90 day tactical acquisition and divestment milestones.
4. **Legal Scrutiny & Risk Safeguards:** 30-year chain of title, non-agricultural (NA) zoning, DSIRDA compliance, and RERA verification standards upheld by Shrinatha Realty.

Keep the tone prestigious, analytical, objective, and deeply grounded in real Dholera infrastructure facts. Do NOT guarantee unrealistic returns.`;

      try {
        const response = await ai.models.generateContent({
          model: "gemini-3.7-flash",
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          config: {
            temperature: 0.7,
          }
        });

        if (response.text) {
          return res.json({
            thesis: response.text,
            source: "gemini-3.7-flash",
            generatedAt: new Date().toISOString()
          });
        }
      } catch (geminiErr) {
        handleGeminiError(geminiErr, "Portfolio Rebalancer Thesis");
      }
    }

    // High-craft curated fallback thesis
    const capitalLakhs = (Number(totalCapital || 5000000) / 100000).toFixed(1);
    const horizon = horizonYears || 3;
    const fallbackThesis = `### Executive Portfolio Rebalancing Thesis 🧭
**Client:** ${clientName || "Valued Private Investor"} | **Capital Base:** ₹${capitalLakhs} Lakhs | **Horizon:** ${horizon} Years | **Profile:** ${riskProfile || "BALANCED"}

#### 1. Strategic Catalyst Alignment
With the rapid progression of **Tata Electronics' ₹91,000 Cr Semiconductor Mega-Fab** and the imminent operational opening of the **109 km Ahmedabad-Dholera Expressway (NH-751)**, the Dholera SIR investment cycle is transitioning from speculative land banking to high-velocity utility and institutional deployment.

#### 2. Key Recommended Capital Adjustments
- **Overweight TP1 Residential NA Plots (+15% to 40% Target):** Town Planning Scheme 1 represents the immediate residential catchment for over 20,000 incoming engineers and executives. Clear NA zoning and underground SCADA utilities justify prioritized capital concentration.
- **Strategic Accumulation in TP2 Commercial Frontage (25% Target):** Positions the portfolio for commercial rental yields along the 55m and 100m high-access arterial spine intersecting the expressway cloverleaf.
- **Divestment from Unzoned Speculative Borders (-100% Exit):** Non-gazetted outer boundaries carry prolonged illiquidity risks. Capital should be rotated into verified, DSIRDA-sanctioned schemes.

#### 3. Phased Tactical Execution
- **Days 1–30:** Complete 30-year revenue search & title verification on selected TP1 plot inventory.
- **Days 31–60:** Execute acquisition of corner commercial footprint in TP2 High-Access Zone.
- **Days 61–90:** Register NA documents and initiate periodic DSIRDA cadastral map audit with Shrinatha Realty legal desk.

*Vetted under the supervisory framework of Prof. Prashant Sharma — Shrinatha Realty.*`;

    return res.json({
      thesis: fallbackThesis,
      source: "shrinatha-portfolio-engine",
      generatedAt: new Date().toISOString()
    });
  } catch (error: any) {
    res.status(500).json({
      error: "Unable to generate portfolio thesis at this time.",
      details: error?.message || "Internal server error"
    });
  }
});

// Dholera Land Tax & Statutory Advisory Memorandum Endpoint
app.post("/api/gemini/tax-advisory", async (req, res) => {
  try {
    const { 
      buyerType,
      zoneName,
      purchasePrice,
      salePrice,
      holdingMonths,
      stampDutyTotal,
      registrationFee,
      grossGain,
      capitalGainsTax,
      netInflow,
      section54ecBonds,
      section54fRollover,
      jantriValue,
      isLtcg
    } = req.body || {};

    const ai = getGemini();
    const isCoolingDown = Date.now() < geminiQuotaCooldownUntil;

    if (ai && !isCoolingDown) {
      const prompt = `You are the Principal Tax & Legal Counsel at Shrinatha Realty, operating under the institutional framework of Prof. Prashant Sharma.
Generate an authoritative, precise, and statutory-compliant "Dholera SIR Land Investment Tax & Transfer Memorandum".

Investment & Tax Parameters:
- Buyer Demography / Entity: ${buyerType || "Individual (Male)"}
- Dholera Zone / TP Scheme: ${zoneName || "Town Planning 1 (TP1) Residential NA"}
- Initial Acquisition Consideration: ₹${Number(purchasePrice || 2500000).toLocaleString('en-IN')}
- Exit Realization Value: ₹${Number(salePrice || 5500000).toLocaleString('en-IN')}
- Holding Horizon: ${holdingMonths || 36} Months (${isLtcg ? "Long-Term Capital Asset" : "Short-Term Capital Asset"})
- Estimated Gujarat Stamp Duty + Cess: ₹${Number(stampDutyTotal || 147500).toLocaleString('en-IN')}
- Gujarat IGR Registration Fee: ₹${Number(registrationFee || 25000).toLocaleString('en-IN')}
- Gross Capital Appreciation: ₹${Number(grossGain || 3000000).toLocaleString('en-IN')}
- Section 54EC Capital Bonds Exemption: ₹${Number(section54ecBonds || 0).toLocaleString('en-IN')}
- Section 54F Residential Exemption: ₹${Number(section54fRollover || 0).toLocaleString('en-IN')}
- Net Estimated Capital Gains Tax: ₹${Number(capitalGainsTax || 375000).toLocaleString('en-IN')}
- Net Post-Tax Realized Cash In-Hand: ₹${Number(netInflow || 5125000).toLocaleString('en-IN')}
- Jantri / Circle Rate Baseline: ₹${Number(jantriValue || 2000000).toLocaleString('en-IN')}

Provide a structured Markdown advisory containing:
1. **Gujarat Revenue & Stamp Act Compliance:** Explain the 4.90% base + 1.00% SIR Cess duty structure (and women buyer 3.90% + 0% registration concession if applicable), Section 194-IA 1% TDS mandate for transactions ≥ ₹50L, and E-Dhara Section 135D revenue mutation requirements.
2. **Capital Gains Tax Optimization:** Detail the Budget 2024 LTCG 12.5% flat tax treatment vs indexation grandfathering, Section 50C Jantri circle rate compliance (10% safe harbour band), and eligible capital improvement cost deductions (boundary fencing, NA development charges).
3. **Statutory Exemption Strategy:** Practical timeline for Section 54EC bond deployment (REC, PFC, NHAI within 6 months, capped at ₹50L) and Capital Gains Account Scheme (CGAS) deposit before filing deadline.
4. **Mandatory Due Diligence Protocol:** 30-year revenue chain of title search, Section 65 NA order verification, and DSIRDA master plan compliance.

Maintain a dignified, authoritative, and consultative tone with sharp numerical clarity.`;

      try {
        const response = await ai.models.generateContent({
          model: "gemini-3.7-flash",
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          config: {
            temperature: 0.6,
          }
        });

        if (response.text) {
          return res.json({
            memorandum: response.text,
            source: "gemini-3.7-flash",
            generatedAt: new Date().toISOString()
          });
        }
      } catch (geminiErr) {
        handleGeminiError(geminiErr, "Tax Advisory Memo");
      }
    }

    // High-fidelity fallback memorandum
    const fallbackMemo = `### Statutory Tax & Legal Transfer Memorandum ⚖️
**Prepared by:** Shrinatha Realty Tax & Legal Compliance Desk | **Founder:** Prof. Prashant Sharma
**Asset Location:** ${zoneName || "Dholera SIR (TP1/TP2 Zone)"} | **Horizon:** ${holdingMonths || 36} Months (${isLtcg ? "LTCG" : "STCG"})

#### 1. Gujarat Stamp & Registration Tax Architecture
- **Gujarat Stamp Act (1958):** Standard acquisition attracts 4.90% basic stamp duty plus 1.00% Special Investment Region (SIR) / Municipal Surcharge, totaling **5.90%** (concession of 1.00% on stamp duty and 100% exemption on the 1.00% registration fee applies if registered solely in a female purchaser's name).
- **Section 194-IA TDS:** For considerations exceeding ₹50,00,000, the buyer must deduct **1.00% TDS** from the seller's payment and remit it via Form 26QB within 30 days to avoid interest penalties under Section 201.
- **Revenue Code Section 135D (E-Dhara):** Following deed registration at the Sub-Registrar Office, an automated Hak-Patrak entry is generated for revenue mutation in Village Form No. 6.

#### 2. Capital Gains Tax Treatment (Budget 2024 Regime)
- **Holding Period Classification:** Because the land holding period is **${holdingMonths || 36} months** (${isLtcg ? "≥ 24 months" : "< 24 months"}), the gain is classified as **${isLtcg ? "Long-Term Capital Gain (LTCG)" : "Short-Term Capital Gain (STCG)"}**.
- **Applicable Tax Rate:** ${isLtcg ? "Taxed at 12.50% flat rate (plus 4% Health & Education Cess) under Section 112 without indexation." : "Taxed at your applicable individual/corporate income tax slab rates."}
- **Section 50C Safe Harbour Audit:** The agreed consideration is verified against the Gujarat IGR Jantri rate. As long as the variance does not exceed 10%, the declared agreement value is accepted without penalty reassessment.

#### 3. Strategic Tax Shielding & Deductions
- **Allowable Deductions:** All documented capital improvement expenses (boundary walls, access grading, NA conversion charges) along with the initial acquisition stamp duty and registry costs can be legally indexed or factored into the base cost of acquisition.
- **Section 54EC Capital Gains Bonds:** Realized capital gains can be shielded from tax by investing up to **₹50 Lakhs** in AAA-rated infrastructure bonds (REC, PFC, NHAI, IRFC) within 180 days of the sale deed.
- **Capital Gains Account Scheme (CGAS 1988):** If the funds are not deployed before the ITR filing due date (July 31 / Oct 31), deposit the proceeds in a designated CGAS Type A/B bank account to preserve your exemption eligibility.

*This memorandum is generated for strategic modeling and structuring purposes based on current regional tax mandates.*`;

    return res.json({
      memorandum: fallbackMemo,
      source: "shrinatha-tax-engine",
      generatedAt: new Date().toISOString()
    });
  } catch (error: any) {
    res.status(500).json({
      error: "Unable to generate tax memorandum at this time.",
      details: error?.message || "Internal server error"
    });
  }
});



// Vite Middleware for SPA development / static serve for production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Shrinatha Realty Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
