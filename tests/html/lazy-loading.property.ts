/**
 * Property Test: Lazy Loading Attribute
 * **Feature: blogger-education-theme, Property 21: Lazy Loading Attribute**
 * **Validates: Requirements 2.4**
 * 
 * For any img element below the initial viewport in the template, 
 * the loading="lazy" attribute should be present.
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { XmlElement } from '../../src/xml/builder.js';
import { createPopularPostsWidget, createSidebarSection } from '../../src/sections/sidebar.js';
import { createLatestPostCard, createLatestPostsSection } from '../../src/sections/homepage.js';
import {
  createLazyImage,
  createLazyIframe,
  createLazyVideoEmbed,
  hasLazyLoading,
  findElementsByTag,
  allBelowFoldImagesHaveLazyLoading,
  allIframesHaveLazyLoading,
} from '../../src/sections/performance.js';

describe('Lazy Loading Attribute', () => {
  /**
   * Property 21: Lazy image helper creates images with loading="lazy"
   * For any generated lazy image, the loading attribute should be "lazy"
   */
  it('lazy image helper creates images with loading="lazy"', () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 1, maxLength: 100 }),
        fc.string({ minLength: 1, maxLength: 100 }),
        (src, alt) => {
          const img = createLazyImage(src, alt);
          
          expect(img.tag).toBe('img');
          expect(img.attributes?.loading).toBe('lazy');
          expect(img.attributes?.src).toBe(src);
          expect(img.attributes?.alt).toBe(alt);
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 21: Lazy image helper with Blogger expressions
   * For any generated lazy image with Blogger expressions, loading="lazy" should be present
   */
  it('lazy image helper with Blogger expressions has loading="lazy"', () => {
    fc.assert(
      fc.property(
        fc.constantFrom('data:post.featuredImage', 'data:post.thumbnail', 'data:blog.logo'),
        fc.constantFrom('data:post.title', 'data:blog.title'),
        (src, alt) => {
          const img = createLazyImage(src, alt, { isBloggerExpr: true });
          
          expect(img.tag).toBe('img');
          expect(img.attributes?.loading).toBe('lazy');
          expect(img.attributes?.['expr:src']).toBe(src);
          expect(img.attributes?.['expr:alt']).toBe(alt);
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 21: Lazy iframe helper creates iframes with loading="lazy"
   * For any generated lazy iframe, the loading attribute should be "lazy"
   */
  it('lazy iframe helper creates iframes with loading="lazy"', () => {
    fc.assert(
      fc.property(
        fc.webUrl(),
        fc.string({ minLength: 1, maxLength: 100 }),
        (src, title) => {
          const iframe = createLazyIframe(src, title);
          
          expect(iframe.tag).toBe('iframe');
          expect(iframe.attributes?.loading).toBe('lazy');
          expect(iframe.attributes?.src).toBe(src);
          expect(iframe.attributes?.title).toBe(title);
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 21: Video embed contains lazy-loaded iframe
   * For any generated video embed, the iframe should have loading="lazy"
   */
  it('video embed contains lazy-loaded iframe', () => {
    fc.assert(
      fc.property(
        fc.constantFrom(
          'https://www.youtube.com/embed/abc123',
          'https://player.vimeo.com/video/123456',
          'https://www.youtube-nocookie.com/embed/xyz789'
        ),
        fc.string({ minLength: 1, maxLength: 100 }),
        (videoUrl, title) => {
          const embed = createLazyVideoEmbed(videoUrl, title);
          const iframes = findElementsByTag(embed, 'iframe');
          
          expect(iframes.length).toBe(1);
          expect(iframes[0].attributes?.loading).toBe('lazy');
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 21: Popular posts widget images have lazy loading
   * All images in the popular posts widget should have loading="lazy"
   */
  it('popular posts widget images have lazy loading', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const widget = createPopularPostsWidget();
        const images = findElementsByTag(widget, 'img');
        
        // Should have at least one image template
        expect(images.length).toBeGreaterThan(0);
        
        // All images should have lazy loading
        for (const img of images) {
          expect(hasLazyLoading(img)).toBe(true);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 21: Latest post card images have lazy loading
   * All images in the latest post card should have loading="lazy"
   */
  it('latest post card images have lazy loading', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const card = createLatestPostCard();
        const images = findElementsByTag(card, 'img');
        
        // Should have at least one image template
        expect(images.length).toBeGreaterThan(0);
        
        // All images should have lazy loading
        for (const img of images) {
          expect(hasLazyLoading(img)).toBe(true);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 21: Sidebar section images have lazy loading
   * All images in the sidebar should have loading="lazy"
   */
  it('sidebar section images have lazy loading', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const sidebar = createSidebarSection();
        const images = findElementsByTag(sidebar, 'img');
        
        // All images should have lazy loading
        for (const img of images) {
          expect(hasLazyLoading(img)).toBe(true);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 21: Latest posts section images have lazy loading
   * All images in the latest posts section should have loading="lazy"
   */
  it('latest posts section images have lazy loading', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const section = createLatestPostsSection();
        const images = findElementsByTag(section, 'img');
        
        // All images should have lazy loading
        for (const img of images) {
          expect(hasLazyLoading(img)).toBe(true);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 21: hasLazyLoading correctly identifies lazy-loaded elements
   * The helper function should correctly identify elements with loading="lazy"
   */
  it('hasLazyLoading correctly identifies lazy-loaded elements', () => {
    fc.assert(
      fc.property(
        fc.boolean(),
        (shouldBeLazy) => {
          const element: XmlElement = {
            tag: 'img',
            attributes: shouldBeLazy ? { loading: 'lazy' } : {},
          };
          
          expect(hasLazyLoading(element)).toBe(shouldBeLazy);
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 21: allBelowFoldImagesHaveLazyLoading validates correctly
   * The helper should return true when all below-fold images have lazy loading
   */
  it('allBelowFoldImagesHaveLazyLoading validates correctly', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        // Test with sidebar which has below-fold images
        const sidebar = createSidebarSection();
        expect(allBelowFoldImagesHaveLazyLoading(sidebar)).toBe(true);
        
        // Test with latest posts section
        const latestPosts = createLatestPostsSection();
        expect(allBelowFoldImagesHaveLazyLoading(latestPosts)).toBe(true);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 21: allIframesHaveLazyLoading validates correctly
   * The helper should return true when all iframes have lazy loading
   */
  it('allIframesHaveLazyLoading validates correctly', () => {
    fc.assert(
      fc.property(
        fc.constantFrom(
          'https://www.youtube.com/embed/test',
          'https://player.vimeo.com/video/test'
        ),
        (videoUrl) => {
          const embed = createLazyVideoEmbed(videoUrl, 'Test Video');
          expect(allIframesHaveLazyLoading(embed)).toBe(true);
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 21: Lazy image with optional attributes
   * For any lazy image with optional attributes, loading="lazy" should still be present
   */
  it('lazy image with optional attributes has loading="lazy"', () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 1, maxLength: 100 }),
        fc.string({ minLength: 1, maxLength: 100 }),
        fc.option(fc.string({ minLength: 1, maxLength: 50 })),
        fc.option(fc.integer({ min: 1, max: 1000 }).map(String)),
        fc.option(fc.integer({ min: 1, max: 1000 }).map(String)),
        (src, alt, className, width, height) => {
          const img = createLazyImage(src, alt, {
            class: className ?? undefined,
            width: width ?? undefined,
            height: height ?? undefined,
          });
          
          expect(img.attributes?.loading).toBe('lazy');
          
          if (className) {
            expect(img.attributes?.class).toBe(className);
          }
          if (width) {
            expect(img.attributes?.width).toBe(width);
          }
          if (height) {
            expect(img.attributes?.height).toBe(height);
          }
        }
      ),
      { numRuns: 100 }
    );
  });
});
