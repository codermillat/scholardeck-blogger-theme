/**
 * Head Section Template for ScholarDeck Blogger Theme
 * Provides optimized meta tags, SEO elements, and Google Fonts loading
 * Enhanced SEO: canonical URLs, HTTPS redirect, Open Graph, Twitter Cards
 * 
 * ScholarDeck - A modular, SEO-optimized Blogger theme
 * https://github.com/codermillat/scholardeck-blogger-theme
 * Demo: https://scholardeck.blogspot.com
 * 
 * Requirements: 3.4 (meta tags), 2.5 (font loading optimization)
 * Requirements: 12.1, 12.2, 12.3, 12.4, 12.5, 12.6 (extended SEO options)
 * 
 * ============================================
 * HEAD SECTION & SEO CUSTOMIZATION GUIDE
 * ============================================
 * 
 * This section contains all meta tags, SEO elements, and custom SEO widget area.
 * 
 * BUILT-IN SEO FEATURES:
 * ----------------------
 * - Dynamic title tags (post title | blog title)
 * - Meta description from post snippet or blog description
 * - Canonical URLs for all pages
 * - Robots meta tags (index/noindex based on page type)
 * - Open Graph tags for Facebook/LinkedIn sharing
 * - Twitter Card tags for Twitter sharing
 * - Article meta tags for blog posts
 * - Schema.org structured data
 * 
 * CUSTOM SEO WIDGET SECTION (id="custom-seo"):
 * --------------------------------------------
 * This theme provides a dedicated widget section for adding custom SEO tags.
 * Note: The section is in <body> because Blogger's b:section cannot be in <head>.
 * 
 * HOW TO ADD CUSTOM SEO TAGS:
 * 1. Go to Blogger Dashboard > Layout
 * 2. Find the "custom-seo" section (at the top of the body area)
 * 3. Click "Add a Gadget" and select "HTML/JavaScript"
 * 4. Add your custom meta tags (see examples in generateSeoDocumentationComments)
 * 5. Save and verify in page source
 * 
 * NOTE: For meta tags that MUST be in <head> (like some verification codes),
 * edit the theme XML directly in the <head> section.
 * 
 * COMMON CUSTOM SEO TAGS:
 * -----------------------
 * - Google Search Console verification
 * - Bing Webmaster verification
 * - Pinterest verification
 * - Yandex verification
 * - Custom meta keywords
 * - Author meta tag
 * - Geo tags for local SEO
 * - Custom Open Graph overrides
 * - Custom Twitter Card overrides
 * 
 * See generateSeoDocumentationComments() for detailed examples.
 * 
 * ============================================
 */

import { XmlElement, createElement } from '../xml/builder.js';

/**
 * Creates HTTPS redirect script
 * Ensures all traffic uses HTTPS version
 */
export function createHttpsRedirect(): XmlElement {
  return createElement('script', { type: 'text/javascript' }, [
    `
//<![CDATA[
if (window.location.protocol !== 'https:' && window.location.hostname !== 'localhost' && !window.location.hostname.endsWith('.localhost')) {
  window.location.replace('https:' + window.location.href.substring(window.location.protocol.length));
}
//]]>
`
  ]);
}

/**
 * Creates the title tag with Blogger variable substitution
 * Uses post title for posts, blog title for other pages
 */
export function createTitleTag(): XmlElement {
  return createElement('title', {}, [
    createElement('b:if', { cond: 'data:blog.pageType == "item"' }, [
      createElement('data:blog.pageName', {}),
      ' | ',
      createElement('data:blog.title', {}),
      createElement('b:else', {}, [
        createElement('b:if', { cond: 'data:blog.pageType == "index"' }, [
          createElement('data:blog.title', {}),
          createElement('b:else', {}, [
            createElement('data:blog.pageName', {}),
            ' | ',
            createElement('data:blog.title', {})
          ])
        ])
      ])
    ])
  ]);
}

/**
 * Creates the description meta tag with post excerpt fallback
 * Uses post snippet for posts, blog description for other pages
 */
export function createDescriptionMetaTag(): XmlElement {
  return createElement('b:if', { cond: 'data:blog.pageType == "item"' }, [
    createElement('meta', {
      name: 'description',
      'expr:content': 'data:post.snippet'
    }),
    createElement('b:else', {}, [
      createElement('meta', {
        name: 'description',
        'expr:content': 'data:blog.metaDescription'
      })
    ])
  ]);
}

/**
 * Creates the robots meta tag with appropriate directives
 * Allows indexing for main content, noindex for archive/search pages
 */
