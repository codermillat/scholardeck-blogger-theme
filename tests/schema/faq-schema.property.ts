/**
 * Property Test: FAQ Schema Validity
 * **Feature: blogger-education-theme, Property 9: FAQ Schema Validity**
 * **Validates: Requirements 4.5**
 * 
 * For any FAQ section in a blog post, the JSON-LD should contain a valid FAQPage 
 * schema with Question and Answer entities.
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
  FaqItem,
  generateFaqSchema,
  validateFaqSchema,
  parseFaqSchema,
  generateFaqHtml,
  extractFaqItemsFromHtml,
} from '../../src/sections/faq.js';

/**
 * Generates a random non-empty string for questions/answers
 * Excludes special characters that could break JSON
 */
const nonEmptyTextArb = fc.stringOf(
  fc.constantFrom(...'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 .,?!'),
  { minLength: 1, maxLength: 100 }
).filter(s => s.trim().length > 0).map(s => s.trim());

/**
 * Generates a random FAQ item
 */
const faqItemArb: fc.Arbitrary<FaqItem> = fc.record({
  question: nonEmptyTextArb,
  answer: nonEmptyTextArb,
});

/**
 * Generates an array of FAQ items (1-10 items)
 */
const faqItemsArb = fc.array(faqItemArb, { minLength: 1, maxLength: 10 });

