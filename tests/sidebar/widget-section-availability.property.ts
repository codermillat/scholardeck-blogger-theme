/**
 * Property Test: Widget Section Availability
 * **Feature: blogger-education-theme, Property 14: Widget Section Availability**
 * **Validates: Requirements 7.3**
 * 
 * For any generated theme XML, there should be b:section elements with ids
 * for header, main/content, sidebar, and footer areas.
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
  createBloggerRoot,
  createSection,
  createElement,
  serializeElement,
  generateThemeXml,
} from '../../src/xml/builder.js';
import { createHeaderSection } from '../../src/sections/header.js';
import { createMainContentSection } from '../../src/sections/main-content.js';
import { createSidebarSection, generateSidebarHtml } from '../../src/sections/sidebar.js';

// Required section IDs per Requirements 7.3
const REQUIRED_SECTION_IDS = ['header', 'main-content', 'sidebar', 'footer'] as const;

// Arbitrary for generating random content within sections
const contentArb = fc.array(
  fc.string({ minLength: 1, maxLength: 50 }).filter(s => /^[a-zA-Z0-9\s]+$/.test(s)),
  { minLength: 0, maxLength: 3 }
);

describe('Widget Section Availability', () => {
  /**
   * Property 14: Sidebar section contains b:section element with correct id
   * For any generated sidebar, there must be a b:section with id="sidebar"
   */
  it('sidebar section contains b:section element with id="sidebar"', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const sidebarHtml = generateSidebarHtml();
        
        // Verify b:section with id="sidebar" exists
        expect(sidebarHtml).toContain('<b:section');
        expect(sidebarHtml).toContain('id="sidebar"');
        expect(sidebarHtml).toContain('class="sidebar-widgets"');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 14: Sidebar section is wrapped in aside element with proper role
   * For any generated sidebar, it should be wrapped in an aside element
   */
  it('sidebar section is wrapped in aside element with complementary role', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const sidebarHtml = generateSidebarHtml();
        
        // Verify aside wrapper with proper attributes
        expect(sidebarHtml).toContain('<aside');
        expect(sidebarHtml).toContain('class="sidebar"');
        expect(sidebarHtml).toContain('role="complementary"');
        expect(sidebarHtml).toContain('aria-label="Sidebar"');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 14: Complete theme structure has all required section IDs
   * For any complete theme, header, main-content, sidebar, and footer sections must exist
   */
  it('complete theme structure has all required section IDs', () => {
    fc.assert(
      fc.property(contentArb, () => {
        // Create all required sections
        const headerSection = createSection('header', 'header-widgets');
        const mainSection = createSection('main-content', 'main-content-section');
        const sidebarSection = createSection('sidebar', 'sidebar-widgets');
        const footerSection = createSection('footer', 'footer-widgets');
        
        // Create body with all sections
        const body = createElement('body', undefined, [
          createElement('header', { role: 'banner' }, [headerSection]),
          createElement('main', { role: 'main' }, [mainSection]),
          createElement('aside', { role: 'complementary' }, [sidebarSection]),
          createElement('footer', { role: 'contentinfo' }, [footerSection]),
        ]);
        
        // Create complete theme
        const root = createBloggerRoot([body]);
        const themeXml = generateThemeXml(root);
        
        // Verify all required section IDs are present
        expect(themeXml).toContain('id="header"');
        expect(themeXml).toContain('id="main-content"');
        expect(themeXml).toContain('id="sidebar"');
        expect(themeXml).toContain('id="footer"');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 14: Sidebar section contains widget containers
   * For any generated sidebar, it should contain widget elements
   */
  it('sidebar section contains widget containers', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const sidebarHtml = generateSidebarHtml();
        
        // Verify widget containers are present
        expect(sidebarHtml).toContain('<b:widget');
        expect(sidebarHtml).toContain('type="BlogSearch"');
        expect(sidebarHtml).toContain('type="PopularPosts"');
        expect(sidebarHtml).toContain('type="Label"');
        expect(sidebarHtml).toContain('type="HTML"');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 14: Each section has unique ID
   * For any theme with multiple sections, each section ID must be unique
   */
  it('each section has unique ID in the theme', () => {
    fc.assert(
      fc.property(
        fc.array(fc.constantFrom(...REQUIRED_SECTION_IDS), { minLength: 1, maxLength: 4 }),
        (sectionIds) => {
          // Create sections with the given IDs
          const sections = sectionIds.map(id => createSection(id, `${id}-widgets`));
          
          // Create body with sections
          const body = createElement('body', undefined, sections);
          const root = createBloggerRoot([body]);
          const themeXml = generateThemeXml(root);
          
          // Count occurrences of each section ID
          const uniqueIds = new Set(sectionIds);
          for (const id of uniqueIds) {
            const regex = new RegExp(`id="${id}"`, 'g');
            const matches = themeXml.match(regex) || [];
            // Each unique ID should appear exactly once per occurrence in input
            const expectedCount = sectionIds.filter(s => s === id).length;
            expect(matches.length).toBe(expectedCount);
          }
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 14: Sidebar section structure is valid for Blogger
   * For any generated sidebar, the structure must follow Blogger's expected format
   */
  it('sidebar section structure follows Blogger format', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const sidebar = createSidebarSection();
        const xml = serializeElement(sidebar);
        
        // Verify proper nesting: aside > b:section > b:widget > b:includable
        expect(xml).toContain('<aside');
        expect(xml).toContain('<b:section');
        expect(xml).toContain('<b:widget');
        expect(xml).toContain('<b:includable');
        expect(xml).toContain('id="main"'); // includable id
        
        // Verify closing tags are present
        expect(xml).toContain('</b:includable>');
        expect(xml).toContain('</b:widget>');
        expect(xml).toContain('</b:section>');
        expect(xml).toContain('</aside>');
      }),
      { numRuns: 100 }
    );
  });
});
