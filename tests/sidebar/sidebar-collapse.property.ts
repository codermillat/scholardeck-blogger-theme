/**
 * Property Test: Sidebar Collapses When Empty
 * **Feature: theme-customization-flexibility, Property 7: Sidebar Collapses When Empty**
 * **Validates: Requirements 4.3**
 * 
 * For any generated theme XML, the sidebar section SHALL have CSS rules or conditional
 * logic that hides the sidebar and expands main content when the sidebar contains no widgets.
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { generateSidebarStyles, generateGridSystem } from '../../src/css/styles.js';
import { 
  createSidebarSection, 
  createEmptySidebarSection,
  generateSidebarHtml 
} from '../../src/sections/sidebar.js';
import { serializeElement, createSection } from '../../src/xml/builder.js';

describe('Sidebar Collapse Behavior - Property 7', () => {
  /**
   * Property 7: CSS contains rules to hide empty sidebar
   * For any generated CSS, there must be rules that hide the sidebar when empty
   */
  it('CSS contains rules to hide sidebar when empty', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const sidebarCss = generateSidebarStyles();
        
        // Verify CSS contains :empty selector for sidebar collapse
        // Requirements: 4.3 - hide sidebar when empty
        expect(sidebarCss).toContain('.sidebar-widgets:empty');
        expect(sidebarCss).toContain('display: none');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 7: CSS contains rules to expand main content when sidebar is empty
   * For any generated CSS, there must be rules that expand main content to full width
   */
  it('CSS contains rules to expand main content when sidebar is empty', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const sidebarCss = generateSidebarStyles();
        
        // Verify CSS contains rules to expand layout when sidebar is empty
        // Requirements: 4.3 - expand main content to full width
        expect(sidebarCss).toContain('.layout');
        expect(sidebarCss).toContain('grid-template-columns: 1fr');
        
        // Should have :has() selector for modern browsers
        expect(sidebarCss).toContain(':has(');
        
        // Should have fallback class for browsers without :has() support
        expect(sidebarCss).toContain('.sidebar-empty');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 7: Sidebar section has showaddelement attribute
   * For any generated sidebar, it must allow adding widgets via Layout interface
   * Requirements: 4.1 - widget section that accepts unlimited widgets
   */
  it('sidebar section has showaddelement="yes" to accept unlimited widgets', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const sidebar = createSidebarSection();
        const xml = serializeElement(sidebar);
        
        // Verify sidebar section allows adding widgets
        // Requirements: 4.1 - accepts unlimited widgets
        expect(xml).toContain('showaddelement="yes"');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 7: Empty sidebar section structure is valid
   * For any empty sidebar, the structure must still be valid Blogger XML
   */
  it('empty sidebar section has valid structure', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const emptySidebar = createEmptySidebarSection();
        const xml = serializeElement(emptySidebar);
        
        // Verify structure is valid even when empty
        expect(xml).toContain('<aside');
        expect(xml).toContain('class="sidebar"');
        expect(xml).toContain('<b:section');
        expect(xml).toContain('id="sidebar"');
        expect(xml).toContain('showaddelement="yes"');
        expect(xml).toContain('</aside>');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 7: Grid system supports no-sidebar layout
   * For any generated grid CSS, there must be a .no-sidebar class
   */
  it('grid system supports no-sidebar layout class', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const gridCss = generateGridSystem();
        
        // Verify grid system has no-sidebar support
        expect(gridCss).toContain('.layout.no-sidebar');
        expect(gridCss).toContain('grid-template-columns: 1fr');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 7: Sidebar collapse CSS is responsive
   * For any generated CSS, collapse rules should apply at desktop breakpoints
   */
  it('sidebar collapse rules apply at desktop breakpoints', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const sidebarCss = generateSidebarStyles();
        
        // Verify collapse rules are within media queries for desktop
        // Requirements: 4.3 - expand main content when sidebar empty
        expect(sidebarCss).toContain('@media');
        expect(sidebarCss).toContain('min-width:');
        
        // The collapse behavior should be in desktop media query
        const desktopMediaMatch = sidebarCss.match(/@media\s*\(min-width:\s*\d+px\)/g);
        expect(desktopMediaMatch).not.toBeNull();
        expect(desktopMediaMatch!.length).toBeGreaterThan(0);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 7: Sidebar widgets render with consistent styling
   * For any generated sidebar with widgets, each widget should have consistent wrapper
   * Requirements: 4.2 - render each widget with consistent styling
   */
  it('sidebar widgets have consistent wrapper styling', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const sidebarHtml = generateSidebarHtml();
        
        // Verify widgets have consistent wrapper class
        // Requirements: 4.2 - consistent styling for widgets
        expect(sidebarHtml).toContain('widget-wrapper');
        expect(sidebarHtml).toContain('widget-title');
        expect(sidebarHtml).toContain('widget-content');
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 7: Sidebar displays widgets in single column with proper spacing
   * For any generated sidebar CSS, widgets should be in single column layout
   * Requirements: 4.4 - display widgets in single column with proper spacing
   */
  it('sidebar CSS provides single column layout with spacing', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const sidebarCss = generateSidebarStyles();
        
        // Verify widget wrapper has margin for spacing
        // Requirements: 4.4 - single column with proper spacing
        expect(sidebarCss).toContain('.widget-wrapper');
        expect(sidebarCss).toContain('margin-bottom');
      }),
      { numRuns: 100 }
    );
  });
});
