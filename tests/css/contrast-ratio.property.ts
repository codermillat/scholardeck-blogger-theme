/**
 * Property Test: Text Contrast Ratio Compliance
 * **Feature: blogger-education-theme, Property 17: Text Contrast Ratio Compliance**
 * **Validates: Requirements 9.1**
 * 
 * For any text color and background color pair in the theme CSS,
 * the contrast ratio should be at least 4.5:1.
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
  calculateContrastRatio,
  getThemeColorPairs,
  parseColor,
  getRelativeLuminance,
  MIN_CONTRAST_RATIO,
} from '../../src/css/styles.js';

// Arbitrary for valid hex colors
const hexColorArb = fc.hexaString({ minLength: 6, maxLength: 6 }).map(hex => `#${hex}`);

// Arbitrary for RGB values
const rgbArb = fc.record({
  r: fc.integer({ min: 0, max: 255 }),
  g: fc.integer({ min: 0, max: 255 }),
  b: fc.integer({ min: 0, max: 255 }),
});

describe('Text Contrast Ratio Compliance', () => {
  /**
   * Property 17: All theme color pairs meet WCAG AA contrast ratio
   * For any text/background color pair in the theme, contrast ratio >= 4.5:1
   */
  it('all theme color pairs meet minimum contrast ratio of 4.5:1', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const colorPairs = getThemeColorPairs();
        
        for (const pair of colorPairs) {
          const ratio = calculateContrastRatio(pair.foreground, pair.background);
          expect(ratio).toBeGreaterThanOrEqual(MIN_CONTRAST_RATIO);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 17: Contrast ratio calculation is symmetric
   * The contrast ratio between A and B should equal the ratio between B and A
   */
  it('contrast ratio calculation is symmetric', () => {
    fc.assert(
      fc.property(hexColorArb, hexColorArb, (color1, color2) => {
        const ratio1 = calculateContrastRatio(color1, color2);
        const ratio2 = calculateContrastRatio(color2, color1);
        
        // Should be equal (within floating point tolerance)
        expect(Math.abs(ratio1 - ratio2)).toBeLessThan(0.0001);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 17: Contrast ratio is always >= 1
   * The minimum possible contrast ratio is 1:1 (same color)
   */
  it('contrast ratio is always at least 1', () => {
    fc.assert(
      fc.property(hexColorArb, hexColorArb, (fg, bg) => {
        const ratio = calculateContrastRatio(fg, bg);
        expect(ratio).toBeGreaterThanOrEqual(1);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 17: Same color has contrast ratio of 1
   */
  it('same color has contrast ratio of 1', () => {
    fc.assert(
      fc.property(hexColorArb, (color) => {
        const ratio = calculateContrastRatio(color, color);
        expect(ratio).toBeCloseTo(1, 5);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 17: Black on white has maximum contrast
   * Black (#000000) on white (#ffffff) should have ratio of 21:1
   */
  it('black on white has contrast ratio of 21:1', () => {
    const ratio = calculateContrastRatio('#000000', '#ffffff');
    expect(ratio).toBeCloseTo(21, 0);
  });

  /**
   * Property 17: Relative luminance is between 0 and 1
   */
  it('relative luminance is always between 0 and 1', () => {
    fc.assert(
      fc.property(rgbArb, (rgb) => {
        const luminance = getRelativeLuminance(rgb);
        expect(luminance).toBeGreaterThanOrEqual(0);
        expect(luminance).toBeLessThanOrEqual(1);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 17: Color parsing handles 3 and 6 digit hex
   */
  it('color parsing handles both 3 and 6 digit hex colors', () => {
    // 3-digit hex
    const rgb3 = parseColor('#fff');
    expect(rgb3).toEqual({ r: 255, g: 255, b: 255 });
    
    // 6-digit hex
    const rgb6 = parseColor('#ffffff');
    expect(rgb6).toEqual({ r: 255, g: 255, b: 255 });
    
    // Without hash
    const rgbNoHash = parseColor('000000');
    expect(rgbNoHash).toEqual({ r: 0, g: 0, b: 0 });
  });

  /**
   * Property 17: MIN_CONTRAST_RATIO constant is correctly set
   */
  it('MIN_CONTRAST_RATIO constant is 4.5', () => {
    expect(MIN_CONTRAST_RATIO).toBe(4.5);
  });
});
