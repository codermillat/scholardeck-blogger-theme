/**
 * Main Content Section Template for Blogger Education Theme
 * Provides main content area with semantic HTML structure for blog posts
 * 
 * Requirements: 3.1 (single H1), 3.2 (semantic HTML), 3.3 (heading hierarchy), 
 *               4.7 (last updated date), 7.3 (widget placement)
 * 
 * ============================================
 * MAIN CONTENT SECTION OVERVIEW
 * ============================================
 * 
 * The main content section (id="main-content") displays blog posts and pages
 * with proper semantic HTML structure for SEO and accessibility.
 * 
 * CONTENT STRUCTURE:
 * ------------------
 * - Blog posts use <article> with Schema.org BlogPosting markup
 * - Proper heading hierarchy (H1 for title, H2+ for content)
 * - Author, date, and category metadata
 * - Last updated date (when different from publish date)
 * 
 * PAGE TYPES HANDLED:
 * -------------------
 * - item: Individual blog post pages
 * - static_page: Static pages (About, Contact, etc.)
 * - error_page: 404 and error pages
 * - index: Homepage (handled by homepage template)
 * - archive: Archive/label pages
 * 
 * SEO FEATURES:
 * -------------
 * - Schema.org BlogPosting structured data
 * - Proper heading hierarchy (single H1)
 * - Semantic HTML5 elements (article, header, section, footer)
 * - Author and date metadata
 * - Category/label links with rel="tag"
 * 
 * ACCESSIBILITY FEATURES:
 * -----------------------
 * - role="main" on main element
 * - Proper heading structure
 * - Semantic HTML elements
 * - Touch-friendly link targets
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
 * Creates the post title as H1 element
 * Requirements: 3.1 - exactly one H1 element containing the post title
 */
export function createPostTitle(): XmlElement {
  return createElement('h1', { class: 'post-title' }, [
    createElement('data:post.title', {})
  ]);
}

/**
 * Creates the post meta section with author, date, and labels
 * Requirements: 3.3 - proper heading hierarchy
 */
export function createPostMeta(): XmlElement {
  return createElement('div', { class: 'post-meta' }, [
    createElement('span', { class: 'post-author' }, [
      createElement('span', { class: 'meta-label' }, ['By ']),
      createElement('a', { 
        'expr:href': 'data:post.author.profileUrl',
        class: 'author-link',
        rel: 'author'
      }, [
        createElement('data:post.author.name', {})
      ])
    ]),
    createElement('span', { class: 'post-date' }, [
      createElement('time', { 
        'expr:datetime': 'data:post.timestampISO8601',
        class: 'published-date'
      }, [
        createElement('data:post.timestamp', {})
      ])
    ]),
    createLastUpdatedDate(),
    createPostLabels()
  ]);
}

/**
 * Creates the last updated date display
 * Requirements: 4.7 - display last updated date when different from publish date
 */
export function createLastUpdatedDate(): XmlElement {
  return createElement('b:if', { 
    cond: 'data:post.lastUpdatedISO8601 != data:post.timestampISO8601' 
  }, [
    createElement('span', { class: 'post-updated' }, [
      createElement('span', { class: 'meta-label' }, ['Updated: ']),
      createElement('time', { 
        'expr:datetime': 'data:post.lastUpdatedISO8601',
        class: 'updated-date'
      }, [
        createElement('data:post.lastUpdated', {})
      ])
    ])
  ]);
}

/**
 * Creates the post labels/categories display
 */
export function createPostLabels(): XmlElement {
  return createElement('b:if', { cond: 'data:post.labels' }, [
    createElement('span', { class: 'post-labels' }, [
      createElement('span', { class: 'meta-label' }, ['Categories: ']),
      createElement('b:loop', { values: 'data:post.labels', var: 'label' }, [
        createElement('a', { 
          'expr:href': 'data:label.url',
          class: 'label-link',
          rel: 'tag'
        }, [
          createElement('data:label.name', {})
        ]),
        createElement('b:if', { cond: 'data:label.isLast == "false"' }, [
          ', '
        ])
      ])
    ])
  ]);
}


/**
 * Creates the post body content area
 */
export function createPostBody(): XmlElement {
  return createElement('div', { class: 'post-body entry-content' }, [
    createElement('data:post.body', {})
  ]);
}

/**
 * Creates the article header with title and meta
 * Requirements: 3.2 - semantic HTML5 elements
 */
export function createArticleHeader(): XmlElement {
  return createElement('header', { class: 'article-header' }, [
    createPostTitle(),
    createPostMeta()
  ]);
}

