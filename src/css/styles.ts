/**
 * CSS Foundation and Design System for Blogger Education Theme
 * Provides CSS reset, base styles, typography, and responsive grid system
 * 
 * Requirements: 5.1, 5.2, 5.3, 5.4, 1.1, 1.2, 1.3, 1.4, 9.1
 */

import { COLOR_VARIABLES, FONT_VARIABLES } from '../theme/variables.js';

/** Breakpoint definitions for responsive design */
export const BREAKPOINTS = {
  mobile: 0,
  tablet: 768,
  desktop: 1024,
  wide: 1280,
} as const;

/** Minimum touch target size in pixels (per WCAG 2.1) */
export const MIN_TOUCH_TARGET_SIZE = 48;

/** Minimum body font size in pixels */
export const MIN_BODY_FONT_SIZE = 16;

/** Minimum contrast ratio for normal text (WCAG AA) */
export const MIN_CONTRAST_RATIO = 4.5;

/**
 * CSS Reset for consistent cross-browser rendering
 * Modern reset based on best practices
 * Includes overflow fix for mobile horizontal scrolling
 */
export function generateCssReset(): string {
  return `
/* CSS Reset - Modern Normalize */
*, *::before, *::after {
  box-sizing: border-box;
}

* {
  margin: 0;
  padding: 0;
}

html {
  -webkit-text-size-adjust: 100%;
  -moz-text-size-adjust: 100%;
  text-size-adjust: 100%;
  overflow-x: hidden;
}

body {
  min-height: 100vh;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  overflow-x: hidden;
  width: 100%;
  max-width: 100vw;
}

img, picture, video, canvas, svg {
  display: block;
  max-width: 100%;
  height: auto;
}

input, button, textarea, select {
  font: inherit;
}

p, h1, h2, h3, h4, h5, h6 {
  overflow-wrap: break-word;
}

a {
  color: inherit;
  text-decoration: none;
}

ul, ol {
  list-style: none;
}

table {
  border-collapse: collapse;
  border-spacing: 0;
}
`.trim();
}


/**
 * CSS Custom Properties (CSS Variables) from theme variables
 * Maps Blogger theme variables to CSS custom properties
 */
export function generateCssCustomProperties(): string {
  const colorProps = COLOR_VARIABLES.map(v => {
    const cssVarName = `--${v.name.replace('.', '-')}`;
    // Use Blogger variable syntax for dynamic values
    return `  ${cssVarName}: $(${v.name});`;
  }).join('\n');

  const fontProps = FONT_VARIABLES.map(v => {
    const cssVarName = `--${v.name.replace('.', '-')}`;
    return `  ${cssVarName}: $(${v.name});`;
  }).join('\n');

  return `
/* CSS Custom Properties from Theme Variables */
:root {
${colorProps}
${fontProps}
  
  /* Spacing scale */
  --space-xs: 0.25rem;
  --space-sm: 0.5rem;
  --space-md: 1rem;
  --space-lg: 1.5rem;
  --space-xl: 2rem;
  --space-2xl: 3rem;
  --space-3xl: 4rem;
  
  /* Typography scale */
  --font-size-xs: 0.75rem;
  --font-size-sm: 0.875rem;
  --font-size-base: 1rem;
  --font-size-lg: 1.125rem;
  --font-size-xl: 1.25rem;
  --font-size-2xl: 1.5rem;
  --font-size-3xl: 1.875rem;
  --font-size-4xl: 2.25rem;
  
  /* Line heights */
  --line-height-tight: 1.25;
  --line-height-normal: 1.6;
  --line-height-relaxed: 1.75;
  
  /* Border radius */
  --radius-sm: 0.25rem;
  --radius-md: 0.5rem;
  --radius-lg: 0.75rem;
  --radius-full: 9999px;
  
  /* Shadows - Premium */
  --shadow-sm: 0 2px 4px rgba(0,0,0,0.02), 0 1px 0 rgba(0,0,0,0.06);
  --shadow-md: 0 8px 16px -4px rgba(0,0,0,0.08), 0 2px 4px -2px rgba(0,0,0,0.04);
  --shadow-lg: 0 16px 32px -8px rgba(0,0,0,0.12), 0 4px 8px -4px rgba(0,0,0,0.06);
  --shadow-xl: 0 24px 48px -12px rgba(0,0,0,0.18);
  --shadow-inner: inset 0 2px 4px 0 rgba(0, 0, 0, 0.06);
  
  /* Gradients */
  --gradient-primary: linear-gradient(135deg, var(--color-primary) 0%, #2a4a7f 100%);
  --gradient-secondary: linear-gradient(135deg, var(--color-secondary) 0%, #38a169 100%);
  --gradient-glass: linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.7) 100%);
  
  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-normal: 250ms ease;
  
  /* Container max widths */
  --container-sm: 640px;
  --container-md: 768px;
  --container-lg: 1024px;
  --container-xl: 1280px;
}
`.trim();
}

/**
 * Base typography styles with Google Fonts
 * Requirements: 5.4 - minimum 16px body text
 */
export function generateTypographyStyles(): string {
  return `
/* Typography - Base Styles */
/* Requirements: 5.4 - minimum 16px body text */
body {
  font-family: var(--font-body), -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-size: ${MIN_BODY_FONT_SIZE}px;
  font-size: var(--font-size-base);
  color: var(--color-text);
  background-color: var(--color-background);
  line-height: var(--line-height-normal);
}

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-heading), var(--font-body), sans-serif;
  font-weight: 600;
  line-height: var(--line-height-tight);
  color: var(--color-text);
}

h1 {
  font-size: var(--font-size-4xl);
  margin-bottom: var(--space-lg);
}

h2 {
  font-size: var(--font-size-3xl);
  margin-bottom: var(--space-md);
}

h3 {
  font-size: var(--font-size-2xl);
  margin-bottom: var(--space-md);
}

h4 {
  font-size: var(--font-size-xl);
  margin-bottom: var(--space-sm);
}

h5 {
  font-size: var(--font-size-lg);
  margin-bottom: var(--space-sm);
}

h6 {
  font-size: var(--font-size-base);
  margin-bottom: var(--space-sm);
}

p {
  margin-bottom: var(--space-md);
}

a {
  color: var(--color-link);
  transition: all var(--transition-fast);
  text-decoration-thickness: 1px;
  text-underline-offset: 2px;
}

a:hover {
  color: var(--color-linkHover);
}

strong, b {
  font-weight: 600;
}

/* Readable content width */
.prose {
  max-width: 65ch;
}

.prose p,
.prose ul,
.prose ol {
  margin-bottom: var(--space-md);
}

.prose ul,
.prose ol {
  padding-left: var(--space-lg);
}

.prose ul {
  list-style-type: disc;
}

.prose ol {
  list-style-type: decimal;
}

.prose li {
  margin-bottom: var(--space-xs);
}
`.trim();
}


/**
 * Responsive grid system with mobile-first breakpoints
 * Requirements: 1.1, 1.2, 1.3
 * Enhanced to prevent horizontal overflow on mobile
 */
export function generateGridSystem(): string {
  return `
/* Responsive Grid System - Mobile First */
/* Requirements: 1.1, 1.2, 1.3 */

/* Prevent horizontal overflow globally */
.site-wrapper,
main,
article,
section,
aside,
header,
footer,
nav {
  max-width: 100%;
  overflow-x: hidden;
}

/* Container */
.container {
  width: 100%;
  max-width: var(--container-xl);
  margin-left: auto;
  margin-right: auto;
  padding-left: var(--space-md);
  padding-right: var(--space-md);
  overflow: hidden;
}

/* Flexbox utilities */
.flex {
  display: flex;
}

.flex-col {
  flex-direction: column;
}

.flex-wrap {
  flex-wrap: wrap;
}

.items-center {
  align-items: center;
}

.items-start {
  align-items: flex-start;
}

.justify-center {
  justify-content: center;
}

.justify-between {
  justify-content: space-between;
}

.gap-sm {
  gap: var(--space-sm);
}

.gap-md {
  gap: var(--space-md);
}

.gap-lg {
  gap: var(--space-lg);
}

/* Grid utilities */
.grid {
  display: grid;
}

.grid-cols-1 {
  grid-template-columns: repeat(1, minmax(0, 1fr));
}

/* Main layout - mobile first (single column) */
.layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-lg);
}

.main-content {
  min-width: 0;
}

.sidebar {
  display: none;
}

/* Tablet breakpoint - ${BREAKPOINTS.tablet}px */
@media (min-width: ${BREAKPOINTS.tablet}px) {
  .container {
    padding-left: var(--space-lg);
    padding-right: var(--space-lg);
  }
  
  .grid-cols-2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  
  .layout {
    gap: var(--space-xl);
  }
  
  /* Tablet: still single column but wider */
  .sidebar {
    display: block;
  }
}

/* Desktop breakpoint - ${BREAKPOINTS.desktop}px */
@media (min-width: ${BREAKPOINTS.desktop}px) {
  .container {
    padding-left: var(--space-xl);
    padding-right: var(--space-xl);
  }
  
  .grid-cols-3 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  
  .grid-cols-4 {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
  
  /* Desktop: multi-column layout with sidebar */
  .layout {
    grid-template-columns: 1fr 300px;
  }
  
  .layout.no-sidebar {
    grid-template-columns: 1fr;
  }
}

/* Wide breakpoint - ${BREAKPOINTS.wide}px */
@media (min-width: ${BREAKPOINTS.wide}px) {
  .layout {
    grid-template-columns: 1fr 320px;
  }
}

/* Spacing utilities */
.mt-sm { margin-top: var(--space-sm); }
.mt-md { margin-top: var(--space-md); }
.mt-lg { margin-top: var(--space-lg); }
.mt-xl { margin-top: var(--space-xl); }

.mb-sm { margin-bottom: var(--space-sm); }
.mb-md { margin-bottom: var(--space-md); }
.mb-lg { margin-bottom: var(--space-lg); }
.mb-xl { margin-bottom: var(--space-xl); }

.py-sm { padding-top: var(--space-sm); padding-bottom: var(--space-sm); }
.py-md { padding-top: var(--space-md); padding-bottom: var(--space-md); }
.py-lg { padding-top: var(--space-lg); padding-bottom: var(--space-lg); }
.py-xl { padding-top: var(--space-xl); padding-bottom: var(--space-xl); }

.px-sm { padding-left: var(--space-sm); padding-right: var(--space-sm); }
.px-md { padding-left: var(--space-md); padding-right: var(--space-md); }
.px-lg { padding-left: var(--space-lg); padding-right: var(--space-lg); }

/* Display utilities */
.hidden {
  display: none;
}

.block {
  display: block;
}

/* Mobile-only visibility */
@media (min-width: ${BREAKPOINTS.tablet}px) {
  .mobile-only {
    display: none !important;
  }
}

/* Desktop-only visibility */
.desktop-only {
  display: none !important;
}

@media (min-width: ${BREAKPOINTS.desktop}px) {
  .desktop-only {
    display: block !important;
  }
}
`.trim();
}


