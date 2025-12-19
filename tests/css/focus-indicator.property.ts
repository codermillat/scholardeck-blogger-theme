/**
 * Property Test: Focus Indicator Presence
 * **Feature: blogger-education-theme, Property 18: Focus Indicator Presence**
 * **Validates: Requirements 9.2**
 * 
 * For any interactive element (button, link, input) in the CSS,
 * there should be a :focus or :focus-visible rule with visible styling.
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
  generateInteractiveStyles,
  generateFullStylesheet,
  generateHeaderStyles,
  generateSidebarStyles,
  generateFooterStyles,
  generateLeadGenerationStyles,
} from '../../src/css/styles.js';

// Interactive element selectors that must have focus indicators
const INTERACTIVE_SELECTORS = [
  'button',
  'a',
  'input',
  'select',
  'textarea',
  '[tabindex]',
];

/**
 * Extracts focus rules from CSS string
 */
function extractFocusRules(css: string): { selector: string; rules: string }[] {
  const results: { selector: string; rules: string }[] = [];
  // Match CSS blocks with :focus or :focus-visible selectors
  const blockRegex = /([^{}]+)\{([^}]+)\}/g;
  let match;
  while ((match = blockRegex.exec(css)) !== null) {
    const selector = match[1].trim();
    const rules = match[2];
    if (selector.includes(':focus') || selector.includes(':focus-visible')) {
      results.push({
        selector,
        rules: rules.trim(),
      });
    }
  }
  return results;
}

/**
 * Checks if a focus rule has visible styling (outline, box-shadow, border, or background change)
 */
function hasVisibleFocusStyling(rules: string): boolean {
  return (
    rules.includes('outline') ||
    rules.includes('box-shadow') ||
    rules.includes('border') ||
    rules.includes('background')
  );
}

describe('Focus Indicator Presence', () => {
  /**
   * Property 18: Interactive styles contain focus rules
   * The interactive styles should define :focus and :focus-visible rules
   */
  it('interactive styles contain :focus rules for interactive elements', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const css = generateInteractiveStyles();
        const focusRules = extractFocusRules(css);
        
        // Should have focus rules defined
        expect(focusRules.length).toBeGreaterThan(0);
        
        // Should have rules for common interactive elements
        const hasButtonFocus = focusRules.some(r => r.selector.includes('button'));
        const hasLinkFocus = focusRules.some(r => r.selector.includes('a'));
        const hasInputFocus = focusRules.some(r => r.selector.includes('input'));
        
        expect(hasButtonFocus).toBe(true);
        expect(hasLinkFocus).toBe(true);
        expect(hasInputFocus).toBe(true);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 18: Focus rules have visible styling
   * All focus rules should include visible indicators (outline, box-shadow, etc.)
   */
  it('focus rules have visible styling', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const css = generateInteractiveStyles();
        const focusRules = extractFocusRules(css);
        
        // Filter out rules that remove focus (like :focus:not(:focus-visible))
        const visibleFocusRules = focusRules.filter(r => 
          !r.selector.includes(':not(:focus-visible)')
        );
        
        // All visible focus rules should have visible styling
        for (const rule of visibleFocusRules) {
          expect(hasVisibleFocusStyling(rule.rules)).toBe(true);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 18: Focus-visible rules are defined
   * Should have :focus-visible rules for keyboard navigation
   */
  it('contains :focus-visible rules for keyboard navigation', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const css = generateInteractiveStyles();
        const focusRules = extractFocusRules(css);
        
        // Should have focus-visible rules
        const focusVisibleRules = focusRules.filter(r => 
          r.selector.includes(':focus-visible') && !r.selector.includes(':not')
        );
        
        expect(focusVisibleRules.length).toBeGreaterThan(0);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 18: Full stylesheet contains focus indicators
   */
  it('full stylesheet contains focus indicator declarations', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const css = generateFullStylesheet();
        
        // Should contain focus-related CSS
        expect(css).toContain(':focus');
        expect(css).toContain(':focus-visible');
        expect(css).toContain('outline');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 18: Header styles include focus indicators for navigation
   */
  it('header styles include focus indicators for navigation links', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const css = generateHeaderStyles();
        const focusRules = extractFocusRules(css);
        
        // Should have focus rules for navigation elements
        const hasNavLinkFocus = focusRules.some(r => 
          r.selector.includes('.nav-link') || 
          r.selector.includes('.mobile-nav-link') ||
          r.selector.includes('.search-toggle')
        );
        
        expect(hasNavLinkFocus).toBe(true);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 18: Sidebar styles include focus indicators
   */
  it('sidebar styles include focus indicators for interactive elements', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const css = generateSidebarStyles();
        const focusRules = extractFocusRules(css);
        
        // Should have focus rules for sidebar elements
        const hasSidebarFocus = focusRules.some(r => 
          r.selector.includes('.popular-post-link') || 
          r.selector.includes('.label-link') ||
          r.selector.includes('.sidebar-search-input')
        );
        
        expect(hasSidebarFocus).toBe(true);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 18: Footer styles include focus indicators
   */
  it('footer styles include focus indicators for links', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const css = generateFooterStyles();
        const focusRules = extractFocusRules(css);
        
        // Should have focus rules for footer links
        const hasFooterLinkFocus = focusRules.some(r => 
          r.selector.includes('.footer-link')
        );
        
        expect(hasFooterLinkFocus).toBe(true);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 18: Lead generation styles include focus indicators
   */
  it('lead generation styles include focus indicators for CTA buttons', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const css = generateLeadGenerationStyles();
        const focusRules = extractFocusRules(css);
        
        // Should have focus rules for CTA buttons
        const hasCtaFocus = focusRules.some(r => 
          r.selector.includes('.cta-button') || 
          r.selector.includes('.whatsapp-button')
        );
        
        expect(hasCtaFocus).toBe(true);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 18: Focus outline has sufficient visibility
   * Focus outlines should have at least 2px width for visibility
   */
  it('focus outlines have sufficient width for visibility', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const css = generateInteractiveStyles();
        
        // Should contain outline with at least 2px
        expect(css).toMatch(/outline:\s*2px/);
      }),
      { numRuns: 100 }
    );
  });
});
