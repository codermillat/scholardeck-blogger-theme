/**
 * Ad Placement Components for Blogger Education Theme
 * Provides ad container templates with reserved height to prevent CLS
 * 
 * Requirements: 8.1 (ad placement areas), 8.2 (reserved height), 
 *               8.3 (mobile sidebar ad hiding), 8.4 (sponsored post indicator)
 * Requirements: 10.1, 10.2, 10.3, 10.4 (optional ad placement areas)
 * 
 * ============================================
 * AD PLACEMENT CUSTOMIZATION GUIDE
 * ============================================
 * 
 * This theme provides OPTIONAL ad placement areas that you can use or leave empty.
 * All ad sections collapse when empty - no reserved space or broken layouts!
 * 
 * AVAILABLE AD SECTIONS:
 * ----------------------
 * 1. HEADER AD (id="ad-header")
 *    - Location: Below header, above main content
 *    - Best for: Leaderboard ads (728x90), responsive ads
 *    - Visibility: All devices
 * 
 * 2. IN-CONTENT AD (id="ad-in-content")
 *    - Location: Within main content area
 *    - Best for: Rectangle ads (300x250), native ads
 *    - Visibility: All devices
 * 
 * 3. SIDEBAR AD (id="ad-sidebar")
 *    - Location: Within sidebar
 *    - Best for: Skyscraper ads (160x600), square ads
 *    - Visibility: Desktop only (hidden on mobile)
 * 
 * 4. FOOTER AD (id="ad-footer")
 *    - Location: Above footer
 *    - Best for: Leaderboard ads, anchor ads
 *    - Visibility: All devices
 * 
 * HOW TO ADD ADS:
 * ---------------
 * 1. Go to Blogger Dashboard > Layout
 * 2. Find the ad section you want to use (ad-header, ad-in-content, etc.)
 * 3. Click "Add a Gadget" and select "HTML/JavaScript"
 * 4. Paste your ad code (Google AdSense, Media.net, etc.)
 * 5. Save and preview
 * 
 * HOW TO REMOVE ADS:
 * ------------------
 * Simply remove the HTML widget from the ad section.
 * The section will collapse and no space will be reserved.
 * 
 * PERFORMANCE NOTES:
 * ------------------
 * - Ad sections reserve minimum height when ads are present to prevent layout shift
 * - Empty ad sections don't reserve any space
 * - Sidebar ads are hidden on mobile for better user experience
 * 
 * ADSENSE TIPS:
 * -------------
 * - Use responsive ad units for best results
 * - Enable "Auto ads" in AdSense for automatic placement
 * - Test ad placement with AdSense experiments
 * 
 * ============================================
 */

import { XmlElement, createElement, createSection, createWidget, createIncludable } from '../xml/builder.js';

/**
 * Creates an ad widget that only renders when content is present
 * Requirements: 10.2 - ad sections only render when widgets present
 */
export function createAdWidget(id: string): XmlElement {
  return createWidget(id, 'HTML', [
    createIncludable('main', [
      createElement('b:if', { cond: 'data:content != ""' }, [
        createElement('div', { 
          class: 'ad-container',
          'aria-label': 'Advertisement',
          role: 'complementary'
        }, [
          createElement('data:content', {})
        ])
      ])
    ])
  ]);
}

/**
 * Creates an above-the-fold ad section with b:section
 * Requirements: 10.1, 10.2, 10.3, 10.4 - optional ad area that collapses when empty
 * 
 * The ad section:
 * - Uses showaddelement="yes" to allow adding widgets via Layout
 * - Only renders when widgets are present (via b:if and CSS :empty)
 * - Removes reserved height when empty
 */
export function createAboveFoldAdSection(id: string = 'ad-header'): XmlElement {
  return createSection(id, 'ad-section ad-header-section', [
    createAdWidget('HTML8') // Header ad widget
  ], true); // showaddelement="yes"
}

/**
 * Creates an above-the-fold ad container (legacy support)
 * Requirements: 8.1, 8.2 - designated ad area with reserved height
 */
export function createAboveFoldAdContainer(id: string = 'above-fold'): XmlElement {
  return createElement('div', {
    class: 'ad-container ad-above-fold',
    id: `ad-${id}`,
    'aria-label': 'Advertisement',
    role: 'complementary'
  }, [
    createElement('div', { class: 'ad-placeholder' }, [
      '<!-- Above-fold ad code here -->'
    ])
  ]);
}

/**
 * Creates an in-content ad section with b:section
 * Requirements: 10.1, 10.2, 10.3, 10.4 - optional ad area that collapses when empty
 * 
 * The ad section:
 * - Uses showaddelement="yes" to allow adding widgets via Layout
 * - Only renders when widgets are present
 * - Removes reserved height when empty
 */
export function createInContentAdSection(id: string = 'ad-in-content'): XmlElement {
  return createSection(id, 'ad-section ad-in-content-section', [
    createAdWidget('HTML9') // In-content ad widget
  ], true); // showaddelement="yes"
}

/**
 * Creates an in-content ad placeholder (legacy support)
 * Requirements: 8.1, 8.2 - in-content ad area with reserved height
 */