describe('FAQ Schema Validity', () => {
  /**
   * Property 9: Generated schema has correct @context
   * FAQPage schema must have https://schema.org as context
   */
  it('generated schema has correct @context', () => {
    fc.assert(
      fc.property(faqItemsArb, (items) => {
        const schemaJson = generateFaqSchema(items);
        const schema = parseFaqSchema(schemaJson) as Record<string, unknown>;
        
        expect(schema['@context']).toBe('https://schema.org');
      }),
      { numRuns: 100 }
    );
  });


  /**
   * Property 9: Generated schema has correct @type
   * FAQPage schema must have FAQPage as type
   */
  it('generated schema has correct @type', () => {
    fc.assert(
      fc.property(faqItemsArb, (items) => {
        const schemaJson = generateFaqSchema(items);
        const schema = parseFaqSchema(schemaJson) as Record<string, unknown>;
        
        expect(schema['@type']).toBe('FAQPage');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 9: Schema contains all FAQ items as mainEntity
   * Each FAQ item should appear as a Question in mainEntity array
   */
  it('schema contains all FAQ items as mainEntity', () => {
    fc.assert(
      fc.property(faqItemsArb, (items) => {
        const schemaJson = generateFaqSchema(items);
        const schema = parseFaqSchema(schemaJson) as Record<string, unknown>;
        
        expect(Array.isArray(schema.mainEntity)).toBe(true);
        expect((schema.mainEntity as unknown[]).length).toBe(items.length);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 9: Each mainEntity has Question type
   * All entities in mainEntity must be of type Question
   */
  it('each mainEntity has Question type', () => {
    fc.assert(
      fc.property(faqItemsArb, (items) => {
        const schemaJson = generateFaqSchema(items);
        const schema = parseFaqSchema(schemaJson) as Record<string, unknown>;
        const entities = schema.mainEntity as Record<string, unknown>[];
        
        for (const entity of entities) {
          expect(entity['@type']).toBe('Question');
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 9: Each Question has name property matching question text
   * Question name should match the original FAQ item question
   */
  it('each Question has name property matching question text', () => {
    fc.assert(
      fc.property(faqItemsArb, (items) => {
        const schemaJson = generateFaqSchema(items);
        const schema = parseFaqSchema(schemaJson) as Record<string, unknown>;
        const entities = schema.mainEntity as Record<string, unknown>[];
        
        for (let i = 0; i < items.length; i++) {
          expect(entities[i].name).toBe(items[i].question);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 9: Each Question has acceptedAnswer with Answer type
   * Every Question must have an acceptedAnswer of type Answer
   */
  it('each Question has acceptedAnswer with Answer type', () => {
    fc.assert(
      fc.property(faqItemsArb, (items) => {
        const schemaJson = generateFaqSchema(items);
        const schema = parseFaqSchema(schemaJson) as Record<string, unknown>;
        const entities = schema.mainEntity as Record<string, unknown>[];
        
        for (const entity of entities) {
          const answer = entity.acceptedAnswer as Record<string, unknown>;
          expect(answer).toBeDefined();
          expect(answer['@type']).toBe('Answer');
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 9: Each Answer has text property matching answer text
   * Answer text should match the original FAQ item answer
   */
  it('each Answer has text property matching answer text', () => {
    fc.assert(
      fc.property(faqItemsArb, (items) => {
        const schemaJson = generateFaqSchema(items);
        const schema = parseFaqSchema(schemaJson) as Record<string, unknown>;
        const entities = schema.mainEntity as Record<string, unknown>[];
        
        for (let i = 0; i < items.length; i++) {
          const answer = entities[i].acceptedAnswer as Record<string, unknown>;
          expect(answer.text).toBe(items[i].answer);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 9: Generated schema passes validation
   * All generated schemas should pass the validateFaqSchema function
   */
  it('generated schema passes validation', () => {
    fc.assert(
      fc.property(faqItemsArb, (items) => {
        const schemaJson = generateFaqSchema(items);
        const schema = parseFaqSchema(schemaJson);
        
        expect(validateFaqSchema(schema)).toBe(true);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 9: Schema JSON is valid JSON
   * Generated schema should be parseable JSON
   */
  it('schema JSON is valid JSON', () => {
    fc.assert(
      fc.property(faqItemsArb, (items) => {
        const schemaJson = generateFaqSchema(items);
        
        expect(() => JSON.parse(schemaJson)).not.toThrow();
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 9: HTML contains schema microdata attributes
   * Generated FAQ HTML should have itemscope and itemtype for FAQPage
   */
  it('HTML contains FAQPage schema microdata', () => {
    fc.assert(
      fc.property(faqItemsArb, (items) => {
        const html = generateFaqHtml(items);
        
        expect(html).toContain('itemtype="https://schema.org/FAQPage"');
        expect(html).toContain('itemscope="itemscope"');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 9: HTML contains Question microdata for each item
   * Each FAQ item should have Question schema microdata
   */
  it('HTML contains Question microdata for each item', () => {
    fc.assert(
      fc.property(faqItemsArb, (items) => {
        const html = generateFaqHtml(items);
        
        // Count Question itemtype occurrences
        const questionMatches = html.match(/itemtype="https:\/\/schema\.org\/Question"/g);
        expect(questionMatches).not.toBeNull();
        expect(questionMatches!.length).toBe(items.length);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 9: HTML contains Answer microdata for each item
   * Each FAQ item should have Answer schema microdata
   */
  it('HTML contains Answer microdata for each item', () => {
    fc.assert(
      fc.property(faqItemsArb, (items) => {
        const html = generateFaqHtml(items);
        
        // Count Answer itemtype occurrences
        const answerMatches = html.match(/itemtype="https:\/\/schema\.org\/Answer"/g);
        expect(answerMatches).not.toBeNull();
        expect(answerMatches!.length).toBe(items.length);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 9: FAQ items can be extracted from HTML
   * Questions and answers should be extractable from generated HTML
   */
  it('FAQ items can be extracted from HTML', () => {
    fc.assert(
      fc.property(faqItemsArb, (items) => {
        const html = generateFaqHtml(items);
        const extracted = extractFaqItemsFromHtml(html);
        
        expect(extracted.length).toBe(items.length);
        
        for (let i = 0; i < items.length; i++) {
          expect(extracted[i].question).toBe(items[i].question);
          expect(extracted[i].answer).toBe(items[i].answer);
        }
      }),
      { numRuns: 100 }
    );
  });
});