/**
 * Interactive element styles with touch targets and focus indicators
 * Requirements: 1.4 - 44x44px minimum touch targets
 * Requirements: 9.1 - contrast ratio compliance
 * Requirements: 9.2 - focus indicators
 */
export function generateInteractiveStyles(): string {
  return `
/* Interactive Elements */
/* Requirements: 1.4 - 44x44px minimum touch targets */
/* Requirements: 9.2 - focus indicators */

/* Buttons - ensure minimum touch target size */
button,
.btn,
[role="button"] {
  min-height: ${MIN_TOUCH_TARGET_SIZE}px;
  min-width: ${MIN_TOUCH_TARGET_SIZE}px;
  padding: var(--space-sm) var(--space-md);
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  font-weight: 500;
  text-align: center;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition-normal);
  position: relative;
  overflow: hidden;
}

.btn-primary {
  background: var(--gradient-primary);
  color: #ffffff;
  box-shadow: 0 4px 6px rgba(26, 54, 93, 0.2);
}

.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 8px rgba(26, 54, 93, 0.3);
  filter: brightness(1.1);
}

.btn-secondary {
  background: var(--gradient-secondary);
  color: #ffffff;
  box-shadow: 0 4px 6px rgba(47, 133, 90, 0.2);
}

.btn-secondary:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 8px rgba(47, 133, 90, 0.3);
  filter: brightness(1.1);
}

/* Links as touch targets */
a.touch-target,
nav a {
  min-height: ${MIN_TOUCH_TARGET_SIZE}px;
  min-width: ${MIN_TOUCH_TARGET_SIZE}px;
  display: inline-flex;
  align-items: center;
  padding: var(--space-xs) var(--space-sm);
}

/* Focus indicators - visible for keyboard navigation */
button:focus,
a:focus,
input:focus,
select:focus,
textarea:focus,
[tabindex]:focus {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

button:focus-visible,
a:focus-visible,
input:focus-visible,
select:focus-visible,
textarea:focus-visible,
[tabindex]:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

/* Remove outline for mouse users */
button:focus:not(:focus-visible),
a:focus:not(:focus-visible) {
  outline: none;
}

/* Form inputs */
input,
textarea,
select {
  min-height: ${MIN_TOUCH_TARGET_SIZE}px;
  padding: var(--space-sm) var(--space-md);
  border: 1px solid var(--color-textMuted);
  border-radius: var(--radius-md);
  background-color: var(--color-background);
  color: var(--color-text);
  width: 100%;
}

input:hover,
textarea:hover,
select:hover {
  border-color: var(--color-primary);
}

input:focus,
textarea:focus,
select:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(66, 153, 225, 0.2); 
  outline: none;
}
`.trim();
}

/**
 * Google Fonts loading with font-display: swap
 * Requirements: 2.5 - non-blocking font loading
 */
export function generateGoogleFontsLink(): string {
  return `
<!-- Google Fonts with preconnect and font-display: swap -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;family=Poppins:wght@500;600;700&amp;display=swap" rel="stylesheet">
`.trim();
}

/**
 * Header and Navigation Styles
 * Requirements: 1.4 (touch targets), 1.5 (sticky nav), 3.2 (semantic HTML)
 * Requirements: 3.1, 3.2, 3.3, 3.4, 3.8 (logo modes, responsive scaling)
 */
export function generateHeaderStyles(): string {
  return `
/* Header and Navigation Styles */
/* Requirements: 1.4 - touch targets, 1.5 - sticky nav */
/* Requirements: 3.1-3.4, 3.8 - flexible logo modes with responsive scaling */

.site-header {
  background-color: var(--color-background);
  border-bottom: 1px solid var(--color-backgroundAlt);
  position: sticky;
  top: 0;
  z-index: 100;
  transition: box-shadow var(--transition-normal);
}

.site-header.scrolled {
  box-shadow: var(--shadow-md);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 64px;
  padding-top: var(--space-sm);
  padding-bottom: var(--space-sm);
}

/* ============================================
   LOGO STYLES - Flexible Logo Modes
   Requirements: 3.1, 3.2, 3.3, 3.4, 3.8, 3.9
   ============================================ */

/* Logo container */
.header-logo-container {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

/* Logo link - touch target compliant */
.logo-link {
  display: flex;
  align-items: center;
  min-height: ${MIN_TOUCH_TARGET_SIZE}px;
  text-decoration: none;
  transition: opacity var(--transition-fast);
}

.logo-link:hover {
  opacity: 0.9;
}

.logo-link:focus {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

/* Image logo wrapper - responsive scaling */
.logo-image-wrapper {
  display: flex;
  align-items: center;
  max-width: 200px;
  height: auto;
}

/* Image logo - maintains aspect ratio */
.logo-image {
  display: block;
  max-width: 100%;
  max-height: 50px;
  width: auto;
  height: auto;
  object-fit: contain;
}

/* Text logo styling */
.text-logo {
  font-family: var(--font-heading), sans-serif;
  font-size: var(--font-size-xl);
  font-weight: 700;
  color: var(--color-primary);
  margin: 0;
  line-height: 1.2;
  white-space: nowrap;
}

/* Mobile logo scaling - Requirements: 3.8 */
@media (max-width: ${BREAKPOINTS.tablet - 1}px) {
  .logo-image-wrapper {
    max-width: 150px;
  }
  
  .logo-image {
    max-height: 40px;
  }
  
  .text-logo {
    font-size: var(--font-size-lg);
  }
}

/* Tablet logo scaling */
@media (min-width: ${BREAKPOINTS.tablet}px) and (max-width: ${BREAKPOINTS.desktop - 1}px) {
  .logo-image-wrapper {
    max-width: 180px;
  }
  
  .logo-image {
    max-height: 45px;
  }
}

/* Desktop logo sizing */
@media (min-width: ${BREAKPOINTS.desktop}px) {
  .logo-image-wrapper {
    max-width: 220px;
  }
  
  .logo-image {
    max-height: 60px;
  }
  
  .text-logo {
    font-size: var(--font-size-2xl);
  }
}

/* Legacy site-logo support */
.site-logo a {
  display: flex;
  align-items: center;
  min-height: ${MIN_TOUCH_TARGET_SIZE}px;
  text-decoration: none;
}

.site-title {
  font-family: var(--font-heading), sans-serif;
  font-size: var(--font-size-xl);
  font-weight: 700;
  color: var(--color-primary);
  margin: 0;
}

/* Primary Navigation - Desktop */
.primary-nav {
  display: none;
}

.nav-menu {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-link {
  display: inline-flex;
  align-items: center;
  min-height: ${MIN_TOUCH_TARGET_SIZE}px;
  min-width: ${MIN_TOUCH_TARGET_SIZE}px;
  padding: var(--space-sm) var(--space-md);
  color: var(--color-text);
  font-weight: 500;
  border-radius: var(--radius-md);
  transition: background-color var(--transition-fast), color var(--transition-fast);
}

.nav-link:hover,
.nav-link:focus {
  background-color: var(--color-backgroundAlt);
  color: var(--color-primary);
}

/* Header Actions */
.header-actions {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.header-actions-mobile {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

/* Search Toggle */
.search-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: ${MIN_TOUCH_TARGET_SIZE}px;
  min-width: ${MIN_TOUCH_TARGET_SIZE}px;
  padding: var(--space-sm);
  background: transparent;
  border: none;
  color: var(--color-text);
  border-radius: var(--radius-md);
  cursor: pointer;
}

.search-toggle:hover,
.search-toggle:focus {
  background-color: var(--color-backgroundAlt);
  color: var(--color-primary);
}

.search-icon {
  width: 20px;
  height: 20px;
}

/* Search Form */
.search-form-container {
  padding: var(--space-md);
  background-color: var(--color-backgroundAlt);
  border-top: 1px solid var(--color-background);
}

.search-form-container.hidden {
  display: none;
}

.search-form {
  display: flex;
  gap: var(--space-sm);
  max-width: var(--container-md);
  margin: 0 auto;
}

.search-input {
  flex: 1;
  min-height: ${MIN_TOUCH_TARGET_SIZE}px;
}

.search-submit {
  min-height: ${MIN_TOUCH_TARGET_SIZE}px;
  min-width: ${MIN_TOUCH_TARGET_SIZE}px;
}

/* Screen reader only utility */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Mobile Menu Toggle (Hamburger) */
.mobile-menu-toggle {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: ${MIN_TOUCH_TARGET_SIZE}px;
  min-width: ${MIN_TOUCH_TARGET_SIZE}px;
  padding: var(--space-sm);
  background: transparent;
  border: none;
  cursor: pointer;
  gap: 4px;
}

.hamburger-line {
  display: block;
  width: 20px;
  height: 2px;
  background-color: var(--color-text);
  border-radius: 1px;
  transition: transform var(--transition-fast), opacity var(--transition-fast);
}

.mobile-menu-toggle[aria-expanded="true"] .hamburger-line:nth-child(1) {
  transform: translateY(6px) rotate(45deg);
}

.mobile-menu-toggle[aria-expanded="true"] .hamburger-line:nth-child(2) {
  opacity: 0;
}

.mobile-menu-toggle[aria-expanded="true"] .hamburger-line:nth-child(3) {
  transform: translateY(-6px) rotate(-45deg);
}

/* Mobile Navigation */
.mobile-nav {
  background-color: var(--color-background);
  border-top: 1px solid var(--color-backgroundAlt);
  padding: var(--space-md);
}

.mobile-nav.hidden {
  display: none;
}

.mobile-nav-menu {
  list-style: none;
  margin: 0;
  padding: 0;
}

.mobile-nav-item {
  border-bottom: 1px solid var(--color-backgroundAlt);
}

.mobile-nav-item:last-child {
  border-bottom: none;
}

.mobile-nav-link {
  display: flex;
  align-items: center;
  min-height: ${MIN_TOUCH_TARGET_SIZE}px;
  padding: var(--space-md);
  color: var(--color-text);
  font-weight: 500;
  transition: background-color var(--transition-fast), color var(--transition-fast);
}

.mobile-nav-link:hover,
.mobile-nav-link:focus {
  background-color: var(--color-backgroundAlt);
  color: var(--color-primary);
}

/* Desktop breakpoint - show primary nav, hide mobile toggle */
@media (min-width: ${BREAKPOINTS.desktop}px) {
  .primary-nav {
    display: block;
  }
  
  .mobile-menu-toggle {
    display: none;
  }
  
  .mobile-nav {
    display: none !important;
  }
  
  .header-actions-mobile {
    display: none;
  }
  
  .header-actions {
    display: flex;
  }
}
`.trim();
}

