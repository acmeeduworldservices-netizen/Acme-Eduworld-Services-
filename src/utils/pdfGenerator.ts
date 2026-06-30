import { jsPDF } from 'jspdf';
import { BUSINESS_DIVISIONS, CORPORATE_VISION, CORPORATE_MISSION } from '../data';

// Define the core mandate spheres and methodology values locally to reflect homepage accuracy
export const MANDATE_SPHERES = [
  { 
    title: 'Academic Excellence', 
    desc: 'Preparing candidates for WAEC, JAMB, university transitions, and special needs coaching.', 
    methodology: 'Iterative mock exams, personalized learning paths, and continuous performance tracking.'
  },
  { 
    title: 'Vocational Training', 
    desc: 'Continuous professional capacity programs (HR, accounting, project management).', 
    methodology: 'Hands-on workshops, certified instructors, and industry-standard scenario simulations.'
  },
  { 
    title: 'Empirical Research', 
    desc: 'Advanced monitoring, study-surveys, thesis advising, and institutional review planning.', 
    methodology: 'Data-driven analytics, standardized compliance frameworks, and peer-reviewed protocols.'
  },
  { 
    title: 'Administrative Audits', 
    desc: 'Assisting private founders in school licensing, custom curriculums, and staff recruitment.', 
    methodology: 'Rigorous systemic evaluations, policy alignment checks, and strict leadership vetting.'
  }
];

class PDFDocumentBuilder {
  private doc: jsPDF;
  private currentY: number = 20;
  private pageNum: number = 1;

