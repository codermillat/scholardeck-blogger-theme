/**
 * Homepage Template for Blogger Education Theme
 * Provides homepage-specific sections: hero, featured guides, trust indicators, latest posts
 * 
 * Requirements: 4.1 (hero section), 4.2 (featured guides, latest posts), 4.6 (trust indicators)
 * Requirements: 1.1, 1.2, 1.3, 1.4, 1.5 (modular homepage with collapsible sections)
 * 
 * ============================================
 * HOMEPAGE CUSTOMIZATION GUIDE
 * ============================================
 * 
 * This theme provides a MODULAR homepage where you can build any layout by adding
 * or removing widgets. Each section is independent and collapses when empty.
 * 
 * AVAILABLE HOMEPAGE SECTIONS:
 * ----------------------------
 * 1. HERO SECTION (id="hero")
 *    - Purpose: Welcome banner, main call-to-action area
 *    - Widget type: HTML widget for custom content
 *    - Collapses when empty
 * 
 * 2. FEATURED SECTION (id="featured")
 *    - Purpose: Highlight featured content, guides, or services
 *    - Widget type: HTML widget for custom content
 *    - Collapses when empty
 * 
 * 3. STATS SECTION (id="stats")
 *    - Purpose: Trust indicators, statistics, achievements
 *    - Widget type: HTML widget for custom content
 *    - Collapses when empty
 * 
 * 4. LATEST POSTS SECTION (id="latest-posts")
 *    - Purpose: Display recent blog posts
 *    - Widget type: Blog widget (always shows posts)
 *    - Core section - always visible
 * 
 * HOW TO CUSTOMIZE:
 * -----------------
 * 1. Go to Blogger Dashboard > Layout
 * 2. Find the section you want to customize (hero, featured, stats)
 * 3. Click "Add a Gadget" to add an HTML widget
 * 4. Enter your custom HTML content
 * 5. Save and preview your changes
 * 
 * CREATING DIFFERENT LAYOUTS:
 * ---------------------------
 * - MAGAZINE STYLE: Add widgets to all sections (hero, featured, stats, posts)
 * - CLASSIC BLOG: Remove all widgets except latest-posts section
 * - MINIMAL: Keep only hero and latest-posts sections
 * - BUSINESS: Use hero for CTA, featured for services, stats for trust indicators
 * 
 * SECTION COLLAPSING:
 * -------------------
 * Empty sections automatically collapse and don't take up space.
 * This is handled via CSS :empty selector - no broken layouts!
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
 * Creates the hero section as an independent widget section
 * Requirements: 1.1, 1.2, 1.3 - Modular homepage with collapsible sections
 * 
 * This section:
 * - Uses showaddelement="yes" to allow adding widgets via Layout
 * - Collapses when empty via CSS :empty selector
 * - Allows users to add any widget type for full customization
 */
export function createHeroSection(): XmlElement {
  // Create independent b:section with showaddelement="yes"
  // The section collapses when empty via CSS :empty selector
  return createSection('hero', 'hero-section', [
    createWidget('HTML2', 'HTML', [
      createIncludable('main', [
        // Only render if widget has content
        createElement('b:if', { cond: 'data:content != ""' }, [
          createElement('div', { class: 'hero-wrapper', 'aria-label': 'Welcome' }, [
            createElement('div', { class: 'container' }, [
              createElement('div', { class: 'hero-content' }, [
                createElement('data:content', {})
              ])
            ])
          ])
        ])
      ])
    ])
  ], true); // showaddelement="yes"
}

/**
 * Creates a single featured guide card
 */
export function createFeaturedGuideCard(
  title: string,
  description: string,
  icon: string,
  href: string
): XmlElement {
  return createElement('a', {
    href,
    class: 'featured-guide-card touch-target'
  }, [
    createElement('div', { class: 'guide-card-icon', 'aria-hidden': 'true' }, [icon]),
    createElement('h3', { class: 'guide-card-title' }, [title]),
    createElement('p', { class: 'guide-card-description' }, [description])
  ]);
}

