/**
 * Property Test: Font Display Swap
 * **Feature: blogger-education-theme, Property 22: Font Display Swap**
 * **Validates: Requirements 2.5**
 * 
 * For any @font-face rule or Google Fonts link in the theme, 
 * font-display: swap should be specified.
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
  createHeadSection,
  createGoogleFontsLink,
  createGoogleFontsPreconnect,
  hasGoogleFontsWithSwap,
  hasGoogleFontsPreconnect,
} from '../../src/sections/head.js';
import { generateGoogleFontsLink } from '../../src/css/styles.js';

describe('Font Display Swap', () => {
  /**
   * Property 22: Google Fonts link includes display=swap parameter
   * For any generated Google Fonts link, the URL should include display=swap
   */
  it('Google Fonts link includes display=swap parameter', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const fontsLink = createGoogleFontsLink();
        
        expect(fontsLink.tag).toBe('link');
        expect(fontsLink.attributes?.rel).toBe('stylesheet');
        
        const href = fontsLink.attributes?.href as string;
        expect(href).toContain('fonts.googleapis.com');
        expect(href).toContain('display=swap');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 22: Head section contains Google Fonts with display=swap
   * For any generated head section, Google Fonts should use display=swap
   */
  it('head section contains Google Fonts with display=swap', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const head = createHeadSection();
        
        expect(hasGoogleFontsWithSwap(head)).toBe(true);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 22: Head section contains preconnect hints for Google Fonts
   * For any generated head section, there should be preconnect hints
   */
  it('head section contains preconnect hints for Google Fonts', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const head = createHeadSection();
        
        expect(hasGoogleFontsPreconnect(head)).toBe(true);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 22: Preconnect hints include both googleapis and gstatic
   * For optimal performance, both domains should have preconnect hints
   */
  it('preconnect hints include both googleapis and gstatic domains', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const preconnects = createGoogleFontsPreconnect();
        
        expect(preconnects.length).toBe(2);
        
        const hrefs = preconnects.map(p => p.attributes?.href);
        expect(hrefs).toContain('https://fonts.googleapis.com');
        expect(hrefs).toContain('https://fonts.gstatic.com');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 22: Gstatic preconnect has crossorigin attribute
   * The gstatic preconnect should have crossorigin for CORS
   */
  it('gstatic preconnect has crossorigin attribute', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const preconnects = createGoogleFontsPreconnect();
        
        const gstaticPreconnect = preconnects.find(
          p => p.attributes?.href === 'https://fonts.gstatic.com'
        );
        
        expect(gstaticPreconnect).toBeDefined();
        expect(gstaticPreconnect!.attributes?.crossorigin).toBe('anonymous');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 22: CSS styles module also provides Google Fonts with display=swap
   * The CSS module's font link should also include display=swap
   */
  it('CSS styles module Google Fonts link includes display=swap', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const fontsHtml = generateGoogleFontsLink();
        
        expect(fontsHtml).toContain('fonts.googleapis.com');
        expect(fontsHtml).toContain('display=swap');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 22: Google Fonts link loads Inter and Poppins fonts
   * The theme should load the specified font families
   */
  it('Google Fonts link loads Inter and Poppins fonts', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const fontsLink = createGoogleFontsLink();
        const href = fontsLink.attributes?.href as string;
        
        expect(href).toContain('Inter');
        expect(href).toContain('Poppins');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 22: Google Fonts link loads required font weights
   * The theme should load weights 400, 500, 600, 700 for proper typography
   */
  it('Google Fonts link loads required font weights', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const fontsLink = createGoogleFontsLink();
        const href = fontsLink.attributes?.href as string;
        
        // Inter should have weights 400, 500, 600, 700
        expect(href).toMatch(/Inter:wght@[\d;]*400/);
        expect(href).toMatch(/Inter:wght@[\d;]*500/);
        expect(href).toMatch(/Inter:wght@[\d;]*600/);
        expect(href).toMatch(/Inter:wght@[\d;]*700/);
        
        // Poppins should have weights 500, 600, 700
        expect(href).toMatch(/Poppins:wght@[\d;]*500/);
        expect(href).toMatch(/Poppins:wght@[\d;]*600/);
        expect(href).toMatch(/Poppins:wght@[\d;]*700/);
      }),
      { numRuns: 100 }
    );
  });
});
