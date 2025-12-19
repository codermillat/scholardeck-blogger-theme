/**
 * Theme Variable System for Blogger Theme Customization
 * Provides predefined variables for colors, fonts, and layout options
 * that are exposed through Blogger's Theme Customizer.
 * 
 * Requirements: 7.2, 5.1, 5.2, 5.3
 * Requirements: 8.1, 8.2, 8.3, 8.5 (Theme Designer variables)
 * 
 * ============================================
 * THEME DESIGNER CUSTOMIZATION GUIDE
 * ============================================
 * 
 * All variables defined here are accessible through Blogger's Theme Designer.
 * Users can customize colors, fonts, and layout options WITHOUT editing code.
 * 
 * HOW TO ACCESS THEME DESIGNER:
 * -----------------------------
 * 1. Go to Blogger Dashboard > Theme
 * 2. Click "Customize" button
 * 3. Use the visual editor to change colors, fonts, and layout
 * 4. Changes are applied in real-time preview
 * 5. Click "Apply to Blog" to save changes
 * 
 * VARIABLE CATEGORIES:
 * --------------------
 * 
 * 1. COLOR VARIABLES (color.*)
 *    - color.primary: Main brand color (buttons, links, accents)
 *    - color.secondary: Secondary accent color (highlights, badges)
 *    - color.background: Page background color
 *    - color.backgroundAlt: Alternative background (sections, cards)
 *    - color.text: Primary text color
 *    - color.textMuted: Secondary/muted text color
 *    - color.link: Link color
 *    - color.linkHover: Link hover color
 * 
 * 2. FONT VARIABLES (font.*)
 *    - font.body: Body text font (default: Inter)
 *    - font.heading: Heading font (default: Poppins)
 * 
 * 3. LAYOUT VARIABLES (layout.*)
 *    - layout.sidebarPosition: Sidebar position (left, right, none)
 *    - layout.contentWidth: Content width (normal, wide, full)
 *    - layout.showHero: Show/hide hero section on homepage
 *    - layout.showFeatured: Show/hide featured section on homepage
 *    - layout.showStats: Show/hide stats section on homepage
 *    - layout.stickyHeader: Enable/disable sticky header
 *    - layout.showToc: Show/hide table of contents on posts
 * 
 * ACCESSIBILITY NOTES:
 * --------------------
 * - Default colors meet WCAG AA contrast requirements
 * - When customizing colors, ensure sufficient contrast (4.5:1 for text)
 * - Use tools like WebAIM Contrast Checker to verify
 * 
 * ============================================
 */

import { XmlElement, createVariable } from '../xml/builder.js';

/** Theme variable definition */
export interface ThemeVariableDefinition {
  name: string;
  description: string;
  type: 'color' | 'font' | 'length' | 'string' | 'automatic';
  defaultValue: string;
}

/** Color variable definitions per Requirements 5.1, 5.2, 5.3 */
export const COLOR_VARIABLES: ThemeVariableDefinition[] = [
  {
    name: 'color.primary',
    description: 'Primary brand color (deep blue/navy for trust)',
    type: 'color',
    defaultValue: '#1a365d',
  },
  {
    name: 'color.secondary',
    description: 'Secondary accent color (green/teal for growth)',
    type: 'color',
    defaultValue: '#2f855a',
  },
  {
    name: 'color.background',
    description: 'Page background color',
    type: 'color',
    defaultValue: '#ffffff',
  },
  {
    name: 'color.backgroundAlt',
    description: 'Alternative background color (light gray)',
    type: 'color',
    defaultValue: '#f7fafc',
  },
  {
    name: 'color.text',
    description: 'Primary text color',
    type: 'color',
    defaultValue: '#1a202c',
  },
  {
    name: 'color.textMuted',
    description: 'Muted/secondary text color (WCAG AA compliant)',
    type: 'color',
    defaultValue: '#5a6778',
  },
  {
    name: 'color.link',
    description: 'Link color',
    type: 'color',
    defaultValue: '#2b6cb0',
  },
  {
    name: 'color.linkHover',
    description: 'Link hover color',
    type: 'color',
    defaultValue: '#1a365d',
  },
];

