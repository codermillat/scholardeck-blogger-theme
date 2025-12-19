/**
 * Property Test: Ad Container Height Reservation
 * **Feature: blogger-education-theme, Property 15: Ad Container Height Reservation**
 * **Validates: Requirements 8.2**
 * 
 * For any ad placement container in the CSS, there should be a min-height property
 * defined to prevent layout shift (CLS).
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
  generateAdPlacementStyles,
  generateFullStylesheet,
  extractMinDimensions,
  parseSizeToPixels,
} from '../../src/css/styles.js';

// Ad container selectors that must have min-height
const AD_CONTAINER_SELECTORS = [
  '.ad-container',
  '.ad-above-fold',
  '.ad-in-content',
  '.ad-sidebar',
];

// Minimum heights expected for each ad type (in pixels)
const MIN_AD_HEIGHTS = {
  'ad-above-fold': 90,
  'ad-in-content': 250,
  'ad-sidebar': 250,
  'ad-container': 250, // base container
};

describe('Ad Container Height Reservation', () => {
  /**
   * Property 15: Ad containers have min-height defined
   * All ad containers should have min-height to prevent CLS
   */
  it('ad containers have min-height property defined', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const css = generateAdPlacementStyles();
        const dimensions = extractMinDimensions(css);
        
        // Check that ad containers have min-height defined
        const adContainerDims = dimensions.filter(d =>
          AD_CONTAINER_SELECTORS.some(sel => d.selector.includes(sel.replace('.', '')))
        );
        
        // Should have at least some ad containers with min-height
        expect(adContainerDims.length).toBeGreaterThan(0);
        
        // All ad containers should have min-height defined
        for (const dim of adContainerDims) {
          expect(dim.minHeight).toBeDefined();
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 15: Base ad container has min-height of at least 90px
   * The base .ad-container class should have a reasonable min-height
   */
  it('base ad container has min-height of at least 90px', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const css = generateAdPlacementStyles();
        const dimensions = extractMinDimensions(css);
        
        // Find base ad-container
        const baseContainer = dimensions.find(d => 
          d.selector.includes('ad-container') && 
          !d.selector.includes('ad-above-fold') &&
          !d.selector.includes('ad-in-content') &&
          !d.selector.includes('ad-sidebar')
        );
        
        expect(baseContainer).toBeDefined();
        expect(baseContainer!.minHeight).toBeDefined();
        
        const heightPx = parseSizeToPixels(baseContainer!.minHeight!);
        if (heightPx !== null) {
          expect(heightPx).toBeGreaterThanOrEqual(90);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 15: Above-fold ad has appropriate min-height
   */
  it('above-fold ad container has min-height of at least 90px', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const css = generateAdPlacementStyles();
        const dimensions = extractMinDimensions(css);
        
        // Find above-fold ad container
        const aboveFoldContainer = dimensions.find(d => 
          d.selector.includes('ad-above-fold')
        );
        
        expect(aboveFoldContainer).toBeDefined();
        expect(aboveFoldContainer!.minHeight).toBeDefined();
        
        const heightPx = parseSizeToPixels(aboveFoldContainer!.minHeight!);
        if (heightPx !== null) {
          expect(heightPx).toBeGreaterThanOrEqual(MIN_AD_HEIGHTS['ad-above-fold']);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 15: In-content ad has appropriate min-height
   */
  it('in-content ad container has min-height of at least 250px', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const css = generateAdPlacementStyles();
        const dimensions = extractMinDimensions(css);
        
        // Find in-content ad container
        const inContentContainer = dimensions.find(d => 
          d.selector.includes('ad-in-content')
        );
        
        expect(inContentContainer).toBeDefined();
        expect(inContentContainer!.minHeight).toBeDefined();
        
        const heightPx = parseSizeToPixels(inContentContainer!.minHeight!);
        if (heightPx !== null) {
          expect(heightPx).toBeGreaterThanOrEqual(MIN_AD_HEIGHTS['ad-in-content']);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 15: Sidebar ad has appropriate min-height
   */
  it('sidebar ad container has min-height of at least 250px', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const css = generateAdPlacementStyles();
        const dimensions = extractMinDimensions(css);
        
        // Find sidebar ad container
        const sidebarContainer = dimensions.find(d => 
          d.selector.includes('ad-sidebar')
        );
        
        expect(sidebarContainer).toBeDefined();
        expect(sidebarContainer!.minHeight).toBeDefined();
        
        const heightPx = parseSizeToPixels(sidebarContainer!.minHeight!);
        if (heightPx !== null) {
          expect(heightPx).toBeGreaterThanOrEqual(MIN_AD_HEIGHTS['ad-sidebar']);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 15: Full stylesheet contains ad container height reservations
   */
  it('full stylesheet specifies min-height for ad containers', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const css = generateFullStylesheet();
        
        // Should contain min-height declarations for ad containers
        expect(css).toContain('.ad-container');
        expect(css).toContain('min-height:');
      }),
      { numRuns: 100 }
    );
  });
});