export function createRobotsMetaTag(): XmlElement {
  return createElement('b:if', { cond: 'data:blog.pageType == "archive"' }, [
    createElement('meta', {
      name: 'robots',
      content: 'noindex, follow'
    }),
    createElement('b:else', {}, [
      createElement('b:if', { cond: 'data:blog.searchQuery' }, [
        createElement('meta', {
          name: 'robots',
          content: 'noindex, follow'
        }),
        createElement('b:else', {}, [
          createElement('meta', {
            name: 'robots',
            content: 'index, follow, max-snippet:-1, max-image-preview:large'
          })
        ])
      ])
    ])
  ]);
}


/**
 * Creates the canonical URL tag
 * Points to the canonical URL for the current page
 * Ensures proper canonical for all page types
 */
export function createCanonicalTag(): XmlElement {
  return createElement('link', {
    rel: 'canonical',
    'expr:href': 'data:blog.canonicalUrl'
  });
}

/**
 * Creates alternate hreflang tag for language targeting
 */
export function createHreflangTag(): XmlElement {
  return createElement('link', {
    rel: 'alternate',
    hreflang: 'en',
    'expr:href': 'data:blog.canonicalUrl'
  });
}

/**
 * Creates Open Graph meta tags for social sharing
 * Improves appearance when shared on Facebook, LinkedIn, etc.
 */
export function createOpenGraphTags(): XmlElement[] {
  return [
    // OG Type
    createElement('b:if', { cond: 'data:blog.pageType == "item"' }, [
      createElement('meta', { property: 'og:type', content: 'article' }),
      createElement('b:else', {}, [
        createElement('meta', { property: 'og:type', content: 'website' })
      ])
    ]),
    // OG Title
    createElement('b:if', { cond: 'data:blog.pageType == "item"' }, [
      createElement('meta', { property: 'og:title', 'expr:content': 'data:blog.pageName' }),
      createElement('b:else', {}, [
        createElement('meta', { property: 'og:title', 'expr:content': 'data:blog.title' })
      ])
    ]),
    // OG Description
    createElement('b:if', { cond: 'data:blog.pageType == "item"' }, [
      createElement('meta', { property: 'og:description', 'expr:content': 'data:post.snippet' }),
      createElement('b:else', {}, [
        createElement('meta', { property: 'og:description', 'expr:content': 'data:blog.metaDescription' })
      ])
    ]),
    // OG URL
    createElement('meta', { property: 'og:url', 'expr:content': 'data:blog.canonicalUrl' }),
    // OG Site Name
    createElement('meta', { property: 'og:site_name', 'expr:content': 'data:blog.title' }),
    // OG Image
    createElement('b:if', { cond: 'data:blog.pageType == "item"' }, [
      createElement('b:if', { cond: 'data:post.featuredImage' }, [
        createElement('meta', { property: 'og:image', 'expr:content': 'data:post.featuredImage' }),
        createElement('b:else', {}, [
          createElement('meta', { property: 'og:image', 'expr:content': 'data:blog.postImageUrl' })
        ])
      ])
    ]),
    // OG Locale
    createElement('meta', { property: 'og:locale', content: 'en_US' }),
  ];
}

/**
 * Creates Twitter Card meta tags
 * Improves appearance when shared on Twitter/X
 */
export function createTwitterCardTags(): XmlElement[] {
  return [
    createElement('meta', { name: 'twitter:card', content: 'summary_large_image' }),
    // Twitter Title
    createElement('b:if', { cond: 'data:blog.pageType == "item"' }, [
      createElement('meta', { name: 'twitter:title', 'expr:content': 'data:blog.pageName' }),
      createElement('b:else', {}, [
        createElement('meta', { name: 'twitter:title', 'expr:content': 'data:blog.title' })
      ])
    ]),
    // Twitter Description
    createElement('b:if', { cond: 'data:blog.pageType == "item"' }, [
      createElement('meta', { name: 'twitter:description', 'expr:content': 'data:post.snippet' }),
      createElement('b:else', {}, [
        createElement('meta', { name: 'twitter:description', 'expr:content': 'data:blog.metaDescription' })
      ])
    ]),
    // Twitter Image
    createElement('b:if', { cond: 'data:blog.pageType == "item"' }, [
      createElement('b:if', { cond: 'data:post.featuredImage' }, [
        createElement('meta', { name: 'twitter:image', 'expr:content': 'data:post.featuredImage' })
      ])
    ]),
  ];
}

