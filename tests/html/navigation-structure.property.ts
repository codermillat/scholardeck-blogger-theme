/**
 * Property Test: Navigation Sections Use Proper Structure
 * **Feature: theme-customization-flexibility, Property 4: Navigation Sections Use Proper Structure**
 * **Validates: Requirements 3.5, 3.6**
 * 
 * For any generated theme XML, navigation LinkList widgets SHALL be wrapped in nav elements
 * with role="navigation" and aria-label attributes.
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
  createPrimaryNavigation,
  createMobileNavigation,
  createPrimaryNavigationWidget,
  createMobileNavigationWidget,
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
 * Gets attribute value from an element
 */
function getAttribute(element: XmlElement, attr: string): string | undefined {
  return element.attributes?.[attr] as string | undefined;
}

describe('Navigation Sections Use Proper Structure', () => {
  /**
   * Property 4: Navigation widgets contain nav elements
   * LinkList widgets for navigation must contain nav elements
   */
  it('navigation widgets contain nav elements', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const primaryWidget = createPrimaryNavigationWidget();
        const mobileWidget = createMobileNavigationWidget();
        
        // Primary navigation widget should contain nav element
        const primaryNavs = findElementsByTag(primaryWidget, 'nav');
        expect(primaryNavs.length).toBeGreaterThan(0);
        
        // Mobile navigation widget should contain nav element
        const mobileNavs = findElementsByTag(mobileWidget, 'nav');
        expect(mobileNavs.length).toBeGreaterThan(0);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 4: Nav elements have role="navigation"
   * All nav elements must have role="navigation" for accessibility
   */
  it('nav elements have role="navigation"', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const primaryNav = createPrimaryNavigation();
        const mobileNav = createMobileNavigation();
        
        // Primary nav must have role="navigation"
        expect(getAttribute(primaryNav, 'role')).toBe('navigation');
        
        // Mobile nav must have role="navigation"
        expect(getAttribute(mobileNav, 'role')).toBe('navigation');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 4: Nav elements have aria-label attributes
   * All nav elements must have aria-label for screen readers
   */
  it('nav elements have aria-label attributes', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const primaryNav = createPrimaryNavigation();
        const mobileNav = createMobileNavigation();
        
        // Primary nav must have aria-label
        expect(getAttribute(primaryNav, 'aria-label')).toBeDefined();
        expect(getAttribute(primaryNav, 'aria-label')!.length).toBeGreaterThan(0);
        
        // Mobile nav must have aria-label
        expect(getAttribute(mobileNav, 'aria-label')).toBeDefined();
        expect(getAttribute(mobileNav, 'aria-label')!.length).toBeGreaterThan(0);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 4: Header section contains properly structured navigation
   * The complete header section must have navigation with proper ARIA structure
   */
  it('header section contains properly structured navigation', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const header = createHeaderSection();
        
        // Find all nav elements in header
        const navElements = findElementsByTag(header, 'nav');
        
        // Should have at least 2 nav elements (primary and mobile)
        expect(navElements.length).toBeGreaterThanOrEqual(2);
        
        // All nav elements must have role="navigation" and aria-label
        for (const nav of navElements) {
          expect(getAttribute(nav, 'role')).toBe('navigation');
          expect(getAttribute(nav, 'aria-label')).toBeDefined();
          expect(getAttribute(nav, 'aria-label')!.length).toBeGreaterThan(0);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 4: Navigation aria-labels are unique
   * Each navigation must have a unique aria-label to distinguish them
   */
  it('navigation aria-labels are unique', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const header = createHeaderSection();
        const navElements = findElementsByTag(header, 'nav');
        
        const ariaLabels = navElements
          .map(nav => getAttribute(nav, 'aria-label'))
          .filter((label): label is string => label !== undefined);
        
        // All labels should be unique
        const uniqueLabels = new Set(ariaLabels);
        expect(uniqueLabels.size).toBe(ariaLabels.length);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 4: LinkList widgets are properly typed
   * Navigation widgets must be of type LinkList
   */
  it('navigation widgets are LinkList type', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const primaryWidget = createPrimaryNavigationWidget();
        const mobileWidget = createMobileNavigationWidget();
        
        // Primary widget should be LinkList type
        expect(getAttribute(primaryWidget, 'type')).toBe('LinkList');
        
        // Mobile widget should be LinkList type
        expect(getAttribute(mobileWidget, 'type')).toBe('LinkList');
      }),
      { numRuns: 100 }
    );
  });
});
