/**
 * Property Test: Mobile Sidebar Ad Hiding
 * **Feature: blogger-education-theme, Property 16: Mobile Sidebar Ad Hiding**
 * **Validates: Requirements 8.3**
 * 
 * For any CSS media query targeting mobile viewports (max-width ≤ 768px),
 * sidebar ad containers should have display: none or visibility: hidden.
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
  generateAdPlacementStyles,
  generateFullStylesheet,
  BREAKPOINTS,
} from '../../src/css/styles.js';

// Mobile breakpoint threshold (tablet - 1)
const MOBILE_MAX_WIDTH = BREAKPOINTS.tablet - 1;

/**
 * Extracts media query blocks from CSS
 */
function extractMediaQueries(css: string): { query: string; content: string }[] {
  const results: { query: string; content: string }[] = [];
  const mediaRegex = /@media\s*\(([^)]+)\)\s*\{([^}]+(?:\{[^}]*\}[^}]*)*)\}/g;
  let match;
  
  while ((match = mediaRegex.exec(css)) !== null) {
    results.push({
      query: match[1].trim(),
      content: match[2].trim(),
    });
  }
  
  return results;
}

/**
 * Checks if a media query targets mobile viewport
 */
function isMobileMediaQuery(query: string): boolean {
  // Check for max-width queries that target mobile
  const maxWidthMatch = query.match(/max-width:\s*(\d+)px/);
  if (maxWidthMatch) {
    const maxWidth = parseInt(maxWidthMatch[1], 10);
    return maxWidth <= BREAKPOINTS.tablet;
  }
  return false;
}

/**
 * Checks if CSS content hides sidebar ads
 */
function hidesSidebarAds(content: string): boolean {
  // Check for .ad-sidebar with display: none
  const sidebarAdPattern = /\.ad-sidebar\s*\{[^}]*display:\s*none/;
  return sidebarAdPattern.test(content);
}

describe('Mobile Sidebar Ad Hiding', () => {
  /**
   * Property 16: Mobile media query hides sidebar ads
   * CSS should contain a media query that hides .ad-sidebar on mobile
   */
  it('CSS contains mobile media query that hides sidebar ads', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const css = generateAdPlacementStyles();
        const mediaQueries = extractMediaQueries(css);
        
        // Should have at least one media query
        expect(mediaQueries.length).toBeGreaterThan(0);
        
        // Find mobile media queries
        const mobileQueries = mediaQueries.filter(mq => isMobileMediaQuery(mq.query));
        
        // Should have at least one mobile media query
        expect(mobileQueries.length).toBeGreaterThan(0);
        
        // At least one mobile query should hide sidebar ads
        const hidesAds = mobileQueries.some(mq => hidesSidebarAds(mq.content));
        expect(hidesAds).toBe(true);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 16: Mobile breakpoint is correctly set
   * The mobile max-width should be tablet breakpoint - 1 (767px)
   */
  it('mobile breakpoint is set to tablet - 1 (767px)', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const css = generateAdPlacementStyles();
        
        // Should contain the correct mobile breakpoint
        expect(css).toContain(`max-width: ${MOBILE_MAX_WIDTH}px`);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 16: Sidebar ad has display: none in mobile query
   */
  it('sidebar ad has display: none in mobile media query', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const css = generateAdPlacementStyles();
        
        // Should contain .ad-sidebar with display: none
        expect(css).toContain('.ad-sidebar');
        expect(css).toContain('display: none');
        
        // The display: none should be within a mobile media query context
        const mediaQueries = extractMediaQueries(css);
        const mobileQueries = mediaQueries.filter(mq => isMobileMediaQuery(mq.query));
        
        const hasHiddenSidebarAd = mobileQueries.some(mq => 
          mq.content.includes('.ad-sidebar') && mq.content.includes('display: none')
        );
        
        expect(hasHiddenSidebarAd).toBe(true);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 16: Full stylesheet includes mobile sidebar ad hiding
   */
  it('full stylesheet includes mobile sidebar ad hiding', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const css = generateFullStylesheet();
        
        // Should contain mobile media query with sidebar ad hiding
        expect(css).toContain(`@media (max-width: ${MOBILE_MAX_WIDTH}px)`);
        expect(css).toContain('.ad-sidebar');
        
        const mediaQueries = extractMediaQueries(css);
        const mobileQueries = mediaQueries.filter(mq => isMobileMediaQuery(mq.query));
        
        const hasHiddenSidebarAd = mobileQueries.some(mq => 
          mq.content.includes('.ad-sidebar') && mq.content.includes('display: none')
        );
        
        expect(hasHiddenSidebarAd).toBe(true);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 16: BREAKPOINTS constant is correctly defined
   */
  it('BREAKPOINTS.tablet is 768', () => {
    expect(BREAKPOINTS.tablet).toBe(768);
    expect(MOBILE_MAX_WIDTH).toBe(767);
  });
});
