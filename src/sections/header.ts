/**
 * Header Section Template for Blogger Education Theme
 * Provides header section with navigation, logo, and search functionality
 * 
 * Requirements: 3.1, 3.2, 3.3, 3.4, 3.7, 3.8, 3.9 (logo modes, semantic HTML)
 * Requirements: 7.3 (widget placement), 1.4 (touch targets), 1.5 (sticky nav)
 * 
 * ============================================
 * LOGO CUSTOMIZATION INSTRUCTIONS
 * ============================================
 * 
 * This theme supports three logo modes:
 * 1. IMAGE LOGO: Upload an image via Blogger Layout > Header widget
 * 2. TEXT LOGO: Display blog title as styled text (default when no image)
 * 3. IMAGE + TEXT: Show both image and title together
 * 
 * TO CHANGE YOUR LOGO:
 * 1. Go to Blogger Dashboard > Layout
 * 2. Click "Edit" on the Header widget
 * 3. Choose "From your computer" or "From the web" to upload an image
 * 4. Select display option:
 *    - "Instead of title and description" for image-only logo
 *    - "After title and description" for image + text
 *    - "Have a description placed after the title" for text-only
 * 5. Click Save
 * 
 * The logo will automatically scale responsively on mobile devices
 * while maintaining aspect ratio.
 * ============================================
 */

import {
  XmlElement,
  createElement,
  createSection,
  createWidget,
  createIncludable
} from '../xml/builder.js';

/**
 * Creates the Header widget with flexible logo modes
 * Supports: image logo, text logo, or both
 * 
 * Requirements: 3.1, 3.2, 3.3, 3.4, 3.9
 * - Image logo with proper sizing and responsive scaling
 * - Text logo fallback when no image uploaded
 * - Proper alt text using blog title for SEO and accessibility
 * - Graceful fallback if image fails to load
 */
export function createHeaderWidget(): XmlElement {
  return createWidget('Header1', 'Header', [
    createIncludable('main', [
      createElement('div', { class: 'header-logo-container' }, [
        createElement('a', { 
          'expr:href': 'data:blog.homepageUrl', 
          class: 'logo-link',
          'aria-label': 'Go to homepage'
        }, [
          // Conditional: Check if image logo is uploaded
          createElement('b:if', { cond: 'data:useImage' }, [
            // Image logo mode
            createElement('div', { class: 'logo-image-wrapper' }, [
              createElement('img', {
                'expr:src': 'data:sourceUrl',
                'expr:alt': 'data:title',
                class: 'logo-image',
                loading: 'eager',
                decoding: 'async'
              })
            ]),
            createElement('b:else', {}, [
              // Text logo fallback when no image
              createElement('b:if', { cond: 'data:blog.pageType == "index"' }, [
                createElement('h1', { class: 'site-title text-logo' }, [
                  createElement('data:title', {})
                ]),
                createElement('b:else', {}, [
                  createElement('span', { class: 'site-title text-logo' }, [
                    createElement('data:title', {})
                  ])
                ])
              ])
            ])
          ])
        ])
      ])
    ])
  ]);
}

/**
 * Creates the site logo/title element with Blogger variable substitution
 * @deprecated Use createHeaderWidget() for full logo mode support
 */
export function createSiteLogo(): XmlElement {
  return createElement('div', { class: 'site-logo' }, [
    createElement('a', { 'expr:href': 'data:blog.homepageUrl', 'aria-label': 'Home' }, [
      createElement('b:if', { cond: 'data:blog.pageType == "index"' }, [
        createElement('h1', { class: 'site-title' }, [
          createElement('data:blog.title', {})
        ]),
        createElement('b:else', {}, [
          createElement('span', { class: 'site-title' }, [
            createElement('data:blog.title', {})
          ])
        ])
      ])
    ])
  ]);
}

/**
 * Creates the primary navigation nav element
 * Requirements: 3.5, 3.6 - proper ARIA structure for navigation
 */