/**
 * Sidebar Styles
 * Requirements: 7.3 (widget placement), 7.4 (labels), 7.5 (widgets), 1.3 (responsive)
 * Requirements: 4.1, 4.2, 4.3, 4.4 (flexible sidebar configuration)
 */
export function generateSidebarStyles(): string {
  return `
/* Sidebar Styles */
/* Requirements: 7.3 - widget placement, 1.3 - responsive hiding for mobile */
/* Requirements: 4.1, 4.2, 4.3, 4.4 - flexible sidebar configuration */

/* Sidebar container - hidden on mobile by default */
.sidebar {
  display: none;
}

/* Show sidebar on tablet and above */
@media (min-width: ${BREAKPOINTS.tablet}px) {
  .sidebar {
    display: block;
  }
}

/* ============================================
   SIDEBAR COLLAPSE BEHAVIOR
   Requirements: 4.3 - hide sidebar and expand main content when empty
   ============================================ */

/* Hide sidebar when the sidebar-widgets section is empty */
.sidebar:has(.sidebar-widgets:empty) {
  display: none !important;
}

/* Alternative: Hide sidebar when it has no visible widget children */
.sidebar-widgets:empty {
  display: none;
}

/* Expand main content to full width when sidebar is empty/hidden */
/* This works with the .layout grid in generateGridSystem() */
@media (min-width: ${BREAKPOINTS.desktop}px) {
  /* When sidebar is empty, layout becomes single column */
  .layout:has(.sidebar:empty),
  .layout:has(.sidebar .sidebar-widgets:empty),
  .layout:has(.sidebar:has(.sidebar-widgets:empty)) {
    grid-template-columns: 1fr;
  }
  
  /* Fallback for browsers without :has() support - use .no-sidebar class */
  .layout.sidebar-empty {
    grid-template-columns: 1fr;
  }
}

@media (min-width: ${BREAKPOINTS.wide}px) {
  .layout:has(.sidebar:empty),
  .layout:has(.sidebar .sidebar-widgets:empty),
  .layout:has(.sidebar:has(.sidebar-widgets:empty)) {
    grid-template-columns: 1fr;
  }
  
  .layout.sidebar-empty {
    grid-template-columns: 1fr;
  }
}

/* Widget wrapper - consistent styling for all widgets */
.widget-wrapper {
  background-color: var(--color-background);
  border: 1px solid var(--color-backgroundAlt);
  border-radius: var(--radius-lg);
  padding: var(--space-lg);
  margin-bottom: var(--space-lg);
}

.widget-title {
  font-family: var(--font-heading), sans-serif;
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--color-text);
  margin: 0 0 var(--space-md) 0;
  padding-bottom: var(--space-sm);
  border-bottom: 2px solid var(--color-primary);
}

.widget-content {
  color: var(--color-text);
}

/* Popular Posts Widget */
.popular-posts-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.popular-post-item {
  margin-bottom: var(--space-md);
  padding-bottom: var(--space-md);
  border-bottom: 1px solid var(--color-backgroundAlt);
}

.popular-post-item:last-child {
  margin-bottom: 0;
  padding-bottom: 0;
  border-bottom: none;
}

.popular-post-link {
  display: flex;
  align-items: flex-start;
  gap: var(--space-sm);
  min-height: ${MIN_TOUCH_TARGET_SIZE}px;
  padding: var(--space-xs);
  border-radius: var(--radius-md);
  transition: background-color var(--transition-fast);
}

.popular-post-link:hover,
.popular-post-link:focus {
  background-color: var(--color-backgroundAlt);
}

.popular-post-thumbnail {
  flex-shrink: 0;
  width: 80px;
  height: 60px;
  border-radius: var(--radius-sm);
  overflow: hidden;
}

.popular-post-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.popular-post-info {
  flex: 1;
  min-width: 0;
}

.popular-post-title {
  display: block;
  font-size: var(--font-size-sm);
  font-weight: 500;
  color: var(--color-text);
  line-height: var(--line-height-tight);
}

/* Labels Widget (Categories) */
.labels-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.label-item {
  margin-bottom: var(--space-xs);
}

.label-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: ${MIN_TOUCH_TARGET_SIZE}px;
  padding: var(--space-sm) var(--space-md);
  border-radius: var(--radius-md);
  color: var(--color-text);
  transition: background-color var(--transition-fast), color var(--transition-fast);
}

.label-link:hover,
.label-link:focus {
  background-color: var(--color-backgroundAlt);
  color: var(--color-primary);
}

.label-name {
  font-weight: 500;
}

.label-count {
  font-size: var(--font-size-sm);
  color: var(--color-textMuted);
}

/* Sidebar Search Widget */
.sidebar-search-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.search-input-wrapper {
  display: flex;
  gap: var(--space-xs);
}

.sidebar-search-input {
  flex: 1;
  min-height: ${MIN_TOUCH_TARGET_SIZE}px;
  padding: var(--space-sm) var(--space-md);
  border: 1px solid var(--color-backgroundAlt);
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
}

.sidebar-search-input:focus {
  border-color: var(--color-primary);
  outline: none;
  box-shadow: 0 0 0 2px rgba(26, 54, 93, 0.1);
}

.sidebar-search-button {
  min-height: ${MIN_TOUCH_TARGET_SIZE}px;
  min-width: ${MIN_TOUCH_TARGET_SIZE}px;
  padding: var(--space-sm);
  flex-shrink: 0;
}

/* Custom HTML Widget */
.custom-html-widget .widget-content {
  font-size: var(--font-size-sm);
  line-height: var(--line-height-relaxed);
}
`.trim();
}

/**
 * Footer Styles
 * Requirements: 2.1, 2.4 (multiple footer column sections with responsive layout)
 * Requirements: 2.2, 2.3 (editable footer credits)
 * Requirements: 7.3 (widget placement), 6.3 (contact form), 6.4 (disclaimer), 6.5 (organized links)
 * Enhanced for better mobile responsiveness with 4-column grid
 */
