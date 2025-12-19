/**
 * Property Test: Date Display Consistency
 * **Feature: blogger-education-theme, Property 10: Date Display Consistency**
 * **Validates: Requirements 4.7**
 * 
 * For any blog post with a lastUpdated date different from publishDate, 
 * both dates should be displayed in the rendered output.
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
  createBlogPostArticle,
  createPostMeta,
  createLastUpdatedDate,
} from '../../src/sections/main-content.js';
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
 * Recursively finds all elements with a specific class in an XML tree
 */
function findElementsByClass(element: XmlElement, className: string): XmlElement[] {
  const results: XmlElement[] = [];
  
  if (element.attributes?.class?.toString().includes(className)) {
    results.push(element);
  }
  
  if (element.children) {
    for (const child of element.children) {
      if (typeof child !== 'string') {
        results.push(...findElementsByClass(child, className));
      }
    }
  }
  
  return results;
}

/**
 * Checks if an element or its children contain a specific attribute value
 */
function hasAttributeValue(element: XmlElement, attr: string, value: string): boolean {
  if (element.attributes?.[attr]?.toString().includes(value)) {
    return true;
  }
  
  if (element.children) {
    for (const child of element.children) {
      if (typeof child !== 'string' && hasAttributeValue(child, attr, value)) {
        return true;
      }
    }
  }
  
  return false;
}

describe('Date Display Consistency', () => {
  /**
   * Property 10: Post meta contains published date
   * Every blog post should display the publish date
   */
  it('post meta contains published date element', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const postMeta = createPostMeta();
        
        // Should have a post-date element
        const dateElements = findElementsByClass(postMeta, 'post-date');
        expect(dateElements.length).toBeGreaterThan(0);
        
        // Should contain a time element with datetime attribute
        const timeElements = findElementsByTag(postMeta, 'time');
        const publishedTime = timeElements.find(t => 
          t.attributes?.class === 'published-date'
        );
        expect(publishedTime).toBeDefined();
        expect(publishedTime?.attributes?.['expr:datetime']).toBe('data:post.timestampISO8601');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 10: Last updated date has conditional display
   * The updated date should only show when different from publish date
   */
  it('last updated date has conditional display logic', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const lastUpdated = createLastUpdatedDate();
        
        // Should be wrapped in b:if conditional
        expect(lastUpdated.tag).toBe('b:if');
        expect(lastUpdated.attributes?.cond).toBe(
          'data:post.lastUpdatedISO8601 != data:post.timestampISO8601'
        );
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 10: Last updated date element has proper structure
   */
  it('last updated date element has proper time element', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const lastUpdated = createLastUpdatedDate();
        
        // Should contain time element with updated-date class
        const timeElements = findElementsByTag(lastUpdated, 'time');
        const updatedTime = timeElements.find(t => 
          t.attributes?.class === 'updated-date'
        );
        expect(updatedTime).toBeDefined();
        expect(updatedTime?.attributes?.['expr:datetime']).toBe('data:post.lastUpdatedISO8601');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 10: Post meta in article contains both date elements
   * The article's post meta should have both published and updated date structures
   */
  it('blog post article contains both date display structures', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const article = createBlogPostArticle();
        
        // Should have published date
        const publishedDates = findElementsByClass(article, 'published-date');
        expect(publishedDates.length).toBeGreaterThan(0);
        
        // Should have conditional updated date structure
        const conditionals = findElementsByTag(article, 'b:if');
        const updateConditional = conditionals.find(c => 
          c.attributes?.cond?.toString().includes('lastUpdatedISO8601')
        );
        expect(updateConditional).toBeDefined();
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 10: Date elements use semantic time tag
   * Both dates should use the HTML5 time element for semantic markup
   */
  it('date elements use semantic time tag with datetime attribute', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const postMeta = createPostMeta();
        const timeElements = findElementsByTag(postMeta, 'time');
        
        // Should have at least one time element (published date)
        expect(timeElements.length).toBeGreaterThan(0);
        
        // All time elements should have datetime attribute
        for (const time of timeElements) {
          const hasDatetime = 
            time.attributes?.datetime !== undefined || 
            time.attributes?.['expr:datetime'] !== undefined;
          expect(hasDatetime).toBe(true);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 10: Updated date label is present
   * When showing updated date, there should be a label indicating it's the update date
   */
  it('updated date has descriptive label', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const lastUpdated = createLastUpdatedDate();
        
        // Should contain a label element
        const labels = findElementsByClass(lastUpdated, 'meta-label');
        expect(labels.length).toBeGreaterThan(0);
        
        // Label should contain "Updated" text
        const labelElement = labels[0];
        const hasUpdatedText = labelElement.children?.some(
          child => typeof child === 'string' && child.includes('Updated')
        );
        expect(hasUpdatedText).toBe(true);
      }),
      { numRuns: 100 }
    );
  });
});
