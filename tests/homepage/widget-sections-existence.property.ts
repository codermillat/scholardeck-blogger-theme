/**
 * Property Test: Widget Sections Exist for All Customizable Areas
 * **Feature: theme-customization-flexibility, Property 1: Widget Sections Exist for All Customizable Areas**
 * **Validates: Requirements 1.1, 2.1, 4.1, 9.1, 10.1, 12.1**
 * 
 * For any generated theme XML, the output SHALL contain b:section elements with IDs for:
 * hero, featured, stats, latest-posts, sidebar, footer, and other customizable areas.
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
  createSection,
  createElement,
  serializeElement,
  generateThemeXml,
  createBloggerRoot,
} from '../../src/xml/builder.js';
import {
  createHeroSection,
  createFeaturedGuidesSection,
  createTrustIndicatorsSection,
  createLatestPostsSection,
  createHomepageTemplate,
} from '../../src/sections/homepage.js';
import { createSidebarSection } from '../../src/sections/sidebar.js';
import { createFooterSection } from '../../src/sections/footer.js';

// Required homepage section IDs per Requirements 1.1
const HOMEPAGE_SECTION_IDS = ['hero', 'featured', 'stats', 'latest-posts'] as const;

// All required section IDs per Property 1 (design document)
const ALL_REQUIRED_SECTION_IDS = [
  'hero',
  'featured', 
  'stats',
  'latest-posts',
  'sidebar',
  'footer-col-1',
  'footer-col-2',
  'footer-col-3',
  'footer-col-4',
  'footer-credits',
  'custom-seo',
] as const;

describe('Widget Sections Existence - Property 1', () => {
  /**
   * Property 1: Hero section exists with correct ID and showaddelement attribute
   * For any generated hero section, there must be a b:section with id="hero" and showaddelement="yes"
   * **Validates: Requirements 1.1**
   */
  it('hero section has b:section with id="hero" and showaddelement="yes"', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const heroSection = createHeroSection();
        const xml = serializeElement(heroSection);
        
        // Verify b:section with id="hero" exists
        expect(xml).toContain('<b:section');
        expect(xml).toContain('id="hero"');
        expect(xml).toContain('showaddelement="yes"');
        expect(xml).toContain('class="hero-section"');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 1: Featured section exists with correct ID and showaddelement attribute
   * For any generated featured section, there must be a b:section with id="featured" and showaddelement="yes"
   * **Validates: Requirements 1.1**
   */
  it('featured section has b:section with id="featured" and showaddelement="yes"', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const featuredSection = createFeaturedGuidesSection();
        const xml = serializeElement(featuredSection);
        
        // Verify b:section with id="featured" exists
        expect(xml).toContain('<b:section');
        expect(xml).toContain('id="featured"');
        expect(xml).toContain('showaddelement="yes"');
        expect(xml).toContain('class="featured-section"');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 1: Stats section exists with correct ID and showaddelement attribute
   * For any generated stats section, there must be a b:section with id="stats" and showaddelement="yes"
   * **Validates: Requirements 1.1**
   */
  it('stats section has b:section with id="stats" and showaddelement="yes"', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const statsSection = createTrustIndicatorsSection();
        const xml = serializeElement(statsSection);
        
        // Verify b:section with id="stats" exists
        expect(xml).toContain('<b:section');
        expect(xml).toContain('id="stats"');
        expect(xml).toContain('showaddelement="yes"');
        expect(xml).toContain('class="stats-section"');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 1: Latest posts section exists with correct ID and showaddelement attribute
   * For any generated latest posts section, there must be a b:section with id="latest-posts" and showaddelement="yes"
   * **Validates: Requirements 1.1**
   */
  it('latest-posts section has b:section with id="latest-posts" and showaddelement="yes"', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const latestPostsSection = createLatestPostsSection();
        const xml = serializeElement(latestPostsSection);
        
        // Verify b:section with id="latest-posts" exists
        expect(xml).toContain('<b:section');
        expect(xml).toContain('id="latest-posts"');
        expect(xml).toContain('showaddelement="yes"');
        expect(xml).toContain('class="latest-posts-section"');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 1: Sidebar section exists with correct ID
   * For any generated sidebar section, there must be a b:section with id="sidebar"
   * **Validates: Requirements 4.1**
   */
  it('sidebar section has b:section with id="sidebar"', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const sidebarSection = createSidebarSection();
        const xml = serializeElement(sidebarSection);
        
        // Verify b:section with id="sidebar" exists
        expect(xml).toContain('<b:section');
        expect(xml).toContain('id="sidebar"');
        expect(xml).toContain('class="sidebar-widgets"');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 1: Footer column sections exist with correct IDs
   * For any generated footer section, there must be b:section elements for footer columns
   * and footer credits per the design document
   * **Validates: Requirements 2.1, 2.2**
   */
  it('footer section has b:section elements for footer columns and credits', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const footerSection = createFooterSection();
        const xml = serializeElement(footerSection);
        
        // Verify footer column sections exist (footer-col-1 through footer-col-4)
        expect(xml).toContain('<b:section');
        expect(xml).toContain('id="footer-col-1"');
        expect(xml).toContain('id="footer-col-2"');
        expect(xml).toContain('id="footer-col-3"');
        expect(xml).toContain('id="footer-col-4"');
        
        // Verify footer credits section exists
        expect(xml).toContain('id="footer-credits"');
        expect(xml).toContain('class="footer-credits-section"');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 1: All homepage sections are independent b:section elements
   * For any generated homepage, each section should be a separate b:section element
   * **Validates: Requirements 1.1, 1.2, 1.3**
   */
  it('all homepage sections are independent b:section elements', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const homepageTemplate = createHomepageTemplate();
        const xml = serializeElement(homepageTemplate);
        
        // Count b:section elements - should have at least 4 for homepage sections
        const sectionMatches = xml.match(/<b:section/g) || [];
        expect(sectionMatches.length).toBeGreaterThanOrEqual(4);
        
        // Verify all homepage section IDs are present
        for (const sectionId of HOMEPAGE_SECTION_IDS) {
          expect(xml).toContain(`id="${sectionId}"`);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 1: Homepage sections contain widgets
   * For any generated homepage section, it should contain b:widget elements
   * **Validates: Requirements 1.3**
   */
  it('homepage sections contain b:widget elements', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const heroSection = createHeroSection();
        const featuredSection = createFeaturedGuidesSection();
        const statsSection = createTrustIndicatorsSection();
        const latestPostsSection = createLatestPostsSection();
        
        // Each section should contain at least one widget
        expect(serializeElement(heroSection)).toContain('<b:widget');
        expect(serializeElement(featuredSection)).toContain('<b:widget');
        expect(serializeElement(statsSection)).toContain('<b:widget');
        expect(serializeElement(latestPostsSection)).toContain('<b:widget');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 1: Each b:section ID is unique
   * For any theme with multiple sections, each b:section ID must be unique
   * **Validates: Requirements 1.1**
   */
  it('each homepage b:section has a unique ID', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const homepageTemplate = createHomepageTemplate();
        const xml = serializeElement(homepageTemplate);
        
        // Extract only b:section IDs (not widget or includable IDs)
        const sectionIdMatches = xml.match(/<b:section[^>]*id="([^"]+)"/g) || [];
        const sectionIds = sectionIdMatches.map(match => {
          const idMatch = match.match(/id="([^"]+)"/);
          return idMatch ? idMatch[1] : '';
        }).filter(id => id !== '');
        
        // Check for uniqueness among section IDs
        const uniqueSectionIds = new Set(sectionIds);
        expect(uniqueSectionIds.size).toBe(sectionIds.length);
        
        // Verify all expected homepage section IDs are present
        for (const expectedId of HOMEPAGE_SECTION_IDS) {
          expect(sectionIds).toContain(expectedId);
        }
      }),
      { numRuns: 100 }
    );
  });
});