export function generateFooterStyles(): string {
  return `
/* Footer Styles */
/* Requirements: 2.1, 2.4 - Multiple footer column sections with responsive layout */
/* Requirements: 2.2, 2.3 - Editable footer credits */

.site-footer {
  background-color: var(--color-primary);
  color: #ffffff;
  margin-top: var(--space-2xl);
  overflow: hidden;
  width: 100%;
}

.footer-inner {
  padding: var(--space-xl) var(--space-md);
  max-width: 100%;
  overflow: hidden;
}

/* ============================================
   FOOTER COLUMNS WRAPPER - Responsive Grid
   Requirements: 2.1, 2.4 - Multi-column responsive layout
   ============================================ */

.footer-columns-wrapper {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-lg);
  margin-bottom: var(--space-xl);
}

/* Footer column sections - each is an independent b:section */
.footer-column-section {
  min-width: 0;
  overflow: hidden;
}

/* Hide empty footer column sections */
.footer-column-section:empty {
  display: none;
}

.footer-content {
  display: block;
  margin-bottom: var(--space-lg);
}

/* Footer Navigation (legacy support) */
.footer-nav {
  width: 100%;
  overflow: hidden;
}

.footer-columns {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-lg);
}

.footer-column {
  min-width: 0;
  overflow: hidden;
}

.footer-column-title {
  font-family: var(--font-heading), sans-serif;
  font-size: var(--font-size-base);
  font-weight: 600;
  color: #ffffff;
  margin: 0 0 var(--space-sm) 0;
  padding-bottom: var(--space-xs);
  border-bottom: 2px solid var(--color-secondary);
}

.footer-column-content {
  color: rgba(255, 255, 255, 0.9);
  font-size: var(--font-size-sm);
  line-height: var(--line-height-relaxed);
}

.footer-links {
  list-style: none;
  margin: 0;
  padding: 0;
}

.footer-link-item {
  margin-bottom: 0;
}

.footer-link {
  display: flex;
  align-items: center;
  min-height: ${MIN_TOUCH_TARGET_SIZE}px;
  padding: var(--space-xs) 0;
  color: rgba(255, 255, 255, 0.85);
  font-size: var(--font-size-sm);
  transition: color var(--transition-fast);
  word-break: break-word;
}

.footer-link:hover,
.footer-link:focus {
  color: #ffffff;
  text-decoration: underline;
}

/* Footer Contact Widget */
.footer-contact-widget {
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-lg);
  padding: var(--space-md);
  margin-top: var(--space-lg);
}

.contact-form-container {
  color: rgba(255, 255, 255, 0.9);
}

.contact-form-container input,
.contact-form-container textarea {
  background-color: rgba(255, 255, 255, 0.95);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: var(--color-text);
  width: 100%;
  max-width: 100%;
}

.contact-form-container input:focus,
.contact-form-container textarea:focus {
  border-color: var(--color-secondary);
  outline: 2px solid var(--color-secondary);
  outline-offset: 2px;
}

/* Disclaimer Section */
.footer-disclaimer {
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  padding-top: var(--space-md);
  margin-bottom: var(--space-md);
}

.disclaimer-container {
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-md);
  padding: var(--space-md);
}

.disclaimer-title {
  font-family: var(--font-heading), sans-serif;
  font-size: var(--font-size-sm);
  font-weight: 600;
  color: #ffffff;
  margin: 0 0 var(--space-xs) 0;
}

.disclaimer-text {
  font-size: var(--font-size-xs);
  color: rgba(255, 255, 255, 0.8);
  line-height: var(--line-height-relaxed);
  margin: 0;
  word-break: break-word;
}

/* ============================================
   FOOTER CREDITS SECTION
   Requirements: 2.2, 2.3 - Editable/deletable credits
   ============================================ */

.footer-credits-section {
  margin-bottom: var(--space-md);
}

/* Hide empty footer credits section */
.footer-credits-section:empty {
  display: none;
}

.footer-credits {
  text-align: center;
  font-size: var(--font-size-sm);
  color: rgba(255, 255, 255, 0.8);
  padding: var(--space-md) 0;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
}

/* Copyright Section */
.footer-copyright {
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  padding-top: var(--space-md);
  text-align: center;
}

.copyright-text {
  font-size: var(--font-size-xs);
  color: rgba(255, 255, 255, 0.7);
  margin: 0;
}

/* Tablet breakpoint - 2 columns */
@media (min-width: ${BREAKPOINTS.tablet}px) {
  .footer-inner {
    padding: var(--space-2xl) var(--space-lg);
  }
  
  .footer-columns-wrapper {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--space-xl);
  }
  
  .footer-columns {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--space-xl);
  }
  
  .footer-column-title {
    font-size: var(--font-size-lg);
  }
  
  .disclaimer-title {
    font-size: var(--font-size-base);
  }
  
  .disclaimer-text {
    font-size: var(--font-size-sm);
  }
}

/* Desktop breakpoint - 4 columns */
@media (min-width: ${BREAKPOINTS.desktop}px) {
  .footer-inner {
    padding: var(--space-2xl);
  }
  
  .footer-columns-wrapper {
    grid-template-columns: repeat(4, 1fr);
  }
  
  .footer-columns {
    grid-template-columns: repeat(4, 1fr);
  }
  
  .footer-content {
    display: grid;
    grid-template-columns: 3fr 1fr;
    gap: var(--space-xl);
  }
}
`.trim();
}

/**
 * Lead Generation Styles
 * Requirements: 6.1 (sticky CTA buttons), 6.2 (floating WhatsApp button)
 */
export function generateLeadGenerationStyles(): string {
  return `
/* Lead Generation Components */
/* Requirements: 6.1 - sticky CTA buttons, 6.2 - floating WhatsApp button */

/* Sticky CTA Container - fixed position on bottom for mobile */
.sticky-cta-container {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  padding: var(--space-sm);
  box-shadow: 0 -4px 10px rgba(0, 0, 0, 0.1);
  display: flex;
  gap: var(--space-sm);
  justify-content: center;
  z-index: 999;
  border-top: 1px solid rgba(0,0,0,0.05);
  transform: translateY(0);
  transition: transform var(--transition-normal);
}

/* CTA Buttons */
.cta-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  max-width: 200px;
  height: 44px;
  border-radius: var(--radius-full);
  font-weight: 600;
  font-size: var(--font-size-sm);
  text-decoration: none;
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-fast);
}

.cta-icon {
  display: flex;
  align-items: center;
  margin-right: var(--space-xs);
}

.cta-text {
  white-space: nowrap;
}

.cta-counseling {
  background: var(--gradient-primary);
  color: #ffffff;
}

.cta-apply {
  background: var(--gradient-secondary);
  color: #ffffff;
}

/* WhatsApp Floating Button */
.whatsapp-button {
  position: fixed;
  right: var(--space-md);
  bottom: 80px; /* Above sticky bar */
  width: 56px;
  height: 56px;
  background-color: #25D366;
  color: white;
  border-radius: 50%;
  box-shadow: 0 4px 12px rgba(37, 211, 102, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  transition: transform var(--transition-normal);
}

.whatsapp-button:hover {
  transform: scale(1.1);
}

/* Focus indicators for CTA buttons - Requirements: 9.2 */
.cta-button:focus,
.cta-button:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

.cta-button:focus:not(:focus-visible) {
  outline: none;
}

.whatsapp-button:focus,
.whatsapp-button:focus-visible {
  outline: 2px solid #25D366;
  outline-offset: 2px;
}

.whatsapp-button:focus:not(:focus-visible) {
  outline: none;
}

.whatsapp-icon {
  width: 32px;
  height: 32px;
}

/* Desktop Styles */
@media (min-width: 768px) {
  .sticky-cta-container {
    display: none; /* Hide sticky bar on desktop, or move to side if requested */
  }
  
  .whatsapp-button {
    bottom: var(--space-lg);
    right: var(--space-lg);
  }
}
`.trim();
}

/**
 * Ad Placement Styles
 * Requirements: 8.1 (ad placement areas), 8.2 (reserved height for CLS), 
 *               8.3 (mobile sidebar ad hiding), 8.4 (sponsored post indicator)
 * Requirements: 10.1, 10.2, 10.3, 10.4 (optional ad placement areas)
 */
export function generateAdPlacementStyles(): string {
  return `
/* Ad Placement Containers */
/* Requirements: 8.1 - designated ad areas, 8.2 - reserved height to prevent CLS */
/* Requirements: 10.1, 10.2, 10.3, 10.4 - optional ad sections that collapse when empty */

/* ============================================
   AD SECTION STYLES - Optional and Flexible
   Requirements: 10.1 - widget sections for header ad, in-content ad, sidebar ads, and footer ad
   Requirements: 10.2 - ad sections do not reserve space when empty
   Requirements: 10.3 - render ads in designated positions with appropriate styling
   Requirements: 10.4 - reserve minimum height when ads are present to prevent CLS
   ============================================ */

/* Base ad section - collapses when empty */
.ad-section {
  width: 100%;
  padding: 0;
  margin: 0;
}

/* Ad sections collapse when empty - no reserved space */
/* Requirements: 10.2 - ad widget sections do not reserve any space when empty */
.ad-section:empty,
.ad-header-section:empty,
.ad-in-content-section:empty,
.ad-sidebar-section:empty,
.ad-footer-section:empty {
  display: none !important;
  min-height: 0 !important;
  padding: 0 !important;
  margin: 0 !important;
}

/* Header ad section */
.ad-header-section {
  margin-bottom: var(--space-lg);
}

/* In-content ad section */
.ad-in-content-section {
  margin: var(--space-xl) 0;
}

/* Sidebar ad section */
.ad-sidebar-section {
  margin-bottom: var(--space-lg);
}

/* Footer ad section */
.ad-footer-section {
  margin-top: var(--space-lg);
  margin-bottom: var(--space-lg);
}

/* Base ad container styles with reserved height */
/* Requirements: 10.4 - reserve minimum height when ads are present */
.ad-container {
  min-height: 250px;
  background-color: var(--color-backgroundAlt);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

/* Wrapper to prevent whitespace */
.ad-container-wrapper {
  width: 100%;
  padding: 0;
  margin: 0;
  min-height: 0;
}

/* Above-the-fold ad container */
.ad-above-fold {
  min-height: 90px;
  margin-bottom: var(--space-lg);
  width: 100%;
}

/* In-content ad placeholder */
.ad-in-content {
  min-height: 250px;
  margin: var(--space-xl) 0;
  width: 100%;
}

/* Sidebar ad containers */
.ad-sidebar {
  min-height: 250px;
  margin-bottom: var(--space-lg);
}

/* Ad placeholder text - hide by default, only show when ads are configured */
.ad-placeholder {
  color: var(--color-textMuted);
  font-size: var(--font-size-sm);
  text-align: center;
  display: none;
}

/* Mobile: hide all ad containers to prevent blank space */
/* Requirements: 8.3 - hide ads on mobile to maintain content focus */
@media (max-width: ${BREAKPOINTS.tablet - 1}px) {
  .ad-sidebar {
    display: none;
  }
  
  .ad-sidebar-section {
    display: none;
  }
  
  .ad-above-fold {
    display: none;
  }
  
  .ad-header-section {
    display: none;
  }
  
  .ad-in-content {
    display: none;
  }
  
  .ad-in-content-section {
    display: none;
  }
  
  .ad-footer-section {
    display: none;
  }
}

/* Sponsored Post Indicator */
/* Requirements: 8.4 - distinct styling for sponsored content */
.sponsored-indicator {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  padding: var(--space-xs) var(--space-sm);
  background-color: var(--color-backgroundAlt);
  border: 1px solid var(--color-textMuted);
  border-radius: var(--radius-sm);
  font-size: var(--font-size-xs);
  font-weight: 500;
  color: var(--color-textMuted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.sponsored-indicator::before {
  content: '';
  display: inline-block;
  width: 8px;
  height: 8px;
  background-color: var(--color-secondary);
  border-radius: var(--radius-full);
}

/* Sponsored post article styling */
.blog-post.sponsored {
  border: 2px solid var(--color-backgroundAlt);
  border-radius: var(--radius-lg);
  padding: var(--space-lg);
}

.blog-post.sponsored .article-header {
  position: relative;
}

.blog-post.sponsored .sponsored-indicator {
  position: absolute;
  top: 0;
  right: 0;
}

/* Responsive ad sizes */
@media (min-width: ${BREAKPOINTS.tablet}px) {
  .ad-above-fold,
  .ad-header-section .ad-container {
    min-height: 90px;
  }
  
  .ad-in-content,
  .ad-in-content-section .ad-container {
    min-height: 280px;
  }
}

@media (min-width: ${BREAKPOINTS.desktop}px) {
  .ad-above-fold,
  .ad-header-section .ad-container {
    min-height: 90px;
  }
  
  .ad-in-content,
  .ad-in-content-section .ad-container {
    min-height: 280px;
  }
  
  .ad-sidebar,
  .ad-sidebar-section .ad-container {
    min-height: 250px;
  }
}
`.trim();
}

