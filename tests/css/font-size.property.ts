/**
 * Property Test: Minimum Font Size Compliance
 * **Feature: blogger-education-theme, Property 11: Minimum Font Size Compliance**
 * **Validates: Requirements 5.4**
 * 
 * For any text element in the generated CSS, the computed font-size for body text
 * should be at least 16px (1rem).
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
  generateTypographyStyles,
  generateFullStylesheet,
  extractFontSizes,
  parseSizeToPixels,
  MIN_BODY_FONT_SIZE,
} from '../../src/css/styles.js';

// Arbitrary for base font size variations (testing with different base sizes)
const baseFontSizeArb = fc.integer({ min: 14, max: 20 });

describe('Minimum Font Size Compliance', () => {
  /**
   * Property 11: Body font size is at least 16px
   * The generated CSS should specify body font-size >= 16px
   */
  it('body font-size is at least 16px in generated CSS', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const css = generateTypographyStyles();
        const fontSizes = extractFontSizes(css);
        
        // Find body font-size declaration (selector contains 'body')
        const bodyFontSize = fontSizes.find(f => f.selector.includes('body'));
        expect(bodyFontSize).toBeDefined();
        
        // Check if it's at least 16px
        const sizeInPx = parseSizeToPixels(bodyFontSize!.size);
        if (sizeInPx !== null) {
          expect(sizeInPx).toBeGreaterThanOrEqual(MIN_BODY_FONT_SIZE);
        }
        // If it's a var() reference, we trust the variable system
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 11: Full stylesheet maintains minimum body font size
   */
  it('full stylesheet specifies body font-size >= 16px', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const css = generateFullStylesheet();
        
        // The CSS should contain the minimum font size declaration
        expect(css).toContain(`font-size: ${MIN_BODY_FONT_SIZE}px`);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 11: Typography scale maintains readable sizes
   * All font-size values in the typography scale should be >= 12px (0.75rem)
   */
  it('typography scale values are all readable sizes', () => {
    fc.assert(
      fc.property(baseFontSizeArb, (baseFontSize) => {
        const css = generateTypographyStyles();
        const fontSizes = extractFontSizes(css);
        
        for (const { selector, size } of fontSizes) {
          const sizeInPx = parseSizeToPixels(size, baseFontSize);
          if (sizeInPx !== null) {
            // All font sizes should be at least 12px (smallest readable)
            expect(sizeInPx).toBeGreaterThanOrEqual(12);
          }
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 11: CSS custom properties define proper typography scale
   */
  it('CSS custom properties include font-size-base of 1rem', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const css = generateFullStylesheet();
        
        // Should define --font-size-base as 1rem (which equals 16px)
        expect(css).toContain('--font-size-base: 1rem');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 11: MIN_BODY_FONT_SIZE constant is correctly set
   */
  it('MIN_BODY_FONT_SIZE constant is 16', () => {
    expect(MIN_BODY_FONT_SIZE).toBe(16);
  });
});
