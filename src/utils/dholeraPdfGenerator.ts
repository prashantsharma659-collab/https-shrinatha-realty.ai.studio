import jsPDF from 'jspdf';
import { DholeraProject } from '../types';

export interface ReportOptions {
  investorName?: string;
  investorType?: 'HNI / Private Wealth' | 'NRI Investor' | 'Institutional / Corporate' | 'Retail Plot Buyer' | 'General Investor';
  targetBudget?: string;
  preferredZone?: string;
  selectedProjects?: DholeraProject[];
  includeFinancialModel?: boolean;
}

export const generateDholeraInvestmentReport = (options: ReportOptions = {}): jsPDF => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentWidth = pageWidth - (margin * 2);

  const investorName = options.investorName || 'Valued Investor';
  const investorType = options.investorType || 'HNI / Private Wealth';
  const reportDate = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });
  const refCode = `SR-DSI-${Math.floor(100000 + Math.random() * 900000)}`;

  // Color Palette
  const colorPrimary = [140, 74, 0];      // #8C4A00 Warm Rich Amber / Brown
  const colorDark = [31, 24, 14];          // #1F180E Deep Charcoal / Black
  const colorMuted = [94, 83, 67];         // #5E5343 Slate Earth Muted
  const colorLightBg = [250, 246, 236];    // #FAF6EC Vintage Cream
  const colorBorder = [229, 218, 193];     // #E5DAC1 Warm Sand Border
  const colorGoldAccent = [184, 134, 11];  // #B8860B Heritage Gold
  const colorEmerald = [22, 101, 52];      // #166534 Verified Green

  let currentPage = 1;

  // Header & Footer helper
  const addPageDecorations = (pageNum: number, totalPagesText: string = '4') => {
    // Top Brand Bar
    doc.setFillColor(colorPrimary[0], colorPrimary[1], colorPrimary[2]);
    doc.rect(margin, 8, contentWidth, 1.2, 'F');

    // Header Text
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(colorPrimary[0], colorPrimary[1], colorPrimary[2]);
    doc.text('SHRINATHA REALTY', margin, 13);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(colorMuted[0], colorMuted[1], colorMuted[2]);
    doc.text('RESEARCH & STRATEGIC ADVISORY DESK • DHOLERA SIR DOSSIER', margin + 33, 13);
    doc.text(`REF: ${refCode}`, pageWidth - margin - 22, 13);

    // Bottom Footer
    doc.setDrawColor(colorBorder[0], colorBorder[1], colorBorder[2]);
    doc.setLineWidth(0.3);
    doc.line(margin, pageHeight - 12, pageWidth - margin, pageHeight - 12);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor(colorMuted[0], colorMuted[1], colorMuted[2]);
    doc.text('Confidential & Vetted. Data referenced from DSIRDA, GUJRERA, NHAI & Gujarat Revenue Dept.', margin, pageHeight - 8);
    doc.text(`Page ${pageNum} of ${totalPagesText}`, pageWidth - margin - 15, pageHeight - 8);
  };

  // ==========================================
  // PAGE 1: COVER & EXECUTIVE MACRO CATALYSTS
  // ==========================================
  addPageDecorations(1, '4');

  // Title Box
  doc.setFillColor(colorLightBg[0], colorLightBg[1], colorLightBg[2]);
  doc.setDrawColor(colorBorder[0], colorBorder[1], colorBorder[2]);
  doc.roundedRect(margin, 17, contentWidth, 38, 3, 3, 'FD');

  doc.setFont('times', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(colorDark[0], colorDark[1], colorDark[2]);
  doc.text('DHOLERA SPECIAL INVESTMENT REGION (SIR)', margin + 6, 26);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(colorPrimary[0], colorPrimary[1], colorPrimary[2]);
  doc.text('Strategic Investment Roadmap, Infrastructure Progress & Due-Diligence Report', margin + 6, 32);

  // Metadata ribbon inside banner
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(colorMuted[0], colorMuted[1], colorMuted[2]);
  doc.text(`Prepared For: `, margin + 6, 40);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(colorDark[0], colorDark[1], colorDark[2]);
  doc.text(`${investorName} (${investorType})`, margin + 25, 40);

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(colorMuted[0], colorMuted[1], colorMuted[2]);
  doc.text(`Date of Issue: `, margin + 6, 46);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(colorDark[0], colorDark[1], colorDark[2]);
  doc.text(`${reportDate}`, margin + 25, 46);

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(colorMuted[0], colorMuted[1], colorMuted[2]);
  doc.text(`Principal Lead: `, margin + 85, 40);
  doc.setFont('helvetica', 'bold');
  doc.text(`Prof. Prashant Sharma (Founder)`, margin + 104, 40);

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(colorMuted[0], colorMuted[1], colorMuted[2]);
  doc.text(`Compliance Rating: `, margin + 85, 46);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(colorEmerald[0], colorEmerald[1], colorEmerald[2]);
  doc.text(`100% Collector NA & DSIRDA Vetted`, margin + 110, 46);

  // SECTION: Executive Vision & Macro Overview
  let y = 61;
  doc.setFont('times', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(colorPrimary[0], colorPrimary[1], colorPrimary[2]);
  doc.text('1. EXECUTIVE SUMMARY & MACRO OVERVIEW', margin, y);
  y += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(colorDark[0], colorDark[1], colorDark[2]);
  const execText = 
    'Dholera Special Investment Region (SIR) spans 920 sq. km in Gujarat, master-planned as India’s first platinum-rated greenfield smart industrial city on the Delhi-Mumbai Industrial Corridor (DMIC). Built with plug-and-play underground SCADA utilities, 250m central spine expressway connectivity, and dedicated high-tech industrial zoning, Dholera represents a multi-decade compounding capital asset.';
  const splitExec = doc.splitTextToSize(execText, contentWidth);
  doc.text(splitExec, margin, y);
  y += (splitExec.length * 3.8) + 4;

  // 4 Macro Pillars Grid
  const colW = (contentWidth - 6) / 2;
  const boxH = 26;

  // Pillar 1: Semiconductor Anchor
  doc.setFillColor(colorLightBg[0], colorLightBg[1], colorLightBg[2]);
  doc.setDrawColor(colorBorder[0], colorBorder[1], colorBorder[2]);
  doc.roundedRect(margin, y, colW, boxH, 2, 2, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(colorPrimary[0], colorPrimary[1], colorPrimary[2]);
  doc.text('Tata Electronics Semiconductor Fab', margin + 3, y + 5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(colorMuted[0], colorMuted[1], colorMuted[2]);
  const p1 = '₹91,000 Crore investment in partnership with PSMC Taiwan across 160 acres in Zone A. Commercial wafer production targeted for 2026-27.';
  doc.text(doc.splitTextToSize(p1, colW - 6), margin + 3, y + 10);

  // Pillar 2: Navagam Airport
  doc.roundedRect(margin + colW + 6, y, colW, boxH, 2, 2, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(colorPrimary[0], colorPrimary[1], colorPrimary[2]);
  doc.text('Navagam International Airport (DIACL)', margin + colW + 9, y + 5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(colorMuted[0], colorMuted[1], colorMuted[2]);
  const p2 = 'Phase 1 greenfield 3,200m Code 4E cargo & passenger runway with 48 MPPA capacity, serving Dholera SIR & Ahmedabad South.';
  doc.text(doc.splitTextToSize(p2, colW - 6), margin + colW + 9, y + 10);
  y += boxH + 4;

  // Pillar 3: NH-751 Expressway
  doc.roundedRect(margin, y, colW, boxH, 2, 2, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(colorPrimary[0], colorPrimary[1], colorPrimary[2]);
  doc.text('Ahmedabad-Dholera Expressway (NH-751)', margin + 3, y + 5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(colorMuted[0], colorMuted[1], colorMuted[2]);
  const p3 = '109 km 4-lane access-controlled highway with 120 km/h design speed. Reduces Ahmedabad city transit time to just 45 minutes.';
  doc.text(doc.splitTextToSize(p3, colW - 6), margin + 3, y + 10);

  // Pillar 4: Activation Zone
  doc.roundedRect(margin + colW + 6, y, colW, boxH, 2, 2, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(colorPrimary[0], colorPrimary[1], colorPrimary[2]);
  doc.text('22.5 sq. km Activation Zone (Trunk Utility)', margin + colW + 9, y + 5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(colorMuted[0], colorMuted[1], colorMuted[2]);
  const p4 = 'Fully operational ABCD administrative center, 100 MLD SCADA water treatment plant, subterranean ICT ducts & 5,000 MW Solar Park grid.';
  doc.text(doc.splitTextToSize(p4, colW - 6), margin + colW + 9, y + 10);
  y += boxH + 8;

  // SECTION: Infrastructure Milestones & Delivery Horizon
  doc.setFont('times', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(colorPrimary[0], colorPrimary[1], colorPrimary[2]);
  doc.text('2. STRATEGIC INFRASTRUCTURE TIMELINE & DELIVERABLES', margin, y);
  y += 5;

  // Timeline Table
  const headers = ['Catalyst Project', 'Executing Agency', 'Target Horizon', 'Readiness Status'];
  const colWidths = [48, 42, 38, 44];
  
  // Table Header
  doc.setFillColor(colorPrimary[0], colorPrimary[1], colorPrimary[2]);
  doc.rect(margin, y, contentWidth, 6, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(255, 255, 255);
  let curX = margin + 2;
  headers.forEach((h, i) => {
    doc.text(h, curX, y + 4.2);
    curX += colWidths[i];
  });
  y += 6;

  const timelineRows = [
    ['NH-751 Expressway (4-Lane Access)', 'NHAI / MoRTH', '2025 - 2026', 'Final Bituminous Paving (88%+)'],
    ['Navagam International Airport Ph-1', 'DIACL / AAI', '2026 (Operational)', 'Runway & ATC Tower in Progress'],
    ['Tata Semiconductor Fab (₹91k Cr)', 'Tata Electronics / PSMC', '2026 - 2027 (Trial)', 'Piling & Vibration Slab Pours'],
    ['ABCD Administrative Building', 'DSIRDA / DICDL', 'Operational', 'Live Smart City Operations Center'],
    ['100 MLD Potable Water SCADA Network', 'GWSSB / DSIRDA', 'Operational', 'Underground Reservoir Connected'],
    ['Semi-High-Speed Metro Corridor', 'Gujarat Metro Rail (GMRC)', '2027 - 2028', 'DPR & Alignment Finalized'],
    ['5,000 MW Ultra Mega Solar Park', 'GPCL / GSECL', 'Phased (2025-2028)', '1,000 MW Synchronized to Grid']
  ];

  timelineRows.forEach((row, rIdx) => {
    doc.setFillColor(rIdx % 2 === 0 ? colorLightBg[0] : 255, rIdx % 2 === 0 ? colorLightBg[1] : 255, rIdx % 2 === 0 ? colorLightBg[2] : 255);
    doc.rect(margin, y, contentWidth, 5.5, 'F');
    doc.setDrawColor(colorBorder[0], colorBorder[1], colorBorder[2]);
    doc.line(margin, y + 5.5, margin + contentWidth, y + 5.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(colorDark[0], colorDark[1], colorDark[2]);

    let rowX = margin + 2;
    // Project Name (bold)
    doc.setFont('helvetica', 'bold');
    doc.text(row[0], rowX, y + 3.8);
    rowX += colWidths[0];

    // Agency
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(colorMuted[0], colorMuted[1], colorMuted[2]);
    doc.text(row[1], rowX, y + 3.8);
    rowX += colWidths[1];

    // Horizon
    doc.text(row[2], rowX, y + 3.8);
    rowX += colWidths[2];

    // Status
    doc.setTextColor(colorEmerald[0], colorEmerald[1], colorEmerald[2]);
    doc.setFont('helvetica', 'bold');
    doc.text(row[3], rowX, y + 3.8);

    y += 5.5;
  });

  // ==========================================
  // PAGE 2: TOWN PLANNING (TP) ZONING & LAND USE
  // ==========================================
  doc.addPage();
  currentPage = 2;
  addPageDecorations(2, '4');

  y = 20;
  doc.setFont('times', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(colorPrimary[0], colorPrimary[1], colorPrimary[2]);
  doc.text('3. DHOLERA TOWN PLANNING (TP) SCHEMES & PRICE SPECTRUM', margin, y);
  y += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(colorDark[0], colorDark[1], colorDark[2]);
  const tpIntro = 
    'The Dholera master plan is executed through 6 distinct Town Planning (TP) Schemes. TP1 and TP2 are designated as the immediate Priority Development Area (PDA) with finalized final town planning gazettes, road pegging, and Collector Section 65 NA approvals.';
  const splitTp = doc.splitTextToSize(tpIntro, contentWidth);
  doc.text(splitTp, margin, y);
  y += (splitTp.length * 3.8) + 4;

  const tpSchemes = [
    {
      title: 'Town Planning 1 (TP1) — Residential & High-Density Mixed',
      area: 'Area: ~51 sq. km | Distance to Expressway: 0 - 3 km',
      pricing: 'Current Benchmark: ₹7,500 – ₹12,500 per sq. yard (Collector NA)',
      desc: 'Prime residential heartland of Dholera SIR. Features high-density residential sectors, community green belts, neighborhood educational zones, and direct ingress to the 250m central spine road. Highest liquidity and retail investor participation.'
    },
    {
      title: 'Town Planning 2 (TP2) — Expressway Corridor & Knowledge Zone',
      area: 'Area: ~102 sq. km | Distance to Expressway: Direct Frontage / 1-4 km',
      pricing: 'Current Benchmark: ₹6,000 – ₹10,500 per sq. yard (Collector NA)',
      desc: 'Encompasses high-access commercial corridors, university knowledge clusters, institutional zones, and corporate research hubs flanking the NH-751 expressway. Excellent long-term appreciation potential.'
    },
    {
      title: 'Town Planning 3 & 4 (TP3/TP4) — Industrial & Multimodal Logistics',
      area: 'Area: ~150+ sq. km | Distance to Airport: 8 - 15 km',
      pricing: 'Current Benchmark: ₹4,500 – ₹8,000 per sq. yard (Industrial / Commercial)',
      desc: 'Heavy industrial, electronics manufacturing, aerospace support, and logistics warehousing. Dedicated freight corridors and direct rail siding connectivity to Western DFC.'
    },
    {
      title: 'Town Planning 5 & 6 (TP5/TP6) — Solar City, Tourism & Defense',
      area: 'Area: ~200+ sq. km | Coastal & Solar Zone',
      pricing: 'Current Benchmark: Institutional allocations via DSIRDA auctions',
      desc: '5,000 MW Ultra Mega Solar Park, green hydrogen development zones, eco-resort corridors, and defense manufacturing enclaves with dedicated security perimeters.'
    }
  ];

  tpSchemes.forEach((tp) => {
    doc.setFillColor(colorLightBg[0], colorLightBg[1], colorLightBg[2]);
    doc.setDrawColor(colorBorder[0], colorBorder[1], colorBorder[2]);
    doc.roundedRect(margin, y, contentWidth, 23, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(colorPrimary[0], colorPrimary[1], colorPrimary[2]);
    doc.text(tp.title, margin + 4, y + 5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(colorGoldAccent[0], colorGoldAccent[1], colorGoldAccent[2]);
    doc.text(tp.pricing, pageWidth - margin - 80, y + 5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(colorMuted[0], colorMuted[1], colorMuted[2]);
    doc.text(tp.area, margin + 4, y + 9.5);

    doc.setTextColor(colorDark[0], colorDark[1], colorDark[2]);
    const splitDesc = doc.splitTextToSize(tp.desc, contentWidth - 8);
    doc.text(splitDesc, margin + 4, y + 14);

    y += 26;
  });

  y += 2;
  // SECTION: Critical 7-Point Due Diligence Checklist
  doc.setFont('times', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(colorPrimary[0], colorPrimary[1], colorPrimary[2]);
  doc.text('4. SHRINATHA 7-POINT MANDATORY LAND DUE-DILIGENCE AUDIT', margin, y);
  y += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(colorDark[0], colorDark[1], colorDark[2]);
  const ddNote = 'Every land parcel cataloged by Shrinatha Realty undergoes non-negotiable multi-tier scrutiny before title clearance.';
  doc.text(ddNote, margin, y);
  y += 4;

  const ddPoints = [
    { num: '1', title: 'Collector Section 65 NA Order', detail: 'Formal Non-Agricultural order issued by District Collector Ahmedabad/Botad.' },
    { num: '2', title: 'DSIRDA Zoning & TP Conformity', detail: 'Confirmation of plot boundaries with approved Final Town Planning scheme and buffer clearances.' },
    { num: '3', title: 'Gujarat RERA Registration', detail: 'Active promoter registration number verified on gujrera.gujarat.gov.in portal.' },
    { num: '4', title: '30-Year Title Search & Public Notice', detail: 'Complete revenue record genealogy and public notices clearing adverse claims.' },
    { num: '5', title: 'Form 7/12 & 8A Revenue Extract', detail: 'Mutation entry verification showing unencumbered freehold ownership with zero bank liens.' },
    { num: '6', title: 'Physical Demarcation & Pegging', detail: 'Total Station DGPS survey boundary coordinates matching registered revenue maps.' },
    { num: '7', title: 'Infrastructure Duct & Access NOC', detail: 'Direct access to minimum 12m/18m internal motorable roads with municipal service alignment.' }
  ];

  ddPoints.forEach((pt) => {
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(colorBorder[0], colorBorder[1], colorBorder[2]);
    doc.roundedRect(margin, y, contentWidth, 7.5, 1.5, 1.5, 'FD');

    doc.setFillColor(colorPrimary[0], colorPrimary[1], colorPrimary[2]);
    doc.rect(margin, y, 6, 7.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(255, 255, 255);
    doc.text(pt.num, margin + 2.2, y + 5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(colorDark[0], colorDark[1], colorDark[2]);
    doc.text(pt.title, margin + 8, y + 4.8);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(colorMuted[0], colorMuted[1], colorMuted[2]);
    doc.text(pt.detail, margin + 58, y + 4.8);

    y += 8.8;
  });

  // ==========================================
  // PAGE 3: FINANCIAL HOLDING COST & PROJECTION MODEL
  // ==========================================
  doc.addPage();
  currentPage = 3;
  addPageDecorations(3, '4');

  y = 20;
  doc.setFont('times', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(colorPrimary[0], colorPrimary[1], colorPrimary[2]);
  doc.text('5. FINANCIAL HOLDING COST & CAPITAL ALLOCATION MODEL', margin, y);
  y += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(colorDark[0], colorDark[1], colorDark[2]);
  const finText = 
    'Transparent acquisition structuring is vital for institutional and high-net-worth investors. Below is a standard financial breakdown for a 500 sq. yard residential plot in Dholera TP1 with statutory stamp duties, legal fees, and holding horizon projections.';
  doc.text(doc.splitTextToSize(finText, contentWidth), margin, y);
  y += 10;

  // Cost Breakdown Box
  doc.setFillColor(colorLightBg[0], colorLightBg[1], colorLightBg[2]);
  doc.setDrawColor(colorBorder[0], colorBorder[1], colorBorder[2]);
  doc.roundedRect(margin, y, contentWidth, 54, 3, 3, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(colorPrimary[0], colorPrimary[1], colorPrimary[2]);
  doc.text('Standard 500 Sq. Yard TP1 Plotted Acquisition Outlay', margin + 5, y + 6);

  const costItems = [
    ['Plot Base Cost (500 sq. yd @ ₹9,500/yd²)', '₹47,50,000', '100% Freehold Transfer'],
    ['Gujarat Stamp Duty (4.90% for Male / 3.90% Female)', '₹2,32,750', 'Statutory State Revenue'],
    ['Registration Surcharge & Sub-Registrar Fee (1.00%)', '₹47,500', 'Sub-Registrar Dholera'],
    ['Legal Title Search, Gazette Notice & Revenue Pegging', '₹35,000', 'High Court Panel Advocate'],
    ['Total Initial Acquisition Outlay', '₹50,65,250', 'Gross Cash Requirement'],
    ['Estimated 7-Year Cumulative Maintenance & Society Dues', '₹1,05,000', '₹15,000 / year'],
    ['Total Capital Outlay Over 7-Year Horizon', '₹51,70,250', 'Net Capital Base']
  ];

  let costY = y + 11;
  costItems.forEach((item, idx) => {
    const isTotal = idx === 4 || idx === 6;
    if (isTotal) {
      doc.setFillColor(255, 255, 255);
      doc.rect(margin + 3, costY - 3, contentWidth - 6, 5.5, 'F');
    }

    doc.setFont('helvetica', isTotal ? 'bold' : 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(isTotal ? colorPrimary[0] : colorDark[0], isTotal ? colorPrimary[1] : colorDark[1], isTotal ? colorPrimary[2] : colorDark[2]);
    doc.text(item[0], margin + 5, costY);

    doc.setFont('helvetica', 'bold');
    doc.text(item[1], margin + 95, costY);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.8);
    doc.setTextColor(colorMuted[0], colorMuted[1], colorMuted[2]);
    doc.text(item[2], margin + 125, costY);

    costY += 5.8;
  });

  y += 62;

  // Scenario Table
  doc.setFont('times', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(colorPrimary[0], colorPrimary[1], colorPrimary[2]);
  doc.text('Illustrative Long-Term Capital Appreciation Scenarios (5-8 Year Horizon)', margin, y);
  y += 5;

  const scenHeaders = ['Horizon / Scenario', 'Projected Exit Rate (sq. yd)', 'Estimated Exit Value', 'Estimated Gross Gain', 'CAGR Yield (p.a.)'];
  const scenWidths = [42, 38, 35, 33, 24];

  doc.setFillColor(colorPrimary[0], colorPrimary[1], colorPrimary[2]);
  doc.rect(margin, y, contentWidth, 6, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(255, 255, 255);
  let sX = margin + 2;
  scenHeaders.forEach((sh, i) => {
    doc.text(sh, sX, y + 4.2);
    sX += scenWidths[i];
  });
  y += 6;

  const scenarios = [
    ['Conservative (Expressway Phase)', '₹16,500 / yd²', '₹82,50,000', '₹30,79,750', '8.1% - 9.5% p.a.'],
    ['Baseline (Airport & Fab Production)', '₹23,000 / yd²', '₹1,15,00,000', '₹63,29,750', '13.8% - 15.2% p.a.'],
    ['Accelerated (Metro & High Tech Boom)', '₹31,000 / yd²', '₹1,55,00,000', '₹1,03,29,750', '18.5% - 21.0% p.a.']
  ];

  scenarios.forEach((sc, idx) => {
    doc.setFillColor(idx % 2 === 0 ? colorLightBg[0] : 255, idx % 2 === 0 ? colorLightBg[1] : 255, idx % 2 === 0 ? colorLightBg[2] : 255);
    doc.rect(margin, y, contentWidth, 7, 'F');
    doc.setDrawColor(colorBorder[0], colorBorder[1], colorBorder[2]);
    doc.line(margin, y + 7, margin + contentWidth, y + 7);

    let rowX = margin + 2;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(colorDark[0], colorDark[1], colorDark[2]);
    doc.text(sc[0], rowX, y + 4.5);
    rowX += scenWidths[0];

    doc.setFont('helvetica', 'normal');
    doc.text(sc[1], rowX, y + 4.5);
    rowX += scenWidths[1];

    doc.setFont('helvetica', 'bold');
    doc.text(sc[2], rowX, y + 4.5);
    rowX += scenWidths[2];

    doc.setTextColor(colorEmerald[0], colorEmerald[1], colorEmerald[2]);
    doc.text(sc[3], rowX, y + 4.5);
    rowX += scenWidths[3];

    doc.setTextColor(colorPrimary[0], colorPrimary[1], colorPrimary[2]);
    doc.text(sc[4], rowX, y + 4.5);

    y += 7;
  });

  y += 6;
  // Disclaimer Box
  doc.setFillColor(254, 242, 242);
  doc.setDrawColor(254, 202, 202);
  doc.roundedRect(margin, y, contentWidth, 16, 2, 2, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(153, 27, 27);
  doc.text('MANDATORY REGULATORY & FIDUCIARY DISCLAIMER', margin + 3, y + 4.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(127, 29, 29);
  const disc = 'Past historical trends and infrastructure catalytic projections do not constitute guaranteed returns. Real estate investments are subject to market cycles, policy milestones, and statutory approvals. Shrinatha Realty does not issue fixed-rate promises and encourages clients to conduct independent due diligence.';
  doc.text(doc.splitTextToSize(disc, contentWidth - 6), margin + 3, y + 8.5);

  // ==========================================
  // PAGE 4: VETTED ASSET DIRECTORY & ADVISORY DESK
  // ==========================================
  doc.addPage();
  currentPage = 4;
  addPageDecorations(4, '4');

  y = 20;
  doc.setFont('times', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(colorPrimary[0], colorPrimary[1], colorPrimary[2]);
  doc.text('6. SHRINATHA VETTED DHOLERA ASSET DIRECTORY', margin, y);
  y += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(colorDark[0], colorDark[1], colorDark[2]);
  doc.text('Representative verified plotted enclaves currently active under Shrinatha Realty advisory.', margin, y);
  y += 6;

  const vettedProjects = options.selectedProjects && options.selectedProjects.length > 0 
    ? options.selectedProjects.slice(0, 3) 
    : [
      {
        projectName: 'Shrinatha Smart Vista Enclave (TP1)',
        zone: 'Town Planning 1 (TP1)',
        propertyType: 'Residential Plot',
        priceRange: '₹14.5 Lakh - ₹48 Lakh (₹9,500/yd²)',
        reraNumber: 'PR/GJ/AHM/DHOLERA/RAA0991/2024',
        verificationStatus: '100% Collector NA & DSIRDA Sanctioned',
        distanceFromExpressway: '2.4 km from Ahmedabad-Dholera Expressway Exit',
        distanceFromAirport: '13.5 km from Navagam Airport'
      },
      {
        projectName: 'Dholera Industrial Horizon (Central Spine)',
        zone: 'High Access Corridor',
        propertyType: 'Commercial Plot',
        priceRange: '₹45 Lakh - ₹2.25 Crore (₹14,200/yd²)',
        reraNumber: 'PR/GJ/AHM/DHOLERA/CMA0451/2025',
        verificationStatus: 'Commercial Zoning & Environmental NOC Verified',
        distanceFromExpressway: 'Direct Frontage on 250m Central Spine Corridor',
        distanceFromAirport: '10.2 km from International Cargo Terminal'
      },
      {
        projectName: 'Dholera Greenfield Residential Plot - TP1 Zone',
        zone: 'Town Planning 1 (TP1)',
        propertyType: 'Plotted Enclave',
        priceRange: '₹18.5 Lakh (₹925/sq. ft)',
        reraNumber: 'PR/GJ/AHMEDABAD/DHOLERA/RAA0982/2024',
        verificationStatus: 'Collector NA Title Clearance Gazette Completed',
        distanceFromExpressway: '2.8 km from Expressway Exit',
        distanceFromAirport: '14.0 km from Navagam Airport'
      }
    ];

  vettedProjects.forEach((proj) => {
    doc.setFillColor(colorLightBg[0], colorLightBg[1], colorLightBg[2]);
    doc.setDrawColor(colorBorder[0], colorBorder[1], colorBorder[2]);
    doc.roundedRect(margin, y, contentWidth, 24, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(colorDark[0], colorDark[1], colorDark[2]);
    doc.text(proj.projectName, margin + 4, y + 5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(colorPrimary[0], colorPrimary[1], colorPrimary[2]);
    doc.text(proj.priceRange, pageWidth - margin - 65, y + 5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(colorMuted[0], colorMuted[1], colorMuted[2]);
    doc.text(`Zone: ${proj.zone} | Type: ${proj.propertyType}`, margin + 4, y + 10);
    doc.text(`RERA ID: ${proj.reraNumber}`, margin + 4, y + 14.5);
    doc.text(`Connectivity: ${proj.distanceFromExpressway}`, margin + 4, y + 19);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(colorEmerald[0], colorEmerald[1], colorEmerald[2]);
    doc.text(`• ${proj.verificationStatus}`, pageWidth - margin - 75, y + 14.5);

    y += 27;
  });

  y += 4;
  // SECTION: Advisory Desk & Institutional Seal
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(colorGoldAccent[0], colorGoldAccent[1], colorGoldAccent[2]);
  doc.setLineWidth(0.6);
  doc.roundedRect(margin, y, contentWidth, 48, 3, 3, 'FD');

  doc.setFont('times', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(colorPrimary[0], colorPrimary[1], colorPrimary[2]);
  doc.text('SHRINATHA REALTY — PRIVATE CLIENT & STRATEGIC ADVISORY DESK', margin + 6, y + 7);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(colorDark[0], colorDark[1], colorDark[2]);
  const advText = 
    'To arrange a private ground survey tour of Dholera SIR, access title deeds, or discuss customized institutional land parcel acquisition, please connect directly with our Principal Desk:';
  doc.text(doc.splitTextToSize(advText, contentWidth - 12), margin + 6, y + 13);

  // Contacts
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(colorDark[0], colorDark[1], colorDark[2]);
  doc.text('Headquarters:', margin + 6, y + 23);
  doc.setFont('helvetica', 'normal');
  doc.text('Shrinatha House, AB Road, Indore / Dholera Ground Liaison Office', margin + 30, y + 23);

  doc.setFont('helvetica', 'bold');
  doc.text('Direct Advisory Hotline:', margin + 6, y + 28);
  doc.setFont('helvetica', 'normal');
  doc.text('+91 98260 12345 / +91 98263 11223', margin + 40, y + 28);

  doc.setFont('helvetica', 'bold');
  doc.text('Institutional Portal:', margin + 6, y + 33);
  doc.setFont('helvetica', 'normal');
  doc.text('admin@shrinatharealty.com | advisory@shrinatharealty.com', margin + 34, y + 33);

  // Signoff Block
  doc.setDrawColor(colorBorder[0], colorBorder[1], colorBorder[2]);
  doc.line(margin + contentWidth - 55, y + 38, margin + contentWidth - 6, y + 38);
  doc.setFont('times', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(colorPrimary[0], colorPrimary[1], colorPrimary[2]);
  doc.text('Prof. Prashant Sharma', margin + contentWidth - 50, y + 42);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(colorMuted[0], colorMuted[1], colorMuted[2]);
  doc.text('Founder & Principal Consultant', margin + contentWidth - 50, y + 45);

  return doc;
};