/**
 * Generates SEO documentation comments for the theme
 * These comments provide guidance for users on how to add custom SEO elements
 * Requirements: 12.3, 12.4, 12.5, 12.6
 */
export function generateSeoDocumentationComments(): string {
  return `
============================================
SCHOLARDECK BLOGGER THEME
============================================
A modular, SEO-optimized, production-ready Blogger theme.

GitHub: https://github.com/codermillat/scholardeck-blogger-theme
Demo: https://scholardeck.blogspot.com
License: MIT

============================================
CUSTOM SEO TAGS SECTION
============================================
Add your custom meta tags, verification codes, and SEO elements here.

IMPORTANT: The "custom-seo" widget section is in the body (not head) because
Blogger's b:section elements cannot be placed inside <head>. For meta tags
that MUST be in <head>, edit the theme XML directly in the <head> section above.

For verification codes and other meta tags that work in body, use Blogger's
Layout interface to add an HTML widget to the "custom-seo" section.

SEARCH ENGINE VERIFICATION CODES:
================================

Google Search Console Verification:
<meta name="google-site-verification" content="YOUR_GOOGLE_VERIFICATION_CODE_HERE"/>

Bing Webmaster Verification:
<meta name="msvalidate.01" content="YOUR_BING_VERIFICATION_CODE_HERE"/>

Pinterest Verification:
<meta name="p:domain_verify" content="YOUR_PINTEREST_VERIFICATION_CODE_HERE"/>

Yandex Webmaster Verification:
<meta name="yandex-verification" content="YOUR_YANDEX_VERIFICATION_CODE_HERE"/>

CUSTOM META TAGS:
=================

Custom Meta Keywords (for older search engines):
<meta name="keywords" content="keyword1, keyword2, keyword3"/>

Author Meta Tag:
<meta name="author" content="Your Name"/>

Geo Tags (for local SEO):
<meta name="geo.region" content="US-CA"/>
<meta name="geo.placename" content="San Francisco"/>
<meta name="geo.position" content="37.7749;-122.4194"/>
<meta name="ICBM" content="37.7749, -122.4194"/>

OPEN GRAPH CUSTOMIZATION:
=========================

Custom Open Graph Image (override default):
<meta property="og:image" content="https://yourdomain.com/custom-image.jpg"/>
<meta property="og:image:width" content="1200"/>
<meta property="og:image:height" content="630"/>

Custom Open Graph Title:
<meta property="og:title" content="Your Custom Title"/>

Custom Open Graph Description:
<meta property="og:description" content="Your custom description for social sharing"/>

TWITTER CARD CUSTOMIZATION:
===========================

Twitter Site Handle:
<meta name="twitter:site" content="@YourTwitterHandle"/>

Twitter Creator Handle:
<meta name="twitter:creator" content="@AuthorTwitterHandle"/>

Custom Twitter Image:
<meta name="twitter:image" content="https://yourdomain.com/twitter-image.jpg"/>

CANONICAL URL OVERRIDE:
=======================

Custom Canonical URL (use with caution):
<link rel="canonical" href="https://yourdomain.com/preferred-url"/>

ADDITIONAL SEO ELEMENTS:
========================

Favicon:
<link rel="icon" type="image/png" href="https://yourdomain.com/favicon.png"/>

Apple Touch Icon:
<link rel="apple-touch-icon" href="https://yourdomain.com/apple-touch-icon.png"/>

RSS Feed Link:
<link rel="alternate" type="application/rss+xml" title="RSS Feed" href="https://yourdomain.com/feeds/posts/default"/>

============================================
`;
}

/**
 * Creates the custom SEO widget section for user-defined meta tags
 * This section allows users to add custom SEO tags via Blogger's Layout interface
 * Requirements: 12.1, 12.2
 */
export function createCustomSeoSection(): XmlElement {
  return createElement('b:section', {
    id: 'custom-seo',
    class: 'custom-seo-section',
    showaddelement: 'yes'
  }, [
    createElement('b:widget', {
      id: 'HTML6',
      type: 'HTML',
      version: '2'
    }, [
      createElement('b:includable', { id: 'main' }, [
        createElement('b:if', { cond: 'data:content' }, [
          createElement('data:content', {})
        ])
      ])
    ])
  ]);
}

/**
 * Creates additional SEO meta tags
 * Author, publisher, and other important tags
 */
