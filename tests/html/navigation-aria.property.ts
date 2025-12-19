/**
 * Property Test: Navigation ARIA Labels
 * **Feature: blogger-education-theme, Property 20: Navigation ARIA Labels**
 * **Validates: Requirements 9.4**
 * 
 * For any nav element in the generated HTML, there should be an 
 * aria-label or aria-labelledby attribute.
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
  createPrimaryNavigation,
  createMobileNavigation,
  createHeaderSection,
} from '../../src/sections/header.js';
import { XmlElement } from '../../src/xml/builder.js';

/**
 * Recursively finds all elements with a specific tag in an XML tree
 */
function findElementsByTag(element: XmlElement, tag: string): XmlElement[] {
  const results: XmlElement[] = [];
  
  if (element.tag === tag) {
    results.push(element);
  }
  
  if (element.children) {
    for (const child of element.children) {
      if (typeof child !== 'string') {
        results.push(...findElementsByTag(child, tag));
      }
    }
  }
  
  return results;
}

/**
 * Checks if an element has aria-label or aria-labelledby attribute
 */
function hasAriaLabel(element: XmlElement): boolean {
  if (!element.attributes) return false;
  return 'aria-label' in element.attributes || 'aria-labelledby' in element.attributes;
}

/**
 * Checks if an element has a role attribute
 */
function hasRole(element: XmlElement): boolean {
  if (!element.attributes) return false;
  return 'role' in element.attributes;
}

describe('Navigation ARIA Labels', () => {
  /**
   * Property 20: Primary navigation has aria-label
   * The primary navigation element must have an aria-label attribute
   */
  it('primary navigation has aria-label attribute', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const nav = createPrimaryNavigation();
        
        expect(nav.tag).toBe('nav');
        expect(hasAriaLabel(nav)).toBe(true);
        expect(nav.attributes?.['aria-label']).toBe('Primary navigation');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 20: Mobile navigation has aria-label
   * The mobile navigation element must have an aria-label attribute
   */
  it('mobile navigation has aria-label attribute', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const nav = createMobileNavigation();
        
        expect(nav.tag).toBe('nav');
        expect(hasAriaLabel(nav)).toBe(true);
        expect(nav.attributes?.['aria-label']).toBe('Mobile navigation');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 20: All nav elements in header have aria-label
   * Every nav element in the complete header section must have aria-label
   */
  it('all nav elements in header section have aria-label', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const header = createHeaderSection();
        const navElements = findElementsByTag(header, 'nav');
        
        // Should have at least 2 nav elements (primary and mobile)
        expect(navElements.length).toBeGreaterThanOrEqual(2);
        
        // All nav elements must have aria-label
        for (const nav of navElements) {
          expect(hasAriaLabel(nav)).toBe(true);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 20: Navigation elements have role attribute
   * Nav elements should have role="navigation" for screen reader compatibility
   */
  it('navigation elements have role attribute', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const primaryNav = createPrimaryNavigation();
        const mobileNav = createMobileNavigation();
        
        expect(hasRole(primaryNav)).toBe(true);
        expect(primaryNav.attributes?.['role']).toBe('navigation');
        
        expect(hasRole(mobileNav)).toBe(true);
        expect(mobileNav.attributes?.['role']).toBe('navigation');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 20: Navigation aria-labels are descriptive and unique
   * Each nav element should have a unique, descriptive aria-label
   */
  it('navigation aria-labels are unique and descriptive', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const header = createHeaderSection();
        const navElements = findElementsByTag(header, 'nav');
        
        const ariaLabels = navElements
          .map(nav => nav.attributes?.['aria-label'])
          .filter(label => label !== undefined);
        
        // All labels should be unique
        const uniqueLabels = new Set(ariaLabels);
        expect(uniqueLabels.size).toBe(ariaLabels.length);
        
        // Labels should be descriptive (not empty or generic)
        for (const label of ariaLabels) {
          expect(typeof label).toBe('string');
          expect((label as string).length).toBeGreaterThan(0);
          expect((label as string).toLowerCase()).toContain('navigation');
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 20: Menu items have proper ARIA roles
   * Navigation menu items should have appropriate ARIA roles
   */
  it('menu items have proper ARIA roles', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const nav = createPrimaryNavigation();
        
        // Find ul element (menu)
        const ulElements = findElementsByTag(nav, 'ul');
        expect(ulElements.length).toBeGreaterThan(0);
        
        const menu = ulElements[0];
        expect(menu.attributes?.['role']).toBe('menubar');
        
        // Find li elements (menu items)
        const liElements = findElementsByTag(nav, 'li');
        expect(liElements.length).toBeGreaterThan(0);
        
        for (const li of liElements) {
          expect(li.attributes?.['role']).toBe('none');
        }
        
        // Find a elements (menu item links)
        const aElements = findElementsByTag(nav, 'a');
        expect(aElements.length).toBeGreaterThan(0);
        
        for (const a of aElements) {
          expect(a.attributes?.['role']).toBe('menuitem');
        }
      }),
      { numRuns: 100 }
    );
  });
});
