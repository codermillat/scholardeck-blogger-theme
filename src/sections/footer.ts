/**
 * Footer Section Template for Blogger Education Theme
 * Provides footer section with multi-column layout, editable credits, and full customization
 * 
 * Requirements: 2.1, 2.2, 2.3, 2.4 (fully customizable footer with editable credits)
 * Requirements: 7.3 (widget placement), 6.3 (contact form), 6.4 (disclaimer), 6.5 (organized links)
 * 
 * ============================================
 * FOOTER CUSTOMIZATION GUIDE
 * ============================================
 * 
 * This footer provides 4 independent column sections that you can customize via Blogger's Layout interface:
 * 
 * 1. footer-col-1: First footer column - add any widget (LinkList, HTML, Text, etc.)
 * 2. footer-col-2: Second footer column - add any widget
 * 3. footer-col-3: Third footer column - add any widget
 * 4. footer-col-4: Fourth footer column - add any widget (great for contact info)
 * 
 * FOOTER CREDITS:
 * - The footer-credits section contains a Text widget for your site credits
 * - Edit or delete this widget via Layout to customize or remove credits entirely
 * - If the widget is empty or deleted, NO default attribution will be shown
 * 
 * TO CUSTOMIZE:
 * 1. Go to Blogger Dashboard > Layout
 * 2. Find the footer sections (footer-col-1, footer-col-2, etc.)
 * 3. Click "Add a Gadget" to add widgets to any column
 * 4. Drag and drop to reorder widgets within columns
 * 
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
 * Creates a footer column section that accepts any widget type
 * Requirements: 2.1, 2.4 - Multiple widget sections for footer columns
 * 
 * @param columnNumber - The column number (1-4)
 * @param defaultWidgetId - Default widget ID for the column
 * @param defaultWidgetType - Default widget type (LinkList, HTML, Text)
 */
export function createFooterColumnSection(
  columnNumber: number,
  defaultWidgetId: string,
  defaultWidgetType: 'LinkList' | 'HTML' | 'Text' = 'LinkList'
): XmlElement {
  const sectionId = `footer-col-${columnNumber}`;
  
  // Create the widget based on type
  let widget: XmlElement;
  
  if (defaultWidgetType === 'LinkList') {
    widget = createWidget(defaultWidgetId, 'LinkList', [
      createIncludable('main', [
        // Only render if widget has links
        createElement('b:if', { cond: 'data:links.notEmpty' }, [
          createElement('div', { class: 'footer-column' }, [
            createElement('b:if', { cond: 'data:title != ""' }, [
              createElement('h4', { class: 'footer-column-title' }, [
                createElement('data:title', {})
              ])
            ]),
            createElement('ul', { class: 'footer-links' }, [
              createElement('b:loop', { values: 'data:links', var: 'link' }, [
                createElement('li', { class: 'footer-link-item' }, [
                  createElement('a', {
                    'expr:href': 'data:link.target',
                    class: 'footer-link touch-target'
                  }, [
                    createElement('data:link.name', {})
                  ])
                ])
              ])
            ])
          ])
        ])
      ])
    ]);
  } else if (defaultWidgetType === 'HTML') {
    widget = createWidget(defaultWidgetId, 'HTML', [
      createIncludable('main', [
        // Only render if widget has content
        createElement('b:if', { cond: 'data:content != ""' }, [
          createElement('div', { class: 'footer-column' }, [
            createElement('b:if', { cond: 'data:title != ""' }, [
              createElement('h4', { class: 'footer-column-title' }, [
                createElement('data:title', {})
              ])
            ]),
            createElement('div', { class: 'footer-column-content' }, [
              createElement('data:content', {})
            ])
          ])
        ])
      ])
    ]);
  } else {
    // Text widget
    widget = createWidget(defaultWidgetId, 'Text', [
      createIncludable('main', [
        // Only render if widget has content
        createElement('b:if', { cond: 'data:content != ""' }, [
          createElement('div', { class: 'footer-column' }, [
            createElement('b:if', { cond: 'data:title != ""' }, [
              createElement('h4', { class: 'footer-column-title' }, [
                createElement('data:title', {})
              ])
            ]),
            createElement('div', { class: 'footer-column-content' }, [
              createElement('data:content', {})
            ])
          ])
        ])
      ])
    ]);
  }
  
  // Create independent b:section with showaddelement="yes"
  // This allows users to add any widget type via Layout interface
  return createSection(sectionId, 'footer-column-section', [widget], true);
}

