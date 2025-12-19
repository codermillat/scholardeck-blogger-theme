/**
 * Schema.org Structured Data for Blogger Education Theme
 * Provides JSON-LD schema markup for BlogPosting, BreadcrumbList, and EducationalOrganization
 * 
 * Requirements: 3.6 (BlogPosting), 3.7 (BreadcrumbList), 3.8 (EducationalOrganization)
 */

import { XmlElement, createElement } from '../xml/builder.js';

/**
 * Blog post data interface for schema generation
 */
export interface BlogPostData {
  headline: string;
  datePublished: string;
  dateModified?: string;
  author: {
    name: string;
    url?: string;
  };
  publisher: {
    name: string;
    url?: string;
    logo?: string;
  };
  description?: string;
  image?: string;
  url?: string;
}

/**
 * Breadcrumb item interface
 */
export interface BreadcrumbItem {
  name: string;
  url: string;
}

/**
 * Educational organization data interface
 */
export interface EducationalOrganizationData {
  name: string;
  url: string;
  logo?: string;
  description?: string;
}

/**
 * BlogPosting schema interface
 */
export interface BlogPostingSchema {
  '@context': string;
  '@type': string;
  headline: string;
  datePublished: string;
  dateModified?: string;
  author: {
    '@type': string;
    name: string;
    url?: string;
  };
  publisher: {
    '@type': string;
    name: string;
    url?: string;
    logo?: {
      '@type': string;
      url: string;
    };
  };
  description?: string;
  image?: string;
  mainEntityOfPage?: {
    '@type': string;
    '@id': string;
  };
}


/**
 * BreadcrumbList schema interface
 */
export interface BreadcrumbListSchema {
  '@context': string;
  '@type': string;
  itemListElement: Array<{
    '@type': string;
    position: number;
    name: string;
    item: string;
  }>;
}

/**
 * EducationalOrganization schema interface
 */
export interface EducationalOrganizationSchema {
  '@context': string;
  '@type': string;
  name: string;
  url: string;
  logo?: string;
  description?: string;
}

/**
 * Generates BlogPosting JSON-LD schema
 * Requirements: 3.6 - BlogPosting schema with required properties
 */
export function generateBlogPostingSchema(data: BlogPostData): string {
  const schema: BlogPostingSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: data.headline,
    datePublished: data.datePublished,
    author: {
      '@type': 'Person',
      name: data.author.name,
    },
    publisher: {
      '@type': 'Organization',
      name: data.publisher.name,
    },
  };

  // Add optional dateModified
  if (data.dateModified) {
    schema.dateModified = data.dateModified;
  }

  // Add optional author URL
  if (data.author.url) {
    schema.author.url = data.author.url;
  }

  // Add optional publisher URL and logo
  if (data.publisher.url) {
    schema.publisher.url = data.publisher.url;
  }
  if (data.publisher.logo) {
    schema.publisher.logo = {
      '@type': 'ImageObject',
      url: data.publisher.logo,
    };
  }

  // Add optional description
  if (data.description) {
    schema.description = data.description;
  }

  // Add optional image
  if (data.image) {
    schema.image = data.image;
  }

  // Add mainEntityOfPage if URL provided
  if (data.url) {
    schema.mainEntityOfPage = {
      '@type': 'WebPage',
      '@id': data.url,
    };
  }

  return JSON.stringify(schema, null, 2);
}

/**
 * Parses BlogPosting schema JSON string
 */
export function parseBlogPostingSchema(json: string): BlogPostingSchema | null {
  try {
    return JSON.parse(json) as BlogPostingSchema;
  } catch {
    return null;
  }
}

/**
 * Validates BlogPosting schema has required properties
 * Requirements: 3.6 - headline, datePublished, author, publisher
 */
export function validateBlogPostingSchema(schema: unknown): boolean {
  if (!schema || typeof schema !== 'object') return false;

  const s = schema as Record<string, unknown>;

  // Check required properties
  if (s['@context'] !== 'https://schema.org') return false;
  if (s['@type'] !== 'BlogPosting') return false;
  if (typeof s.headline !== 'string' || s.headline.length === 0) return false;
  if (typeof s.datePublished !== 'string' || s.datePublished.length === 0) return false;

  // Check author
  const author = s.author as Record<string, unknown> | undefined;
  if (!author || author['@type'] !== 'Person' || typeof author.name !== 'string') return false;

  // Check publisher
  const publisher = s.publisher as Record<string, unknown> | undefined;
  if (!publisher || publisher['@type'] !== 'Organization' || typeof publisher.name !== 'string') return false;

  return true;
}


/**
 * Generates BreadcrumbList JSON-LD schema
 * Requirements: 3.7 - BreadcrumbList with itemListElement
 */
export function generateBreadcrumbListSchema(items: BreadcrumbItem[]): string {
  const schema: BreadcrumbListSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return JSON.stringify(schema, null, 2);
}

