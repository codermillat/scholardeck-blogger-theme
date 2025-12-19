/**
 * Theme Assembler for ScholarDeck Blogger Theme
 * Combines all components into the final complete theme XML
 * 
 * ScholarDeck - A modular, SEO-optimized, production-ready Blogger theme
 * GitHub: https://github.com/codermillat/scholardeck-blogger-theme
 * Demo: https://scholardeck.blogspot.com
 * License: MIT
 * 
 * Requirements: 7.1 (valid Blogger XML), 10.1 (proper namespaces), 10.2 (CDATA escaping)
 * Requirements: 13.1, 13.2, 13.3, 13.4, 13.5 (production-ready defaults)
 * 
 * ============================================
 * THEME STRUCTURE OVERVIEW
 * ============================================
 * 
 * This file assembles all theme components into a complete Blogger XML theme.
 * The theme is designed for MAXIMUM CUSTOMIZATION through Blogger's Layout interface.
 * 
 * THEME ARCHITECTURE:
 * -------------------
 * 
 * 1. HEAD SECTION
 *    - Meta tags for SEO (title, description, robots)
 *    - Open Graph tags for social sharing
 *    - Twitter Card tags
 *    - Google Fonts loading with font-display: swap
 *    - Custom SEO widget section (id="custom-seo")
 *    - Schema.org structured data
 * 
 * 2. HEADER SECTION (id="header")
 *    - Logo/Title widget (supports image or text)
 *    - Primary navigation (LinkList widget)
 *    - Mobile navigation (hamburger menu)
 *    - Search functionality
 * 
 * 3. HOMEPAGE SECTIONS (conditional - index page only)
 *    - Hero section (id="hero") - collapsible
 *    - Featured section (id="featured") - collapsible
 *    - Stats section (id="stats") - collapsible
 *    - Latest posts section (id="latest-posts")
 * 
 * 4. MAIN CONTENT AREA
 *    - Main content section (id="main-content")
 *    - Sidebar section (id="sidebar") - collapsible
 *    - Comments section (post pages only)
 * 
 * 5. AD SECTIONS (all optional, collapse when empty)
 *    - Header ad (id="ad-header")
 *    - In-content ad (id="ad-in-content")
 *    - Footer ad (id="ad-footer")
 * 
 * 6. FOOTER SECTION
 *    - 4 column sections (id="footer-col-1" through "footer-col-4")
 *    - Footer credits section (id="footer-credits") - editable/deletable
 *    - Copyright with dynamic year
 * 
 * 7. LEAD GENERATION (optional)
 *    - Sticky CTA section (id="sticky-actions")
 *    - WhatsApp button section (id="floating-whatsapp")
 * 
 * CUSTOMIZATION PHILOSOPHY:
 * -------------------------
 * - ALL sections use showaddelement="yes" for Layout customization
 * - Empty sections collapse gracefully (no broken layouts)
 * - No hardcoded content that requires immediate replacement
 * - Professional defaults that work out of the box
 * 
 * ============================================
 */

import {
  XmlElement,
  createElement,
  createBloggerRoot,
  createSkin,
  serializeElement,
  xmlDeclaration,
  createNamespaceDeclarations,
  BLOGGER_NAMESPACES,
} from '../xml/builder.js';

import { createAllThemeVariables } from './variables.js';

import {
  generateFullStylesheet,
  generateGoogleFontsLink,
} from '../css/styles.js';

import { generateAllHomepageStyles } from '../sections/homepage.js';
import { generateHighlightBoxStyles } from '../sections/highlight-boxes.js';
import { generateFaqStyles } from '../sections/faq.js';

import { createHeadSection, generateSeoDocumentationComments, createCustomSeoSection } from '../sections/head.js';
import { createHeaderSection } from '../sections/header.js';
import { createMainContentSection } from '../sections/main-content.js';
import { createSidebarSection } from '../sections/sidebar.js';
import { createFooterSection } from '../sections/footer.js';
import { createHomepageTemplate } from '../sections/homepage.js';
import { createLeadGenerationComponents } from '../sections/lead-generation.js';
import {
  createBlogPostingSchemaElement,
  createBreadcrumbListSchemaElement,
  createEducationalOrganizationSchemaElement,
  createWebSiteSchemaElement,
  createOrganizationSchemaElement,
  createBreadcrumbNavigation,
  createFAQPageSchemaElement,
} from '../sections/schema.js';
import { createCommentsSection } from '../sections/comments.js';
import { 
  createAboveFoldAdSection, 
  createInContentAdSection,
  createFooterAdSection 
} from '../sections/ads.js';

/**
 * Generates all CSS styles combined for the theme
 */
export function generateAllStyles(): string {
  return [
    generateFullStylesheet(),
    generateAllHomepageStyles(),
    generateHighlightBoxStyles(),
    generateFaqStyles(),
  ].join('\n\n');
}