/**
 * Creates a footer column using a LinkList widget (legacy support)
 */
export function createFooterColumnWidget(id: string, _title: string): XmlElement {
  return createWidget(id, 'LinkList', [
    createIncludable('main', [
      createElement('b:if', { cond: 'data:links.notEmpty' }, [
        createElement('div', { class: 'footer-column' }, [
          createElement('b:if', { cond: 'data:title != ""' }, [
            createElement('h4', { class: 'footer-column-title' }, [
              createElement('data:title', {})
            ])
          ]),
          createElement('ul', { class: 'footer-links' }, [
            createElement('b:loop', { values: 'data:links', var: 'link' }, [
              createElement('li', { class: 'footer-link-item' }, [
                createElement('a', {
                  'expr:href': 'data:link.target',
                  class: 'footer-link touch-target'
                }, [
                  createElement('data:link.name', {})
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
 * Creates the footer navigation with organized links using widgets
 * Requirements: 6.5 - organized links for important pages and categories
 */
export function createFooterNavigationWidgets(): XmlElement[] {
  return [
    createFooterColumnWidget('FooterColumn1', 'Quick Links'),
    createFooterColumnWidget('FooterColumn2', 'Study Guides'),
    createFooterColumnWidget('FooterColumn3', 'Resources')
  ];
}

/**
 * Creates the disclaimer section using a Text widget
 * Requirements: 6.4 - disclaimer section for transparency (configurable)
 */
export function createDisclaimerWidget(): XmlElement {
  return createWidget('Text1', 'Text', [
    createIncludable('main', [
      // Only render if widget has content - no default text
      createElement('b:if', { cond: 'data:content != ""' }, [
        createElement('div', { class: 'footer-disclaimer' }, [
          createElement('div', { class: 'disclaimer-container' }, [
            createElement('b:if', { cond: 'data:title != ""' }, [
              createElement('h5', { class: 'disclaimer-title' }, [
                createElement('data:title', {})
              ])
            ]),
            createElement('div', { class: 'disclaimer-text' }, [
              createElement('data:content', {})
            ])
          ])
        ])
      ])
    ])
  ]);
}

/**
 * Creates the copyright section with dynamic year
 * Requirements: 6.5 - copyright with dynamic year
 */
export function createCopyright(): XmlElement {
  return createElement('div', { class: 'footer-copyright' }, [
    createElement('p', { class: 'copyright-text' }, [
      '© ',
      createElement('script', { type: 'text/javascript' }, [
        'document.write(new Date().getFullYear())'
      ]),
      ' ',
      createElement('data:blog.title', {}),
      '. All rights reserved.'
    ])
  ]);
}

/**
 * Creates the contact widget for the footer contact section
 * Requirements: 6.3 - space for contact form integration via custom HTML widget
 */
export function createContactWidget(): XmlElement {
  return createWidget('HTML1', 'HTML', [
    createIncludable('main', [
      createElement('b:if', { cond: 'data:content != ""' }, [
        createElement('div', { class: 'footer-contact-widget' }, [
          createElement('b:if', { cond: 'data:title != ""' }, [
            createElement('h4', { class: 'footer-column-title' }, [
              createElement('data:title', {})
            ])
          ]),
          createElement('div', { class: 'contact-form-container' }, [
            createElement('data:content', {})
          ])
        ])
      ])
    ])
  ]);
}

/**
 * Creates the editable footer credits widget section
 * Requirements: 2.2, 2.3 - Editable/deletable footer credits with NO default attribution
 * 
 * ============================================
 * FOOTER CREDITS CUSTOMIZATION
 * ============================================
 * 
 * This section contains a Text widget for your site credits/attribution.
 * 
 * TO EDIT CREDITS:
 * 1. Go to Blogger Dashboard > Layout
 * 2. Find the "footer-credits" section
 * 3. Click on the Text widget to edit
 * 4. Enter your custom credits text, or leave empty to hide
 * 
 * TO REMOVE CREDITS COMPLETELY:
 * 1. Go to Blogger Dashboard > Layout
 * 2. Find the "footer-credits" section
 * 3. Click the trash icon on the Text widget to delete it
 * 4. The credits area will completely disappear - NO default text will show
 * 
 * IMPORTANT: This theme does NOT display any hardcoded "Powered by" or
 * attribution text. You have full control over your footer credits.
 * 
 * ============================================
 */
export function createFooterCreditsSection(): XmlElement {
  return createSection('footer-credits', 'footer-credits-section', [
    createWidget('Text2', 'Text', [
      createIncludable('main', [
        // ONLY render if widget has content - NO default attribution text
        // If this widget is empty or deleted, nothing will be displayed
        createElement('b:if', { cond: 'data:content != ""' }, [
          createElement('div', { class: 'footer-credits' }, [
            createElement('data:content', {})
          ])
        ])
        // No b:else - intentionally no fallback/default text
      ])
    ])
  ], true); // showaddelement="yes" to allow adding via Layout
}

/**
 * Creates the complete footer section with independent column sections
 * Requirements: 2.1, 2.4 - Multiple widget sections for footer columns
 * Requirements: 2.2, 2.3 - Editable footer credits
 * Requirements: 7.3 - widget placement in footer area
 * 
 * The footer structure:
 * - 4 independent column sections (footer-col-1 through footer-col-4)
 * - Each column accepts any widget type via Layout interface
 * - Footer credits section with editable/deletable Text widget
 * - Copyright section with dynamic year
 */
export function createFooterSection(): XmlElement {
  return createElement('footer', {
    class: 'site-footer',
    role: 'contentinfo'
  }, [
    createElement('div', { class: 'footer-inner container' }, [
      // Footer columns wrapper for responsive grid layout
      createElement('div', { class: 'footer-columns-wrapper' }, [
        // 4 independent footer column sections
        // Each section accepts any widget type via Layout interface
        createFooterColumnSection(1, 'LinkList5', 'LinkList'),
        createFooterColumnSection(2, 'LinkList6', 'LinkList'),
        createFooterColumnSection(3, 'LinkList7', 'LinkList'),
        createFooterColumnSection(4, 'HTML7', 'HTML')
      ]),
      // Footer credits section - editable/deletable via Layout
      createFooterCreditsSection(),
      // Copyright with dynamic year
      createCopyright()
    ])
  ]);
}


/**
 * Generates the footer section HTML string for testing
 */
export function generateFooterHtml(): string {
  const footer = createFooterSection();
  return serializeFooterElement(footer);
}

/**
 * Simple serializer for footer elements (for testing purposes)
 */
function serializeFooterElement(element: XmlElement, indent: number = 0): string {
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
      return serializeFooterElement(child, indent + 1);
    })
    .join('\n');

  return `${indentStr}<${element.tag}${attrs}>\n${childrenStr}\n${indentStr}</${element.tag}>`;
}

/**
 * Gets all footer column section IDs for testing
 */
export function getFooterColumnSectionIds(): string[] {
  return ['footer-col-1', 'footer-col-2', 'footer-col-3', 'footer-col-4'];
}

/**
 * Gets the footer credits section ID for testing
 */
export function getFooterCreditsSectionId(): string {
  return 'footer-credits';
}
