/**
 * Property Test: Valid Blogger XML Structure
 * **Feature: blogger-education-theme, Property 12: Valid Blogger XML Structure**
 * **Validates: Requirements 7.1, 10.1**
 * 
 * For any generated theme file, the XML should be valid with proper Blogger
 * namespace declarations (xmlns:b, xmlns:data, xmlns:expr).
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
  BLOGGER_NAMESPACES,
  createBloggerRoot,
  createSection,
  createWidget,
  createIncludable,
  createVariable,
  createSkin,
  createElement,
  serializeElement,
  generateThemeXml,
  xmlDeclaration,
} from '../../src/xml/builder.js';

// Arbitrary for section IDs
const sectionIdArb = fc.constantFrom('header', 'main', 'sidebar', 'footer', 'content');

// Arbitrary for widget types
const widgetTypeArb = fc.constantFrom('Blog1', 'PopularPosts1', 'Label1', 'HTML1', 'ContactForm1');

// Arbitrary for color values
const colorArb = fc.hexaString({ minLength: 6, maxLength: 6 }).map(hex => `#${hex}`);

// Arbitrary for font names
const fontArb = fc.constantFrom('Inter', 'Poppins', 'Roboto', 'Open Sans');

// Arbitrary for CSS content
const cssContentArb = fc.stringOf(
  fc.constantFrom(...'abcdefghijklmnopqrstuvwxyz0123456789 {}[]();:.#-_\n'.split('')),
  { minLength: 10, maxLength: 200 }
);


describe('Valid Blogger XML Structure', () => {
  /**
   * Property 12: Blogger root element contains all required namespaces
   * For any generated theme, the root HTML element must have xmlns:b, xmlns:data, xmlns:expr
   */
  it('blogger root element contains all required namespace declarations', () => {
    fc.assert(
      fc.property(sectionIdArb, (sectionId) => {
        const section = createSection(sectionId);
        const root = createBloggerRoot([section]);
        const xml = serializeElement(root);
        
        // Verify all required namespaces are present
        expect(xml).toContain(`xmlns:b="${BLOGGER_NAMESPACES.b}"`);
        expect(xml).toContain(`xmlns:data="${BLOGGER_NAMESPACES.data}"`);
        expect(xml).toContain(`xmlns:expr="${BLOGGER_NAMESPACES.expr}"`);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 12: Generated theme XML starts with proper XML declaration
   */
  it('generated theme XML starts with XML declaration', () => {
    fc.assert(
      fc.property(sectionIdArb, (sectionId) => {
        const section = createSection(sectionId);
        const root = createBloggerRoot([section]);
        const themeXml = generateThemeXml(root);
        
        expect(themeXml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 12: Section elements have proper b:section tag format
   */
  it('section elements use b:section tag with id and class attributes', () => {
    fc.assert(
      fc.property(sectionIdArb, (sectionId) => {
        const section = createSection(sectionId);
        const xml = serializeElement(section);
        
        expect(xml).toContain('<b:section');
        expect(xml).toContain(`id="${sectionId}"`);
        expect(xml).toContain(`class="${sectionId}"`);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 12: Widget elements have proper b:widget tag format
   */
  it('widget elements use b:widget tag with id, type, and version attributes', () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 1, maxLength: 10 }).filter(s => /^[a-zA-Z][a-zA-Z0-9]*$/.test(s)),
        widgetTypeArb,
        (widgetId, widgetType) => {
          const widget = createWidget(widgetId, widgetType);
          const xml = serializeElement(widget);
          
          expect(xml).toContain('<b:widget');
          expect(xml).toContain(`id="${widgetId}"`);
          expect(xml).toContain(`type="${widgetType}"`);
          expect(xml).toContain('version="2"');
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 12: Includable elements have proper b:includable tag format
   */
  it('includable elements use b:includable tag with id attribute', () => {
    fc.assert(
      fc.property(
        fc.constantFrom('main', 'post', 'comments', 'header'),
        (includableId) => {
          const includable = createIncludable(includableId, ['content']);
          const xml = serializeElement(includable);
          
          expect(xml).toContain('<b:includable');
          expect(xml).toContain(`id="${includableId}"`);
        }
      ),
      { numRuns: 100 }
    );
  });


  /**
   * Property 12: Variable elements have proper format for theme customization
   */
  it('variable elements have name, description, type, default, and value attributes', () => {
    fc.assert(
      fc.property(
        fc.constantFrom('color.primary', 'color.secondary', 'font.body'),
        fc.string({ minLength: 5, maxLength: 30 }),
        fc.constantFrom('color', 'font', 'length', 'string') as fc.Arbitrary<'color' | 'font' | 'length' | 'string'>,
        colorArb,
        (name, description, type, defaultValue) => {
          const variable = createVariable(name, description, type, defaultValue);
          const xml = serializeElement(variable);
          
          expect(xml).toContain('<Variable');
          expect(xml).toContain(`name="${name}"`);
          expect(xml).toContain(`type="${type}"`);
          expect(xml).toContain(`default="${defaultValue}"`);
          expect(xml).toContain(`value="${defaultValue}"`);
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 12: Complete theme structure has all required sections
   */
  it('complete theme structure contains head and body with sections', () => {
    fc.assert(
      fc.property(
        cssContentArb,
        colorArb,
        fontArb,
        (css, primaryColor, bodyFont) => {
          // Create theme variables
          const variables = [
            createVariable('color.primary', 'Primary color', 'color', primaryColor),
            createVariable('font.body', 'Body font', 'font', bodyFont),
          ];
          
          // Create skin with CSS
          const skin = createSkin(variables, css);
          
          // Create head with skin
          const head = createElement('head', undefined, [skin]);
          
          // Create body with sections
          const headerSection = createSection('header');
          const mainSection = createSection('main');
          const sidebarSection = createSection('sidebar');
          const footerSection = createSection('footer');
          
          const body = createElement('body', undefined, [
            headerSection,
            mainSection,
            sidebarSection,
            footerSection,
          ]);
          
          // Create complete theme
          const root = createBloggerRoot([head, body]);
          const themeXml = generateThemeXml(root);
          
          // Verify structure
          expect(themeXml).toContain('<?xml version="1.0" encoding="UTF-8"?>');
          expect(themeXml).toContain('<html');
          expect(themeXml).toContain('<head>');
          expect(themeXml).toContain('<body>');
          expect(themeXml).toContain('<b:skin');
          expect(themeXml).toContain('<b:section');
          expect(themeXml).toContain('id="header"');
          expect(themeXml).toContain('id="main"');
          expect(themeXml).toContain('id="sidebar"');
          expect(themeXml).toContain('id="footer"');
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 12: XML is well-formed with matching open/close tags
   */
  it('generated XML has matching open and close tags', () => {
    fc.assert(
      fc.property(
        sectionIdArb,
        widgetTypeArb,
        (sectionId, widgetType) => {
          const widget = createWidget(`${sectionId}Widget`, widgetType, [
            createIncludable('main', ['content']),
          ]);
          const section = createSection(sectionId, undefined, [widget]);
          const root = createBloggerRoot([section]);
          const xml = generateThemeXml(root);
          
          // Count opening and closing tags for key elements
          const htmlOpen = (xml.match(/<html/g) || []).length;
          const htmlClose = (xml.match(/<\/html>/g) || []).length;
          expect(htmlOpen).toBe(htmlClose);
          
          const sectionOpen = (xml.match(/<b:section/g) || []).length;
          const sectionClose = (xml.match(/<\/b:section>/g) || []).length;
          expect(sectionOpen).toBe(sectionClose);
          
          const widgetOpen = (xml.match(/<b:widget/g) || []).length;
          const widgetClose = (xml.match(/<\/b:widget>/g) || []).length;
          expect(widgetOpen).toBe(widgetClose);
        }
      ),
      { numRuns: 100 }
    );
  });
});