/**
 * Parses BreadcrumbList schema JSON string
 */
export function parseBreadcrumbListSchema(json: string): BreadcrumbListSchema | null {
  try {
    return JSON.parse(json) as BreadcrumbListSchema;
  } catch {
    return null;
  }
}

/**
 * Validates BreadcrumbList schema structure
 * Requirements: 3.7 - properly ordered itemListElement entries
 */
export function validateBreadcrumbListSchema(schema: unknown): boolean {
  if (!schema || typeof schema !== 'object') return false;

  const s = schema as Record<string, unknown>;

  // Check required properties
  if (s['@context'] !== 'https://schema.org') return false;
  if (s['@type'] !== 'BreadcrumbList') return false;

  // Check itemListElement
  const items = s.itemListElement;
  if (!Array.isArray(items) || items.length === 0) return false;

  // Validate each item and check ordering
  for (let i = 0; i < items.length; i++) {
    const item = items[i] as Record<string, unknown>;
    if (item['@type'] !== 'ListItem') return false;
    if (item.position !== i + 1) return false;
    if (typeof item.name !== 'string' || item.name.length === 0) return false;
    if (typeof item.item !== 'string' || item.item.length === 0) return false;
  }

  return true;
}

/**
 * Generates EducationalOrganization JSON-LD schema
 * Requirements: 3.8 - EducationalOrganization with name, url, logo
 */
export function generateEducationalOrganizationSchema(data: EducationalOrganizationData): string {
  const schema: EducationalOrganizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: data.name,
    url: data.url,
  };

  if (data.logo) {
    schema.logo = data.logo;
  }

  if (data.description) {
    schema.description = data.description;
  }

  return JSON.stringify(schema, null, 2);
}

/**
 * Parses EducationalOrganization schema JSON string
 */
export function parseEducationalOrganizationSchema(json: string): EducationalOrganizationSchema | null {
  try {
    return JSON.parse(json) as EducationalOrganizationSchema;
  } catch {
    return null;
  }
}

/**
 * Validates EducationalOrganization schema
 * Requirements: 3.8 - name, url, logo properties
 */
export function validateEducationalOrganizationSchema(schema: unknown): boolean {
  if (!schema || typeof schema !== 'object') return false;

  const s = schema as Record<string, unknown>;

  // Check required properties
  if (s['@context'] !== 'https://schema.org') return false;
  if (s['@type'] !== 'EducationalOrganization') return false;
  if (typeof s.name !== 'string' || s.name.length === 0) return false;
  if (typeof s.url !== 'string' || s.url.length === 0) return false;

  return true;
}

/**
 * Generates FAQPage JSON-LD schema
 */
export function generateFAQPageSchema(questions: { question: string; answer: string }[]): string {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map(q => ({
      '@type': 'Question',
      name: q.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: q.answer
      }
    }))
  };
  return JSON.stringify(schema, null, 2);
}

/**
 * Creates FAQPage schema script element (placeholder for when we have FAQ data)
 */
export function createFAQPageSchemaElement(): XmlElement {
  return createElement('b:if', { cond: 'data:blog.pageType == "item"' }, [
    // This would ideally be populated dynamically, but for now we provide the structure
    // In a real Blogger theme, we might extract this from post content if possible, or use a specific widget
    // Since we don't have dynamic content extraction in this builder, we skip static FAQ generation here
    // but leave the function for future use if we implement a widget for it.
    '<!-- FAQ Schema would go here if data was available -->'
  ]);
}


/**
 * Creates a JSON-LD script element for embedding schema in HTML
 */
export function createSchemaScriptElement(schemaJson: string): XmlElement {
  return createElement('script', {
    type: 'application/ld+json',
  }, [schemaJson]);
}

/**
 * Creates BlogPosting schema script element with Blogger variable substitution
 * Requirements: 3.6 - BlogPosting schema in blog posts
 */
export function createBlogPostingSchemaElement(): XmlElement {
  return createElement('script', {
    type: 'application/ld+json',
  }, [
    `{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "<data:post.title/>",
  "datePublished": "<data:post.timestampISO8601/>",
  "dateModified": "<data:post.lastUpdatedISO8601/>",
  "author": {
    "@type": "Person",
    "name": "<data:post.author.name/>"
  },
  "publisher": {
    "@type": "EducationalOrganization",
    "name": "<data:blog.title/>",
    "url": "<data:blog.homepageUrl/>"
  },
  "description": "<data:post.snippet/>",
  "image": "<data:post.featuredImage/>",
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "<data:post.url/>"
  }
}`
  ]);
}

/**
 * Creates BreadcrumbList schema script element with Blogger variable substitution
 * Requirements: 3.7 - BreadcrumbList schema for navigation
 */
