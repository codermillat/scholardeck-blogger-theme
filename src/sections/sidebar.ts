/**
 * Sidebar Section Template for Blogger Education Theme
 * Provides sidebar section with widget containers for Popular Posts, Labels, Search, and ads
 * 
 * Requirements: 7.3 (widget placement), 7.4 (labels as categories), 7.5 (widgets support), 1.3 (responsive)
 * Requirements: 4.1, 4.2, 4.3, 4.4 (flexible sidebar configuration)
 * 
 * ============================================
 * SIDEBAR CUSTOMIZATION GUIDE
 * ============================================
 * 
 * The sidebar is fully customizable and accepts UNLIMITED widgets of any type.
 * It automatically collapses when empty, expanding main content to full width.
 * 
 * SIDEBAR FEATURES:
 * -----------------
 * - Accepts any Blogger widget type (Search, Popular Posts, Labels, HTML, etc.)
 * - Unlimited widgets can be added via Layout interface
 * - Automatically hides on mobile for better reading experience
 * - Collapses completely when empty (main content expands to full width)
 * - Consistent styling applied to all widgets
 * 
 * HOW TO ADD WIDGETS:
 * -------------------
 * 1. Go to Blogger Dashboard > Layout
 * 2. Find the "sidebar" section
 * 3. Click "Add a Gadget"
 * 4. Choose any widget type:
 *    - Search: Add site search functionality
 *    - Popular Posts: Show most viewed articles
 *    - Labels: Display category navigation
 *    - HTML: Add custom content, ads, or embeds
 *    - Link List: Add custom link collections
 *    - Text: Add text content or announcements
 *    - Image: Add banner images or logos
 * 5. Configure the widget and save
 * 
 * HOW TO REMOVE SIDEBAR:
 * ----------------------
 * To create a full-width layout without sidebar:
 * 1. Go to Blogger Dashboard > Layout
 * 2. Remove ALL widgets from the sidebar section
 * 3. The sidebar will automatically collapse
 * 4. Main content will expand to full width
 * 
 * WIDGET ORDER:
 * -------------
 * Drag and drop widgets in Layout to reorder them.
 * The order in Layout = order on your site.
 * 
 * RESPONSIVE BEHAVIOR:
 * --------------------
 * - Desktop: Sidebar appears on the right (or left based on theme settings)
 * - Tablet: Sidebar may stack below content
 * - Mobile: Sidebar is hidden for better reading experience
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
 * Creates a widget wrapper container with consistent styling
 */
export function createWidgetWrapper(title: string, children: (XmlElement | string)[]): XmlElement {
  return createElement('div', { class: 'widget-wrapper' }, [
    createElement('h3', { class: 'widget-title' }, [title]),
    createElement('div', { class: 'widget-content' }, children)
  ]);
}

/**
 * Creates the Popular Posts widget template
 * Requirements: 7.5 - support Popular Posts widget
 */