/**
 * Creates the featured content section as an independent widget section
 * Requirements: 1.1, 1.2, 1.3 - Modular homepage with collapsible sections
 * 
 * This section:
 * - Uses showaddelement="yes" to allow adding widgets via Layout
 * - Collapses when empty via CSS :empty selector
 * - Allows users to add any widget type for full customization
 */
export function createFeaturedGuidesSection(): XmlElement {
  // Create independent b:section with showaddelement="yes"
  // The section collapses when empty via CSS :empty selector
  return createSection('featured', 'featured-section', [
    createWidget('HTML3', 'HTML', [
      createIncludable('main', [
        // Only render if widget has content
        createElement('b:if', { cond: 'data:content != ""' }, [
          createElement('section', { class: 'featured-guides-section', 'aria-label': 'Featured Content' }, [
            createElement('div', { class: 'container' }, [
              createElement('data:content', {})
            ])
          ])
        ])
      ])
    ])
  ], true); // showaddelement="yes"
}

/**
 * Creates a single trust indicator item
 */
export function createTrustIndicator(
  value: string,
  label: string,
  icon: string
): XmlElement {
  return createElement('div', { class: 'trust-indicator' }, [
    createElement('div', { class: 'trust-indicator-icon', 'aria-hidden': 'true' }, [icon]),
    createElement('div', { class: 'trust-indicator-value' }, [value]),
    createElement('div', { class: 'trust-indicator-label' }, [label])
  ]);
}

/**
 * Creates the stats/trust indicators section as an independent widget section
 * Requirements: 1.1, 1.2, 1.3 - Modular homepage with collapsible sections
 * 
 * This section:
 * - Uses showaddelement="yes" to allow adding widgets via Layout
 * - Collapses when empty via CSS :empty selector
 * - Allows users to add any widget type for full customization
 */
export function createTrustIndicatorsSection(): XmlElement {
  // Create independent b:section with showaddelement="yes"
  // The section collapses when empty via CSS :empty selector
  return createSection('stats', 'stats-section', [
    createWidget('HTML4', 'HTML', [
      createIncludable('main', [
        // Only render if widget has content
        createElement('b:if', { cond: 'data:content != ""' }, [
          createElement('section', { class: 'trust-indicators-section', 'aria-label': 'Statistics' }, [
            createElement('div', { class: 'container' }, [
              createElement('data:content', {})
            ])
          ])
        ])
      ])
    ])
  ], true); // showaddelement="yes"
}


/**
 * Creates a single latest post card
 */
export function createLatestPostCard(): XmlElement {
  return createElement('article', { class: 'latest-post-card' }, [
    createElement('a', {
      'expr:href': 'data:post.url',
      class: 'post-card-link touch-target'
    }, [
      createElement('b:if', { cond: 'data:post.featuredImage' }, [
        createElement('div', { class: 'post-card-thumbnail' }, [
          createElement('img', {
            'expr:src': 'data:post.featuredImage',
            'expr:alt': 'data:post.title',
            class: 'post-card-image',
            loading: 'lazy'
          })
        ])
      ]),
      createElement('div', { class: 'post-card-content' }, [
        createElement('h3', { class: 'post-card-title' }, [
          createElement('data:post.title', {})
        ]),
        createElement('p', { class: 'post-card-excerpt' }, [
          createElement('data:post.snippet', {})
        ]),
        createElement('time', {
          'expr:datetime': 'data:post.timestampISO8601',
          class: 'post-card-date'
        }, [
          createElement('data:post.timestamp', {})
        ])
      ])
    ])
  ]);
}


/**
 * Creates the "no articles" message for empty latest posts
 */
export function createNoArticlesMessage(): XmlElement {
  return createElement('div', { class: 'no-articles-container' }, [
    createElement('div', { class: 'no-articles-icon', 'aria-hidden': 'true' }, ['📚']),
    createElement('h3', { class: 'no-articles-title' }, ['Coming Soon!']),
    createElement('p', { class: 'no-articles-message' }, [
      'We\'re preparing comprehensive guides to help you study in India. Subscribe to get notified when new articles are published.'
    ])
  ]);
}

