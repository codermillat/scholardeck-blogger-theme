/**
 * Property Test: Footer Credits Widget is Editable
 * **Feature: theme-customization-flexibility, Property 2: Footer Credits Widget is Editable**
 * **Validates: Requirements 2.2, 2.3**
 * 
 * For any generated theme XML, the footer-credits section SHALL contain a Text or HTML widget
 * that renders only when data:content is non-empty, with no hardcoded default attribution text.
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { serializeElement } from '../../src/xml/builder.js';
import {
  createFooterSection,
  createFooterCreditsSection,
  getFooterCreditsSectionId,
} from '../../src/sections/footer.js';

describe('Footer Credits Editability - Property 2', () => {
  /**
   * Property 2: Footer credits section exists with correct ID
   * For any generated footer, there must be a b:section with id="footer-credits"
   * **Validates: Requirements 2.2**
   */
  it('footer-credits section has b:section with id="footer-credits"', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const footerCreditsSection = createFooterCreditsSection();
        const xml = serializeElement(footerCreditsSection);
        
        // Verify b:section with id="footer-credits" exists
        expect(xml).toContain('<b:section');
        expect(xml).toContain('id="footer-credits"');
        expect(xml).toContain('class="footer-credits-section"');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 2: Footer credits section allows adding widgets via Layout
   * For any generated footer credits section, showaddelement must be "yes"
   * **Validates: Requirements 2.2**
   */
  it('footer-credits section has showaddelement="yes"', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const footerCreditsSection = createFooterCreditsSection();
        const xml = serializeElement(footerCreditsSection);
        
        // Verify showaddelement="yes" for Layout interface access
        expect(xml).toContain('showaddelement="yes"');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 2: Footer credits contains a Text widget
   * For any generated footer credits section, it must contain a Text widget
   * **Validates: Requirements 2.2**
   */
  it('footer-credits section contains a Text widget', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const footerCreditsSection = createFooterCreditsSection();
        const xml = serializeElement(footerCreditsSection);
        
        // Verify Text widget exists
        expect(xml).toContain('<b:widget');
        expect(xml).toContain('type="Text"');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 2: Footer credits widget only renders when content is non-empty
   * For any generated footer credits section, the widget must have conditional rendering
   * based on data:content being non-empty
   * **Validates: Requirements 2.2, 2.3**
   */
  it('footer-credits widget only renders when data:content is non-empty', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const footerCreditsSection = createFooterCreditsSection();
        const xml = serializeElement(footerCreditsSection);
        
        // Verify conditional rendering based on content
        expect(xml).toContain('b:if');
        expect(xml).toContain('data:content');
        // The condition should check for non-empty content
        expect(xml).toMatch(/cond='data:content\s*!=\s*""'/);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 2: Footer credits has NO hardcoded default attribution text
   * For any generated footer credits section, there must be no hardcoded "Powered by",
   * "Theme by", or other default attribution text
   * **Validates: Requirements 2.3**
   */
  it('footer-credits has no hardcoded default attribution text', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const footerCreditsSection = createFooterCreditsSection();
        const xml = serializeElement(footerCreditsSection);
        
        // Verify no hardcoded attribution text
        const lowerXml = xml.toLowerCase();
        expect(lowerXml).not.toContain('powered by');
        expect(lowerXml).not.toContain('theme by');
        expect(lowerXml).not.toContain('designed by');
        expect(lowerXml).not.toContain('created by');
        expect(lowerXml).not.toContain('built with');
        expect(lowerXml).not.toContain('made with');
        
        // Verify no b:else fallback with default text
        // The widget should NOT have a b:else that provides default content
        const hasElseWithContent = xml.includes('<b:else') && 
          (xml.includes('Powered') || xml.includes('Theme') || xml.includes('Attribution'));
        expect(hasElseWithContent).toBe(false);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 2: Footer credits section ID is correctly returned by helper function
   * **Validates: Requirements 2.2**
   */
  it('getFooterCreditsSectionId returns correct section ID', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const sectionId = getFooterCreditsSectionId();
        expect(sectionId).toBe('footer-credits');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 2: Complete footer includes footer-credits section
   * For any generated complete footer, the footer-credits section must be present
   * **Validates: Requirements 2.2, 2.3**
   */
  it('complete footer includes footer-credits section', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const footerSection = createFooterSection();
        const xml = serializeElement(footerSection);
        
        // Verify footer-credits section is included in complete footer
        expect(xml).toContain('id="footer-credits"');
        expect(xml).toContain('class="footer-credits-section"');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 2: Footer credits widget uses data:content for user-editable content
   * For any generated footer credits section, the widget must use data:content
   * to display user-provided content
   * **Validates: Requirements 2.2**
   */
  it('footer-credits widget uses data:content for user-editable content', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const footerCreditsSection = createFooterCreditsSection();
        const xml = serializeElement(footerCreditsSection);
        
        // Verify data:content is used to display user content
        expect(xml).toContain('<data:content');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 2: Footer credits section is within footer element
   * For any generated complete footer, the footer-credits section must be
   * properly nested within the footer structure
   * **Validates: Requirements 2.2**
   */
  it('footer-credits section is within footer element', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const footerSection = createFooterSection();
        const xml = serializeElement(footerSection);
        
        // Verify footer element contains footer-credits
        expect(xml).toContain('<footer');
        expect(xml).toContain('role="contentinfo"');
        
        // Footer credits should appear after footer columns wrapper
        const footerCreditsIndex = xml.indexOf('id="footer-credits"');
        const footerColumnsIndex = xml.indexOf('footer-columns-wrapper');
        expect(footerCreditsIndex).toBeGreaterThan(footerColumnsIndex);
      }),
      { numRuns: 100 }
    );
  });
});