export function createPrimaryNavigation(): XmlElement {
  return createElement('nav', {
    class: 'primary-nav',
    'aria-label': 'Primary navigation',
    role: 'navigation'
  }, [
    createElement('ul', { class: 'nav-menu', role: 'menubar' }, [
      createElement('b:loop', { values: 'data:links', var: 'link' }, [
        createElement('li', { class: 'nav-item', role: 'none' }, [
          createElement('a', {
            'expr:href': 'data:link.target',
            class: 'nav-link touch-target',
            role: 'menuitem'
          }, [
            createElement('data:link.name', {})
          ])
        ])
      ])
    ])
  ]);
}

/**
 * Creates the primary navigation menu structure using a LinkList widget
 * Requirements: 3.5, 3.6 - accessible navigation with ARIA labels
 */
export function createPrimaryNavigationWidget(): XmlElement {
  return createWidget('LinkList3', 'LinkList', [
    createIncludable('main', [
      createPrimaryNavigation()
    ])
  ]);
}

/**
 * Creates the mobile navigation nav element
 * Requirements: 3.5, 3.6 - proper ARIA structure for mobile navigation
 */
export function createMobileNavigation(): XmlElement {
  return createElement('nav', {
    id: 'mobile-nav',
    class: 'mobile-nav hidden',
    'aria-label': 'Mobile navigation',
    role: 'navigation'
  }, [
    createElement('ul', { class: 'mobile-nav-menu', role: 'menu' }, [
      createElement('b:loop', { values: 'data:links', var: 'link' }, [
        createElement('li', { class: 'mobile-nav-item', role: 'none' }, [
          createElement('a', {
            'expr:href': 'data:link.target',
            class: 'mobile-nav-link touch-target',
            role: 'menuitem'
          }, [
            createElement('data:link.name', {})
          ])
        ])
      ])
    ])
  ]);
}

/**
 * Creates the mobile navigation menu using a LinkList widget
 * Note: unique widget ID required for Blogger
 * Requirements: 3.5, 3.6 - accessible mobile navigation with ARIA labels
 */
export function createMobileNavigationWidget(): XmlElement {
  return createWidget('LinkList4', 'LinkList', [
    createIncludable('main', [
      createMobileNavigation()
    ])
  ]);
}

/**
 * Creates the search toggle button
 */
export function createSearchToggle(): XmlElement {
  return createElement('button', {
    class: 'search-toggle btn touch-target',
    type: 'button',
    'aria-label': 'Toggle search',
    'aria-expanded': 'false',
    'aria-controls': 'search-form'
  }, [
    createElement('svg', {
      class: 'search-icon',
      width: '20',
      height: '20',
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '2',
      'aria-hidden': 'true'
    }, [
      createElement('circle', { cx: '11', cy: '11', r: '8' }),
      createElement('path', { d: 'M21 21l-4.35-4.35' })
    ])
  ]);
}

/**
 * Creates the search form element
 */
export function createSearchForm(): XmlElement {
  return createElement('div', {
    id: 'search-form',
    class: 'search-form-container hidden',
    role: 'search'
  }, [
    createElement('form', {
      'expr:action': 'data:blog.searchUrl',
      method: 'get',
      class: 'search-form'
    }, [
      createElement('label', {
        for: 'search-input',
        class: 'sr-only'
      }, ['Search this blog']),
      createElement('input', {
        type: 'search',
        id: 'search-input',
        name: 'q',
        class: 'search-input',
        placeholder: 'Search articles...',
        'aria-label': 'Search articles'
      }),
      createElement('button', {
        type: 'submit',
        class: 'search-submit btn btn-primary touch-target',
        'aria-label': 'Submit search'
      }, ['Search'])
    ])
  ]);
}

/**
 * Creates the mobile hamburger menu toggle button
 */