/**
 * Creates the latest posts section as an independent widget section
 * Requirements: 1.1, 1.2, 1.3, 4.2 - Modular homepage with latest posts
 * 
 * This section:
 * - Uses showaddelement="yes" to allow adding widgets via Layout
 * - Always shows recent posts (core blog functionality)
 * - Contains the Blog widget for displaying posts
 * 
 * Note: In Blogger, widgets must be direct children of b:section elements.
 * The section header and container are rendered inside the widget's includable.
 */
export function createLatestPostsSection(): XmlElement {
  // Create independent b:section with showaddelement="yes"
  // Widget must be direct child of b:section (Blogger requirement)
  return createSection('latest-posts', 'latest-posts-section', [
    createWidget('Blog2', 'Blog', [
      createIncludable('main', [
        // Container and header are inside the widget includable
        createElement('div', { class: 'container' }, [
          createElement('div', { class: 'section-header' }, [
            createElement('h2', { class: 'section-title' }, ['Latest Articles']),
            createElement('p', { class: 'section-subtitle' }, [
              'Stay updated with the latest information'
            ])
          ]),
          createElement('b:if', { cond: 'data:posts.notEmpty' }, [
            createElement('div', { class: 'latest-posts-grid' }, [
              createElement('b:loop', { values: 'data:posts', var: 'post' }, [
                createLatestPostCard()
              ])
            ]),
            createElement('b:else', {}, [
              createNoArticlesMessage()
            ])
          ])
        ])
      ])
    ])
  ], true); // showaddelement="yes"
}

/**
 * Creates the search results header with query display
 */
export function createSearchResultsHeader(): XmlElement {
  return createElement('div', { class: 'search-results-header' }, [
    createElement('div', { class: 'container' }, [
      createElement('div', { class: 'search-header-content' }, [
        createElement('div', { class: 'search-icon-large', 'aria-hidden': 'true' }, ['🔍']),
        createElement('h1', { class: 'search-results-title' }, [
          'Search Results for: ',
          createElement('span', { class: 'search-query' }, [
            createElement('data:blog.searchQuery', {})
          ])
        ]),
        createElement('p', { class: 'search-results-subtitle' }, [
          'Showing articles matching your search'
        ])
      ])
    ])
  ]);
}

/**
 * Creates the no search results message
 */
export function createNoSearchResultsMessage(): XmlElement {
  return createElement('div', { class: 'no-search-results' }, [
    createElement('div', { class: 'no-results-icon', 'aria-hidden': 'true' }, ['😕']),
    createElement('h2', { class: 'no-results-title' }, ['No Results Found']),
    createElement('p', { class: 'no-results-message' }, [
      'We couldn\'t find any articles matching your search. Try different keywords or browse our categories.'
    ]),
    createElement('div', { class: 'no-results-suggestions' }, [
      createElement('h3', { class: 'suggestions-title' }, ['Popular Topics:']),
      createElement('div', { class: 'suggestion-tags' }, [
        createElement('a', { href: '/search/label/Admission', class: 'suggestion-tag' }, ['Admission']),
        createElement('a', { href: '/search/label/Scholarships', class: 'suggestion-tag' }, ['Scholarships']),
        createElement('a', { href: '/search/label/Visa', class: 'suggestion-tag' }, ['Visa']),
        createElement('a', { href: '/search/label/Cost', class: 'suggestion-tag' }, ['Cost of Study'])
      ])
    ])
  ]);
}

/**
 * Creates a search result card
 */
