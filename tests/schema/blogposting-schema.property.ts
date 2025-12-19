/**
 * Property Test: BlogPosting Schema Completeness
 * **Feature: blogger-education-theme, Property 6: BlogPosting Schema Completeness**
 * **Validates: Requirements 3.6**
 * 
 * For any generated blog post HTML, the JSON-LD script should contain a valid 
 * BlogPosting schema with headline, datePublished, author, and publisher properties.
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
  BlogPostData,
  generateBlogPostingSchema,
  parseBlogPostingSchema,
  validateBlogPostingSchema,
} from '../../src/sections/schema.js';

/**
 * Generates a random non-empty string for text fields
 */
const nonEmptyTextArb = fc.stringOf(
  fc.constantFrom(...'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 '),
  { minLength: 1, maxLength: 100 }
).filter(s => s.trim().length > 0).map(s => s.trim());

/**
 * Generates a random ISO 8601 date string
 */
const isoDateArb = fc.date({
  min: new Date('2020-01-01'),
  max: new Date('2030-12-31'),
}).map(d => d.toISOString());

/**
 * Generates a random URL
 */
const urlArb = fc.webUrl();

/**
 * Generates a random author object
 */
const authorArb = fc.record({
  name: nonEmptyTextArb,
  url: fc.option(urlArb, { nil: undefined }),
});

/**
 * Generates a random publisher object
 */
const publisherArb = fc.record({
  name: nonEmptyTextArb,
  url: fc.option(urlArb, { nil: undefined }),
  logo: fc.option(urlArb, { nil: undefined }),
});

/**
 * Generates a random BlogPostData object
 */
const blogPostDataArb: fc.Arbitrary<BlogPostData> = fc.record({
  headline: nonEmptyTextArb,
  datePublished: isoDateArb,
  dateModified: fc.option(isoDateArb, { nil: undefined }),
  author: authorArb,
  publisher: publisherArb,
  description: fc.option(nonEmptyTextArb, { nil: undefined }),
  image: fc.option(urlArb, { nil: undefined }),
  url: fc.option(urlArb, { nil: undefined }),
});


describe('BlogPosting Schema Completeness', () => {
  /**
   * Property 6: Generated schema has correct @context
   * BlogPosting schema must have https://schema.org as context
   */
  it('generated schema has correct @context', () => {
    fc.assert(
      fc.property(blogPostDataArb, (data) => {
        const schemaJson = generateBlogPostingSchema(data);
        const schema = parseBlogPostingSchema(schemaJson);
        
        expect(schema).not.toBeNull();
        expect(schema!['@context']).toBe('https://schema.org');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 6: Generated schema has correct @type
   * Schema must have BlogPosting as type
   */
  it('generated schema has correct @type', () => {
    fc.assert(
      fc.property(blogPostDataArb, (data) => {
        const schemaJson = generateBlogPostingSchema(data);
        const schema = parseBlogPostingSchema(schemaJson);
        
        expect(schema).not.toBeNull();
        expect(schema!['@type']).toBe('BlogPosting');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 6: Generated schema contains headline matching input
   * Headline should match the original blog post headline
   */
  it('generated schema contains headline matching input', () => {
    fc.assert(
      fc.property(blogPostDataArb, (data) => {
        const schemaJson = generateBlogPostingSchema(data);
        const schema = parseBlogPostingSchema(schemaJson);
        
        expect(schema).not.toBeNull();
        expect(schema!.headline).toBe(data.headline);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 6: Generated schema contains datePublished matching input
   * datePublished should match the original publish date
   */
  it('generated schema contains datePublished matching input', () => {
    fc.assert(
      fc.property(blogPostDataArb, (data) => {
        const schemaJson = generateBlogPostingSchema(data);
        const schema = parseBlogPostingSchema(schemaJson);
        
        expect(schema).not.toBeNull();
        expect(schema!.datePublished).toBe(data.datePublished);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 6: Generated schema contains author with Person type
   * Author must be of type Person with name property
   */
  it('generated schema contains author with Person type', () => {
    fc.assert(
      fc.property(blogPostDataArb, (data) => {
        const schemaJson = generateBlogPostingSchema(data);
        const schema = parseBlogPostingSchema(schemaJson);
        
        expect(schema).not.toBeNull();
        expect(schema!.author).toBeDefined();
        expect(schema!.author['@type']).toBe('Person');
        expect(schema!.author.name).toBe(data.author.name);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 6: Generated schema contains publisher with Organization type
   * Publisher must be of type Organization with name property
   */
  it('generated schema contains publisher with Organization type', () => {
    fc.assert(
      fc.property(blogPostDataArb, (data) => {
        const schemaJson = generateBlogPostingSchema(data);
        const schema = parseBlogPostingSchema(schemaJson);
        
        expect(schema).not.toBeNull();
        expect(schema!.publisher).toBeDefined();
        expect(schema!.publisher['@type']).toBe('Organization');
        expect(schema!.publisher.name).toBe(data.publisher.name);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 6: Generated schema passes validation
   * All generated schemas should pass the validateBlogPostingSchema function
   */
  it('generated schema passes validation', () => {
    fc.assert(
      fc.property(blogPostDataArb, (data) => {
        const schemaJson = generateBlogPostingSchema(data);
        const schema = parseBlogPostingSchema(schemaJson);
        
        expect(validateBlogPostingSchema(schema)).toBe(true);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 6: Schema JSON is valid JSON
   * Generated schema should be parseable JSON
   */
  it('schema JSON is valid JSON', () => {
    fc.assert(
      fc.property(blogPostDataArb, (data) => {
        const schemaJson = generateBlogPostingSchema(data);
        
        expect(() => JSON.parse(schemaJson)).not.toThrow();
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 6: Optional dateModified is included when provided
   * dateModified should be present in schema when provided in input
   */
  it('optional dateModified is included when provided', () => {
    const dataWithModified = fc.record({
      headline: nonEmptyTextArb,
      datePublished: isoDateArb,
      dateModified: isoDateArb,
      author: authorArb,
      publisher: publisherArb,
    });

    fc.assert(
      fc.property(dataWithModified, (data) => {
        const schemaJson = generateBlogPostingSchema(data);
        const schema = parseBlogPostingSchema(schemaJson);
        
        expect(schema).not.toBeNull();
        expect(schema!.dateModified).toBe(data.dateModified);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 6: Optional description is included when provided
   * description should be present in schema when provided in input
   */
  it('optional description is included when provided', () => {
    const dataWithDescription = fc.record({
      headline: nonEmptyTextArb,
      datePublished: isoDateArb,
      author: authorArb,
      publisher: publisherArb,
      description: nonEmptyTextArb,
    });

    fc.assert(
      fc.property(dataWithDescription, (data) => {
        const schemaJson = generateBlogPostingSchema(data);
        const schema = parseBlogPostingSchema(schemaJson);
        
        expect(schema).not.toBeNull();
        expect(schema!.description).toBe(data.description);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 6: Optional image is included when provided
   * image should be present in schema when provided in input
   */
  it('optional image is included when provided', () => {
    const dataWithImage = fc.record({
      headline: nonEmptyTextArb,
      datePublished: isoDateArb,
      author: authorArb,
      publisher: publisherArb,
      image: urlArb,
    });

    fc.assert(
      fc.property(dataWithImage, (data) => {
        const schemaJson = generateBlogPostingSchema(data);
        const schema = parseBlogPostingSchema(schemaJson);
        
        expect(schema).not.toBeNull();
        expect(schema!.image).toBe(data.image);
      }),
      { numRuns: 100 }
    );
  });
});