/** Font variable definitions per Requirements 5.4 */
export const FONT_VARIABLES: ThemeVariableDefinition[] = [
  {
    name: 'font.body',
    description: 'Body text font family',
    type: 'font',
    defaultValue: 'Inter',
  },
  {
    name: 'font.heading',
    description: 'Heading font family',
    type: 'font',
    defaultValue: 'Poppins',
  },
];

/** Layout toggle variables per Requirements 7.2, 8.1, 8.2, 8.3, 8.5 */
export const LAYOUT_VARIABLES: ThemeVariableDefinition[] = [
  // Sidebar configuration (Requirements 8.1, 8.3)
  {
    name: 'layout.sidebarPosition',
    description: 'Sidebar Position (left, right, none)',
    type: 'string',
    defaultValue: 'right',
  },
  {
    name: 'layout.showSidebar',
    description: 'Show or hide sidebar',
    type: 'string',
    defaultValue: 'true',
  },
  // Content width configuration (Requirements 8.1, 8.3)
  {
    name: 'layout.contentWidth',
    description: 'Content Width (normal, wide, full)',
    type: 'string',
    defaultValue: 'normal',
  },
  // Section visibility toggles (Requirements 8.1, 8.3, 8.5)
  {
    name: 'layout.showHero',
    description: 'Show Hero Section on Homepage',
    type: 'string',
    defaultValue: 'true',
  },
  {
    name: 'layout.showFeatured',
    description: 'Show Featured Section on Homepage',
    type: 'string',
    defaultValue: 'true',
  },
  {
    name: 'layout.showStats',
    description: 'Show Stats/Trust Indicators Section',
    type: 'string',
    defaultValue: 'true',
  },
  // Other layout options
  {
    name: 'layout.stickyHeader',
    description: 'Enable sticky header navigation',
    type: 'string',
    defaultValue: 'true',
  },
  {
    name: 'layout.showToc',
    description: 'Show table of contents on posts',
    type: 'string',
    defaultValue: 'true',
  },
];

/** All theme variables combined */
export const ALL_THEME_VARIABLES: ThemeVariableDefinition[] = [
  ...COLOR_VARIABLES,
  ...FONT_VARIABLES,
  ...LAYOUT_VARIABLES,
];

/**
 * Creates XML Variable elements for all color variables
 */
export function createColorVariables(): XmlElement[] {
  return COLOR_VARIABLES.map(v => 
    createVariable(v.name, v.description, v.type, v.defaultValue)
  );
}

/**
 * Creates XML Variable elements for all font variables
 */
export function createFontVariables(): XmlElement[] {
  return FONT_VARIABLES.map(v => 
    createVariable(v.name, v.description, v.type, v.defaultValue)
  );
}

/**
 * Creates XML Variable elements for all layout variables
 */
export function createLayoutVariables(): XmlElement[] {
  return LAYOUT_VARIABLES.map(v => 
    createVariable(v.name, v.description, v.type, v.defaultValue)
  );
}

/**
 * Creates XML Variable elements for all theme variables
 */
export function createAllThemeVariables(): XmlElement[] {
  return ALL_THEME_VARIABLES.map(v => 
    createVariable(v.name, v.description, v.type, v.defaultValue)
  );
}

/**
 * Validates that a variable name follows the expected pattern
 */
export function isValidVariableName(name: string): boolean {
  return /^[a-z]+\.[a-zA-Z]+$/.test(name);
}

/**
 * Gets variable definitions by category
 */
export function getVariablesByCategory(category: 'color' | 'font' | 'layout'): ThemeVariableDefinition[] {
  switch (category) {
    case 'color':
      return COLOR_VARIABLES;
    case 'font':
      return FONT_VARIABLES;
    case 'layout':
      return LAYOUT_VARIABLES;
  }
}