/**
 * Creates the b:skin element with all theme variables and CSS
 */
export function createThemeSkin(): XmlElement {
  const variables = createAllThemeVariables();
  const cssContent = generateAllStyles();
  return createSkin(variables, cssContent);
}


/**
 * Creates the complete head element with all meta tags, fonts, and schema
 * Enhanced with WebSite and Organization schema for better SEO
 */
export function createCompleteHead(): XmlElement {
  const headSection = createHeadSection();

  // Add schema markup to head for SEO
  const schemaElements = [
    createEducationalOrganizationSchemaElement(),
    createWebSiteSchemaElement(),
    createOrganizationSchemaElement(),
    createFAQPageSchemaElement(),
  ];

  // Append schema elements to head children
  if (headSection.children) {
    headSection.children.push(...schemaElements);
  }

  return headSection;
}

/**
 * Creates the body content with all sections
 * Requirements: 10.1, 10.2, 10.3, 10.4 - Optional ad placement areas
 * Requirements: 12.1, 12.2 - Custom SEO widget section (must be in body, not head)
 */
export function createBodyContent(): XmlElement {
  return createElement('body', {}, [
    // Custom SEO widget section - placed at start of body
    // Note: b:section cannot be in <head>, so custom SEO tags are added here
    // Users can add HTML widgets with meta tags that will be rendered in body
    // For head-level meta tags, users should edit the theme XML directly
    // Requirements: 12.1, 12.2
    createCustomSeoSection(),
    
    // Header with navigation
    createHeaderSection(),

    // Header ad section - optional, collapses when empty
    // Requirements: 10.1, 10.2 - ad section only renders when widgets present
    createAboveFoldAdSection('ad-header'),

    // Homepage template (conditional)
    createHomepageTemplate(),

    // Main content area with layout (hidden on homepage)
    createElement('b:if', { cond: 'data:blog.pageType != "index"' }, [
      createElement('div', { class: 'container' }, [
        createElement('div', { class: 'layout' }, [
          // Main content column
          createElement('div', { class: 'main-content' }, [
            // Breadcrumb navigation
            createBreadcrumbNavigation(),

            // Main content section
            createMainContentSection(),

            // In-content ad section - optional, collapses when empty
            // Requirements: 10.1, 10.2 - ad section only renders when widgets present
            createInContentAdSection('ad-in-content'),

            // Comments section (for post pages)
            createElement('b:if', { cond: 'data:blog.pageType == "item"' }, [
              createCommentsSection(),
            ]),
          ]),

          // Sidebar
          createSidebarSection(),
        ]),
      ]),
    ]),

    // Footer ad section - optional, collapses when empty
    // Requirements: 10.1, 10.2 - ad section only renders when widgets present
    createFooterAdSection('ad-footer'),

    // Footer
    createFooterSection(),

    // Lead generation components (sticky CTAs, WhatsApp)
    createLeadGenerationComponents(),

    // Schema markup for posts
    createElement('b:if', { cond: 'data:blog.pageType == "item"' }, [
      createBlogPostingSchemaElement(),
      createBreadcrumbListSchemaElement(),
    ]),

    // Minimal JavaScript for interactive features
    createThemeScript(),
  ]);
}

/**
 * Creates the minimal JavaScript for interactive features
 * Handles mobile menu toggle, search toggle, and FAQ accordion
 */
export function createThemeScript(): XmlElement {
  const scriptContent = `
(function() {
  'use strict';
  
  // Mobile menu toggle
  var mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  var mobileNav = document.getElementById('mobile-nav');
  
  if (mobileMenuToggle && mobileNav) {
    mobileMenuToggle.addEventListener('click', function() {
      var expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', !expanded);
      mobileNav.classList.toggle('hidden');
    });
  }
  
  // Search toggle
  var searchToggle = document.querySelector('.search-toggle');
  var searchForm = document.getElementById('search-form');
  
  if (searchToggle && searchForm) {
    searchToggle.addEventListener('click', function() {
      var expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', !expanded);
      searchForm.classList.toggle('hidden');
      if (!expanded) {
        var input = searchForm.querySelector('input[type="search"]');
        if (input) input.focus();
      }
    });
  }
  
  // FAQ accordion
  var faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(function(question) {
    question.addEventListener('click', function() {
      var expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', !expanded);
    });
  });
  
  // Sticky header shadow on scroll
  var header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 10) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }
})();
`;

  return createElement('script', { type: 'text/javascript' }, [scriptContent]);
}


/**
 * Creates the complete Blogger theme XML structure
 * Requirements: 7.1, 10.1 - valid Blogger XML with proper namespaces
 */
export function createCompleteTheme(): XmlElement {
  return createElement('html', createNamespaceDeclarations(), [
    createCompleteHead(),
    createThemeSkin(),
    createBodyContent(),
  ]);
}