  constructor() {
    this.doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });
    this.drawPageHeader();
    this.drawPageFooter();
  }

  private drawPageHeader() {
    this.doc.setFont('Helvetica', 'bold');
    this.doc.setFontSize(8);
    this.doc.setTextColor(16, 185, 129); // Accent: Emerald-500
    this.doc.text("ACME CORPORATE SYSTEMS ENGINE", 15, 12);
    
    this.doc.setFont('Helvetica', 'normal');
    this.doc.setFontSize(8);
    this.doc.setTextColor(100, 116, 139); // Slate-400
    this.doc.text("CONFIDENTIAL | BOARD STRATEGY BRIEF", 195, 12, { align: 'right' });
    
    this.doc.setDrawColor(226, 232, 240); // Slate-200
    this.doc.setLineWidth(0.3);
    this.doc.line(15, 14, 195, 14);
  }

  private drawPageFooter() {
    this.doc.setDrawColor(226, 232, 240); // Slate-200
    this.doc.setLineWidth(0.3);
    this.doc.line(15, 282, 195, 282);

    this.doc.setFont('Helvetica', 'normal');
    this.doc.setFontSize(7.5);
    this.doc.setTextColor(100, 116, 139); // Slate-400
    this.doc.text("ACME Group - Repositioning Core Tutoring & High-Fidelity Human Capital Matrix", 15, 286);
    this.doc.text(`Page ${this.pageNum}`, 195, 286, { align: 'right' });
  }

  public checkSpace(neededHeight: number) {
    if (this.currentY + neededHeight > 270) {
      this.doc.addPage();
      this.pageNum++;
      this.currentY = 22;
      this.drawPageHeader();
      this.drawPageFooter();
    }
  }

  public addMainTitleSection(title: string, subtitle: string) {
    this.checkSpace(40);
    
    // Left decorative brand bar
    this.doc.setFillColor(4, 120, 87); // Deep Emerald
    this.doc.rect(15, this.currentY, 4, 16, 'F');
    
    // Primary Title
    this.doc.setFont('Helvetica', 'bold');
    this.doc.setFontSize(16);
    this.doc.setTextColor(15, 23, 42); // Slate-900
    this.doc.text(title, 22, this.currentY + 5);
    
    // Subtitle
    this.doc.setFont('Helvetica', 'normal');
    this.doc.setFontSize(10);
    this.doc.setTextColor(71, 85, 105); // Slate-600
    this.doc.text(subtitle, 22, this.currentY + 12);
    
    this.currentY += 24;
  }

  public addSectionHeading(text: string) {
    this.checkSpace(20);
    this.doc.setFont('Helvetica', 'bold');
    this.doc.setFontSize(11);
    this.doc.setTextColor(4, 120, 87); // Deep Emerald
    this.doc.text(text.toUpperCase(), 15, this.currentY);
    
    // Underline accent
    this.doc.setDrawColor(16, 185, 129); // Emerald-500
    this.doc.setLineWidth(0.4);
    this.doc.line(15, this.currentY + 2, 70, this.currentY + 2);
    
    this.currentY += 10;
  }

  public addCorporateMemoBox(memo: string) {
    const lines = this.doc.splitTextToSize(memo, 172);
    const boxHeight = 16 + lines.length * 4.5;
    
    this.checkSpace(boxHeight + 5);
    
    // Filled memo container
    this.doc.setFillColor(248, 250, 252); // Slate-50
    this.doc.setDrawColor(226, 232, 240); // Slate-200
    this.doc.rect(15, this.currentY, 180, boxHeight, 'FD');
    
    // Title of block
    this.doc.setFont('Helvetica', 'bold');
    this.doc.setFontSize(9);
    this.doc.setTextColor(15, 23, 42); // Slate-900
    this.doc.text("EXECUTIVE VISION STATEMENT SUMMARY", 19, this.currentY + 6);
    
    // Content body
    this.doc.setFont('Helvetica', 'normal');
    this.doc.setFontSize(8.5);
    this.doc.setTextColor(51, 65, 85); // Slate-700
    this.doc.text(lines, 19, this.currentY + 12);
    
    this.currentY += boxHeight + 4;
  }

  public addMandateSphereNode(title: string, desc: string, methodology: string) {
    const descLines = this.doc.splitTextToSize(desc, 170);
    const methodLines = this.doc.splitTextToSize(methodology, 140);
    
    // Dynamic height calculation
    const methodBoxHeight = Math.max(12, methodLines.length * 4 + 4);
    const boxHeight = 12 + descLines.length * 4.5 + methodBoxHeight;
    
    this.checkSpace(boxHeight + 5);
    
    // Main background box
    this.doc.setFillColor(255, 255, 255);
    this.doc.setDrawColor(241, 245, 249); // Slate-100
    this.doc.rect(15, this.currentY, 180, boxHeight, 'FD');
    
    // Left edge accent line
    this.doc.setDrawColor(203, 213, 225); // Slate-300
    this.doc.setLineWidth(0.5);
    this.doc.line(15, this.currentY, 15, this.currentY + boxHeight);
    
    // Tiny bullet glyph
    this.doc.setFillColor(16, 185, 129); // Emerald-500
    this.doc.rect(19, this.currentY + 5, 2, 2, 'F');
    
    // Sphere Title
    this.doc.setFont('Helvetica', 'bold');
    this.doc.setFontSize(9.5);
    this.doc.setTextColor(15, 23, 42); // Slate-900
    this.doc.text(title, 24, this.currentY + 7);
    
    // Sphere Overview
    this.doc.setFont('Helvetica', 'normal');
    this.doc.setFontSize(8.5);
    this.doc.setTextColor(71, 85, 105); // Slate-600
    const textY = this.currentY + 12;
    this.doc.text(descLines, 19, textY);
    
    // Methodology subtitle box
    const methodY = textY + descLines.length * 4.5 + 2;
    this.doc.setFillColor(240, 253, 250); // Emerald-50
    this.doc.setDrawColor(204, 251, 241); // Emerald-100
    this.doc.rect(19, methodY, 172, methodBoxHeight, 'FD');
    
    this.doc.setFont('Helvetica', 'bold');
    this.doc.setFontSize(7.5);
    this.doc.setTextColor(4, 120, 87); // Emerald-700
    this.doc.text("STRATEGIC METHODOLOGY: ", 22, methodY + 4.5);
    
    this.doc.setFont('Helvetica', 'normal');
    this.doc.setFontSize(8);
    this.doc.setTextColor(6, 78, 59); // Emerald-900
    this.doc.text(methodLines, 61, methodY + 4.5);
    
    this.currentY += boxHeight + 4;
  }

  public addBusinessPillarNode(num: number, name: string, tagline: string, description: string, services: string[]) {
    const descLines = this.doc.splitTextToSize(description, 172);
    
    // Calculate custom box height to prevent pagination issues
    const headerSpacing = 14;
    const descSpacing = descLines.length * 4.5 + 2;
    const servicesTitleSpacing = 5;
    const servicesItemsSpacing = services.length * 4.5 + 4;
    const boxHeight = headerSpacing + descSpacing + servicesTitleSpacing + servicesItemsSpacing;
    
    this.checkSpace(boxHeight + 5);
    
    // Main container card
    this.doc.setFillColor(255, 255, 255);
    this.doc.setDrawColor(226, 232, 240); // Slate-200
    this.doc.setLineWidth(0.3);
    this.doc.rect(15, this.currentY, 180, boxHeight, 'FD');
    
    // Left brand indicator bar
    this.doc.setFillColor(16, 185, 129); // Emerald-500
    this.doc.rect(15, this.currentY, 1.2, boxHeight, 'F');
    
    // Pillar Title
    this.doc.setFont('Helvetica', 'bold');
    this.doc.setFontSize(10);
    this.doc.setTextColor(15, 23, 42); // Slate-900
    this.doc.text(`Pillar #${num}: ${name}`, 19, this.currentY + 6);
    
    // Tagline in elegant italics
    this.doc.setFont('Helvetica', 'italic');
    this.doc.setFontSize(8);
    this.doc.setTextColor(4, 120, 87); // Emerald-700
    this.doc.text(`"${tagline}"`, 19, this.currentY + 10.5, { maxWidth: 172 });
    
    // Core Description
    this.doc.setFont('Helvetica', 'normal');
    this.doc.setFontSize(8.5);
    this.doc.setTextColor(71, 85, 105); // Slate-600
    let textY = this.currentY + 16;
    this.doc.text(descLines, 19, textY);
    
    // Core Services sub-grid
    textY += descLines.length * 4.5 + 4;
    this.doc.setFont('Helvetica', 'bold');
    this.doc.setFontSize(7.5);
    this.doc.setTextColor(51, 65, 85); // Slate-700
    this.doc.text("ACCREDITED MANDATE SERVICES / OPERATIONAL SCOPE:", 19, textY);
    
    textY += 1.5;
    this.doc.setFont('Helvetica', 'normal');
    this.doc.setFontSize(8);
    this.doc.setTextColor(100, 116, 139); // Slate-500
    
    services.forEach((service) => {
      textY += 4.5;
      // Draw standard clean dot list
      this.doc.setFillColor(203, 213, 225); // Slate-300
      this.doc.circle(21, textY - 1, 0.5, 'F');
      this.doc.text(service, 24, textY, { maxWidth: 166 });
    });
    
    this.currentY += boxHeight + 4;
  }

  public save(filename: string) {
    this.doc.save(filename);
  }
}