/**
 * Performance Optimization Styles
 * Requirements: 2.4 (lazy loading), 2.7 (reduced data mode)
 */
export function generatePerformanceStyles(): string {
  return `
/* Performance Optimization Styles */
/* Requirements: 2.4 - lazy loading, 2.7 - reduced data mode */

/* Lazy loaded images - ensure smooth loading */
img[loading="lazy"] {
  opacity: 1;
  transition: opacity var(--transition-normal);
}

/* Lazy loaded iframes */
iframe[loading="lazy"] {
  background-color: var(--color-backgroundAlt);
}

/* Video embed containers with aspect ratio */
.video-embed {
  position: relative;
  width: 100%;
  overflow: hidden;
  border-radius: var(--radius-md);
  background-color: var(--color-backgroundAlt);
}

.video-embed.aspect-ratio-16-9 {
  padding-bottom: 56.25%; /* 16:9 aspect ratio */
}

.video-embed.aspect-ratio-4-3 {
  padding-bottom: 75%; /* 4:3 aspect ratio */
}

.video-embed.aspect-ratio-1-1 {
  padding-bottom: 100%; /* 1:1 aspect ratio */
}

.video-iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: none;
}

/* Reduced Data Mode Support */
/* Requirements: 2.7 - disable non-essential decorative images and effects */
@media (prefers-reduced-data: reduce) {
  /* Hide decorative images */
  .decorative-image,
  .hero-background-image,
  .pattern-overlay,
  [aria-hidden="true"] img {
    display: none !important;
  }
  
  /* Disable background images */
  .hero-section,
  .featured-guide-card,
  .trust-indicators-section {
    background-image: none !important;
  }
  
  /* Simplify gradients to solid colors */
  .hero-section {
    background: var(--color-primary) !important;
  }
  
  .hero-highlight {
    background: none !important;
    -webkit-background-clip: unset !important;
    -webkit-text-fill-color: var(--color-secondary) !important;
    background-clip: unset !important;
    color: var(--color-secondary) !important;
  }
  
  /* Disable transitions and animations */
  *,
  *::before,
  *::after {
    transition: none !important;
    animation: none !important;
  }
  
  /* Hide non-essential icons */
  .guide-card-icon,
  .trust-indicator-icon {
    display: none !important;
  }
  
  /* Reduce shadow complexity */
  .featured-guide-card,
  .latest-post-card,
  .widget-wrapper {
    box-shadow: none !important;
    border: 1px solid var(--color-backgroundAlt) !important;
  }
  
  /* Hide video embeds, show placeholder */
  .video-embed iframe {
    display: none !important;
  }
  
  .video-embed::after {
    content: 'Video content hidden to save data';
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: var(--color-backgroundAlt);
    color: var(--color-textMuted);
    font-size: var(--font-size-sm);
    padding: var(--space-md);
    text-align: center;
  }
}

/* Fallback for browsers that don't support prefers-reduced-data */
/* Users can add .reduced-data class to html element manually */
html.reduced-data .decorative-image,
html.reduced-data .hero-background-image,
html.reduced-data .pattern-overlay,
html.reduced-data [aria-hidden="true"] img {
  display: none !important;
}

html.reduced-data .hero-section,
html.reduced-data .featured-guide-card,
html.reduced-data .trust-indicators-section {
  background-image: none !important;
}

html.reduced-data .hero-section {
  background: var(--color-primary) !important;
}

html.reduced-data *,
html.reduced-data *::before,
html.reduced-data *::after {
  transition: none !important;
  animation: none !important;
}
`.trim();
}

/**
 * Comment System Styles
 * Requirements: 7.6 - SEO-friendly Blogger comment system integration
 */
export function generateCommentStyles(): string {
  return `
/* Comment System Styles */
/* Requirements: 7.6 - SEO-friendly Blogger comment system integration */

.comments-section {
  margin-top: var(--space-2xl);
  padding-top: var(--space-xl);
  border-top: 1px solid var(--color-backgroundAlt);
}

.comments-header {
  margin-bottom: var(--space-lg);
}

.comments-title {
  font-family: var(--font-heading), sans-serif;
  font-size: var(--font-size-2xl);
  font-weight: 600;
  color: var(--color-text);
  margin: 0;
}

.comments-count {
  color: var(--color-primary);
}

/* Comment List */
.comments-list {
  margin-bottom: var(--space-xl);
}

/* Individual Comment Item */
.comment-item {
  padding: var(--space-lg);
  margin-bottom: var(--space-md);
  background-color: var(--color-background);
  border: 1px solid var(--color-backgroundAlt);
  border-radius: var(--radius-lg);
}

.comment-item:last-child {
  margin-bottom: 0;
}

.comment-header {
  display: flex;
  align-items: flex-start;
  gap: var(--space-md);
  margin-bottom: var(--space-md);
}

.comment-avatar {
  flex-shrink: 0;
}

.comment-avatar-image {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-full);
  object-fit: cover;
  background-color: var(--color-backgroundAlt);
}

.comment-meta {
  flex: 1;
  min-width: 0;
}

.comment-author {
  display: block;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: var(--space-xs);
}

.comment-author-link {
  color: var(--color-primary);
  text-decoration: none;
  transition: color var(--transition-fast);
}

.comment-author-link:hover,
.comment-author-link:focus {
  color: var(--color-linkHover);
  text-decoration: underline;
}

.comment-date {
  display: block;
  font-size: var(--font-size-sm);
  color: var(--color-textMuted);
}

.comment-body {
  color: var(--color-text);
  line-height: var(--line-height-relaxed);
  margin-bottom: var(--space-md);
}

.comment-body p {
  margin-bottom: var(--space-sm);
}

.comment-body p:last-child {
  margin-bottom: 0;
}

.comment-body a {
  color: var(--color-link);
  text-decoration: underline;
}

.comment-body a:hover,
.comment-body a:focus {
  color: var(--color-linkHover);
}

.comment-footer {
  padding-top: var(--space-sm);
  border-top: 1px solid var(--color-backgroundAlt);
}

.comment-permalink {
  display: inline-flex;
  align-items: center;
  min-height: ${MIN_TOUCH_TARGET_SIZE}px;
  padding: var(--space-xs) var(--space-sm);
  font-size: var(--font-size-sm);
  color: var(--color-textMuted);
  text-decoration: none;
  border-radius: var(--radius-md);
  transition: color var(--transition-fast), background-color var(--transition-fast);
}

.comment-permalink:hover,
.comment-permalink:focus {
  color: var(--color-primary);
  background-color: var(--color-backgroundAlt);
}

/* No Comments Message */
.no-comments-message {
  padding: var(--space-lg);
  text-align: center;
  color: var(--color-textMuted);
  background-color: var(--color-backgroundAlt);
  border-radius: var(--radius-lg);
  margin-bottom: var(--space-xl);
}

/* Comment Form */
.comment-form-container {
  padding: var(--space-lg);
  background-color: var(--color-backgroundAlt);
  border-radius: var(--radius-lg);
}

.comment-form-title {
  font-family: var(--font-heading), sans-serif;
  font-size: var(--font-size-xl);
  font-weight: 600;
  color: var(--color-text);
  margin: 0 0 var(--space-sm) 0;
}

.comment-form-description {
  font-size: var(--font-size-sm);
  color: var(--color-textMuted);
  margin: 0 0 var(--space-lg) 0;
}

.comment-form-wrapper {
  background-color: var(--color-background);
  border-radius: var(--radius-md);
  padding: var(--space-md);
}

/* Blogger native comment form styling */
.comment-form-wrapper textarea {
  width: 100%;
  min-height: 120px;
  padding: var(--space-md);
  border: 1px solid var(--color-backgroundAlt);
  border-radius: var(--radius-md);
  font-family: var(--font-body), sans-serif;
  font-size: var(--font-size-base);
  color: var(--color-text);
  background-color: var(--color-background);
  resize: vertical;
}

.comment-form-wrapper textarea:focus {
  border-color: var(--color-primary);
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

.comment-form-wrapper input[type="text"],
.comment-form-wrapper input[type="email"],
.comment-form-wrapper input[type="url"] {
  width: 100%;
  min-height: ${MIN_TOUCH_TARGET_SIZE}px;
  padding: var(--space-sm) var(--space-md);
  margin-bottom: var(--space-md);
  border: 1px solid var(--color-backgroundAlt);
  border-radius: var(--radius-md);
  font-family: var(--font-body), sans-serif;
  font-size: var(--font-size-base);
  color: var(--color-text);
  background-color: var(--color-background);
}

.comment-form-wrapper input[type="text"]:focus,
.comment-form-wrapper input[type="email"]:focus,
.comment-form-wrapper input[type="url"]:focus {
  border-color: var(--color-primary);
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

.comment-form-wrapper button[type="submit"],
.comment-form-wrapper input[type="submit"] {
  min-height: ${MIN_TOUCH_TARGET_SIZE}px;
  min-width: ${MIN_TOUCH_TARGET_SIZE}px;
  padding: var(--space-sm) var(--space-lg);
  background-color: var(--color-primary);
  color: #ffffff;
  border: none;
  border-radius: var(--radius-md);
  font-family: var(--font-body), sans-serif;
  font-size: var(--font-size-base);
  font-weight: 500;
  cursor: pointer;
  transition: background-color var(--transition-fast);
}

.comment-form-wrapper button[type="submit"]:hover,
.comment-form-wrapper input[type="submit"]:hover {
  background-color: var(--color-linkHover);
}

.comment-form-wrapper button[type="submit"]:focus,
.comment-form-wrapper input[type="submit"]:focus {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

/* Responsive adjustments */
@media (max-width: ${BREAKPOINTS.tablet - 1}px) {
  .comment-header {
    flex-direction: column;
    gap: var(--space-sm);
  }
  
  .comment-avatar-image {
    width: 40px;
    height: 40px;
  }
  
  .comment-item {
    padding: var(--space-md);
  }
  
  .comment-form-container {
    padding: var(--space-md);
  }
}
`.trim();
}

