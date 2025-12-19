/**
 * Property Test: Touch Target Minimum Size
 * **Feature: blogger-education-theme, Property 23: Touch Target Minimum Size**
 * **Validates: Requirements 1.4**
 * 
 * For any interactive element (button, link) in mobile CSS,
 * the minimum dimensions should be 44x44 pixels.
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
  generateInteractiveStyles,
  generateFullStylesheet,
  extractMinDimensions,
  parseSizeToPixels,
  MIN_TOUCH_TARGET_SIZE,
} from '../../src/css/styles.js';

// Interactive element selectors that must meet touch target size
const INTERACTIVE_SELECTORS = [
  'button',
  '.btn',
  '[role="button"]',
  'a.touch-target',
  'nav a',
  'input',
  'textarea',
  'select',
];

describe('Touch Target Minimum Size', () => {
  /**
   * Property 23: Interactive elements have minimum 44px height
   * All buttons, links, and form inputs should have min-height >= 44px
   */
  it('interactive elements have min-height of at least 44px', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const css = generateInteractiveStyles();
        const dimensions = extractMinDimensions(css);
        
        // Check that interactive elements have min-height defined
        const interactiveWithMinHeight = dimensions.filter(d => 
          INTERACTIVE_SELECTORS.some(sel => d.selector.includes(sel.replace(/[[\]"]/g, '')))
        );
        
        // Should have at least some interactive elements with min-height
        expect(interactiveWithMinHeight.length).toBeGreaterThan(0);
        
        // All should meet minimum size
        for (const dim of interactiveWithMinHeight) {
          if (dim.minHeight) {
            const heightPx = parseSizeToPixels(dim.minHeight);
            if (heightPx !== null) {
              expect(heightPx).toBeGreaterThanOrEqual(MIN_TOUCH_TARGET_SIZE);
            }
          }
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 23: Interactive elements have minimum 44px width
   * All buttons and form inputs should have min-width >= 44px
   */
  it('interactive elements have min-width of at least 44px', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const css = generateInteractiveStyles();
        const dimensions = extractMinDimensions(css);
        
        // Check that interactive elements have min-width defined
        const interactiveWithMinWidth = dimensions.filter(d => 
          INTERACTIVE_SELECTORS.some(sel => d.selector.includes(sel.replace(/[[\]"]/g, '')))
        );
        
        // All should meet minimum size
        for (const dim of interactiveWithMinWidth) {
          if (dim.minWidth) {
            const widthPx = parseSizeToPixels(dim.minWidth);
            if (widthPx !== null) {
              expect(widthPx).toBeGreaterThanOrEqual(MIN_TOUCH_TARGET_SIZE);
            }
          }
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 23: Full stylesheet contains touch target declarations
   */
  it('full stylesheet specifies 44px minimum dimensions for interactive elements', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const css = generateFullStylesheet();
        
        // Should contain the minimum touch target size
        expect(css).toContain(`min-height: ${MIN_TOUCH_TARGET_SIZE}px`);
        expect(css).toContain(`min-width: ${MIN_TOUCH_TARGET_SIZE}px`);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 23: Button elements have touch-friendly dimensions
   */
  it('button elements have both min-height and min-width of 44px', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const css = generateInteractiveStyles();
        const dimensions = extractMinDimensions(css);
        
        // Find button-related selectors
        const buttonDims = dimensions.find(d => 
          d.selector.includes('button') || d.selector.includes('.btn')
        );
        
        expect(buttonDims).toBeDefined();
        expect(buttonDims!.minHeight).toBeDefined();
        expect(buttonDims!.minWidth).toBeDefined();
        
        const heightPx = parseSizeToPixels(buttonDims!.minHeight!);
        const widthPx = parseSizeToPixels(buttonDims!.minWidth!);
        
        expect(heightPx).toBe(MIN_TOUCH_TARGET_SIZE);
        expect(widthPx).toBe(MIN_TOUCH_TARGET_SIZE);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 23: Form inputs have touch-friendly height
   */
  it('form inputs have min-height of 44px', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const css = generateInteractiveStyles();
        const dimensions = extractMinDimensions(css);
        
        // Find input-related selectors
        const inputDims = dimensions.find(d => 
          d.selector.includes('input') || 
          d.selector.includes('textarea') || 
          d.selector.includes('select')
        );
        
        expect(inputDims).toBeDefined();
        expect(inputDims!.minHeight).toBeDefined();
        
        const heightPx = parseSizeToPixels(inputDims!.minHeight!);
        expect(heightPx).toBe(MIN_TOUCH_TARGET_SIZE);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 23: MIN_TOUCH_TARGET_SIZE constant meets WCAG minimum
   * The constant should be at least 44px per WCAG 2.1 guidelines
   */
  it('MIN_TOUCH_TARGET_SIZE constant meets WCAG minimum of 44px', () => {
    expect(MIN_TOUCH_TARGET_SIZE).toBeGreaterThanOrEqual(44);
  });
});