export function generateACMEExecutiveReport() {
  const builder = new PDFDocumentBuilder();
  
  // PAGE 1: Corporate Vision & Core Strategic Mandates
  builder.addMainTitleSection(
    "ACME CORPORATE STRATEGIC MEMORANDUM", 
    "Bridging Foundational Tutoring with Enterprise Human Capital Standards"
  );
  
  const executiveNote = "This strategic operational blueprint charts the 10-year master projection of the ACME Group. It demonstrates our structural transition from a localized support academy into a robust, integrated corporate entity spanning Academic Support, Certified Professional Internships, Empirical Advancements, and High-Fidelity School Systems Consulting in West Africa.";
  builder.addCorporateMemoBox(executiveNote);
  
  builder.addSectionHeading("SECTION I: Strategic Mandate Spheres");
  
  MANDATE_SPHERES.forEach((sphere) => {
    builder.addMandateSphereNode(sphere.title, sphere.desc, sphere.methodology);
  });
  
  // PAGE 2: The Eight Core Business Pillars
  builder.addSectionHeading("SECTION II: The 8 Operational Business Pillars");
  
  BUSINESS_DIVISIONS.forEach((div, index) => {
    builder.addBusinessPillarNode(
      index + 1, 
      div.name, 
      div.tagline, 
      div.description, 
      div.services
    );
  });
  
  // Save the PDF
  builder.save(`ACME_Strategic_Corporate_Report_${new Date().toISOString().split('T')[0]}.pdf`);
}
