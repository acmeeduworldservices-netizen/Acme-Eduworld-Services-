/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { BUSINESS_DIVISIONS, FLAGSHIP_PROGRAMS } from '../data';

interface ReactHelmetProps {
  activeTab: string;
  selectedDivisionId?: string | null;
  selectedProgramId?: string | null;
}

interface SEOMetadata {
  title: string;
  description: string;
  keywords: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  ogType: string;
  ogImage: string;
}

export default function ReactHelmet({ activeTab, selectedDivisionId, selectedProgramId }: ReactHelmetProps) {
  
  // Dynamic metadata mappings for elite SEO optimization & indexing
  const getSEOMetadata = (tab: string, divId?: string | null, progId?: string | null): SEOMetadata => {
    const baseTitle = "ACME EduWorld Services";
    const baseDomain = "https://www.acmeeduworld.com.ng";
    const defaultImage = "https://www.acmeeduworld.com.ng/src/assets/images/corporate_logo_1781217592456.jpg";

    // 1. Check if we're visiting a specific division subprofile
    if (tab === 'divisions' && divId) {
      const division = BUSINESS_DIVISIONS.find(d => d.id === divId);
      if (division) {
        return {
          title: `${division.name} | Professional Services | ${baseTitle}`,
          description: division.expandedDesc || division.description,
          keywords: `${division.name.toLowerCase()}, acme divisions, corporate training, ${division.services.slice(0, 3).join(', ').toLowerCase()}`,
          canonical: `${baseDomain}?tab=divisions&division=${division.id}`,
          ogTitle: `${division.name} - Dynamic Division Details`,
          ogDescription: division.tagline,
          ogType: "website",
          ogImage: defaultImage
        };
      }
    }

    // 2. Check if we're visiting a specific program subprofile
    if (tab === 'programs' && progId) {
      const program = FLAGSHIP_PROGRAMS.find(p => p.id === progId);
      if (program) {
        return {
          title: `${program.name} | Flagship Academic Programs | ${baseTitle}`,
          description: program.description,
          keywords: `${program.name.toLowerCase()}, professional training, educator workshops, graduate bootcamp west africa`,
          canonical: `${baseDomain}?tab=programs&program=${program.id}`,
          ogTitle: `${program.name} - ${program.tagline}`,
          ogDescription: `${program.description} Duration: ${program.duration}.`,
          ogType: "educationalCourse",
          ogImage: "https://www.acmeeduworld.com.ng/src/assets/images/strategic_operations_front_1781563219203.jpg"
        };
      }
    }

    switch (tab) {
      case 'divisions':
        return {
          title: `8 Business Divisions | Educational & Corporate Portfolios | ${baseTitle}`,
          description: "Discover our eight integrated divisions spanning Secondary Tutorials, Vocational Certifications, Post-Graduate Empirical Research, and Private School Administrative Quality Audits in West Africa.",
          keywords: "acme eduworld divisions, school auditing, university transition tutorials, vocational HR training, post-graduate thesis support Nigeria",
          canonical: `${baseDomain}?tab=divisions`,
          ogTitle: "ACME 8 Business Divisions - Academic & Corporate Audit Portfolios",
          ogDescription: "From foundational jamb/waec tutorial centers to certified adult corporate human capital development - master professional competence with ACME EduWorld.",
          ogType: "website",
          ogImage: defaultImage
        };
      case 'programs':
        return {
          title: `Flagship Initiatives & Certified Professional Programs | ${baseTitle}`,
          description: "Unlock institutional value through our primary flagship initiatives: Teachers Excellence Certification, Graduate Employability, and Executive Academic Mentorship programs.",
          keywords: "teachers training West Africa, professional development certification, graduate employability, academic mentoring",
          canonical: `${baseDomain}?tab=programs`,
          ogTitle: "ACME EduWorld Flagship Initiatives - Professional Development",
          ogDescription: "Apply for accredited courses designed to empower teachers, upgrade graduate skill sets, and sponsor high-fidelity peer-reviewed academic studies.",
          ogType: "educationalCourse",
          ogImage: "https://www.acmeeduworld.com.ng/src/assets/images/strategic_operations_front_1781563219203.jpg"
        };
      case 'cbt':
        return {
          title: `Interactive JAMB, WAEC & NECO Online CBT Practice Portal | ${baseTitle}`,
          description: "Free web-based high-fidelity computer-based testing preparation environment with instantaneous response validation, scoring metrics, and timed assessment tracks.",
          keywords: "free JAMB CBT practice, online UTME test prep, download WAEC past questions, NECO computer assessment Nigeria",
          canonical: `${baseDomain}?tab=cbt`,
          ogTitle: "Interactive UTME & WAEC Computer Based Testing Center",
          ogDescription: "Boost test scores with simulated JAMB exam software. Instant feedback, timer dashboard, and detailed solution explanations.",
          ogType: "website",
          ogImage: defaultImage
        };
      case 'orgchart':
        return {
          title: `Corporate Governance, Management & Agency Structure | ${baseTitle}`,
          description: "Meet the executive board, academic directorate, auditing team, and regional officers driving education and empirical research strategy at ACME EduWorld.",
          keywords: "ACME board of directors, educational management, academic advisory West Africa, human capital experts",
          canonical: `${baseDomain}?tab=orgchart`,
          ogTitle: "ACME Corporate Governance - Structured Human Capital Excellence",
          ogDescription: "Learn about our dual academic and administrative leadership committees establishing high standards of teaching audits and university placements.",
          ogType: "profile",
          ogImage: defaultImage
        };
      case 'roadmap':
        return {
          title: `10-Year Strategic Growth Blueprint & Milestones | ${baseTitle}`,
          description: "Our historic roadmap from single home-tutoring center to accredited international human capital giant. Exploring strategic digital goals and physical libraries expansion.",
          keywords: "ACME corporate history, 10-year master plan, educational expansion West Africa, CBT digital research lab",
          canonical: `${baseDomain}?tab=roadmap`,
          ogTitle: "Roadmap: Tracking a Decade of Pedagogical Evolution",
          ogDescription: "Acquiring national licenses, setting up modern digital resources, and empowering high-potential researchers across state boundaries.",
          ogType: "website",
          ogImage: defaultImage
        };
      case 'search':
        return {
          title: `Interactive Directory & Course Cost Fee Estimator | ${baseTitle}`,
          description: "Search comprehensive tutor assignments, professional training sessions, advisory rates, JAMB CBT test courses, and custom audit plans instantly.",
          keywords: "academic fee estimator, lookup local tutorials, corporate training price guide, school consultancy audit costs",
          canonical: `${baseDomain}?tab=search`,
          ogTitle: "Live Services Directory & Instant Tuition Cost Calculator",
          ogDescription: "Real-time query database for custom corporate budgets, administrative licensing advisory, and personalized special needs learning programs.",
          ogType: "website",
          ogImage: defaultImage
        };
      case 'portal':
        return {
          title: `Secure Client Portal, Fee Payment & Workspace | ${baseTitle}`,
          description: "Log in to check student tutorial grades, view professional cert schedules, print verified invoices, and request official transcripts online.",
          keywords: "ACME student login, client invoicing, download certificates, school fee payment portal",
          canonical: `${baseDomain}?tab=portal`,
          ogTitle: "ACME Secure Client Dashboard & Payment Verification",
          ogDescription: "Unified digital workspace for private school owners, teachers on training, and tutorial parents to check attendance and pay dues.",
          ogType: "website",
          ogImage: defaultImage
        };
      case 'inquiries':
        return {
          title: `Submit Inquiry, Auditing Proposals & Consultancy Requests | ${baseTitle}`,
          description: "Contact our central education consultants. Request customized private school setup licensing advisory, hr recruiting rosters, or JAMB center setups.",
          keywords: "request school audit proposal, contact educational advisors Nigeria, hire academic researchers",
          canonical: `${baseDomain}?tab=inquiries`,
          ogTitle: "ACME Educational Inquiries & Institutional Proposal Engine",
          ogDescription: "Send us custom parameters. Obtain tailored feedback on teacher evaluation audits, special schools alignment, and research advisory within 48 hours.",
          ogType: "website",
          ogImage: defaultImage
        };
      case 'home':
      default:
        return {
          title: `ACME EduWorld Services | Educational, Training, Research & Audits`,
          description: "A leading West African Educational, certified Professional Training, academic Empirical Research, and specialized Human Capital Development company. From WAEC prep to corporate advisory.",
          keywords: "acme eduworld services, academic tutoring nigeria, post-graduate advisors, vocational courses, private school operations audits, UTME prep, teacher certification",
          canonical: baseDomain,
          ogTitle: "ACME EduWorld Services - Human Capital Development Matrix",
          ogDescription: "Bridging core tutorial classes with high-fidelity institutional audits, professional certifications, and peer-reviewed empirical research.",
          ogType: "website",
          ogImage: defaultImage
        };
    }
  };

  const metadata = getSEOMetadata(activeTab, selectedDivisionId, selectedProgramId);

  useEffect(() => {
    // 1. UPDATE Document Title
    document.title = metadata.title;

    // Helper function to create or update meta tags cleanly
    const setMetaTag = (attributeName: string, attributeValue: string, contentValue: string, keyProp: 'name' | 'property' = 'name') => {
      let meta = document.querySelector(`meta[${keyProp}="${attributeValue}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(keyProp, attributeValue);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', contentValue);
    };

    // Helper to create or update link tags cleanly
    const setLinkTag = (relValue: string, hrefValue: string) => {
      let link = document.querySelector(`link[rel="${relValue}"]`);
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', relValue);
        document.head.appendChild(link);
      }
      link.setAttribute('href', hrefValue);
    };

    // 2. SET SEO Meta Tags
    setMetaTag('name', 'description', metadata.description);
    setMetaTag('name', 'keywords', metadata.keywords);
    setMetaTag('name', 'author', 'ACME EduWorld Services');
    setMetaTag('name', 'robots', 'index, follow');

    // Mobile PWA enhancement and Google search mobile indexing signals
    setMetaTag('name', 'theme-color', '#0f172a');
    setMetaTag('name', 'apple-mobile-web-app-capable', 'yes');
    setMetaTag('name', 'apple-mobile-web-app-status-bar-style', 'default');
    setMetaTag('name', 'apple-mobile-web-app-title', 'ACME EduWorld');

    // 3. SET Open Graph Tags for Google App, Discover feeds, and Social Snippets
    setMetaTag('property', 'og:title', metadata.ogTitle, 'property');
    setMetaTag('property', 'og:description', metadata.ogDescription, 'property');
    setMetaTag('property', 'og:type', metadata.ogType, 'property');
    setMetaTag('property', 'og:url', metadata.canonical, 'property');
    setMetaTag('property', 'og:image', metadata.ogImage, 'property');
    setMetaTag('property', 'og:site_name', 'ACME EduWorld Services', 'property');

    // 4. SET Twitter Card Meta Tags for expanded indexing
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', metadata.ogTitle);
    setMetaTag('name', 'twitter:description', metadata.ogDescription);
    setMetaTag('name', 'twitter:image', metadata.ogImage);

    // 5. SET Canonical & Manifest elements (essential for PWA status & to prevent Google double-index penalty)
    setLinkTag('canonical', metadata.canonical);
    setLinkTag('manifest', '/manifest.json');

    // 6. DYNAMICALLY GENERATE Google Search Rich Snippet (Organization, Course, & Service schemas)
    // This allows Google's indexing engine to directly identify the corporate structures, services, courses, and search capabilities!
    let ldScript = document.getElementById('acme-seo-jsonld') as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'acme-seo-jsonld';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }

    // Dynamically map all available business units into custom "Service" schema nodes
    const serviceSchemas = BUSINESS_DIVISIONS.map(div => ({
      "@type": "Service",
      "@id": `https://www.acmeeduworld.com.ng/#service-${div.id}`,
      "name": div.name,
      "description": div.expandedDesc || div.description,
      "provider": {
        "@id": "https://www.acmeeduworld.com.ng/#organization"
      },
      "serviceType": "Academic, Educational & Auditing Services",
      "areaServed": {
        "@type": "AdministrativeArea",
        "name": "West Africa"
      },
      "category": "Education and Corporate Human Capital Development"
    }));

    // Dynamically map all flagship programs into custom "Course" schema nodes
    const courseSchemas = FLAGSHIP_PROGRAMS.map(prog => ({
      "@type": "Course",
      "@id": `https://www.acmeeduworld.com.ng/#course-${prog.id}`,
      "name": prog.name,
      "description": prog.description,
      "provider": {
        "@id": "https://www.acmeeduworld.com.ng/#organization"
      },
      "courseCode": prog.id.toUpperCase(),
      "educationalLevel": prog.targetAudience,
      "educationalCredentialAwarded": prog.id === 'teachers-excellence' 
        ? "Accredited CPD Pedagogic Micro-Credentials" 
        : prog.id === 'graduate-employability' 
          ? "Certified Workplace Preparedness Badge" 
          : "Professional certification",
      "hasCourseInstance": {
        "@type": "CourseInstance",
        "courseMode": "hybrid",
        "duration": prog.duration,
        "name": `${prog.name} active intake`
      }
    }));

    const jsonLdData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "EducationalOrganization",
          "@id": "https://www.acmeeduworld.com.ng/#organization",
          "name": "ACME EduWorld Services",
          "url": "https://www.acmeeduworld.com.ng",
          "logo": "https://www.acmeeduworld.com.ng/src/assets/images/corporate_logo_1781217592456.jpg",
          "image": "https://www.acmeeduworld.com.ng/src/assets/images/strategic_operations_front_1781563219203.jpg",
          "description": "Educational, Training, Empirical Research & Professional Auditing Company helping schools and students succeed.",
          "address": {
            "@type": "PostalAddress",
            "addressCountry": "NG",
            "addressLocality": "Lagos",
            "streetAddress": "Regional West Africa Suite"
          },
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+2348022358009",
            "contactType": "customer service",
            "email": "acmeeduworldservices@gmail.com",
            "availableLanguage": ["English"]
          },
          "sameAs": [
            "https://www.facebook.com/acmeeduworld",
            "https://www.linkedin.com/company/acme-eduworld-services"
          ],
          "knowsAbout": [
            "West African Examinations Council Prep",
            "Joint Admissions and Matriculation Board CBT prep",
            "Continuous Professional Development for Educators",
            "Educational Quality Assurance",
            "Empirical Postgraduate Research advisory",
            "School Registration licensing support"
          ],
          "founder": {
            "@type": "Person",
            "name": "Mr Aromire Temitope. A.",
            "jobTitle": "Executive Director & CEO",
            "knowsAbout": ["Accountancy", "Economics", "Education Management"],
            "description": "TRCN and ACA Certified Lead Administrator directing scholastic development models."
          }
        },
        {
          "@type": "WebSite",
          "@id": "https://www.acmeeduworld.com.ng/#website",
          "url": "https://www.acmeeduworld.com.ng",
          "name": "ACME EduWorld Services",
          "description": "West Africa High Education Core & Agency Platform",
          "publisher": {
            "@id": "https://www.acmeeduworld.com.ng/#organization"
          },
          "potentialAction": {
            "@type": "SearchAction",
            "target": "https://www.acmeeduworld.com.ng/?tab=search&q={search_term_string}",
            "query-input": "required name=search_term_string"
          }
        },
        {
          "@type": "WebPage",
          "@id": `${metadata.canonical}#webpage`,
          "url": metadata.canonical,
          "name": metadata.title,
          "description": metadata.description,
          "isPartOf": {
            "@id": "https://www.acmeeduworld.com.ng/#website"
          },
          "about": [
            {
              "@type": "Service",
              "name": "Academic Tutorials & JAMB prep"
            },
            {
              "@type": "Service",
              "name": "Empirical Academic Research Advisor"
            },
            {
              "@type": "Service",
              "name": "Private School Audits & Licensing Advisory"
            }
          ]
        },
        ...serviceSchemas,
        ...courseSchemas
      ]
    };

    ldScript.textContent = JSON.stringify(jsonLdData);

  }, [activeTab, metadata]);

  // Clean empty render - purely manages HTML head asynchronously
  return null;
}
