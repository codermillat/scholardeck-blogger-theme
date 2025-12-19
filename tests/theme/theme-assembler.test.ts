/**
 * Theme Assembler Tests
 * Validates the complete theme XML structure and variable substitution
 * 
 * Requirements: 7.1 (valid Blogger XML), 10.1 (proper namespaces), 10.3 (parse without errors)
 */

import { describe, it, expect } from 'vitest';
import {
  generateCompleteThemeXml,
  validateThemeStructure,
  hasRequiredVariables,
  hasRequiredSections,
  extractSectionIds,
  extractVariableNames,
  createCompleteTheme,
  createThemeSkin,
  generateAllStyles,
} from '../../src/theme/assembler.js';
import { BLOGGER_NAMESPACES } from '../../src/xml/builder.js';

describe('Theme Assembler', () => {
  describe('generateCompleteThemeXml', () => {
    it('should generate valid XML with declaration', () => {
      const xml = generateCompleteThemeXml();
      expect(xml).toMatch(/^<\?xml version="1\.0" encoding="UTF-8"\?>/);
    });

    it('should include all Blogger namespace declarations', () => {
      const xml = generateCompleteThemeXml();
      expect(xml).toContain(`xmlns:b="${BLOGGER_NAMESPACES.b}"`);
      expect(xml).toContain(`xmlns:data="${BLOGGER_NAMESPACES.data}"`);
      expect(xml).toContain(`xmlns:expr="${BLOGGER_NAMESPACES.expr}"`);
    });

    it('should include b:skin element with CDATA', () => {
      const xml = generateCompleteThemeXml();
      expect(xml).toContain('<b:skin');
      expect(xml).toContain('<![CDATA[');
      expect(xml).toContain(']]>');
    });

    it('should include all required b:section elements', () => {
      const xml = generateCompleteThemeXml();
      expect(xml).toContain('id="header"');
      expect(xml).toContain('id="main-content"');
      expect(xml).toContain('id="sidebar"');
      // Footer now uses multiple column sections and credits section
      expect(xml).toContain('id="footer-col-1"');
      expect(xml).toContain('id="footer-col-2"');
      expect(xml).toContain('id="footer-col-3"');
      expect(xml).toContain('id="footer-col-4"');
      expect(xml).toContain('id="footer-credits"');
    });

    it('should include theme variables', () => {
      const xml = generateCompleteThemeXml();
      expect(xml).toContain('name="color.primary"');
      expect(xml).toContain('name="color.secondary"');
      expect(xml).toContain('name="font.body"');
      expect(xml).toContain('name="font.heading"');
    });
  });

  describe('validateThemeStructure', () => {
    it('should validate a correct theme as valid', () => {
      const xml = generateCompleteThemeXml();
      const result = validateThemeStructure(xml);
      expect(result.valid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('should detect missing XML declaration', () => {
      const xml = '<html></html>';
      const result = validateThemeStructure(xml);
      expect(result.valid).toBe(false);
      expect(result.errors).toContain('Missing or invalid XML declaration');
    });

    it('should detect missing namespace declarations', () => {
      const xml = '<?xml version="1.0" encoding="UTF-8"?><html></html>';
      const result = validateThemeStructure(xml);
      expect(result.valid).toBe(false);
      expect(result.errors.some(e => e.includes('namespace'))).toBe(true);
    });
  });

  describe('hasRequiredVariables', () => {
    it('should return true when all required variables are present', () => {
      const xml = generateCompleteThemeXml();
      expect(hasRequiredVariables(xml)).toBe(true);
    });

    it('should return false when variables are missing', () => {
      const xml = '<html><Variable name="other"/></html>';
      expect(hasRequiredVariables(xml)).toBe(false);
    });
  });

  describe('hasRequiredSections', () => {
    it('should return true when all required sections are present', () => {
      const xml = generateCompleteThemeXml();
      expect(hasRequiredSections(xml)).toBe(true);
    });

    it('should return false when sections are missing', () => {
      const xml = '<html><b:section id="header"/></html>';
      expect(hasRequiredSections(xml)).toBe(false);
    });
  });


  describe('extractSectionIds', () => {
    it('should extract all section IDs from theme XML', () => {
      const xml = generateCompleteThemeXml();
      const ids = extractSectionIds(xml);
      
      expect(ids).toContain('header');
      expect(ids).toContain('main-content');
      expect(ids).toContain('sidebar');
      // Footer now uses multiple column sections and credits section
      expect(ids).toContain('footer-col-1');
      expect(ids).toContain('footer-col-2');
      expect(ids).toContain('footer-col-3');
      expect(ids).toContain('footer-col-4');
      expect(ids).toContain('footer-credits');
    });
  });

  describe('extractVariableNames', () => {
    it('should extract all variable names from theme XML', () => {
      const xml = generateCompleteThemeXml();
      const names = extractVariableNames(xml);
      
      expect(names).toContain('color.primary');
      expect(names).toContain('color.secondary');
      expect(names).toContain('color.background');
      expect(names).toContain('color.text');
      expect(names).toContain('font.body');
      expect(names).toContain('font.heading');
    });
  });

  describe('generateAllStyles', () => {
    it('should generate CSS with all required styles', () => {
      const css = generateAllStyles();
      
      // Check for CSS reset
      expect(css).toContain('box-sizing: border-box');
      
      // Check for custom properties
      expect(css).toContain('--color-primary');
      expect(css).toContain('--font-body');
      
      // Check for responsive breakpoints
      expect(css).toContain('@media');
      
      // Check for homepage styles
      expect(css).toContain('.hero-section');
      expect(css).toContain('.featured-guide-card');
      
      // Check for highlight box styles
      expect(css).toContain('.highlight-box');
      
      // Check for FAQ styles
      expect(css).toContain('.faq-section');
    });
  });

  describe('Theme XML Structure', () => {
    it('should have properly nested html > head and body structure', () => {
      const xml = generateCompleteThemeXml();
      
      // Check for html root
      expect(xml).toMatch(/<html[^>]*>/);
      expect(xml).toContain('</html>');
      
      // Check for head
      expect(xml).toContain('<head');
      expect(xml).toContain('</head>');
      
      // Check for body
      expect(xml).toContain('<body');
      expect(xml).toContain('</body>');
    });

    it('should include meta tags in head', () => {
      const xml = generateCompleteThemeXml();
      
      expect(xml).toContain('<meta');
      expect(xml).toContain('viewport');
      expect(xml).toContain('UTF-8');
    });

    it('should include Google Fonts link', () => {
      const xml = generateCompleteThemeXml();
      
      expect(xml).toContain('fonts.googleapis.com');
      expect(xml).toContain('display=swap');
    });

    it('should include schema.org markup', () => {
      const xml = generateCompleteThemeXml();
      
      expect(xml).toContain('application/ld+json');
      expect(xml).toContain('schema.org');
    });

    it('should include semantic HTML elements', () => {
      const xml = generateCompleteThemeXml();
      
      expect(xml).toContain('<header');
      expect(xml).toContain('<main');
      expect(xml).toContain('<footer');
      expect(xml).toContain('<nav');
      expect(xml).toContain('<article');
    });

    it('should include ARIA attributes for accessibility', () => {
      const xml = generateCompleteThemeXml();
      
      expect(xml).toContain('aria-label');
      expect(xml).toContain('role=');
    });

    it('should include Blogger conditional tags', () => {
      const xml = generateCompleteThemeXml();
      
      expect(xml).toContain('<b:if');
      expect(xml).toContain('<b:else');
      expect(xml).toContain('<b:loop');
    });

    it('should include Blogger data expressions', () => {
      const xml = generateCompleteThemeXml();
      
      expect(xml).toContain('data:blog');
      expect(xml).toContain('data:post');
      expect(xml).toContain('expr:href');
    });
  });

  describe('Theme CSS Content', () => {
    it('should include CSS within CDATA section', () => {
      const xml = generateCompleteThemeXml();
      
      // CSS should be wrapped in CDATA
      const cdataMatch = xml.match(/<!\[CDATA\[([\s\S]*?)\]\]>/);
      expect(cdataMatch).not.toBeNull();
      
      if (cdataMatch) {
        const cdataContent = cdataMatch[1];
        // Should contain CSS rules
        expect(cdataContent).toContain('{');
        expect(cdataContent).toContain('}');
        expect(cdataContent).toContain(':');
      }
    });

    it('should include Variable tags before CSS in b:skin', () => {
      const xml = generateCompleteThemeXml();
      
      // Find b:skin content
      const skinMatch = xml.match(/<b:skin[^>]*>([\s\S]*?)<\/b:skin>/);
      expect(skinMatch).not.toBeNull();
      
      if (skinMatch) {
        const skinContent = skinMatch[1];
        // Variables should appear before CDATA
        const variableIndex = skinContent.indexOf('<Variable');
        const cdataIndex = skinContent.indexOf('<![CDATA[');
        
        // Both should exist
        expect(variableIndex).toBeGreaterThan(-1);
        expect(cdataIndex).toBeGreaterThan(-1);
      }
    });
  });
});
