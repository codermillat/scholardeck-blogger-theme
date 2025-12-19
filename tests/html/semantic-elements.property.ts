/**
 * Property Test: Semantic Element Presence
 * **Feature: blogger-education-theme, Property 3: Semantic Element Presence**
 * **Validates: Requirements 3.2**
 * 
 * For any generated page HTML, the output should contain all required semantic 
 * HTML5 elements: header, main, article (for posts), nav, and footer.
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
 * Checks if an element exists in the tree
 */
function hasElement(element: XmlElement, tag: string): boolean {
  return findElementsByTag(element, tag).length > 0;
}

describe('Semantic Element Presence', () => {
  /**
   * Property 3: Blog post article uses semantic article element
   */
  it('blog post uses semantic article element', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const article = createBlogPostArticle();
        
        expect(article.tag).toBe('article');
        expect(article.attributes?.class).toContain('blog-post');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 3: Blog post article contains header element
   */
  it('blog post article contains header element', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const article = createBlogPostArticle();
        
        expect(hasElement(article, 'header')).toBe(true);
        
        const headers = findElementsByTag(article, 'header');
        const articleHeader = headers.find(h => h.attributes?.class === 'article-header');
        expect(articleHeader).toBeDefined();
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 3: Blog post article contains section element for content
   */
  it('blog post article contains section element', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const article = createBlogPostArticle();
        
        expect(hasElement(article, 'section')).toBe(true);
        
        const sections = findElementsByTag(article, 'section');
        const contentSection = sections.find(s => s.attributes?.class === 'post-content');
        expect(contentSection).toBeDefined();
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 3: Blog post article contains footer element
   */
  it('blog post article contains footer element', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const article = createBlogPostArticle();
        
        expect(hasElement(article, 'footer')).toBe(true);
        
        const footers = findElementsByTag(article, 'footer');
        const postFooter = footers.find(f => f.attributes?.class === 'post-footer');
        expect(postFooter).toBeDefined();
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 3: Main content section uses semantic main element
   */
  it('main content section uses semantic main element', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const mainSection = createMainContentSection();
        
        expect(mainSection.tag).toBe('main');
        expect(mainSection.attributes?.role).toBe('main');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 3: Header section uses semantic header element
   */
  it('header section uses semantic header element', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const header = createHeaderSection();
        
        expect(header.tag).toBe('header');
        expect(header.attributes?.role).toBe('banner');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 3: Header section contains nav element
   */
  it('header section contains nav element', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const header = createHeaderSection();
        
        expect(hasElement(header, 'nav')).toBe(true);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 3: Article has proper schema.org itemtype
   */
  it('article has BlogPosting schema itemtype', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const article = createBlogPostArticle();
        
        expect(article.attributes?.itemscope).toBe('itemscope');
        expect(article.attributes?.itemtype).toBe('https://schema.org/BlogPosting');
      }),
      { numRuns: 100 }
    );
  });
});
