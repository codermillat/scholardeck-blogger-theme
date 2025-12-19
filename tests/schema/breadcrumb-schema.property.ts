/**
 * Property Test: BreadcrumbList Schema Structure
 * **Feature: blogger-education-theme, Property 7: BreadcrumbList Schema Structure**
 * **Validates: Requirements 3.7**
 * 
 * For any generated page with breadcrumbs, the JSON-LD should contain a valid 
 * BreadcrumbList schema with properly ordered itemListElement entries.
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
  BreadcrumbItem,
  generateBreadcrumbListSchema,
  parseBreadcrumbListSchema,
  validateBreadcrumbListSchema,
  generateBreadcrumbHtml,
  extractBreadcrumbItemsFromHtml,
} from '../../src/sections/schema.js';

/**
 * Generates a random non-empty string for breadcrumb names
 */
const nonEmptyTextArb = fc.stringOf(
  fc.constantFrom(...'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 '),
  { minLength: 1, maxLength: 50 }
).filter(s => s.trim().length > 0).map(s => s.trim());

/**
 * Generates a random URL
 */
const urlArb = fc.webUrl();

/**
 * Generates a random breadcrumb item
 */
const breadcrumbItemArb: fc.Arbitrary<BreadcrumbItem> = fc.record({
  name: nonEmptyTextArb,
  url: urlArb,
});

/**
 * Generates an array of breadcrumb items (1-5 items)
 */
const breadcrumbItemsArb = fc.array(breadcrumbItemArb, { minLength: 1, maxLength: 5 });