/**
 * Layout Flexibility CSS
 * Requirements: 1.2, 4.3, 7.2, 7.3, 8.1, 8.2, 8.3
 * Provides CSS for:
 * - Section collapsing via :empty selectors
 * - CSS custom properties for layout variables
 * - Sidebar position variations (left, right, none)
 * - Content width variations (normal, wide, full)
 */
export function generateLayoutFlexibilityStyles(): string {
  return `
/* ============================================
   LAYOUT FLEXIBILITY STYLES
   Requirements: 1.2, 4.3, 7.2, 7.3, 8.1, 8.2, 8.3
   ============================================ */

/* ============================================
   CSS CUSTOM PROPERTIES FOR LAYOUT VARIABLES
   Requirements: 8.1, 8.2, 8.3
   ============================================ */

:root {
  /* Layout control variables - mapped from Blogger theme variables */
  --layout-sidebar-position: $(layout.sidebarPosition);
  --layout-content-width: $(layout.contentWidth);
  --layout-show-hero: $(layout.showHero);
  --layout-show-featured: $(layout.showFeatured);
  --layout-show-stats: $(layout.showStats);
  --layout-show-sidebar: $(layout.showSidebar);
  
  /* Content width values */
  --content-width-normal: 1280px;
  --content-width-wide: 1440px;
  --content-width-full: 100%;
}

/* ============================================
   SECTION COLLAPSING - Empty sections hide gracefully
   Requirements: 1.2 - Sections collapse when empty
   ============================================ */

/* Homepage widget sections collapse when empty */
.hero-section:empty,
.featured-section:empty,
.stats-section:empty,
.latest-posts-section:empty {
  display: none !important;
}

/* Footer column sections collapse when empty */
.footer-column-section:empty,
.footer-col-1:empty,
.footer-col-2:empty,
.footer-col-3:empty,
.footer-col-4:empty {
  display: none !important;
}

/* Footer credits section collapses when empty */
.footer-credits-section:empty,
.footer-credits:empty {
  display: none !important;
}

/* Lead generation sections collapse when empty */
/* Requirements: 9.1, 9.2 - Optional lead generation components */
.sticky-actions-section:empty,
.floating-whatsapp-section:empty,
.sticky-cta-section:empty,
.whatsapp-section:empty,
.lead-gen-section:empty,
.lead-generation-components:empty {
  display: none !important;
}

/* Hide sticky CTA container when no links are configured */
.sticky-actions-section:has(.sticky-cta-container:empty),
.sticky-actions-section:not(:has(.sticky-cta-container)) {
  display: none !important;
}

/* Hide WhatsApp section when no links are configured */
.floating-whatsapp-section:has(.whatsapp-button:empty),
.floating-whatsapp-section:not(:has(.whatsapp-button)) {
  display: none !important;
}

/* Ad sections collapse when empty - no reserved space */
.ad-section:empty,
.ad-header-section:empty,
.ad-sidebar-section:empty,
.ad-footer-section:empty,
.ad-in-content-section:empty {
  display: none !important;
  min-height: 0 !important;
}

/* Custom SEO section in head - collapses when empty */
.custom-seo-section:empty {
  display: none !important;
}

/* Generic widget section collapse */
[class*="-section"]:empty {
  display: none;
}

/* Sections with only empty widgets also collapse */
.hero-section:has(> :only-child:empty),
.featured-section:has(> :only-child:empty),
.stats-section:has(> :only-child:empty),
.footer-column-section:has(> :only-child:empty) {
  display: none !important;
}

/* ============================================
   SIDEBAR POSITION VARIATIONS
   Requirements: 4.3, 7.2, 7.3, 8.3
   ============================================ */

/* Default: Sidebar on right (already in base styles) */

/* Sidebar on left */
.layout.sidebar-left {
  grid-template-columns: 1fr;
}

@media (min-width: ${BREAKPOINTS.desktop}px) {
  .layout.sidebar-left {
    grid-template-columns: 300px 1fr;
  }
  
  .layout.sidebar-left .sidebar {
    order: -1;
  }
  
  .layout.sidebar-left .main-content {
    order: 1;
  }
}

@media (min-width: ${BREAKPOINTS.wide}px) {
  .layout.sidebar-left {
    grid-template-columns: 320px 1fr;
  }
}

/* No sidebar - full width content */
.layout.sidebar-none,
.layout.no-sidebar {
  grid-template-columns: 1fr !important;
}

.layout.sidebar-none .sidebar,
.layout.no-sidebar .sidebar {
  display: none !important;
}

/* Sidebar hidden when empty - expand main content */
.layout:has(.sidebar:empty),
.layout:has(.sidebar-widgets:empty) {
  grid-template-columns: 1fr !important;
}

.sidebar:empty,
.sidebar:has(.sidebar-widgets:empty) {
  display: none !important;
}

/* ============================================
   CONTENT WIDTH VARIATIONS
   Requirements: 7.2, 7.3, 8.3
   ============================================ */

/* Normal width (default) */
.container {
  max-width: var(--content-width-normal);
}

/* Wide content width */
.content-wide .container,
.layout.content-wide .container {
  max-width: var(--content-width-wide);
}

/* Full width content */
.content-full .container,
.layout.content-full .container {
  max-width: var(--content-width-full);
  padding-left: var(--space-lg);
  padding-right: var(--space-lg);
}

/* Content width classes for main content area */
.main-content.content-normal {
  max-width: 800px;
}

.main-content.content-wide {
  max-width: 1000px;
}

.main-content.content-full {
  max-width: 100%;
}

/* Responsive content width adjustments */
@media (min-width: ${BREAKPOINTS.tablet}px) {
  .content-wide .container,
  .layout.content-wide .container {
    padding-left: var(--space-xl);
    padding-right: var(--space-xl);
  }
}

@media (min-width: ${BREAKPOINTS.desktop}px) {
  .content-full .container,
  .layout.content-full .container {
    padding-left: var(--space-2xl);
    padding-right: var(--space-2xl);
  }
}

/* ============================================
   RESPONSIVE LAYOUT ADJUSTMENTS
   Requirements: 7.1, 7.2, 7.3
   ============================================ */

/* Mobile: Always single column regardless of sidebar position */
@media (max-width: ${BREAKPOINTS.tablet - 1}px) {
  .layout,
  .layout.sidebar-left,
  .layout.sidebar-right {
    grid-template-columns: 1fr !important;
  }
  
  .sidebar {
    order: 2;
  }
  
  .main-content {
    order: 1;
  }
}

/* Tablet: Adapt layout with appropriate content scaling */
@media (min-width: ${BREAKPOINTS.tablet}px) and (max-width: ${BREAKPOINTS.desktop - 1}px) {
  .layout {
    grid-template-columns: 1fr;
    gap: var(--space-xl);
  }
  
  .sidebar {
    display: block;
    max-width: 100%;
  }
}

/* Desktop: Multi-column layout with sidebar */
@media (min-width: ${BREAKPOINTS.desktop}px) {
  /* Default sidebar right */
  .layout:not(.sidebar-left):not(.sidebar-none):not(.no-sidebar) {
    grid-template-columns: 1fr 300px;
  }
  
  /* Sidebar left */
  .layout.sidebar-left {
    grid-template-columns: 300px 1fr;
  }
}

/* Wide screens */
@media (min-width: ${BREAKPOINTS.wide}px) {
  .layout:not(.sidebar-left):not(.sidebar-none):not(.no-sidebar) {
    grid-template-columns: 1fr 320px;
  }
  
  .layout.sidebar-left {
    grid-template-columns: 320px 1fr;
  }
}

/* ============================================
   RESPONSIVE FOOTER COLUMNS
   Requirements: 2.4, 7.1, 7.2, 7.3
   ============================================ */

/* Footer columns wrapper - responsive grid */
.footer-columns-wrapper {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-lg);
  margin-bottom: var(--space-xl);
}

/* Individual footer column sections */
.footer-column-section,
.footer-col-1,
.footer-col-2,
.footer-col-3,
.footer-col-4 {
  min-width: 0;
  overflow: hidden;
}

/* Hide empty footer columns */
.footer-column-section:empty,
.footer-col-1:empty,
.footer-col-2:empty,
.footer-col-3:empty,
.footer-col-4:empty {
  display: none;
}

/* Mobile: Single column stacked layout */
@media (max-width: ${BREAKPOINTS.tablet - 1}px) {
  .footer-columns-wrapper {
    grid-template-columns: 1fr;
    gap: var(--space-lg);
  }
  
  .footer-column-section,
  .footer-col-1,
  .footer-col-2,
  .footer-col-3,
  .footer-col-4 {
    width: 100%;
  }
  
  /* Stack footer credits below columns on mobile */
  .footer-credits-section {
    margin-top: var(--space-lg);
    padding-top: var(--space-lg);
    border-top: 1px solid rgba(255, 255, 255, 0.2);
  }
}

/* Tablet: 2 columns */
@media (min-width: ${BREAKPOINTS.tablet}px) {
  .footer-columns-wrapper {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--space-xl);
  }
}

/* Desktop: 4 columns */
@media (min-width: ${BREAKPOINTS.desktop}px) {
  .footer-columns-wrapper {
    grid-template-columns: repeat(4, 1fr);
    gap: var(--space-xl);
  }
}

/* Wide screens: Maintain 4 columns with more spacing */
@media (min-width: ${BREAKPOINTS.wide}px) {
  .footer-columns-wrapper {
    grid-template-columns: repeat(4, 1fr);
    gap: var(--space-2xl);
  }
}

/* Footer column content styling */
.footer-column-section .widget-wrapper,
.footer-col-1 .widget-wrapper,
.footer-col-2 .widget-wrapper,
.footer-col-3 .widget-wrapper,
.footer-col-4 .widget-wrapper {
  background: transparent;
  border: none;
  padding: 0;
  margin-bottom: var(--space-md);
}

/* Footer column titles */
.footer-column-section .widget-title,
.footer-col-1 .widget-title,
.footer-col-2 .widget-title,
.footer-col-3 .widget-title,
.footer-col-4 .widget-title {
  color: #ffffff;
  font-size: var(--font-size-base);
  font-weight: 600;
  margin-bottom: var(--space-md);
  padding-bottom: var(--space-xs);
  border-bottom: 2px solid var(--color-secondary);
}

/* Footer column links */
.footer-column-section a,
.footer-col-1 a,
.footer-col-2 a,
.footer-col-3 a,
.footer-col-4 a {
  color: rgba(255, 255, 255, 0.85);
  transition: color var(--transition-fast);
}

.footer-column-section a:hover,
.footer-column-section a:focus,
.footer-col-1 a:hover,
.footer-col-1 a:focus,
.footer-col-2 a:hover,
.footer-col-2 a:focus,
.footer-col-3 a:hover,
.footer-col-3 a:focus,
.footer-col-4 a:hover,
.footer-col-4 a:focus {
  color: #ffffff;
  text-decoration: underline;
}

/* Footer credits responsive styling */
.footer-credits-section {
  text-align: center;
  padding: var(--space-md) 0;
}

.footer-credits {
  font-size: var(--font-size-sm);
  color: rgba(255, 255, 255, 0.8);
}

/* Ensure footer columns don't overflow on any screen */
.footer-columns-wrapper,
.footer-column-section,
.footer-col-1,
.footer-col-2,
.footer-col-3,
.footer-col-4 {
  max-width: 100%;
  overflow-x: hidden;
}
`.trim();
}

