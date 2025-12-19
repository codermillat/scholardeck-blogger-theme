/**
 * Property Test: Heading Hierarchy Integrity
 * **Feature: blogger-education-theme, Property 4: Heading Hierarchy Integrity**
 * **Validates: Requirements 3.3**
 * 
 * For any generated HTML with multiple headings, the heading levels should not 
 * skip (e.g., H1 followed by H3 without H2 is invalid).
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
  createBlogPostArticle,
  createMainContentSection,
} from '../../src/sections/main-content.js';
import {
  createHeaderSection,
} from '../../src/sections/header.js';
import { XmlElement } from '../../src/xml/builder.js';

/** Heading tags in order */
const HEADING_TAGS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'];

/**
 * Recursively collects all heading elements in document order
 */
function collectHeadings(element: XmlElement): XmlElement[] {
  const headings: XmlElement[] = [];
  
  if (HEADING_TAGS.includes(element.tag)) {
    headings.push(element);
  }
  
  if (element.children) {
    for (const child of element.children) {
      if (typeof child !== 'string') {
        headings.push(...collectHeadings(child));
      }
    }
  }
  
  return headings;
}

/**
 * Gets the numeric level of a heading tag (h1 = 1, h2 = 2, etc.)
 */
function getHeadingLevel(tag: string): number {
  const match = tag.match(/^h(\d)$/);
  return match ? parseInt(match[1], 10) : 0;
}

/**
 * Validates that heading hierarchy doesn't skip levels
 * Returns true if valid, false if levels are skipped
 */
function validateHeadingHierarchy(headings: XmlElement[]): { valid: boolean; error?: string } {
  if (headings.length === 0) {
    return { valid: true };
  }
  
  let minLevelSeen = 7; // Track the minimum level we've seen
  
  for (let i = 0; i < headings.length; i++) {
    const currentLevel = getHeadingLevel(headings[i].tag);
    
    if (i === 0) {
      minLevelSeen = currentLevel;
      continue;
    }
    
    const prevLevel = getHeadingLevel(headings[i - 1].tag);
    
    // When going to a deeper level, we can only go one level deeper
    if (currentLevel > prevLevel && currentLevel > prevLevel + 1) {
      return {
        valid: false,
        error: `Heading hierarchy skipped: ${headings[i - 1].tag} followed by ${headings[i].tag}`
      };
    }
    
    // Track minimum level seen
    if (currentLevel < minLevelSeen) {
      minLevelSeen = currentLevel;
    }
  }
  
  return { valid: true };
}

describe('Heading Hierarchy Integrity', () => {
  /**
   * Property 4: Blog post article has valid heading hierarchy
   * Headings should not skip levels (e.g., h1 -> h3 is invalid)
   */
  it('blog post article has valid heading hierarchy', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const article = createBlogPostArticle();
        const headings = collectHeadings(article);
        
        const result = validateHeadingHierarchy(headings);
        expect(result.valid).toBe(true);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 4: Blog post starts with H1
   * The first heading in a blog post should be H1
   */
  it('blog post starts with H1 heading', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const article = createBlogPostArticle();
        const headings = collectHeadings(article);
        
        expect(headings.length).toBeGreaterThan(0);
        expect(headings[0].tag).toBe('h1');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 4: Main content section has valid heading hierarchy
   */
  it('main content section has valid heading hierarchy', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const mainSection = createMainContentSection();
        const headings = collectHeadings(mainSection);
        
        const result = validateHeadingHierarchy(headings);
        expect(result.valid).toBe(true);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 4: Header section has valid heading hierarchy
   * Header may contain H1 for site title on homepage
   */
  it('header section has valid heading hierarchy', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const header = createHeaderSection();
        const headings = collectHeadings(header);
        
        const result = validateHeadingHierarchy(headings);
        expect(result.valid).toBe(true);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 4: All headings have proper class attributes
   * Headings should have semantic class names
   */
  it('headings have semantic class attributes', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const article = createBlogPostArticle();
        const headings = collectHeadings(article);
        
        for (const heading of headings) {
          // H1 should have post-title or site-title class
          if (heading.tag === 'h1') {
            expect(heading.attributes?.class).toBeDefined();
          }
        }
      }),
      { numRuns: 100 }
    );
  });
});