describe('BreadcrumbList Schema Structure', () => {
  /**
   * Property 7: Generated schema has correct @context
   * BreadcrumbList schema must have https://schema.org as context
   */
  it('generated schema has correct @context', () => {
    fc.assert(
      fc.property(breadcrumbItemsArb, (items) => {
        const schemaJson = generateBreadcrumbListSchema(items);
        const schema = parseBreadcrumbListSchema(schemaJson);
        
        expect(schema).not.toBeNull();
        expect(schema!['@context']).toBe('https://schema.org');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 7: Generated schema has correct @type
   * Schema must have BreadcrumbList as type
   */
  it('generated schema has correct @type', () => {
    fc.assert(
      fc.property(breadcrumbItemsArb, (items) => {
        const schemaJson = generateBreadcrumbListSchema(items);
        const schema = parseBreadcrumbListSchema(schemaJson);
        
        expect(schema).not.toBeNull();
        expect(schema!['@type']).toBe('BreadcrumbList');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 7: Schema contains all breadcrumb items as itemListElement
   * Each breadcrumb item should appear in itemListElement array
   */
  it('schema contains all breadcrumb items as itemListElement', () => {
    fc.assert(
      fc.property(breadcrumbItemsArb, (items) => {
        const schemaJson = generateBreadcrumbListSchema(items);
        const schema = parseBreadcrumbListSchema(schemaJson);
        
        expect(schema).not.toBeNull();
        expect(Array.isArray(schema!.itemListElement)).toBe(true);
        expect(schema!.itemListElement.length).toBe(items.length);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 7: Each itemListElement has ListItem type
   * All elements in itemListElement must be of type ListItem
   */
  it('each itemListElement has ListItem type', () => {
    fc.assert(
      fc.property(breadcrumbItemsArb, (items) => {
        const schemaJson = generateBreadcrumbListSchema(items);
        const schema = parseBreadcrumbListSchema(schemaJson);
        
        expect(schema).not.toBeNull();
        for (const element of schema!.itemListElement) {
          expect(element['@type']).toBe('ListItem');
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 7: itemListElement positions are properly ordered (1-indexed)
   * Positions should start at 1 and increment sequentially
   */
  it('itemListElement positions are properly ordered', () => {
    fc.assert(
      fc.property(breadcrumbItemsArb, (items) => {
        const schemaJson = generateBreadcrumbListSchema(items);
        const schema = parseBreadcrumbListSchema(schemaJson);
        
        expect(schema).not.toBeNull();
        for (let i = 0; i < schema!.itemListElement.length; i++) {
          expect(schema!.itemListElement[i].position).toBe(i + 1);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 7: Each itemListElement has name matching input
   * Names should match the original breadcrumb item names
   */
  it('each itemListElement has name matching input', () => {
    fc.assert(
      fc.property(breadcrumbItemsArb, (items) => {
        const schemaJson = generateBreadcrumbListSchema(items);
        const schema = parseBreadcrumbListSchema(schemaJson);
        
        expect(schema).not.toBeNull();
        for (let i = 0; i < items.length; i++) {
          expect(schema!.itemListElement[i].name).toBe(items[i].name);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 7: Each itemListElement has item (URL) matching input
   * URLs should match the original breadcrumb item URLs
   */
  it('each itemListElement has item URL matching input', () => {
    fc.assert(
      fc.property(breadcrumbItemsArb, (items) => {
        const schemaJson = generateBreadcrumbListSchema(items);
        const schema = parseBreadcrumbListSchema(schemaJson);
        
        expect(schema).not.toBeNull();
        for (let i = 0; i < items.length; i++) {
          expect(schema!.itemListElement[i].item).toBe(items[i].url);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 7: Generated schema passes validation
   * All generated schemas should pass the validateBreadcrumbListSchema function
   */
  it('generated schema passes validation', () => {
    fc.assert(
      fc.property(breadcrumbItemsArb, (items) => {
        const schemaJson = generateBreadcrumbListSchema(items);
        const schema = parseBreadcrumbListSchema(schemaJson);
        
        expect(validateBreadcrumbListSchema(schema)).toBe(true);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 7: Schema JSON is valid JSON
   * Generated schema should be parseable JSON
   */
  it('schema JSON is valid JSON', () => {
    fc.assert(
      fc.property(breadcrumbItemsArb, (items) => {
        const schemaJson = generateBreadcrumbListSchema(items);
        
        expect(() => JSON.parse(schemaJson)).not.toThrow();
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 7: HTML contains BreadcrumbList schema microdata
   * Generated breadcrumb HTML should have itemtype for BreadcrumbList
   */
  it('HTML contains BreadcrumbList schema microdata', () => {
    fc.assert(
      fc.property(breadcrumbItemsArb, (items) => {
        const html = generateBreadcrumbHtml(items);
        
        expect(html).toContain('itemtype="https://schema.org/BreadcrumbList"');
        expect(html).toContain('itemscope="itemscope"');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 7: HTML contains ListItem microdata for each breadcrumb
   * Each breadcrumb item should have ListItem schema microdata
   */
  it('HTML contains ListItem microdata for each breadcrumb', () => {
    fc.assert(
      fc.property(breadcrumbItemsArb, (items) => {
        const html = generateBreadcrumbHtml(items);
        
        // Count ListItem itemtype occurrences
        const listItemMatches = html.match(/itemtype="https:\/\/schema\.org\/ListItem"/g);
        expect(listItemMatches).not.toBeNull();
        expect(listItemMatches!.length).toBe(items.length);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 7: HTML contains position meta tags for each breadcrumb
   * Each breadcrumb should have a position meta tag
   */
  it('HTML contains position meta tags for each breadcrumb', () => {
    fc.assert(
      fc.property(breadcrumbItemsArb, (items) => {
        const html = generateBreadcrumbHtml(items);
        
        // Check that position meta tags exist for each item
        for (let i = 0; i < items.length; i++) {
          expect(html).toContain(`content="${i + 1}"`);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 7: Breadcrumb items can be extracted from HTML
   * Names should be extractable from generated HTML
   */
  it('breadcrumb items can be extracted from HTML', () => {
    fc.assert(
      fc.property(breadcrumbItemsArb, (items) => {
        const html = generateBreadcrumbHtml(items);
        const extracted = extractBreadcrumbItemsFromHtml(html);
        
        expect(extracted.length).toBe(items.length);
        
        for (let i = 0; i < items.length; i++) {
          expect(extracted[i].name).toBe(items[i].name);
        }
      }),
      { numRuns: 100 }
    );
  });
});