/**
 * Combines all CSS into a single stylesheet
 */
export function generateFullStylesheet(): string {
  return [
    generateCssReset(),
    generateCssCustomProperties(),
    generateTypographyStyles(),
    generateGridSystem(),
    generateInteractiveStyles(),
    generateHeaderStyles(),
    generateSidebarStyles(),
    generateFooterStyles(),
    generateLeadGenerationStyles(),
    generateAdPlacementStyles(),
    generatePerformanceStyles(),
    generateCommentStyles(),
    generateErrorPageStyles(),
    generateEnhancedPostStyles(),
    generateBreadcrumbStyles(),
    generateLayoutFlexibilityStyles(),
  ].join('\n\n');
}

/**
 * Extracts reduced data mode rules from CSS
 * Used for property testing
 */
export function extractReducedDataRules(css: string): string[] {
  const rules: string[] = [];

  // Match @media (prefers-reduced-data: reduce) blocks
  const mediaRegex = /@media\s*\(prefers-reduced-data:\s*reduce\)\s*\{([^}]+(?:\{[^}]*\}[^}]*)*)\}/g;
  let match;

  while ((match = mediaRegex.exec(css)) !== null) {
    rules.push(match[1].trim());
  }

  // Also match .reduced-data class rules
  const classRegex = /html\.reduced-data\s+[^{]+\{[^}]+\}/g;
  while ((match = classRegex.exec(css)) !== null) {
    rules.push(match[0].trim());
  }

  return rules;
}

/**
 * Checks if CSS contains reduced data mode support
 */
export function hasReducedDataModeSupport(css: string): boolean {
  return css.includes('prefers-reduced-data: reduce') ||
    css.includes('html.reduced-data');
}

/**
 * Checks if CSS disables decorative images in reduced data mode
 */
export function disablesDecorativeImagesInReducedMode(css: string): boolean {
  const reducedDataSection = css.match(/@media\s*\(prefers-reduced-data:\s*reduce\)\s*\{[\s\S]*?\}\s*\}/);
  if (!reducedDataSection) return false;

  return reducedDataSection[0].includes('display: none') &&
    (reducedDataSection[0].includes('decorative') ||
      reducedDataSection[0].includes('[aria-hidden="true"]'));
}

/**
 * Checks if CSS disables transitions in reduced data mode
 */
export function disablesTransitionsInReducedMode(css: string): boolean {
  const reducedDataSection = css.match(/@media\s*\(prefers-reduced-data:\s*reduce\)\s*\{[\s\S]*?\}\s*\}/);
  if (!reducedDataSection) return false;

  return reducedDataSection[0].includes('transition: none');
}

/**
 * Extracts font-size values from CSS string
 * Used for property testing
 */
export function extractFontSizes(css: string): { selector: string; size: string }[] {
  const results: { selector: string; size: string }[] = [];
  // Match CSS blocks with font-size declarations (handles multi-line)
  const blockRegex = /([^{}]+)\{([^}]+)\}/g;
  let match;
  while ((match = blockRegex.exec(css)) !== null) {
    const selector = match[1].trim();
    const rules = match[2];
    const fontSizeMatch = rules.match(/font-size:\s*([^;]+);/);
    if (fontSizeMatch) {
      results.push({
        selector,
        size: fontSizeMatch[1].trim(),
      });
    }
  }
  return results;
}

/**
 * Extracts min-height/min-width values from CSS for touch target testing
 */
export function extractMinDimensions(css: string): { selector: string; minHeight?: string; minWidth?: string }[] {
  const results: { selector: string; minHeight?: string; minWidth?: string }[] = [];
  const blockRegex = /([^{}]+)\{([^}]+)\}/g;
  let match;
  while ((match = blockRegex.exec(css)) !== null) {
    const selector = match[1].trim();
    const rules = match[2];
    const minHeightMatch = rules.match(/min-height:\s*([^;]+);/);
    const minWidthMatch = rules.match(/min-width:\s*([^;]+);/);
    if (minHeightMatch || minWidthMatch) {
      results.push({
        selector,
        minHeight: minHeightMatch?.[1].trim(),
        minWidth: minWidthMatch?.[1].trim(),
      });
    }
  }
  return results;
}

/**
 * Parses a CSS size value to pixels
 * Handles px, rem, em units (assumes 16px base)
 */
export function parseSizeToPixels(size: string, baseFontSize: number = 16): number | null {
  const pxMatch = size.match(/^(\d+(?:\.\d+)?)\s*px$/);
  if (pxMatch) return parseFloat(pxMatch[1]);

  const remMatch = size.match(/^(\d+(?:\.\d+)?)\s*rem$/);
  if (remMatch) return parseFloat(remMatch[1]) * baseFontSize;

  const emMatch = size.match(/^(\d+(?:\.\d+)?)\s*em$/);
  if (emMatch) return parseFloat(emMatch[1]) * baseFontSize;

  // Handle var() references - return null as we can't resolve at parse time
  if (size.startsWith('var(')) return null;

  return null;
}

/**
 * Calculates contrast ratio between two colors
 * Per WCAG 2.1 guidelines
 */