export function createMobileMenuToggle(): XmlElement {
  return createElement('button', {
    class: 'mobile-menu-toggle touch-target',
    type: 'button',
    'aria-label': 'Toggle mobile menu',
    'aria-expanded': 'false',
    'aria-controls': 'mobile-nav'
  }, [
    createElement('span', { class: 'hamburger-line', 'aria-hidden': 'true' }),
    createElement('span', { class: 'hamburger-line', 'aria-hidden': 'true' }),
    createElement('span', { class: 'hamburger-line', 'aria-hidden': 'true' })
  ]);
}

/**
 * Creates the complete header section with b:section
 * 
 * Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9
 * - Supports image logo, text logo, or both modes
 * - Proper alt text using blog title for accessibility
 * - Responsive logo scaling on mobile
 * - Graceful fallback if image fails to load
 * - Accessible navigation with ARIA labels
 * 
 * ============================================
 * HEADER STRUCTURE
 * ============================================
 * The header contains:
 * 1. Header1 widget - Logo/Title (supports image or text)
 * 2. LinkList3 widget - Primary navigation (desktop)
 * 3. LinkList4 widget - Mobile navigation
 * 
 * To customize:
 * - Logo: Edit Header widget in Blogger Layout
 * - Navigation: Edit LinkList widgets in Blogger Layout
 * ============================================
 */
export function createHeaderSection(): XmlElement {
  return createElement('header', {
    class: 'site-header',
    role: 'banner'
  }, [
    createSection('header', 'header-widgets', [
      // Header widget with flexible logo modes (image/text/both)
      createWidget('Header1', 'Header', [
        createIncludable('main', [
          createElement('div', { class: 'header-inner container' }, [
            // Logo container with conditional image/text display
            createElement('div', { class: 'header-logo-container' }, [
              createElement('a', { 
                'expr:href': 'data:blog.homepageUrl', 
                class: 'logo-link',
                'aria-label': 'Go to homepage'
              }, [
                // Check if image logo is uploaded via Blogger Layout
                createElement('b:if', { cond: 'data:useImage' }, [
                  // Image logo mode - displays uploaded logo
                  createElement('div', { class: 'logo-image-wrapper' }, [
                    createElement('img', {
                      'expr:src': 'data:sourceUrl',
                      'expr:alt': 'data:title',
                      class: 'logo-image',
                      loading: 'eager',
                      decoding: 'async'
                    })
                  ]),
                  createElement('b:else', {}, [
                    // Text logo fallback - displays blog title as styled text
                    createElement('b:if', { cond: 'data:blog.pageType == "index"' }, [
                      createElement('h1', { class: 'site-title text-logo' }, [
                        createElement('data:title', {})
                      ]),
                      createElement('b:else', {}, [
                        createElement('span', { class: 'site-title text-logo' }, [
                          createElement('data:title', {})
                        ])
                      ])
                    ])
                  ])
                ])
              ])
            ]),
            // Mobile header actions
            createElement('div', { class: 'header-actions-mobile mobile-only' }, [
              createSearchToggle(),
              createMobileMenuToggle()
            ])
          ]),
          createSearchForm()
        ])
      ]),
      // Primary navigation widget (desktop) - Requirements: 3.5, 3.6
      createPrimaryNavigationWidget(),
      // Mobile navigation widget - Requirements: 3.5, 3.6
      createMobileNavigationWidget()
    ])
  ]);
}


/**
 * Generates the header section HTML string for testing
 */
export function generateHeaderHtml(): string {
  const header = createHeaderSection();
  return serializeHeaderElement(header);
}

/**
 * Simple serializer for header elements (for testing purposes)
 */
function serializeHeaderElement(element: XmlElement, indent: number = 0): string {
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
      return serializeHeaderElement(child, indent + 1);
    })
    .join('\n');

  return `${indentStr}<${element.tag}${attrs}>\n${childrenStr}\n${indentStr}</${element.tag}>`;
}