export function createPopularPostsWidget(): XmlElement {
  return createWidget('PopularPosts1', 'PopularPosts', [
    createIncludable('main', [
      createElement('b:if', { cond: 'data:posts.notEmpty' }, [
        createWidgetWrapper('Popular Posts', [
          createElement('ul', { class: 'popular-posts-list' }, [
            createElement('b:loop', { values: 'data:posts', var: 'post' }, [
              createElement('li', { class: 'popular-post-item' }, [
                createElement('a', { 
                  'expr:href': 'data:post.href',
                  class: 'popular-post-link touch-target'
                }, [
                  createElement('b:if', { cond: 'data:post.featuredImage' }, [
                    createElement('div', { class: 'popular-post-thumbnail' }, [
                      createElement('img', {
                        'expr:src': 'data:post.featuredImage',
                        'expr:alt': 'data:post.title',
                        class: 'popular-post-image',
                        loading: 'lazy',
                        width: '80',
                        height: '60'
                      })
                    ])
                  ]),
                  createElement('div', { class: 'popular-post-info' }, [
                    createElement('span', { class: 'popular-post-title' }, [
                      createElement('data:post.title', {})
                    ])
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
 * Creates the Labels widget as category navigation
 * Requirements: 7.4 - display Blogger labels as navigable categories
 */
export function createLabelsWidget(): XmlElement {
  return createWidget('Label1', 'Label', [
    createIncludable('main', [
      createElement('b:if', { cond: 'data:labels.notEmpty' }, [
        createWidgetWrapper('Categories', [
          createElement('ul', { class: 'labels-list' }, [
            createElement('b:loop', { values: 'data:labels', var: 'label' }, [
              createElement('li', { class: 'label-item' }, [
                createElement('a', { 
                  'expr:href': 'data:label.url',
                  class: 'label-link touch-target',
                  rel: 'tag'
                }, [
                  createElement('span', { class: 'label-name' }, [
                    createElement('data:label.name', {})
                  ]),
                  createElement('span', { class: 'label-count' }, [
                    '(',
                    createElement('data:label.count', {}),
                    ')'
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
 * Creates the Search widget
 * Requirements: 7.5 - support Search widget
 */
export function createSearchWidget(): XmlElement {
  return createWidget('BlogSearch1', 'BlogSearch', [
    createIncludable('main', [
      createWidgetWrapper('Search', [
        createElement('form', { 
          'expr:action': 'data:blog.searchUrl',
          method: 'get',
          class: 'sidebar-search-form',
          role: 'search'
        }, [
          createElement('label', { 
            for: 'sidebar-search-input', 
            class: 'sr-only' 
          }, ['Search this blog']),
          createElement('div', { class: 'search-input-wrapper' }, [
            createElement('input', {
              type: 'search',
              id: 'sidebar-search-input',
              name: 'q',
              class: 'sidebar-search-input',
              placeholder: 'Search articles...',
              'aria-label': 'Search articles'
            }),
            createElement('button', {
              type: 'submit',
              class: 'sidebar-search-button btn btn-primary touch-target',
              'aria-label': 'Submit search'
            }, [
              createElement('svg', {
                class: 'search-icon',
                width: '16',
                height: '16',
                viewBox: '0 0 24 24',
                fill: 'none',
                stroke: 'currentColor',
                'stroke-width': '2',
                'aria-hidden': 'true'
              }, [
                createElement('circle', { cx: '11', cy: '11', r: '8' }),
                createElement('path', { d: 'M21 21l-4.35-4.35' })
              ])
            ])
          ])
        ])
      ])
    ])
  ]);
}

/**
 * Creates a custom HTML widget container
 * Requirements: 7.5 - support custom HTML widgets
 */
export function createCustomHtmlWidget(id: string): XmlElement {
  return createWidget(id, 'HTML', [
    createIncludable('main', [
      createElement('b:if', { cond: 'data:content != ""' }, [
        createElement('div', { class: 'widget-wrapper custom-html-widget' }, [
          createElement('b:if', { cond: 'data:title != ""' }, [
            createElement('h3', { class: 'widget-title' }, [
              createElement('data:title', {})
            ])
          ]),
          createElement('div', { class: 'widget-content' }, [
            createElement('data:content', {})
          ])
        ])
      ])
    ])
  ]);
}

/**
 * Creates an ad placement container with reserved height
 * Requirements: 8.1, 8.2 - ad placement with reserved space
 */
export function createAdPlaceholder(id: string, position: string): XmlElement {
  return createElement('div', { 
    class: `ad-container ad-${position}`,
    id: `ad-${id}`,
    'aria-label': 'Advertisement'
  }, [
    createElement('div', { class: 'ad-placeholder' }, [
      '<!-- Ad code here -->'
    ])
  ]);
}

/**
 * Creates the complete sidebar section with b:section
 * Requirements: 7.3 - widget placement in sidebar area
 * Requirements: 1.3 - responsive hiding for mobile
 * Requirements: 4.1, 4.2, 4.3, 4.4 - flexible sidebar configuration
 * 
 * The sidebar:
 * - Accepts unlimited widgets via Layout interface (showaddelement="yes")
 * - Collapses when empty (via CSS :empty selector)
 * - Expands main content to full width when sidebar is empty
 * - Renders each widget with consistent styling
 */
export function createSidebarSection(): XmlElement {
  // Create sidebar section with showaddelement="yes" to allow unlimited widgets
  // Requirements: 4.1 - widget section that accepts unlimited widgets
  // Requirements: 4.2 - render each widget with consistent styling
  return createElement('aside', { 
    class: 'sidebar',
    role: 'complementary',
    'aria-label': 'Sidebar'
  }, [
    createSection('sidebar', 'sidebar-widgets', [
      createSearchWidget(),
      createPopularPostsWidget(),
      createLabelsWidget(),
      createCustomHtmlWidget('HTML5'),
      createAdPlaceholder('sidebar-1', 'sidebar')
    ], true) // showaddelement="yes" allows adding unlimited widgets via Layout
  ]);
}

/**
 * Creates an empty sidebar section for testing collapse behavior
 * Requirements: 4.3 - hide sidebar and expand main content when empty
 */
export function createEmptySidebarSection(): XmlElement {
  return createElement('aside', { 
    class: 'sidebar',
    role: 'complementary',
    'aria-label': 'Sidebar'
  }, [
    createSection('sidebar', 'sidebar-widgets', [], true) // Empty section with showaddelement
  ]);
}

/**
 * Generates the sidebar section HTML string for testing
 */
export function generateSidebarHtml(): string {
  const sidebar = createSidebarSection();
  return serializeSidebarElement(sidebar);
}

/**
 * Simple serializer for sidebar elements (for testing purposes)
 */
function serializeSidebarElement(element: XmlElement, indent: number = 0): string {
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
      return serializeSidebarElement(child, indent + 1);
    })
    .join('\n');
  
  return `${indentStr}<${element.tag}${attrs}>\n${childrenStr}\n${indentStr}</${element.tag}>`;
}