export function createAdditionalSeoTags(): XmlElement[] {
  return [
    // Author meta tag for posts
    createElement('b:if', { cond: 'data:blog.pageType == "item"' }, [
      createElement('meta', { name: 'author', 'expr:content': 'data:post.author.name' })
    ]),
    // Publisher
    createElement('meta', { name: 'publisher', 'expr:content': 'data:blog.title' }),
    // Theme color for mobile browsers
    createElement('meta', { name: 'theme-color', content: '#1a365d' }),
    // Mobile web app capable
    createElement('meta', { name: 'mobile-web-app-capable', content: 'yes' }),
    createElement('meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }),
    createElement('meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'default' }),
    // Format detection
    createElement('meta', { name: 'format-detection', content: 'telephone=no' }),
    // X-UA-Compatible for IE
    createElement('meta', { 'http-equiv': 'X-UA-Compatible', content: 'IE=edge' }),
    // Content language
    createElement('meta', { 'http-equiv': 'content-language', content: 'en' }),
  ];
}

/**
 * Creates article-specific meta tags for blog posts
 * Helps search engines understand article metadata
 */
export function createArticleMetaTags(): XmlElement {
  return createElement('b:if', { cond: 'data:blog.pageType == "item"' }, [
    createElement('meta', { property: 'article:published_time', 'expr:content': 'data:post.timestampISO8601' }),
    createElement('meta', { property: 'article:modified_time', 'expr:content': 'data:post.lastUpdatedISO8601' }),
    createElement('meta', { property: 'article:author', 'expr:content': 'data:post.author.name' }),
    createElement('meta', { property: 'article:section', content: 'Education' }),
    // Article tags from labels
    createElement('b:if', { cond: 'data:post.labels' }, [
      createElement('b:loop', { values: 'data:post.labels', var: 'label' }, [
        createElement('meta', { property: 'article:tag', 'expr:content': 'data:label.name' })
      ])
    ])
  ]);
}

/**
 * Creates link tags for alternate page versions
 * Helps with mobile/desktop canonical issues
 */
export function createAlternateTags(): XmlElement[] {
  return [
    // Self-referencing canonical is already handled
    // Alternate for mobile (Blogger handles ?m=1 automatically)
    createElement('b:if', { cond: 'data:blog.isMobileRequest' }, [
      createElement('link', {
        rel: 'alternate',
        media: 'only screen and (max-width: 640px)',
        'expr:href': 'data:blog.canonicalUrl'
      })
    ])
  ];
}

/**
 * Creates preconnect hints for Google Fonts
 * Improves font loading performance
 */
export function createGoogleFontsPreconnect(): XmlElement[] {
  return [
    createElement('link', {
      rel: 'preconnect',
      href: 'https://fonts.googleapis.com'
    }),
    createElement('link', {
      rel: 'preconnect',
      href: 'https://fonts.gstatic.com',
      crossorigin: 'anonymous'
    })
  ];
}

/**
 * Creates the Google Fonts stylesheet link with font-display: swap
 * Uses Inter for body and Poppins for headings
 */
export function createGoogleFontsLink(): XmlElement {
  return createElement('link', {
    rel: 'stylesheet',
    href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600;700&display=swap'
  });
}

/**
 * Creates viewport meta tag for responsive design
 */
export function createViewportMetaTag(): XmlElement {
  return createElement('meta', {
    name: 'viewport',
    content: 'width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=5.0'
  });
}

/**
 * Creates charset meta tag
 */
export function createCharsetMetaTag(): XmlElement {
  return createElement('meta', {
    charset: 'UTF-8'
  });
}

/**
 * Creates the complete head section with all meta tags and optimizations
 * Enhanced with Open Graph, Twitter Cards, comprehensive SEO
 * Note: Custom SEO widget section is placed in body (b:section cannot be in head)
 * Requirements: 3.4, 2.5, 12.3, 12.4, 12.5, 12.6
 */
export function createHeadSection(): XmlElement {
  const preconnects = createGoogleFontsPreconnect();
  const ogTags = createOpenGraphTags();
  const twitterTags = createTwitterCardTags();
  const additionalSeoTags = createAdditionalSeoTags();
  const alternateTags = createAlternateTags();
  
  return createElement('head', {}, [
    // HTTPS redirect (must be first)
    createHttpsRedirect(),
    // Basic meta tags
    createCharsetMetaTag(),
    createViewportMetaTag(),
    ...additionalSeoTags,
    // Title and description
    createTitleTag(),
    createDescriptionMetaTag(),
    // SEO directives
    createRobotsMetaTag(),
    createCanonicalTag(),
    createHreflangTag(),
    ...alternateTags,
    // Open Graph tags
    ...ogTags,
    // Twitter Card tags
    ...twitterTags,
    // Article meta tags
    createArticleMetaTags(),
    // Font loading
    ...preconnects,
    createGoogleFontsLink()
    // Note: Custom SEO widget section (id="custom-seo") is in body
    // because b:section elements cannot be placed inside <head>
  ]);
}

/**
 * Extracts meta tags from a head element for testing
 */
export function extractMetaTags(headElement: XmlElement): XmlElement[] {
  const metaTags: XmlElement[] = [];
  
  function traverse(element: XmlElement) {
    if (element.tag === 'meta') {
      metaTags.push(element);
    }
    if (element.children) {
      for (const child of element.children) {
        if (typeof child !== 'string') {
          traverse(child);
        }
      }
    }
  }
  
  traverse(headElement);
  return metaTags;
}

/**
 * Checks if a head element contains a title tag
 */
export function hasTitle(headElement: XmlElement): boolean {
  function traverse(element: XmlElement): boolean {
    if (element.tag === 'title') {
      return true;
    }
    if (element.children) {
      for (const child of element.children) {
        if (typeof child !== 'string' && traverse(child)) {
          return true;
        }
      }
    }
    return false;
  }
  
  return traverse(headElement);
}

/**
 * Checks if a head element contains a canonical link
 */
export function hasCanonical(headElement: XmlElement): boolean {
  function traverse(element: XmlElement): boolean {
    if (element.tag === 'link' && element.attributes?.rel === 'canonical') {
      return true;
    }
    if (element.children) {
      for (const child of element.children) {
        if (typeof child !== 'string' && traverse(child)) {
          return true;
        }
      }
    }
    return false;
  }
  
  return traverse(headElement);
}

/**
 * Checks if a head element contains Google Fonts with display=swap
 */
export function hasGoogleFontsWithSwap(headElement: XmlElement): boolean {
  function traverse(element: XmlElement): boolean {
    if (element.tag === 'link' && 
        element.attributes?.rel === 'stylesheet' &&
        typeof element.attributes?.href === 'string' &&
        element.attributes.href.includes('fonts.googleapis.com') &&
        element.attributes.href.includes('display=swap')) {
      return true;
    }
    if (element.children) {
      for (const child of element.children) {
        if (typeof child !== 'string' && traverse(child)) {
          return true;
        }
      }
    }
    return false;
  }
  
  return traverse(headElement);
}

/**
 * Checks if a head element contains preconnect hints for Google Fonts
 */
export function hasGoogleFontsPreconnect(headElement: XmlElement): boolean {
  let hasGoogleapis = false;
  let hasGstatic = false;
  
  function traverse(element: XmlElement) {
    if (element.tag === 'link' && element.attributes?.rel === 'preconnect') {
      const href = element.attributes?.href;
      if (href === 'https://fonts.googleapis.com') {
        hasGoogleapis = true;
      }
      if (href === 'https://fonts.gstatic.com') {
        hasGstatic = true;
      }
    }
    if (element.children) {
      for (const child of element.children) {
        if (typeof child !== 'string') {
          traverse(child);
        }
      }
    }
  }
  
  traverse(headElement);
  return hasGoogleapis && hasGstatic;
}

/**
 * Checks if meta tags contain a specific name attribute
 */
export function hasMetaTag(headElement: XmlElement, name: string): boolean {
  const metaTags = extractMetaTags(headElement);
  return metaTags.some(tag => tag.attributes?.name === name);
}

/**
 * Checks if meta tags contain robots directive
 * Handles conditional Blogger tags
 */
export function hasRobotsMetaTag(headElement: XmlElement): boolean {
  function traverse(element: XmlElement): boolean {
    // Direct meta tag with robots
    if (element.tag === 'meta' && element.attributes?.name === 'robots') {
      return true;
    }
    // Check inside b:if conditionals
    if (element.children) {
      for (const child of element.children) {
        if (typeof child !== 'string' && traverse(child)) {
          return true;
        }
      }
    }
    return false;
  }
  
  return traverse(headElement);
}

/**
 * Checks if meta tags contain description
 * Handles conditional Blogger tags
 */
export function hasDescriptionMetaTag(headElement: XmlElement): boolean {
  function traverse(element: XmlElement): boolean {
    // Direct meta tag with description
    if (element.tag === 'meta' && element.attributes?.name === 'description') {
      return true;
    }
    // Check inside b:if conditionals
    if (element.children) {
      for (const child of element.children) {
        if (typeof child !== 'string' && traverse(child)) {
          return true;
        }
      }
    }
    return false;
  }
  
  return traverse(headElement);
}
