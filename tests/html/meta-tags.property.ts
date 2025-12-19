/**
 * Property Test: Required Meta Tags Present
 * **Feature: blogger-education-theme, Property 5: Required Meta Tags Present**
 * **Validates: Requirements 3.4**
 * 
 * For any generated page HTML, the head section should contain title, 
 * description, and robots meta tags.
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
  createHeadSection,
  createTitleTag,
  createDescriptionMetaTag,
  createRobotsMetaTag,
  createCanonicalTag,
  hasTitle,
  hasDescriptionMetaTag,
  hasRobotsMetaTag,
  hasCanonical,
} from '../../src/sections/head.js';

describe('Required Meta Tags Present', () => {
  /**
   * Property 5: Head section contains title tag
   * For any generated head section, there should be a title element
   */
  it('head section contains title tag', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const head = createHeadSection();
        
        expect(hasTitle(head)).toBe(true);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 5: Head section contains description meta tag
   * For any generated head section, there should be a description meta tag
   */
  it('head section contains description meta tag', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const head = createHeadSection();
        
        expect(hasDescriptionMetaTag(head)).toBe(true);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 5: Head section contains robots meta tag
   * For any generated head section, there should be a robots meta tag
   */
  it('head section contains robots meta tag', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const head = createHeadSection();
        
        expect(hasRobotsMetaTag(head)).toBe(true);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 5: Head section contains canonical link
   * For any generated head section, there should be a canonical URL link
   */
  it('head section contains canonical link', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const head = createHeadSection();
        
        expect(hasCanonical(head)).toBe(true);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 5: Title tag is properly structured
   * The title tag should use Blogger variable substitution
   */
  it('title tag uses Blogger variable substitution', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const title = createTitleTag();
        
        expect(title.tag).toBe('title');
        expect(title.children).toBeDefined();
        expect(title.children!.length).toBeGreaterThan(0);
        
        // Should contain b:if for conditional logic
        const hasConditional = title.children!.some(
          child => typeof child !== 'string' && child.tag === 'b:if'
        );
        expect(hasConditional).toBe(true);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 5: Description meta tag uses Blogger variables
   * The description should use expr:content for dynamic content
   */
  it('description meta tag uses Blogger variable substitution', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const description = createDescriptionMetaTag();
        
        // Should be a b:if conditional
        expect(description.tag).toBe('b:if');
        
        // Should contain meta tags with expr:content
        function hasExprContent(element: any): boolean {
          if (element.tag === 'meta' && element.attributes?.['expr:content']) {
            return true;
          }
          if (element.children) {
            return element.children.some((child: any) => 
              typeof child !== 'string' && hasExprContent(child)
            );
          }
          return false;
        }
        
        expect(hasExprContent(description)).toBe(true);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 5: Robots meta tag has valid directives
   * The robots tag should contain valid directives like index, follow, noindex
   */
  it('robots meta tag has valid directives', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const robots = createRobotsMetaTag();
        
        // Should be a b:if conditional for different page types
        expect(robots.tag).toBe('b:if');
        
        // Find all meta tags with robots name
        function findRobotsMeta(element: any): string[] {
          const contents: string[] = [];
          if (element.tag === 'meta' && element.attributes?.name === 'robots') {
            contents.push(element.attributes.content);
          }
          if (element.children) {
            for (const child of element.children) {
              if (typeof child !== 'string') {
                contents.push(...findRobotsMeta(child));
              }
            }
          }
          return contents;
        }
        
        const robotsContents = findRobotsMeta(robots);
        expect(robotsContents.length).toBeGreaterThan(0);
        
        // All directives should be valid
        const validDirectives = ['index', 'noindex', 'follow', 'nofollow', 'max-snippet:-1', 'max-image-preview:large'];
        for (const content of robotsContents) {
          const directives = content.split(',').map(d => d.trim());
          for (const directive of directives) {
            const isValid = validDirectives.some(v => directive.startsWith(v.split(':')[0]));
            expect(isValid).toBe(true);
          }
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 5: Canonical tag uses Blogger canonical URL
   * The canonical link should use expr:href for dynamic URL
   */
  it('canonical tag uses Blogger canonical URL variable', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const canonical = createCanonicalTag();
        
        expect(canonical.tag).toBe('link');
        expect(canonical.attributes?.rel).toBe('canonical');
        expect(canonical.attributes?.['expr:href']).toBe('data:blog.canonicalUrl');
      }),
      { numRuns: 100 }
    );
  });
});
