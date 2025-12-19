/**
 * Property Test: Single H1 Per Post
 * **Feature: blogger-education-theme, Property 2: Single H1 Per Post**
 * **Validates: Requirements 3.1**
 * 
 * For any generated blog post HTML output, there should be exactly one H1 
 * element present in the document.
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
  createBlogPostArticle,
  createMainContentSection,
  createPostTitle,
} from '../../src/sections/main-content.js';
import { XmlElement } from '../../src/xml/builder.js';

/**
 * Recursively counts all elements with a specific tag in an XML tree
 */
function countElementsByTag(element: XmlElement, tag: string): number {
  let count = 0;
  
  if (element.tag === tag) {
    count++;
  }
  
  if (element.children) {
    for (const child of element.children) {
      if (typeof child !== 'string') {
        count += countElementsByTag(child, tag);
      }
    }
  }
  
  return count;
}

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

describe('Single H1 Per Post', () => {
  /**
   * Property 2: Blog post article contains exactly one H1 element
   * For any generated blog post, there should be exactly one H1
   */
  it('blog post article contains exactly one H1 element', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const article = createBlogPostArticle();
        const h1Count = countElementsByTag(article, 'h1');
        
        expect(h1Count).toBe(1);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 2: Post title function creates an H1 element
   */
  it('post title is rendered as H1 element', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const title = createPostTitle();
        
        expect(title.tag).toBe('h1');
        expect(title.attributes?.class).toBe('post-title');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 2: H1 element is within the article header
   * The H1 should be properly placed within the article's header section
   */
  it('H1 element is within article header', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const article = createBlogPostArticle();
        
        // Find header element
        const headers = findElementsByTag(article, 'header');
        expect(headers.length).toBeGreaterThan(0);
        
        // H1 should be within the header
        const articleHeader = headers.find(h => h.attributes?.class === 'article-header');
        expect(articleHeader).toBeDefined();
        
        if (articleHeader) {
          const h1InHeader = countElementsByTag(articleHeader, 'h1');
          expect(h1InHeader).toBe(1);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 2: Main content section with multiple posts still has one H1 per article
   * Even when looping through posts, each article template has exactly one H1
   */
  it('main content section article template has exactly one H1', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const mainSection = createMainContentSection();
        
        // Find the article element within the loop
        const articles = findElementsByTag(mainSection, 'article');
        
        // Each article should have exactly one H1
        for (const article of articles) {
          const h1Count = countElementsByTag(article, 'h1');
          expect(h1Count).toBe(1);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 2: H1 contains the post title data binding
   * The H1 should contain the Blogger data binding for post title
   */
  it('H1 contains post title data binding', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const title = createPostTitle();
        
        expect(title.children).toBeDefined();
        expect(title.children?.length).toBeGreaterThan(0);
        
        // Should contain data:post.title element
        const dataBinding = title.children?.find(
          child => typeof child !== 'string' && child.tag === 'data:post.title'
        );
        expect(dataBinding).toBeDefined();
      }),
      { numRuns: 100 }
    );
  });
});