export function createBreadcrumbListSchemaElement(): XmlElement {
  return createElement('script', {
    type: 'application/ld+json',
  }, [
    `{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "<data:blog.homepageUrl/>"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "<data:post.title/>",
      "item": "<data:post.url/>"
    }
  ]
}`
  ]);
}

/**
 * Creates EducationalOrganization schema script element with Blogger variable substitution
 * Requirements: 3.8 - EducationalOrganization schema in header
 */
export function createEducationalOrganizationSchemaElement(): XmlElement {
  return createElement('script', {
    type: 'application/ld+json',
  }, [
    `{
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "name": "<data:blog.title/>",
  "url": "<data:blog.homepageUrl/>",
  "logo": "<data:blog.bloggerUrl/>/img/logo.png",
  "description": "<data:blog.metaDescription/>"
}`
  ]);
}

/**
 * Creates WebSite schema for sitelinks search box
 * Helps Google show search box in search results
 */
export function createWebSiteSchemaElement(): XmlElement {
  return createElement('script', {
    type: 'application/ld+json',
  }, [
    `{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "<data:blog.title/>",
  "url": "<data:blog.homepageUrl/>",
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "<data:blog.homepageUrl/>search?q={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
}`
  ]);
}

/**
 * Creates Organization schema with social profiles
 * Helps Google understand the organization behind the website
 */
export function createOrganizationSchemaElement(): XmlElement {
  return createElement('script', {
    type: 'application/ld+json',
  }, [
    `{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "<data:blog.title/>",
  "url": "<data:blog.homepageUrl/>",
  "logo": {
    "@type": "ImageObject",
    "url": "<data:blog.homepageUrl/>favicon.ico"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer service",
    "availableLanguage": ["English", "Bengali"]
  }
}`
  ]);
}

/**
 * Creates breadcrumb navigation HTML with schema microdata
 * Requirements: 3.7 - Breadcrumb navigation HTML
 */
export function createBreadcrumbNavigation(): XmlElement {
  return createElement('nav', {
    class: 'breadcrumb-nav',
    'aria-label': 'Breadcrumb',
  }, [
    createElement('ol', {
      class: 'breadcrumb-list',
      itemscope: 'itemscope',
      itemtype: 'https://schema.org/BreadcrumbList',
    }, [
      createElement('li', {
        class: 'breadcrumb-item',
        itemprop: 'itemListElement',
        itemscope: 'itemscope',
        itemtype: 'https://schema.org/ListItem',
      }, [
        createElement('a', {
          'expr:href': 'data:blog.homepageUrl',
          itemprop: 'item',
        }, [
          createElement('span', { itemprop: 'name' }, ['Home']),
        ]),
        createElement('meta', { itemprop: 'position', content: '1' }),
      ]),
      createElement('b:if', { cond: 'data:blog.pageType == "item"' }, [
        createElement('li', {
          class: 'breadcrumb-item active',
          itemprop: 'itemListElement',
          itemscope: 'itemscope',
          itemtype: 'https://schema.org/ListItem',
        }, [
          createElement('span', { itemprop: 'name' }, [
            createElement('data:post.title', {}),
          ]),
          createElement('meta', { 'expr:content': 'data:post.url', itemprop: 'item' }),
          createElement('meta', { itemprop: 'position', content: '2' }),
        ]),
      ]),
    ]),
  ]);
}

/**
 * Generates breadcrumb HTML string for testing
 */
export function generateBreadcrumbHtml(items: BreadcrumbItem[]): string {
  const listItems = items.map((item, index) => {
    const isLast = index === items.length - 1;
    return `<li class="breadcrumb-item${isLast ? ' active' : ''}" itemprop="itemListElement" itemscope="itemscope" itemtype="https://schema.org/ListItem">
      ${isLast
        ? `<span itemprop="name">${item.name}</span>`
        : `<a href="${item.url}" itemprop="item"><span itemprop="name">${item.name}</span></a>`}
      <meta itemprop="position" content="${index + 1}"/>
    </li>`;
  }).join('\n');

  return `<nav class="breadcrumb-nav" aria-label="Breadcrumb">
  <ol class="breadcrumb-list" itemscope="itemscope" itemtype="https://schema.org/BreadcrumbList">
    ${listItems}
  </ol>
</nav>`;
}

/**
 * Extracts breadcrumb items from HTML for testing
 */
export function extractBreadcrumbItemsFromHtml(html: string): BreadcrumbItem[] {
  const items: BreadcrumbItem[] = [];

  // Match list items with schema markup
  const itemRegex = /<li[^>]*itemtype="https:\/\/schema\.org\/ListItem"[^>]*>[\s\S]*?<span itemprop="name">([^<]+)<\/span>[\s\S]*?(?:href="([^"]+)"|content="([^"]+)")[\s\S]*?<\/li>/g;

  let match;
  while ((match = itemRegex.exec(html)) !== null) {
    items.push({
      name: match[1],
      url: match[2] || match[3] || '',
    });
  }

  return items;
}