export function calculateContrastRatio(foreground: string, background: string): number {
  const fgLuminance = getRelativeLuminance(parseColor(foreground));
  const bgLuminance = getRelativeLuminance(parseColor(background));

  const lighter = Math.max(fgLuminance, bgLuminance);
  const darker = Math.min(fgLuminance, bgLuminance);

  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Parses a hex color to RGB values
 */
export function parseColor(color: string): { r: number; g: number; b: number } {
  // Handle hex colors
  const hex = color.replace('#', '');
  if (hex.length === 3) {
    return {
      r: parseInt(hex[0] + hex[0], 16),
      g: parseInt(hex[1] + hex[1], 16),
      b: parseInt(hex[2] + hex[2], 16),
    };
  }
  if (hex.length === 6) {
    return {
      r: parseInt(hex.slice(0, 2), 16),
      g: parseInt(hex.slice(2, 4), 16),
      b: parseInt(hex.slice(4, 6), 16),
    };
  }
  // Default to black if parsing fails
  return { r: 0, g: 0, b: 0 };
}

/**
 * Calculates relative luminance per WCAG 2.1
 */
export function getRelativeLuminance(rgb: { r: number; g: number; b: number }): number {
  const rsRGB = rgb.r / 255;
  const gsRGB = rgb.g / 255;
  const bsRGB = rgb.b / 255;

  const r = rsRGB <= 0.03928 ? rsRGB / 12.92 : Math.pow((rsRGB + 0.055) / 1.055, 2.4);
  const g = gsRGB <= 0.03928 ? gsRGB / 12.92 : Math.pow((gsRGB + 0.055) / 1.055, 2.4);
  const b = bsRGB <= 0.03928 ? bsRGB / 12.92 : Math.pow((bsRGB + 0.055) / 1.055, 2.4);

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Color pair for contrast testing */
export interface ColorPair {
  foreground: string;
  background: string;
  selector?: string;
}

/**
 * Gets the default color pairs from theme variables for contrast testing
 */
export function getThemeColorPairs(): ColorPair[] {
  // These are the actual color combinations used in the theme
  // All pairs must meet WCAG AA contrast ratio of 4.5:1
  return [
    { foreground: '#1a202c', background: '#ffffff', selector: 'body text' },
    { foreground: '#1a202c', background: '#f7fafc', selector: 'body text on alt bg' },
    { foreground: '#2b6cb0', background: '#ffffff', selector: 'links' },
    { foreground: '#1a365d', background: '#ffffff', selector: 'link hover' },
    { foreground: '#ffffff', background: '#1a365d', selector: 'primary button' },
    { foreground: '#ffffff', background: '#2f855a', selector: 'secondary button' },
    { foreground: '#5a6778', background: '#ffffff', selector: 'muted text' }, // Darkened from #718096 for WCAG AA
  ];
}


/**
 * Error Page and No Posts Styles
 * Handles 404 pages and empty blog states
 */
export function generateErrorPageStyles(): string {
  return `
/* Error Page and No Posts Styles */

/* No Posts Container */
.no-posts-container {
  text-align: center;
  padding: var(--space-3xl) var(--space-lg);
  background-color: var(--color-backgroundAlt);
  border-radius: var(--radius-lg);
  margin: var(--space-xl) 0;
}

.no-posts-icon {
  font-size: 4rem;
  margin-bottom: var(--space-lg);
}

.no-posts-title {
  font-family: var(--font-heading), sans-serif;
  font-size: var(--font-size-2xl);
  font-weight: 600;
  color: var(--color-text);
  margin: 0 0 var(--space-md) 0;
}

.no-posts-message {
  font-size: var(--font-size-lg);
  color: var(--color-textMuted);
  max-width: 500px;
  margin: 0 auto var(--space-xl) auto;
  line-height: var(--line-height-relaxed);
}

.no-posts-cta {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  align-items: center;
}

@media (min-width: ${BREAKPOINTS.tablet}px) {
  .no-posts-cta {
    flex-direction: row;
    justify-content: center;
  }
}

/* 404 Error Page */
.error-page {
  text-align: center;
  padding: var(--space-3xl) var(--space-lg);
  min-height: 60vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.error-icon {
  font-size: 5rem;
  margin-bottom: var(--space-lg);
}

.error-title {
  font-family: var(--font-heading), sans-serif;
  font-size: var(--font-size-4xl);
  font-weight: 700;
  color: var(--color-text);
  margin: 0 0 var(--space-md) 0;
}

.error-message {
  font-size: var(--font-size-lg);
  color: var(--color-textMuted);
  max-width: 500px;
  margin: 0 auto var(--space-xl) auto;
  line-height: var(--line-height-relaxed);
}

.error-suggestions {
  background-color: var(--color-backgroundAlt);
  border-radius: var(--radius-lg);
  padding: var(--space-xl);
  max-width: 400px;
  width: 100%;
}

.suggestions-title {
  font-family: var(--font-heading), sans-serif;
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--color-text);
  margin: 0 0 var(--space-md) 0;
}

.suggestions-list {
  list-style: none;
  margin: 0;
  padding: 0;
  text-align: left;
}

.suggestions-list li {
  margin-bottom: var(--space-sm);
}

.suggestions-list a {
  display: flex;
  align-items: center;
  min-height: ${MIN_TOUCH_TARGET_SIZE}px;
  padding: var(--space-sm) var(--space-md);
  color: var(--color-link);
  border-radius: var(--radius-md);
  transition: background-color var(--transition-fast), color var(--transition-fast);
}

.suggestions-list a:hover,
.suggestions-list a:focus {
  background-color: var(--color-background);
  color: var(--color-primary);
}

.suggestions-list a::before {
  content: '→';
  margin-right: var(--space-sm);
  color: var(--color-primary);
}
`.trim();
}

/**
 * Enhanced Blog Post Styles
 * Improved design for individual posts
 */
export function generateEnhancedPostStyles(): string {
  return `
/* Enhanced Blog Post Styles */

.blog-post {
  background-color: var(--color-background);
  border: 1px solid var(--color-backgroundAlt);
  border-radius: var(--radius-lg);
  padding: var(--space-xl);
  margin-bottom: var(--space-xl);
  box-shadow: var(--shadow-sm);
}

.blog-post:hover {
  box-shadow: var(--shadow-md);
}

.article-header {
  margin-bottom: var(--space-xl);
  padding-bottom: var(--space-lg);
  border-bottom: 1px solid var(--color-backgroundAlt);
}

.post-title {
  font-family: var(--font-heading), sans-serif;
  font-size: var(--font-size-3xl);
  font-weight: 700;
  color: var(--color-text);
  line-height: var(--line-height-tight);
  margin: 0 0 var(--space-md) 0;
}

.post-meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-md);
  font-size: var(--font-size-sm);
  color: var(--color-textMuted);
}

.post-meta > span {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
}

.meta-label {
  color: var(--color-textMuted);
}

.author-link {
  color: var(--color-primary);
  font-weight: 500;
}

.author-link:hover {
  text-decoration: underline;
}

.post-updated {
  color: var(--color-secondary);
}

.post-labels {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
}

.label-link {
  display: inline-flex;
  align-items: center;
  padding: var(--space-xs) var(--space-sm);
  background-color: var(--color-backgroundAlt);
  color: var(--color-text);
  border-radius: var(--radius-sm);
  font-size: var(--font-size-xs);
  font-weight: 500;
  transition: background-color var(--transition-fast), color var(--transition-fast);
}

.label-link:hover {
  background-color: var(--color-primary);
  color: #ffffff;
}

/* Post Content */
.post-content {
  margin-bottom: var(--space-xl);
}

.post-body {
  font-size: var(--font-size-base);
  line-height: var(--line-height-relaxed);
  color: var(--color-text);
}

.post-body h2 {
  font-size: var(--font-size-2xl);
  margin-top: var(--space-xl);
  margin-bottom: var(--space-md);
  color: var(--color-text);
}

.post-body h3 {
  font-size: var(--font-size-xl);
  margin-top: var(--space-lg);
  margin-bottom: var(--space-sm);
  color: var(--color-text);
}

.post-body p {
  margin-bottom: var(--space-md);
}

.post-body ul,
.post-body ol {
  margin-bottom: var(--space-md);
  padding-left: var(--space-xl);
}

.post-body ul {
  list-style-type: disc;
}

.post-body ol {
  list-style-type: decimal;
}

.post-body li {
  margin-bottom: var(--space-xs);
}

.post-body img {
  max-width: 100%;
  height: auto;
  border-radius: var(--radius-md);
  margin: var(--space-lg) auto;
  display: block;
}

/* Center images that have inline styles from Blogger editor */
.post-body .separator,
.post-body div[style*="text-align: center"],
.post-body div[style*="text-align:center"] {
  text-align: center !important;
  display: block;
  margin: var(--space-lg) auto;
}

.post-body .separator img,
.post-body .separator a {
  display: inline-block;
  margin: 0 auto;
}

/* Handle Blogger's tr-caption-container */
.post-body .tr-caption-container {
  margin: var(--space-lg) auto;
  text-align: center;
}

.post-body .tr-caption-container img {
  margin: 0 auto var(--space-sm) auto;
}

.post-body .tr-caption {
  font-size: var(--font-size-sm);
  color: var(--color-textMuted);
  text-align: center;
}

.post-body blockquote {
  border-left: 4px solid var(--color-primary);
  padding-left: var(--space-lg);
  margin: var(--space-lg) 0;
  font-style: italic;
  color: var(--color-textMuted);
}

.post-body code {
  background-color: var(--color-backgroundAlt);
  padding: var(--space-xs) var(--space-sm);
  border-radius: var(--radius-sm);
  font-family: 'Fira Code', monospace;
  font-size: var(--font-size-sm);
}

.post-body pre {
  background-color: var(--color-backgroundAlt);
  padding: var(--space-lg);
  border-radius: var(--radius-md);
  overflow-x: auto;
  margin: var(--space-lg) 0;
}

.post-body pre code {
  background: none;
  padding: 0;
}

/* Post Footer */
.post-footer {
  padding-top: var(--space-lg);
  border-top: 1px solid var(--color-backgroundAlt);
}

.post-share {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.share-label {
  font-weight: 500;
  color: var(--color-text);
}

/* Responsive adjustments */
@media (max-width: ${BREAKPOINTS.tablet - 1}px) {
  .blog-post {
    padding: var(--space-lg);
    margin-bottom: var(--space-lg);
  }
  
  .post-title {
    font-size: var(--font-size-2xl);
  }
  
  .post-meta {
    flex-direction: column;
    gap: var(--space-sm);
  }
}
`.trim();
}

/**
 * Breadcrumb Navigation Styles
 */
export function generateBreadcrumbStyles(): string {
  return `
/* Breadcrumb Navigation */
.breadcrumb-nav {
  margin-bottom: var(--space-lg);
  padding: var(--space-sm) 0;
}

.breadcrumb-list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-xs);
  list-style: none;
  margin: 0;
  padding: 0;
  font-size: var(--font-size-sm);
}

.breadcrumb-item {
  display: flex;
  align-items: center;
}

.breadcrumb-item:not(:last-child)::after {
  content: '/';
  margin-left: var(--space-xs);
  color: var(--color-textMuted);
}

.breadcrumb-item a {
  color: var(--color-link);
  padding: var(--space-xs);
  border-radius: var(--radius-sm);
  transition: color var(--transition-fast), background-color var(--transition-fast);
}

.breadcrumb-item a:hover,
.breadcrumb-item a:focus {
  color: var(--color-primary);
  background-color: var(--color-backgroundAlt);
}

.breadcrumb-item.active {
  color: var(--color-textMuted);
}
`.trim();
}