export function createSearchResultCard(): XmlElement {
  return createElement('article', { class: 'search-result-card' }, [
    createElement('a', {
      'expr:href': 'data:post.url',
      class: 'search-result-link touch-target'
    }, [
      createElement('b:if', { cond: 'data:post.featuredImage' }, [
        createElement('div', { class: 'search-result-thumbnail' }, [
          createElement('img', {
            'expr:src': 'data:post.featuredImage',
            'expr:alt': 'data:post.title',
            class: 'search-result-image',
            loading: 'lazy'
          })
        ])
      ]),
      createElement('div', { class: 'search-result-content' }, [
        createElement('h2', { class: 'search-result-title' }, [
          createElement('data:post.title', {})
        ]),
        createElement('p', { class: 'search-result-excerpt' }, [
          createElement('data:post.snippet', {})
        ]),
        createElement('div', { class: 'search-result-meta' }, [
          createElement('time', {
            'expr:datetime': 'data:post.timestampISO8601',
            class: 'search-result-date'
          }, [
            createElement('data:post.timestamp', {})
          ]),
          createElement('b:if', { cond: 'data:post.labels' }, [
            createElement('div', { class: 'search-result-labels' }, [
              createElement('b:loop', { values: 'data:post.labels', var: 'label' }, [
                createElement('span', { class: 'result-label' }, [
                  createElement('data:label.name', {})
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
 * Creates the search results grid
 */
export function createSearchResultsGrid(): XmlElement {
  return createElement('section', { class: 'search-results-section' }, [
    createElement('div', { class: 'container' }, [
      createSection('search-results', 'search-results-wrapper', [
        createWidget('Blog3', 'Blog', [
          createIncludable('main', [
            createElement('b:if', { cond: 'data:posts.notEmpty' }, [
              createElement('div', { class: 'search-results-grid' }, [
                createElement('b:loop', { values: 'data:posts', var: 'post' }, [
                  createSearchResultCard()
                ])
              ]),
              createElement('b:else', {}, [
                createNoSearchResultsMessage()
              ])
            ])
          ])
        ])
      ])
    ])
  ]);
}

/**
 * Creates the complete search page template
 */
export function createSearchPageTemplate(): XmlElement {
  return createElement('b:if', { cond: 'data:blog.searchQuery' }, [
    createElement('div', { class: 'search-page' }, [
      createSearchResultsHeader(),
      createSearchResultsGrid()
    ])
  ]);
}

/**
 * Creates the complete homepage template
 * Requirements: 4.1, 4.2, 4.6
 * Only shows on index page when NOT a search query
 */
export function createHomepageTemplate(): XmlElement {
  return createElement('b:if', { cond: 'data:blog.pageType == "index"' }, [
    // Check if this is NOT a search page
    createElement('b:if', { cond: '!data:blog.searchQuery' }, [
      createElement('div', { class: 'homepage' }, [
        createHeroSection(),
        createFeaturedGuidesSection(),
        createTrustIndicatorsSection(),
        createLatestPostsSection()
      ]),
      createElement('b:else', {}, [
        // This is a search page - show search template
        createElement('div', { class: 'search-page' }, [
          createSearchResultsHeader(),
          createSearchResultsGrid()
        ])
      ])
    ])
  ]);
}

/**
 * Generates CSS styles for homepage sections
 * Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 4.1, 4.2, 4.6, 5.1, 5.2, 5.3
 * Enhanced for modular homepage with collapsible sections
 */
export function generateHomepageStyles(): string {
  return `
/* Homepage Styles */
/* Requirements: 1.1, 1.2, 1.3, 1.4, 1.5 - Modular homepage with collapsible sections */

/* ============================================
   SECTION COLLAPSING - Empty sections hide gracefully
   Requirements: 1.2 - Sections collapse when empty
   ============================================ */

/* Widget sections collapse when empty via :empty selector */
.hero-section:empty,
.featured-section:empty,
.stats-section:empty,
.latest-posts-section:empty {
  display: none;
}

/* Also hide sections that only contain empty widgets (no visible content) */
.hero-section:has(> :only-child:empty),
.featured-section:has(> :only-child:empty),
.stats-section:has(> :only-child:empty) {
  display: none;
}

/* Homepage wrapper - prevent overflow */
.homepage {
  overflow-x: hidden;
  width: 100%;
}

/* ============================================
   HERO SECTION
   Requirements: 1.1 - Hero area widget section
   ============================================ */

/* Hero section wrapper (b:section) */
.hero-section {
  width: 100%;
}

/* Hero content wrapper inside widget */
.hero-wrapper {
  background: linear-gradient(135deg, var(--color-primary) 0%, #2d4a7c 100%);
  color: #ffffff;
  padding: var(--space-xl) var(--space-md);
  text-align: center;
  overflow: hidden;
  width: 100%;
}

.hero-content {
  max-width: 100%;
  margin: 0 auto;
  padding: 0 var(--space-sm);
}

.hero-title {
  font-size: var(--font-size-xl);
  font-weight: 700;
  line-height: var(--line-height-tight);
  margin-bottom: var(--space-md);
  color: #ffffff;
  word-break: break-word;
}

.hero-highlight {
  color: var(--color-secondary);
  background: linear-gradient(120deg, #48bb78 0%, #38a169 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Tablet and up - larger hero */
@media (min-width: 768px) {
  .hero-section {
    padding: var(--space-3xl) 0;
  }
  
  .hero-content {
    max-width: 800px;
    padding: 0;
  }
  
  .hero-title {
    font-size: var(--font-size-3xl);
    margin-bottom: var(--space-lg);
  }
}

.hero-subtitle {
  font-size: var(--font-size-sm);
  line-height: var(--line-height-relaxed);
  margin-bottom: var(--space-lg);
  color: rgba(255, 255, 255, 0.9);
  padding: 0 var(--space-sm);
}

.hero-cta-group {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  align-items: center;
  width: 100%;
  padding: 0 var(--space-sm);
}

.hero-cta {
  min-width: 160px;
  width: 100%;
  max-width: 250px;
}

.btn-lg {
  padding: var(--space-sm) var(--space-lg);
  font-size: var(--font-size-base);
}

/* Tablet and up */
@media (min-width: 768px) {
  .hero-wrapper {
    padding: var(--space-3xl) 0 calc(var(--space-3xl) * 1.5);
  }
  
  .hero-title {
    font-size: var(--font-size-4xl);
  }
  
  .hero-subtitle {
    font-size: var(--font-size-lg);
    padding: 0;
  }
  
  .hero-cta-group {
    flex-direction: row;
    justify-content: center;
    gap: var(--space-md);
    padding: 0;
  }
  
  .hero-cta {
    width: auto;
    min-width: 200px;
  }
  
  .btn-lg {
    padding: var(--space-md) var(--space-xl);
    font-size: var(--font-size-lg);
  }
}

/* ============================================
   FEATURED SECTION
   Requirements: 1.1 - Featured content widget section
   ============================================ */

/* Featured section wrapper (b:section) */
.featured-section {
  width: 100%;
}

/* Featured guides content inside widget */
.featured-guides-section {
  padding: var(--space-xl) var(--space-md);
  background-color: var(--color-backgroundAlt);
  overflow: hidden;
}

.section-title {
  font-size: var(--font-size-xl);
  font-weight: 700;
  text-align: center;
  margin-bottom: var(--space-xs);
  color: var(--color-text);
}

.section-subtitle {
  font-size: var(--font-size-sm);
  text-align: center;
  color: var(--color-textMuted);
  margin-bottom: var(--space-lg);
  max-width: 100%;
  padding: 0 var(--space-sm);
}

@media (min-width: 768px) {
  .featured-guides-section {
    padding: var(--space-3xl) 0;
  }
  
  .section-title {
    font-size: var(--font-size-2xl);
    margin-bottom: var(--space-sm);
  }
  
  .section-subtitle {
    font-size: var(--font-size-base);
    margin-bottom: var(--space-xl);
    max-width: 600px;
    margin-left: auto;
    margin-right: auto;
    padding: 0;
  }
}

.featured-guides-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-lg);
}

.featured-guide-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: var(--space-xl);
  background-color: var(--color-background);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  transition: transform var(--transition-normal), box-shadow var(--transition-normal);
  text-decoration: none;
  color: var(--color-text);
  min-height: 44px;
}

.featured-guide-card:hover,
.featured-guide-card:focus {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.guide-card-icon {
  font-size: 2.5rem;
  margin-bottom: var(--space-md);
}

.guide-card-title {
  font-size: var(--font-size-xl);
  font-weight: 600;
  margin-bottom: var(--space-sm);
  color: var(--color-primary);
}

.guide-card-description {
  font-size: var(--font-size-sm);
  color: var(--color-textMuted);
  line-height: var(--line-height-relaxed);
  margin: 0;
}

/* Tablet: 2 columns */
@media (min-width: 768px) {
  .featured-guides-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Desktop: 4 columns */
@media (min-width: 1024px) {
  .featured-guides-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
`.trim();
}


/**
 * Generates additional CSS styles for trust indicators and latest posts
 */
export function generateHomepageStylesPart2(): string {
  return `
/* ============================================
   STATS/TRUST INDICATORS SECTION
   Requirements: 1.1 - Stats/trust indicators widget section
   ============================================ */

/* Stats section wrapper (b:section) */
.stats-section {
  width: 100%;
}

/* Trust indicators content inside widget */
.trust-indicators-section {
  padding: var(--space-xl) 0;
  background-color: var(--color-background);
  border-top: 1px solid var(--color-backgroundAlt);
  border-bottom: 1px solid var(--color-backgroundAlt);
}

.trust-indicators-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-md);
  text-align: center;
}

.trust-indicator {
  padding: var(--space-md);
}

.trust-indicator-icon {
  font-size: 2rem;
  margin-bottom: var(--space-sm);
}

.trust-indicator-value {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  color: var(--color-primary);
}

.trust-indicator-label {
  font-size: var(--font-size-sm);
  color: var(--color-textMuted);
}

/* Desktop: 4 columns */
@media (min-width: 768px) {
  .trust-indicators-section {
    padding: var(--space-2xl) 0;
  }

  .trust-indicators-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: var(--space-lg);
  }
}

/* ============================================
   LATEST POSTS SECTION
   Requirements: 1.1 - Latest posts widget section
   ============================================ */

/* Latest posts section is a b:section with class latest-posts-section */
.latest-posts-section {
  padding: var(--space-xl) 0;
  background-color: var(--color-backgroundAlt);
}

@media (min-width: 768px) {
  .latest-posts-section {
    padding: var(--space-3xl) 0;
  }
}

.latest-posts-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-xl);
}

.latest-post-card {
  background-color: var(--color-background);
  border: 1px solid var(--color-backgroundAlt);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: box-shadow var(--transition-normal), transform var(--transition-normal);
  box-shadow: var(--shadow-sm);
}

.latest-post-card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-4px);
}

.post-card-link {
  display: flex;
  flex-direction: row;
  text-decoration: none;
  color: inherit;
  min-height: 120px;
}

.post-card-thumbnail {
  flex-shrink: 0;
  width: 140px;
  min-height: 120px;
  overflow: hidden;
  background-color: var(--color-primary);
  background-image: linear-gradient(135deg, var(--color-primary) 0%, #2d4a7c 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.post-card-thumbnail::before {
  content: '📚';
  font-size: 2.5rem;
  opacity: 0.5;
}

.post-card-thumbnail:has(img)::before {
  display: none;
}

.post-card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-normal);
}

.latest-post-card:hover .post-card-image {
  transform: scale(1.05);
}

.post-card-content {
  flex: 1;
  padding: var(--space-lg);
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.post-card-title {
  font-size: var(--font-size-base);
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: var(--space-sm);
  line-height: var(--line-height-tight);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.post-card-excerpt {
  font-size: var(--font-size-sm);
  color: var(--color-textMuted);
  line-height: var(--line-height-relaxed);
  margin-bottom: var(--space-sm);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.post-card-date {
  font-size: var(--font-size-xs);
  color: var(--color-textMuted);
  margin-top: auto;
}

/* Tablet: 2 columns with vertical cards */
@media (min-width: 768px) {
  .latest-posts-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .post-card-link {
    flex-direction: column;
    min-height: auto;
  }
  
  .post-card-thumbnail {
    width: 100%;
    height: 180px;
    min-height: 180px;
  }
  
  .post-card-title {
    font-size: var(--font-size-lg);
    -webkit-line-clamp: 2;
  }
  
  .post-card-excerpt {
    -webkit-line-clamp: 3;
  }
}

/* Desktop: 3 columns */
@media (min-width: 1024px) {
  .latest-posts-grid {
    grid-template-columns: repeat(3, 1fr);
  }
  
  .post-card-thumbnail {
    height: 200px;
    min-height: 200px;
  }
}

/* Section Header */
.section-header {
  text-align: center;
  margin-bottom: var(--space-xl);
}

/* No Articles Message */
.no-articles-container {
  text-align: center;
  padding: var(--space-3xl) var(--space-lg);
  background-color: var(--color-backgroundAlt);
  border-radius: var(--radius-lg);
}

.no-articles-icon {
  font-size: 3rem;
  margin-bottom: var(--space-md);
}

.no-articles-title {
  font-family: var(--font-heading), sans-serif;
  font-size: var(--font-size-xl);
  font-weight: 600;
  color: var(--color-text);
  margin: 0 0 var(--space-sm) 0;
}

.no-articles-message {
  font-size: var(--font-size-base);
  color: var(--color-textMuted);
  max-width: 400px;
  margin: 0 auto;
  line-height: var(--line-height-relaxed);
}

/* Latest Posts Wrapper */
.latest-posts-wrapper {
  border: none;
  background: transparent;
}
`.trim();
}

/**
 * Generates CSS styles for search results page
 */
export function generateSearchPageStyles(): string {
  return `
/* Search Results Page Styles */

/* Search Results Header */
.search-results-header {
  background: linear-gradient(135deg, var(--color-primary) 0%, #2d4a7c 100%);
  color: #ffffff;
  padding: var(--space-2xl) 0;
  text-align: center;
}

.search-header-content {
  max-width: 700px;
  margin: 0 auto;
}

.search-icon-large {
  font-size: 3rem;
  margin-bottom: var(--space-md);
}

.search-results-title {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 var(--space-sm) 0;
}

.search-query {
  color: var(--color-secondary);
  font-style: italic;
}

.search-results-subtitle {
  font-size: var(--font-size-base);
  color: rgba(255, 255, 255, 0.8);
  margin: 0;
}

/* Search Results Section */
.search-results-section {
  padding: var(--space-2xl) 0;
  background-color: var(--color-backgroundAlt);
  min-height: 50vh;
}

.search-results-wrapper {
  border: none;
  background: transparent;
}

/* Search Results Grid */
.search-results-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-lg);
}

/* Search Result Card */
.search-result-card {
  background-color: var(--color-background);
  border: 1px solid var(--color-backgroundAlt);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: box-shadow var(--transition-normal), transform var(--transition-normal);
  box-shadow: var(--shadow-sm);
}

.search-result-card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}

.search-result-link {
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: inherit;
}

.search-result-thumbnail {
  width: 100%;
  height: 200px;
  overflow: hidden;
  background-color: var(--color-primary);
  background-image: linear-gradient(135deg, var(--color-primary) 0%, #2d4a7c 100%);
}

.search-result-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-normal);
}

.search-result-card:hover .search-result-image {
  transform: scale(1.05);
}

.search-result-content {
  padding: var(--space-lg);
}

.search-result-title {
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--color-text);
  margin: 0 0 var(--space-sm) 0;
  line-height: var(--line-height-tight);
}

.search-result-excerpt {
  font-size: var(--font-size-sm);
  color: var(--color-textMuted);
  line-height: var(--line-height-relaxed);
  margin: 0 0 var(--space-md) 0;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.search-result-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-md);
  font-size: var(--font-size-xs);
  color: var(--color-textMuted);
}

.search-result-date {
  color: var(--color-textMuted);
}

.search-result-labels {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
}

.result-label {
  display: inline-block;
  padding: var(--space-xs) var(--space-sm);
  background-color: var(--color-backgroundAlt);
  border-radius: var(--radius-sm);
  font-size: var(--font-size-xs);
  color: var(--color-text);
}

/* No Search Results */
.no-search-results {
  text-align: center;
  padding: var(--space-3xl) var(--space-lg);
  background-color: var(--color-background);
  border-radius: var(--radius-lg);
}

.no-results-icon {
  font-size: 4rem;
  margin-bottom: var(--space-lg);
}

.no-results-title {
  font-family: var(--font-heading), sans-serif;
  font-size: var(--font-size-2xl);
  font-weight: 600;
  color: var(--color-text);
  margin: 0 0 var(--space-md) 0;
}

.no-results-message {
  font-size: var(--font-size-base);
  color: var(--color-textMuted);
  max-width: 500px;
  margin: 0 auto var(--space-xl) auto;
  line-height: var(--line-height-relaxed);
}

.no-results-suggestions {
  padding-top: var(--space-lg);
  border-top: 1px solid var(--color-backgroundAlt);
}

.no-results-suggestions .suggestions-title {
  font-size: var(--font-size-base);
  font-weight: 600;
  color: var(--color-text);
  margin: 0 0 var(--space-md) 0;
}

.suggestion-tags {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-sm);
}

.suggestion-tag {
  display: inline-flex;
  align-items: center;
  padding: var(--space-sm) var(--space-md);
  background-color: var(--color-primary);
  color: #ffffff;
  border-radius: var(--radius-full);
  font-size: var(--font-size-sm);
  font-weight: 500;
  text-decoration: none;
  transition: background-color var(--transition-fast), transform var(--transition-fast);
}

.suggestion-tag:hover {
  background-color: var(--color-linkHover);
  transform: translateY(-2px);
}

/* Tablet: 2 columns */
@media (min-width: 768px) {
  .search-results-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .search-results-title {
    font-size: var(--font-size-3xl);
  }
}

/* Desktop: 3 columns */
@media (min-width: 1024px) {
  .search-results-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
`.trim();
}

/**
 * Generates all homepage CSS styles combined
 */
export function generateAllHomepageStyles(): string {
  return generateHomepageStyles() + '\n\n' + generateHomepageStylesPart2() + '\n\n' + generateSearchPageStyles();
}

/**
 * Serializes a homepage element to HTML string (for testing)
 */
export function serializeHomepageElement(element: XmlElement, indent: number = 0): string {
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
      return serializeHomepageElement(child, indent + 1);
    })
    .join('\n');

  return `${indentStr}<${element.tag}${attrs}>\n${childrenStr}\n${indentStr}</${element.tag}>`;
}

/**
 * Generates the hero section HTML string for testing
 */
export function generateHeroHtml(): string {
  const hero = createHeroSection();
  return serializeHomepageElement(hero);
}

/**
 * Generates the featured guides section HTML string for testing
 */
export function generateFeaturedGuidesHtml(): string {
  const guides = createFeaturedGuidesSection();
  return serializeHomepageElement(guides);
}

/**
 * Generates the trust indicators section HTML string for testing
 */
export function generateTrustIndicatorsHtml(): string {
  const trust = createTrustIndicatorsSection();
  return serializeHomepageElement(trust);
}

/**
 * Generates the latest posts section HTML string for testing
 */
export function generateLatestPostsHtml(): string {
  const posts = createLatestPostsSection();
  return serializeHomepageElement(posts);
}

/**
 * Generates the complete homepage HTML string for testing
 */
export function generateHomepageHtml(): string {
  const homepage = createHomepageTemplate();
  return serializeHomepageElement(homepage);
}