/**
 * Creates a complete blog post article with semantic structure
 * Requirements: 3.1, 3.2, 3.3, 4.7
 */
export function createBlogPostArticle(): XmlElement {
  return createElement('article', { 
    class: 'blog-post hentry',
    'expr:id': '"post-" + data:post.id',
    itemscope: 'itemscope',
    itemtype: 'https://schema.org/BlogPosting'
  }, [
    createArticleHeader(),
    createElement('section', { class: 'post-content' }, [
      createPostBody()
    ]),
    createElement('footer', { class: 'post-footer' }, [
      createElement('div', { class: 'post-share' }, [
        createElement('span', { class: 'share-label' }, ['Share this post'])
      ])
    ])
  ]);
}

/**
 * Creates the "no posts" message for empty blog
 */
export function createNoPostsMessage(): XmlElement {
  return createElement('div', { class: 'no-posts-container' }, [
    createElement('div', { class: 'no-posts-icon', 'aria-hidden': 'true' }, ['📝']),
    createElement('h2', { class: 'no-posts-title' }, ['No Posts Yet']),
    createElement('p', { class: 'no-posts-message' }, [
      'We\'re working on creating valuable content for you. Check back soon for guides on studying in India from Bangladesh!'
    ]),
    createElement('div', { class: 'no-posts-cta' }, [
      createElement('a', { 
        href: '/p/contact.html', 
        class: 'btn btn-primary touch-target' 
      }, ['Contact Us']),
      createElement('a', { 
        href: '/', 
        class: 'btn btn-secondary touch-target' 
      }, ['Go Home'])
    ])
  ]);
}

/**
 * Creates the 404 error page content
 */
export function create404Page(): XmlElement {
  return createElement('div', { class: 'error-page error-404' }, [
    createElement('div', { class: 'error-icon', 'aria-hidden': 'true' }, ['🔍']),
    createElement('h1', { class: 'error-title' }, ['Page Not Found']),
    createElement('p', { class: 'error-message' }, [
      'Sorry, the page you\'re looking for doesn\'t exist or has been moved.'
    ]),
    createElement('div', { class: 'error-suggestions' }, [
      createElement('h2', { class: 'suggestions-title' }, ['You might want to:']),
      createElement('ul', { class: 'suggestions-list' }, [
        createElement('li', {}, [
          createElement('a', { href: '/', class: 'touch-target' }, ['Go to Homepage'])
        ]),
        createElement('li', {}, [
          createElement('a', { href: '/p/admission-guide.html', class: 'touch-target' }, ['Read Admission Guide'])
        ]),
        createElement('li', {}, [
          createElement('a', { href: '/p/scholarships.html', class: 'touch-target' }, ['Explore Scholarships'])
        ]),
        createElement('li', {}, [
          createElement('a', { href: '/p/contact.html', class: 'touch-target' }, ['Contact Us'])
        ])
      ])
    ])
  ]);
}

/**
 * Creates the main content section with b:section
 * Requirements: 3.2, 7.3
 * Includes proper handling for no posts and error pages
 * Homepage is handled separately by homepage template
 */
export function createMainContentSection(): XmlElement {
  return createElement('main', { 
    class: 'site-main',
    role: 'main',
    id: 'main-content'
  }, [
    createSection('main-content', 'main-content-section', [
      createWidget('Blog1', 'Blog', [
        createIncludable('main', [
          // Check for 404/error page
          createElement('b:if', { cond: 'data:blog.pageType == "error_page"' }, [
            create404Page(),
            createElement('b:else', {}, [
              // Skip main content on homepage (handled by homepage template)
              createElement('b:if', { cond: 'data:blog.pageType != "index"' }, [
                // Check if there are posts (for item/static pages)
                createElement('b:if', { cond: 'data:posts.notEmpty' }, [
                  createElement('b:loop', { values: 'data:posts', var: 'post' }, [
                    createBlogPostArticle()
                  ]),
                  createElement('b:else', {}, [
                    createNoPostsMessage()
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
 * Generates the main content section HTML string for testing
 */
export function generateMainContentHtml(): string {
  const main = createMainContentSection();
  return serializeMainElement(main);
}

/**
 * Generates a single blog post article HTML string for testing
 */
export function generateBlogPostHtml(): string {
  const article = createBlogPostArticle();
  return serializeMainElement(article);
}

/**
 * Simple serializer for main content elements (for testing purposes)
 */
function serializeMainElement(element: XmlElement, indent: number = 0): string {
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
      return serializeMainElement(child, indent + 1);
    })
    .join('\n');
  
  return `${indentStr}<${element.tag}${attrs}>\n${childrenStr}\n${indentStr}</${element.tag}>`;
}