/**
 * Generates the complete theme XML string
 * Requirements: 7.1, 10.1, 10.2, 10.4, 12.3, 12.4, 12.5, 12.6
 */
export function generateCompleteThemeXml(): string {
  const root = createCompleteTheme();
  const seoComments = generateSeoDocumentationComments();
  // Insert SEO documentation comments as XML comment before the html element
  return `${xmlDeclaration()}\n<!--${seoComments}-->\n${serializeElement(root)}`;
}

/**
 * Validates that the theme XML has proper Blogger structure
 * Requirements: 7.1, 10.1
 */
export function validateThemeStructure(themeXml: string): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  // Check XML declaration
  if (!themeXml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')) {
    errors.push('Missing or invalid XML declaration');
  }

  // Check namespace declarations
  if (!themeXml.includes(`xmlns:b="${BLOGGER_NAMESPACES.b}"`)) {
    errors.push('Missing b namespace declaration');
  }
  if (!themeXml.includes(`xmlns:data="${BLOGGER_NAMESPACES.data}"`)) {
    errors.push('Missing data namespace declaration');
  }
  if (!themeXml.includes(`xmlns:expr="${BLOGGER_NAMESPACES.expr}"`)) {
    errors.push('Missing expr namespace declaration');
  }

  // Check for required sections
  if (!themeXml.includes('<b:skin')) {
    errors.push('Missing b:skin element');
  }
  if (!themeXml.includes('<b:section')) {
    errors.push('Missing b:section elements');
  }

  // Check for required section IDs
  // Note: Footer now uses multiple column sections (footer-col-1 through footer-col-4)
  // and a footer-credits section instead of a single 'footer' section
  // Custom SEO section added per Requirements 12.1
  // Ad sections added per Requirements 10.1
  const requiredSections = [
    'header',
    'main-content',
    'sidebar',
    'footer-col-1',
    'footer-col-2',
    'footer-col-3',
    'footer-col-4',
    'footer-credits',
    'custom-seo',
    // Ad sections per Requirements 10.1
    'ad-header',
    'ad-in-content',
    'ad-footer'
  ];
  for (const sectionId of requiredSections) {
    if (!themeXml.includes(`id="${sectionId}"`)) {
      errors.push(`Missing section with id="${sectionId}"`);
    }
  }

  // Check for CDATA in b:skin
  if (!themeXml.includes('<![CDATA[')) {
    errors.push('Missing CDATA section in b:skin');
  }

  // Check for properly closed tags (basic check)
  const openHtml = (themeXml.match(/<html/g) || []).length;
  const closeHtml = (themeXml.match(/<\/html>/g) || []).length;
  if (openHtml !== closeHtml) {
    errors.push('Mismatched html tags');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Checks if theme has all required Variable tags
 * Requirements: 7.2
 */
export function hasRequiredVariables(themeXml: string): boolean {
  const requiredVariables = [
    'color.primary',
    'color.secondary',
    'color.background',
    'color.text',
    'font.body',
    'font.heading',
  ];

  return requiredVariables.every(varName =>
    themeXml.includes(`name="${varName}"`)
  );
}

/**
 * Checks if theme has all required b:section elements
 * Requirements: 7.3, 2.1, 2.2, 12.1, 10.1
 * 
 * Note: Footer now uses multiple column sections (footer-col-1 through footer-col-4)
 * and a footer-credits section instead of a single 'footer' section
 * Custom SEO section added per Requirements 12.1
 * Ad sections added per Requirements 10.1
 */
export function hasRequiredSections(themeXml: string): boolean {
  const requiredSections = [
    'header',
    'main-content',
    'sidebar',
    // Footer column sections per Requirements 2.1
    'footer-col-1',
    'footer-col-2',
    'footer-col-3',
    'footer-col-4',
    // Footer credits section per Requirements 2.2
    'footer-credits',
    // Custom SEO section per Requirements 12.1
    'custom-seo',
    // Ad sections per Requirements 10.1
    'ad-header',
    'ad-in-content',
    'ad-footer'
  ];

  return requiredSections.every(sectionId => {
    // Check for b:section with this id
    const regex = new RegExp(`<b:section[^>]*id="${sectionId}"`, 'i');
    return regex.test(themeXml);
  });
}

/**
 * Extracts all b:section IDs from theme XML
 */
export function extractSectionIds(themeXml: string): string[] {
  const ids: string[] = [];
  const regex = /<b:section[^>]*id="([^"]+)"/g;
  let match;

  while ((match = regex.exec(themeXml)) !== null) {
    ids.push(match[1]);
  }

  return ids;
}

/**
 * Extracts all Variable names from theme XML
 */
export function extractVariableNames(themeXml: string): string[] {
  const names: string[] = [];
  const regex = /<Variable[^>]*name="([^"]+)"/g;
  let match;

  while ((match = regex.exec(themeXml)) !== null) {
    names.push(match[1]);
  }

  return names;
}
