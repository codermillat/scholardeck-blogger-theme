/**
 * Property Test: Theme Variables Include Layout Options
 * **Feature: theme-customization-flexibility, Property 5: Theme Variables Include Layout Options**
 * **Validates: Requirements 8.1, 8.2, 8.3, 8.5**
 * 
 * For any generated theme XML, the b:skin section SHALL contain Variable elements for:
 * - Sidebar position (left, right, none)
 * - Content width (normal, wide, full)
 * - Section visibility toggles (showHero, showFeatured, showStats)
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
  createElement,
  createSkin,
  createBloggerRoot,
  generateThemeXml,
} from '../../src/xml/builder.js';
import {
  createLayoutVariables,
  LAYOUT_VARIABLES,
} from '../../src/theme/variables.js';

// Arbitrary for CSS content
const cssContentArb = fc.stringOf(
  fc.constantFrom(...'abcdefghijklmnopqrstuvwxyz0123456789 {}[];:.#-_\n'.split('')),
  { minLength: 10, maxLength: 100 }
);

describe('Property 5: Theme Variables Include Layout Options', () => {
  /**
   * Property 5: Sidebar position variable exists
   * Requirements 8.1, 8.3
   */
  it('theme XML contains sidebar position variable', () => {
    fc.assert(
      fc.property(cssContentArb, (css) => {
        const variables = createLayoutVariables();
        const skin = createSkin(variables, css);
        const head = createElement('head', undefined, [skin]);
        const root = createBloggerRoot([head]);
        const xml = generateThemeXml(root);

        // Verify sidebar position variable exists
        expect(xml).toContain('name="layout.sidebarPosition"');
        expect(xml).toContain('description="Sidebar Position');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 5: Content width variable exists
   * Requirements 8.1, 8.3
   */
  it('theme XML contains content width variable', () => {
    fc.assert(
      fc.property(cssContentArb, (css) => {
        const variables = createLayoutVariables();
        const skin = createSkin(variables, css);
        const head = createElement('head', undefined, [skin]);
        const root = createBloggerRoot([head]);
        const xml = generateThemeXml(root);

        // Verify content width variable exists
        expect(xml).toContain('name="layout.contentWidth"');
        expect(xml).toContain('description="Content Width');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 5: Section visibility toggle variables exist
   * Requirements 8.1, 8.3, 8.5
   */
  it('theme XML contains section visibility toggle variables', () => {
    fc.assert(
      fc.property(cssContentArb, (css) => {
        const variables = createLayoutVariables();
        const skin = createSkin(variables, css);
        const head = createElement('head', undefined, [skin]);
        const root = createBloggerRoot([head]);
        const xml = generateThemeXml(root);

        // Verify all section visibility toggles exist
        expect(xml).toContain('name="layout.showHero"');
        expect(xml).toContain('name="layout.showFeatured"');
        expect(xml).toContain('name="layout.showStats"');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 5: All layout variables have proper structure
   * Requirements 8.5 - organized with descriptive labels
   */
  it('all layout variables have descriptive labels and proper structure', () => {
    fc.assert(
      fc.property(cssContentArb, (css) => {
        const variables = createLayoutVariables();
        const skin = createSkin(variables, css);
        const head = createElement('head', undefined, [skin]);
        const root = createBloggerRoot([head]);
        const xml = generateThemeXml(root);

        // Verify each layout variable has required attributes
        for (const layoutVar of LAYOUT_VARIABLES) {
          expect(xml).toContain(`name="${layoutVar.name}"`);
          expect(xml).toContain(`description="${layoutVar.description}"`);
          expect(xml).toContain(`default="${layoutVar.defaultValue}"`);
          expect(xml).toContain(`value="${layoutVar.defaultValue}"`);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 5: Layout variables are organized in logical groups
   * Requirements 8.5
   */
  it('layout variables follow naming convention for logical grouping', () => {
    fc.assert(
      fc.property(fc.constant(LAYOUT_VARIABLES), (variables) => {
        // All layout variables should start with 'layout.' prefix
        for (const v of variables) {
          expect(v.name).toMatch(/^layout\./);
        }
        
        // Verify we have the required variable categories
        const varNames = variables.map(v => v.name);
        
        // Sidebar configuration
        expect(varNames).toContain('layout.sidebarPosition');
        
        // Content width configuration
        expect(varNames).toContain('layout.contentWidth');
        
        // Section visibility toggles
        expect(varNames).toContain('layout.showHero');
        expect(varNames).toContain('layout.showFeatured');
        expect(varNames).toContain('layout.showStats');
      }),
      { numRuns: 1 }
    );
  });
});
