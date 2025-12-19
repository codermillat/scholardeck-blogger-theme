/**
 * Property Test: Table of Contents Generation
 * **Feature: blogger-education-theme, Property 8: Table of Contents Generation**
 * **Validates: Requirements 4.3**
 * 
 * For any blog post content containing H2-H6 headings, the generated TOC should 
 * contain links corresponding to each heading in document order.
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
  parseHeadings,
  buildTocTree,
  generateTocHtml,
  generateAnchorId,
  extractTocLinks,
  Heading,
  TocEntry,
} from '../../src/sections/toc.js';

/**
 * Generates a random heading level (2-6 for H2-H6)
 */
const headingLevelArb = fc.integer({ min: 2, max: 6 });

/**
 * Generates a random heading text (alphanumeric with spaces)
 */
const headingTextArb = fc.stringOf(
  fc.constantFrom(...'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 '),
  { minLength: 1, maxLength: 50 }
).filter(s => s.trim().length > 0);

/**
 * Generates a random heading object
 */
const headingArb = fc.record({
  level: headingLevelArb,
  text: headingTextArb,
}).map(({ level, text }) => ({
  level,
  text: text.trim(),
  id: generateAnchorId(text.trim()),
}));

/**
 * Generates an array of random headings
 */
const headingsArrayArb = fc.array(headingArb, { minLength: 1, maxLength: 10 });

/**
 * Generates HTML content with random headings
 */
const htmlWithHeadingsArb = headingsArrayArb.map(headings => {
  return headings.map(h => `<h${h.level}>${h.text}</h${h.level}>`).join('\n<p>Some content</p>\n');
});

/**
 * Counts total entries in a TOC tree (including nested)
 */
function countTocEntries(entries: TocEntry[]): number {
  let count = 0;
  for (const entry of entries) {
    count += 1 + countTocEntries(entry.children);
  }
  return count;
}

/**
 * Flattens TOC tree to array in document order
 */
function flattenTocTree(entries: TocEntry[]): Heading[] {
  const result: Heading[] = [];
  for (const entry of entries) {
    result.push(entry.heading);
    result.push(...flattenTocTree(entry.children));
  }
  return result;
}

describe('Table of Contents Generation', () => {
  /**
   * Property 8: TOC contains link for each heading
   * For any content with headings, TOC should have a link for each heading
   */
  it('TOC contains a link for each heading in the content', () => {
    fc.assert(
      fc.property(htmlWithHeadingsArb, (htmlContent) => {
        const headings = parseHeadings(htmlContent);
        const tocHtml = generateTocHtml(htmlContent);
        const tocLinks = extractTocLinks(tocHtml);
        
        // TOC should have same number of links as headings
        expect(tocLinks.length).toBe(headings.length);
      }),
      { numRuns: 100 }
    );
  });


  /**
   * Property 8: TOC links are in document order
   * Links in TOC should appear in the same order as headings in the document
   */
  it('TOC links appear in document order', () => {
    fc.assert(
      fc.property(htmlWithHeadingsArb, (htmlContent) => {
        const headings = parseHeadings(htmlContent);
        const tocHtml = generateTocHtml(htmlContent);
        const tocLinks = extractTocLinks(tocHtml);
        
        // Each link should correspond to the heading at the same index
        for (let i = 0; i < headings.length; i++) {
          expect(tocLinks[i].text).toBe(headings[i].text);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 8: TOC links have correct anchor references
   * Each link href should match the heading's generated anchor ID
   */
  it('TOC links have correct anchor references', () => {
    fc.assert(
      fc.property(htmlWithHeadingsArb, (htmlContent) => {
        const headings = parseHeadings(htmlContent);
        const tocHtml = generateTocHtml(htmlContent);
        const tocLinks = extractTocLinks(tocHtml);
        
        // Each link href should be #anchor-id
        for (let i = 0; i < headings.length; i++) {
          expect(tocLinks[i].href).toBe(`#${headings[i].id}`);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 8: TOC tree preserves all headings
   * Building a TOC tree should not lose any headings
   */
  it('TOC tree preserves all headings', () => {
    fc.assert(
      fc.property(headingsArrayArb, (headings) => {
        const tocTree = buildTocTree(headings);
        const flattenedHeadings = flattenTocTree(tocTree);
        
        // All headings should be preserved
        expect(flattenedHeadings.length).toBe(headings.length);
        
        // Headings should be in same order
        for (let i = 0; i < headings.length; i++) {
          expect(flattenedHeadings[i].text).toBe(headings[i].text);
          expect(flattenedHeadings[i].level).toBe(headings[i].level);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 8: Empty content produces no TOC
   * Content without headings should produce empty TOC
   */
  it('empty content produces no TOC', () => {
    fc.assert(
      fc.property(fc.constant('<p>No headings here</p>'), (htmlContent) => {
        const tocHtml = generateTocHtml(htmlContent);
        expect(tocHtml).toBe('');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 8: Anchor IDs are URL-friendly
   * Generated anchor IDs should only contain valid URL characters
   */
  it('anchor IDs are URL-friendly', () => {
    fc.assert(
      fc.property(headingTextArb, (text) => {
        const anchorId = generateAnchorId(text);
        
        // Should only contain lowercase letters, numbers, and hyphens
        expect(anchorId).toMatch(/^[a-z0-9-]*$/);
        
        // Should not start or end with hyphen
        if (anchorId.length > 0) {
          expect(anchorId[0]).not.toBe('-');
          expect(anchorId[anchorId.length - 1]).not.toBe('-');
        }
        
        // Should not have consecutive hyphens
        expect(anchorId).not.toMatch(/--/);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 8: TOC has proper HTML structure
   * Generated TOC should have nav element with aria-label
   */
  it('TOC has proper HTML structure with accessibility', () => {
    fc.assert(
      fc.property(htmlWithHeadingsArb, (htmlContent) => {
        const tocHtml = generateTocHtml(htmlContent);
        
        // Should have nav element with aria-label
        expect(tocHtml).toContain('<nav');
        expect(tocHtml).toContain('aria-label="Table of Contents"');
        expect(tocHtml).toContain('class="table-of-contents"');
        
        // Should have TOC title
        expect(tocHtml).toContain('<h2');
        expect(tocHtml).toContain('Table of Contents');
        
        // Should have list structure
        expect(tocHtml).toContain('<ul');
        expect(tocHtml).toContain('<li');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 8: H1 headings are excluded from TOC
   * TOC should only include H2-H6 headings, not H1
   */
  it('H1 headings are excluded from TOC', () => {
    fc.assert(
      fc.property(headingTextArb, (text) => {
        const htmlWithH1 = `<h1>${text}</h1><p>Content</p>`;
        const headings = parseHeadings(htmlWithH1);
        
        // H1 should not be parsed
        expect(headings.length).toBe(0);
      }),
      { numRuns: 100 }
    );
  });
});