export function createInContentAdContainer(id: string = 'in-content'): XmlElement {
  return createElement('div', {
    class: 'ad-container ad-in-content',
    id: `ad-${id}`,
    'aria-label': 'Advertisement',
    role: 'complementary'
  }, [
    createElement('div', { class: 'ad-placeholder' }, [
      '<!-- In-content ad code here -->'
    ])
  ]);
}

/**
 * Creates a sidebar ad section with b:section
 * Requirements: 10.1, 10.2, 10.3, 10.4 - optional ad area that collapses when empty
 * 
 * The ad section:
 * - Uses showaddelement="yes" to allow adding widgets via Layout
 * - Only renders when widgets are present
 * - Removes reserved height when empty
 * - Hidden on mobile (via CSS)
 */
export function createSidebarAdSection(id: string = 'ad-sidebar'): XmlElement {
  return createSection(id, 'ad-section ad-sidebar-section', [
    createAdWidget('HTML10') // Sidebar ad widget
  ], true); // showaddelement="yes"
}

/**
 * Creates a sidebar ad container (legacy support)
 * Requirements: 8.1, 8.2, 8.3 - sidebar ad with reserved height, hidden on mobile
 */
export function createSidebarAdContainer(id: string = 'sidebar-1'): XmlElement {
  return createElement('div', {
    class: 'ad-container ad-sidebar',
    id: `ad-${id}`,
    'aria-label': 'Advertisement',
    role: 'complementary'
  }, [
    createElement('div', { class: 'ad-placeholder' }, [
      '<!-- Sidebar ad code here -->'
    ])
  ]);
}

/**
 * Creates a footer ad section with b:section
 * Requirements: 10.1, 10.2, 10.3, 10.4 - optional ad area that collapses when empty
 * 
 * The ad section:
 * - Uses showaddelement="yes" to allow adding widgets via Layout
 * - Only renders when widgets are present
 * - Removes reserved height when empty
 */
export function createFooterAdSection(id: string = 'ad-footer'): XmlElement {
  return createSection(id, 'ad-section ad-footer-section', [
    createAdWidget('HTML11') // Footer ad widget
  ], true); // showaddelement="yes"
}

/**
 * Creates a sponsored post indicator
 * Requirements: 8.4 - distinct styling for sponsored content
 */
export function createSponsoredIndicator(): XmlElement {
  return createElement('span', {
    class: 'sponsored-indicator',
    'aria-label': 'Sponsored content'
  }, [
    'Sponsored'
  ]);
}

/**
 * Creates a complete set of ad sections for a page
 * Requirements: 10.1 - widget sections for header ad, in-content ad, sidebar ads, and footer ad
 * Returns an object with all ad section elements
 */
export function createAdSections(): {
  header: XmlElement;
  inContent: XmlElement;
  sidebar: XmlElement;
  footer: XmlElement;
} {
  return {
    header: createAboveFoldAdSection('ad-header'),
    inContent: createInContentAdSection('ad-in-content'),
    sidebar: createSidebarAdSection('ad-sidebar'),
    footer: createFooterAdSection('ad-footer')
  };
}

/**
 * Creates a complete set of ad containers for a page (legacy support)
 * Returns an object with all ad container elements
 */
export function createAdContainers(): {
  aboveFold: XmlElement;
  inContent: XmlElement;
  sidebar1: XmlElement;
  sidebar2: XmlElement;
} {
  return {
    aboveFold: createAboveFoldAdContainer('above-fold'),
    inContent: createInContentAdContainer('in-content'),
    sidebar1: createSidebarAdContainer('sidebar-1'),
    sidebar2: createSidebarAdContainer('sidebar-2')
  };
}

/**
 * Generates ad container HTML string for testing
 */
export function generateAdContainerHtml(type: 'above-fold' | 'in-content' | 'sidebar'): string {
  let container: XmlElement;
  
  switch (type) {
    case 'above-fold':
      container = createAboveFoldAdContainer();
      break;
    case 'in-content':
      container = createInContentAdContainer();
      break;
    case 'sidebar':
      container = createSidebarAdContainer();
      break;
  }
  
  return serializeAdElement(container);
}

/**
 * Simple serializer for ad elements (for testing purposes)
 */
function serializeAdElement(element: XmlElement, indent: number = 0): string {
  const indentStr = '  '.repeat(indent);
  const attrs = element.attributes
    ? ' ' + Object.entries(element.attributes)
        .filter(([_, v]) => v !== undefined)
        .map(([k, v]) => `${k}="${v}"`)
        .join(' ')
    : '';

  if (!element.children || element.children.length === 0) {
    return `${indentStr}<${element.tag}${attrs}/>`;
  }

  const childrenStr = element.children
    .map(child => {
      if (typeof child === 'string') {
        return `${indentStr}  ${child}`;
      }
      return serializeAdElement(child, indent + 1);
    })
    .join('\n');

  return `${indentStr}<${element.tag}${attrs}>\n${childrenStr}\n${indentStr}</${element.tag}>`;
}
