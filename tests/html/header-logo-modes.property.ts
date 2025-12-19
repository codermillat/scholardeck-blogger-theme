/**
 * Property Test: Header Logo Modes
 * **Feature: theme-customization-flexibility, Property 3: Header Supports Multiple Logo Modes**
 * **Validates: Requirements 3.1, 3.2, 3.3, 3.4**
 * 
 * For any generated theme XML, the Header widget SHALL contain conditional logic (b:if)
 * to display either an image logo (when data:useImage is true) or text logo (blog title),
 * with proper alt attributes on images.
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { createHeaderSection } from '../../src/sections/header.js';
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
 * Recursively finds all elements matching a predicate
 */
function findElements(element: XmlElement, predicate: (el: XmlElement) => boolean): XmlElement[] {
  const results: XmlElement[] = [];
  
  if (predicate(element)) {
    results.push(element);
  }
  
  if (element.children) {
    for (const child of element.children) {
      if (typeof child !== 'string') {
        results.push(...findElements(child, predicate));
      }
    }
  }
  
  return results;
}

/**
 * Checks if an element has a specific attribute
 */
function hasAttribute(element: XmlElement, attr: string): boolean {
  return element.attributes !== undefined && attr in element.attributes;
}

/**
 * Gets attribute value from an element
 */
function getAttribute(element: XmlElement, attr: string): string | undefined {
  return element.attributes?.[attr] as string | undefined;
}

describe('Header Logo Modes', () => {
  /**
   * Property 3: Header contains conditional logic for image/text logo
   * The Header widget must have b:if conditional to check data:useImage
   */
  it('header contains b:if conditional for logo mode selection', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const header = createHeaderSection();
        
        // Find all b:if elements
        const conditionals = findElementsByTag(header, 'b:if');
        
        // Should have at least one conditional for logo mode
        expect(conditionals.length).toBeGreaterThan(0);
        
        // At least one conditional should check data:useImage
        const useImageConditional = conditionals.find(
          el => getAttribute(el, 'cond')?.includes('data:useImage')
        );
        expect(useImageConditional).toBeDefined();
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 3: Image logo has proper alt attribute
   * When image logo is displayed, it must have expr:alt using blog title
   */
  it('image logo has proper alt attribute using blog title', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const header = createHeaderSection();
        
        // Find all img elements
        const images = findElementsByTag(header, 'img');
        
        // Should have at least one image for logo
        expect(images.length).toBeGreaterThan(0);
        
        // Find the logo image (has logo-image class)
        const logoImage = images.find(
          img => getAttribute(img, 'class')?.includes('logo-image')
        );
        expect(logoImage).toBeDefined();
        
        // Logo image must have expr:alt attribute for dynamic alt text
        expect(hasAttribute(logoImage!, 'expr:alt')).toBe(true);
        
        // Alt text should reference the title
        const altAttr = getAttribute(logoImage!, 'expr:alt');
        expect(altAttr).toContain('data:title');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 3: Text logo fallback exists
   * When no image is uploaded, the header should display text logo
   */
  it('text logo fallback exists in b:else branch', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const header = createHeaderSection();
        
        // Find b:else elements (text logo fallback)
        const elseElements = findElementsByTag(header, 'b:else');
        
        // Should have at least one b:else for fallback
        expect(elseElements.length).toBeGreaterThan(0);
        
        // Find text logo elements (h1 or span with text-logo class)
        const textLogos = findElements(header, el => 
          (el.tag === 'h1' || el.tag === 'span') && 
          getAttribute(el, 'class')?.includes('text-logo')
        );
        
        // Should have text logo elements
        expect(textLogos.length).toBeGreaterThan(0);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 3: Header widget uses correct structure
   * The Header1 widget should be present with proper includable
   */
  it('header widget has correct structure', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const header = createHeaderSection();
        
        // Find Header1 widget
        const widgets = findElementsByTag(header, 'b:widget');
        const headerWidget = widgets.find(
          w => getAttribute(w, 'id') === 'Header1' && getAttribute(w, 'type') === 'Header'
        );
        
        expect(headerWidget).toBeDefined();
        
        // Header widget should have includable
        const includables = findElementsByTag(headerWidget!, 'b:includable');
        expect(includables.length).toBeGreaterThan(0);
        
        // Main includable should exist
        const mainIncludable = includables.find(
          inc => getAttribute(inc, 'id') === 'main'
        );
        expect(mainIncludable).toBeDefined();
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 3: Logo link has proper accessibility
   * The logo link should have aria-label for screen readers
   */
  it('logo link has proper accessibility attributes', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const header = createHeaderSection();
        
        // Find logo link (has logo-link class)
        const links = findElementsByTag(header, 'a');
        const logoLink = links.find(
          a => getAttribute(a, 'class')?.includes('logo-link')
        );
        
        expect(logoLink).toBeDefined();
        
        // Logo link should have aria-label
        expect(hasAttribute(logoLink!, 'aria-label')).toBe(true);
        
        // Logo link should have href to homepage
        expect(hasAttribute(logoLink!, 'expr:href')).toBe(true);
        expect(getAttribute(logoLink!, 'expr:href')).toContain('homepageUrl');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 3: Image logo has proper loading attributes
   * Logo image should have loading="eager" for above-fold content
   */
  it('image logo has proper loading attributes', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const header = createHeaderSection();
        
        // Find logo image
        const images = findElementsByTag(header, 'img');
        const logoImage = images.find(
          img => getAttribute(img, 'class')?.includes('logo-image')
        );
        
        expect(logoImage).toBeDefined();
        
        // Logo should load eagerly (above fold)
        expect(getAttribute(logoImage!, 'loading')).toBe('eager');
        
        // Should have expr:src for dynamic source
        expect(hasAttribute(logoImage!, 'expr:src')).toBe(true);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 3: Text logo uses semantic heading on homepage
   * On index page, text logo should be h1; on other pages, span
   */
  it('text logo uses semantic heading based on page type', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const header = createHeaderSection();
        
        // Find conditional for page type
        const conditionals = findElementsByTag(header, 'b:if');
        const pageTypeConditional = conditionals.find(
          el => getAttribute(el, 'cond')?.includes('pageType')
        );
        
        // Should have page type conditional for semantic heading
        expect(pageTypeConditional).toBeDefined();
        
        // Should have both h1 and span for different page types
        const h1Elements = findElementsByTag(header, 'h1');
        const spanElements = findElements(header, el => 
          el.tag === 'span' && getAttribute(el, 'class')?.includes('text-logo')
        );
        
        expect(h1Elements.length).toBeGreaterThan(0);
        expect(spanElements.length).toBeGreaterThan(0);
      }),
      { numRuns: 100 }
    );
  });
});
