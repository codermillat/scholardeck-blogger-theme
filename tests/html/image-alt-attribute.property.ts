/**
 * Property Test: Image Alt Attribute Template
 * **Feature: blogger-education-theme, Property 19: Image Alt Attribute Template**
 * **Validates: Requirements 9.3**
 * 
 * For any img element template in the theme, there should be an alt attribute
 * (even if using Blogger variable substitution).
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { XmlElement } from '../../src/xml/builder.js';
import { createPopularPostsWidget, createSidebarSection } from '../../src/sections/sidebar.js';
import { createLatestPostCard, createLatestPostsSection } from '../../src/sections/homepage.js';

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
 * Checks if an img element has an alt attribute (static or dynamic via expr:alt)
 */
function hasAltAttribute(imgElement: XmlElement): boolean {
  if (!imgElement.attributes) return false;
  return 'alt' in imgElement.attributes || 'expr:alt' in imgElement.attributes;
}

/**
 * Gets the alt attribute value (static or dynamic)
 */
function getAltValue(imgElement: XmlElement): string | undefined {
  if (!imgElement.attributes) return undefined;
  return imgElement.attributes['alt'] || imgElement.attributes['expr:alt'];
}

describe('Image Alt Attribute Template', () => {
  /**
   * Property 19: Popular posts widget images have alt attributes
   * All img elements in the popular posts widget should have alt attributes
   */
  it('popular posts widget images have alt attributes', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const widget = createPopularPostsWidget();
        const imgElements = findElementsByTag(widget, 'img');
        
        // Should have at least one img element in the template
        expect(imgElements.length).toBeGreaterThan(0);
        
        // All img elements must have alt attribute
        for (const img of imgElements) {
          expect(hasAltAttribute(img)).toBe(true);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 19: Popular posts images use dynamic alt text
   * Images should use Blogger variable substitution for alt text
   */
  it('popular posts images use Blogger variable for alt text', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const widget = createPopularPostsWidget();
        const imgElements = findElementsByTag(widget, 'img');
        
        for (const img of imgElements) {
          const altValue = getAltValue(img);
          expect(altValue).toBeDefined();
          // Should use Blogger data variable for dynamic alt text
          expect(altValue).toContain('data:');
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 19: Latest post card images have alt attributes
   * All img elements in the latest post card should have alt attributes
   */
  it('latest post card images have alt attributes', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const card = createLatestPostCard();
        const imgElements = findElementsByTag(card, 'img');
        
        // Should have at least one img element in the template
        expect(imgElements.length).toBeGreaterThan(0);
        
        // All img elements must have alt attribute
        for (const img of imgElements) {
          expect(hasAltAttribute(img)).toBe(true);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 19: Latest post images use dynamic alt text
   * Images should use Blogger variable substitution for alt text
   */
  it('latest post images use Blogger variable for alt text', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const card = createLatestPostCard();
        const imgElements = findElementsByTag(card, 'img');
        
        for (const img of imgElements) {
          const altValue = getAltValue(img);
          expect(altValue).toBeDefined();
          // Should use Blogger data variable for dynamic alt text
          expect(altValue).toContain('data:');
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 19: Sidebar section images have alt attributes
   * All img elements in the sidebar should have alt attributes
   */
  it('sidebar section images have alt attributes', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const sidebar = createSidebarSection();
        const imgElements = findElementsByTag(sidebar, 'img');
        
        // All img elements must have alt attribute
        for (const img of imgElements) {
          expect(hasAltAttribute(img)).toBe(true);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 19: Latest posts section images have alt attributes
   * All img elements in the latest posts section should have alt attributes
   */
  it('latest posts section images have alt attributes', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const section = createLatestPostsSection();
        const imgElements = findElementsByTag(section, 'img');
        
        // All img elements must have alt attribute
        for (const img of imgElements) {
          expect(hasAltAttribute(img)).toBe(true);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 19: Alt attributes are meaningful (not empty)
   * Alt attributes should reference meaningful content (post title)
   */
  it('alt attributes reference meaningful content', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const widget = createPopularPostsWidget();
        const imgElements = findElementsByTag(widget, 'img');
        
        for (const img of imgElements) {
          const altValue = getAltValue(img);
          expect(altValue).toBeDefined();
          expect(typeof altValue).toBe('string');
          expect((altValue as string).length).toBeGreaterThan(0);
          // Should reference post title for meaningful alt text
          expect(altValue).toContain('title');
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 19: Images have loading attribute for performance
   * Images should have loading="lazy" for below-fold images
   */
  it('images have loading attribute for lazy loading', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const widget = createPopularPostsWidget();
        const imgElements = findElementsByTag(widget, 'img');
        
        for (const img of imgElements) {
          expect(img.attributes?.['loading']).toBe('lazy');
        }
      }),
      { numRuns: 100 }
    );
  });
});
