/**
 * Property Test: SEO Documentation Comments Exist
 * **Feature: theme-customization-flexibility, Property 6: SEO Documentation Comments Exist**
 * **Validates: Requirements 12.3, 12.4, 12.5, 12.6**
 * 
 * For any generated theme XML, the head section SHALL contain XML comments documenting
 * how to add: Google/Bing/Pinterest/Yandex verification codes, custom meta keywords,
 * author tags, geo tags, Open Graph tags, and Twitter Card tags.
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { generateCompleteThemeXml } from '../../src/theme/assembler.js';
import { generateSeoDocumentationComments, createCustomSeoSection } from '../../src/sections/head.js';
import { serializeElement } from '../../src/xml/builder.js';

describe('SEO Documentation Comments - Property 6', () => {
  /**
   * Property 6: Google Search Console verification documentation exists
   * For any generated theme XML, there SHALL be documentation for Google verification
   * **Validates: Requirements 12.4**
   */
  it('theme XML contains Google Search Console verification documentation', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const xml = generateCompleteThemeXml();
        
        // Verify Google verification documentation exists
        expect(xml).toContain('google-site-verification');
        expect(xml).toContain('Google Search Console');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 6: Bing Webmaster verification documentation exists
   * For any generated theme XML, there SHALL be documentation for Bing verification
   * **Validates: Requirements 12.4**
   */
  it('theme XML contains Bing Webmaster verification documentation', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const xml = generateCompleteThemeXml();
        
        // Verify Bing verification documentation exists
        expect(xml).toContain('msvalidate.01');
        expect(xml).toContain('Bing Webmaster');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 6: Pinterest verification documentation exists
   * For any generated theme XML, there SHALL be documentation for Pinterest verification
   * **Validates: Requirements 12.4**
   */
  it('theme XML contains Pinterest verification documentation', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const xml = generateCompleteThemeXml();
        
        // Verify Pinterest verification documentation exists
        expect(xml).toContain('p:domain_verify');
        expect(xml).toContain('Pinterest');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 6: Yandex verification documentation exists
   * For any generated theme XML, there SHALL be documentation for Yandex verification
   * **Validates: Requirements 12.4**
   */
  it('theme XML contains Yandex verification documentation', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const xml = generateCompleteThemeXml();
        
        // Verify Yandex verification documentation exists
        expect(xml).toContain('yandex-verification');
        expect(xml).toContain('Yandex');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 6: Custom meta keywords documentation exists
   * For any generated theme XML, there SHALL be documentation for custom meta keywords
   * **Validates: Requirements 12.3**
   */
  it('theme XML contains custom meta keywords documentation', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const xml = generateCompleteThemeXml();
        
        // Verify meta keywords documentation exists
        expect(xml).toContain('keywords');
        expect(xml).toContain('Meta Keywords');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 6: Author meta tag documentation exists
   * For any generated theme XML, there SHALL be documentation for author tags
   * **Validates: Requirements 12.3**
   */
  it('theme XML contains author meta tag documentation', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const xml = generateCompleteThemeXml();
        
        // Verify author tag documentation exists
        expect(xml).toContain('Author Meta Tag');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 6: Geo tags documentation exists
   * For any generated theme XML, there SHALL be documentation for geo tags
   * **Validates: Requirements 12.3**
   */
  it('theme XML contains geo tags documentation', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const xml = generateCompleteThemeXml();
        
        // Verify geo tags documentation exists
        expect(xml).toContain('geo.region');
        expect(xml).toContain('geo.placename');
        expect(xml).toContain('Geo Tags');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 6: Open Graph customization documentation exists
   * For any generated theme XML, there SHALL be documentation for Open Graph customization
   * **Validates: Requirements 12.5**
   */
  it('theme XML contains Open Graph customization documentation', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const xml = generateCompleteThemeXml();
        
        // Verify Open Graph documentation exists
        expect(xml).toContain('Open Graph');
        expect(xml).toContain('og:image');
        expect(xml).toContain('og:title');
        expect(xml).toContain('og:description');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 6: Twitter Card customization documentation exists
   * For any generated theme XML, there SHALL be documentation for Twitter Card customization
   * **Validates: Requirements 12.5**
   */
  it('theme XML contains Twitter Card customization documentation', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const xml = generateCompleteThemeXml();
        
        // Verify Twitter Card documentation exists (uppercase in documentation)
        expect(xml).toContain('TWITTER CARD');
        expect(xml).toContain('twitter:site');
        expect(xml).toContain('twitter:creator');
        expect(xml).toContain('twitter:image');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 6: Custom SEO section exists in body
   * For any generated theme XML, there SHALL be a custom-seo b:section in the body
   * Note: b:section cannot be in <head>, so it's placed at the start of <body>
   * **Validates: Requirements 12.1, 12.2**
   */
  it('theme XML contains custom-seo b:section with HTML widget', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const xml = generateCompleteThemeXml();
        
        // Verify custom-seo section exists
        expect(xml).toContain('id="custom-seo"');
        expect(xml).toContain('class="custom-seo-section"');
        expect(xml).toContain('showaddelement="yes"');
        
        // Verify it contains an HTML widget
        expect(xml).toContain('type="HTML"');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 6: SEO documentation comments function returns comprehensive content
   * For any call to generateSeoDocumentationComments, it SHALL return all required documentation
   * **Validates: Requirements 12.3, 12.4, 12.5, 12.6**
   */
  it('generateSeoDocumentationComments returns comprehensive SEO documentation', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const comments = generateSeoDocumentationComments();
        
        // Verify all verification codes are documented
        expect(comments).toContain('google-site-verification');
        expect(comments).toContain('msvalidate.01');
        expect(comments).toContain('p:domain_verify');
        expect(comments).toContain('yandex-verification');
        
        // Verify custom meta tags are documented
        expect(comments).toContain('keywords');
        expect(comments).toContain('author');
        expect(comments).toContain('geo.region');
        expect(comments).toContain('geo.placename');
        
        // Verify Open Graph customization is documented
        expect(comments).toContain('og:image');
        expect(comments).toContain('og:title');
        expect(comments).toContain('og:description');
        
        // Verify Twitter Card customization is documented
        expect(comments).toContain('twitter:site');
        expect(comments).toContain('twitter:creator');
        expect(comments).toContain('twitter:image');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 6: Custom SEO section structure is correct
   * For any generated custom SEO section, it SHALL have the correct structure
   * **Validates: Requirements 12.1, 12.2**
   */
  it('createCustomSeoSection returns correctly structured b:section', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const seoSection = createCustomSeoSection();
        const xml = serializeElement(seoSection);
        
        // Verify section structure
        expect(xml).toContain('<b:section');
        expect(xml).toContain('id="custom-seo"');
        expect(xml).toContain('class="custom-seo-section"');
        expect(xml).toContain('showaddelement="yes"');
        
        // Verify widget structure
        expect(xml).toContain('<b:widget');
        expect(xml).toContain('id="HTML6"');
        expect(xml).toContain('type="HTML"');
        
        // Verify includable structure
        expect(xml).toContain('<b:includable');
        expect(xml).toContain('id="main"');
        
        // Verify conditional rendering (only renders when content exists)
        expect(xml).toContain('data:content');
      }),
      { numRuns: 100 }
    );
  });
});
