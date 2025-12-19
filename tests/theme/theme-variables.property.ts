/**
 * Property Test: Theme Variable Exposure
 * **Feature: blogger-education-theme, Property 13: Theme Variable Exposure**
 * **Validates: Requirements 7.2**
 * 
 * For any generated theme XML, there should be Variable tags defined for colors,
 * fonts, and layout options within the b:skin section.
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
  createElement,
  createSkin,
  createBloggerRoot,
  serializeElement,
  generateThemeXml,
} from '../../src/xml/builder.js';
import {
  createAllThemeVariables,
  createColorVariables,
  createFontVariables,
  createLayoutVariables,
  COLOR_VARIABLES,
  FONT_VARIABLES,
  LAYOUT_VARIABLES,
  ALL_THEME_VARIABLES,
  isValidVariableName,
} from '../../src/theme/variables.js';

// Arbitrary for CSS content
const cssContentArb = fc.stringOf(
  fc.constantFrom(...'abcdefghijklmnopqrstuvwxyz0123456789 {}[];:.#-_\n'.split('')),
  { minLength: 10, maxLength: 100 }
);

// Arbitrary for selecting a subset of variables
const variableSubsetArb = fc.subarray(ALL_THEME_VARIABLES, { minLength: 1 });

describe('Theme Variable Exposure', () => {
  /**
   * Property 13: All color variables are exposed in theme XML
   */
  it('all color variables are present in generated theme XML', () => {
    fc.assert(
      fc.property(cssContentArb, (css) => {
        const variables = createColorVariables();
        const skin = createSkin(variables, css);
        const head = createElement('head', undefined, [skin]);
        const root = createBloggerRoot([head]);
        const xml = generateThemeXml(root);

        // Verify all color variables are present
        for (const colorVar of COLOR_VARIABLES) {
          expect(xml).toContain(`name="${colorVar.name}"`);
          expect(xml).toContain(`type="color"`);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 13: All font variables are exposed in theme XML
   */
  it('all font variables are present in generated theme XML', () => {
    fc.assert(
      fc.property(cssContentArb, (css) => {
        const variables = createFontVariables();
        const skin = createSkin(variables, css);
        const head = createElement('head', undefined, [skin]);
        const root = createBloggerRoot([head]);
        const xml = generateThemeXml(root);

        // Verify all font variables are present
        for (const fontVar of FONT_VARIABLES) {
          expect(xml).toContain(`name="${fontVar.name}"`);
          expect(xml).toContain(`type="font"`);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 13: All layout variables are exposed in theme XML
   */
  it('all layout variables are present in generated theme XML', () => {
    fc.assert(
      fc.property(cssContentArb, (css) => {
        const variables = createLayoutVariables();
        const skin = createSkin(variables, css);
        const head = createElement('head', undefined, [skin]);
        const root = createBloggerRoot([head]);
        const xml = generateThemeXml(root);

        // Verify all layout variables are present
        for (const layoutVar of LAYOUT_VARIABLES) {
          expect(xml).toContain(`name="${layoutVar.name}"`);
        }
      }),
      { numRuns: 100 }
    );
  });


  /**
   * Property 13: Variable elements have all required attributes
   */
  it('variable elements have name, description, type, default, and value attributes', () => {
    fc.assert(
      fc.property(variableSubsetArb, cssContentArb, (varDefs, css) => {
        const variables = createAllThemeVariables();
        const skin = createSkin(variables, css);
        const xml = serializeElement(skin);

        // Verify each variable has required attributes
        for (const varDef of varDefs) {
          expect(xml).toContain(`name="${varDef.name}"`);
          expect(xml).toContain(`description="${varDef.description}"`);
          expect(xml).toContain(`type="${varDef.type}"`);
          expect(xml).toContain(`default="${varDef.defaultValue}"`);
          expect(xml).toContain(`value="${varDef.defaultValue}"`);
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 13: All variable names follow valid naming pattern
   */
  it('all variable names follow category.name pattern', () => {
    fc.assert(
      fc.property(fc.constant(ALL_THEME_VARIABLES), (variables) => {
        for (const v of variables) {
          expect(isValidVariableName(v.name)).toBe(true);
        }
      }),
      { numRuns: 1 }
    );
  });

  /**
   * Property 13: Complete theme has variables for colors, fonts, and layout
   */
  it('complete theme XML contains all three variable categories', () => {
    fc.assert(
      fc.property(cssContentArb, (css) => {
        const variables = createAllThemeVariables();
        const skin = createSkin(variables, css);
        const head = createElement('head', undefined, [skin]);
        const root = createBloggerRoot([head]);
        const xml = generateThemeXml(root);

        // Verify at least one variable from each category
        expect(xml).toContain('name="color.');
        expect(xml).toContain('name="font.');
        expect(xml).toContain('name="layout.');
      }),
      { numRuns: 100 }
    );
  });
});