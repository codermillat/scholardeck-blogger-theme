/**
 * Table of Contents Generator for Blogger Education Theme
 * Automatically generates TOC from H2-H6 headings in post content
 * 
 * Requirements: 4.3 - automatic table of contents from heading elements
 * 
 * ============================================
 * TABLE OF CONTENTS OVERVIEW
 * ============================================
 * 
 * The TOC is automatically generated from H2-H6 headings in your post content.
 * It provides easy navigation for long-form articles.
 * 
 * HOW IT WORKS:
 * -------------
 * 1. Scans post content for H2-H6 headings
 * 2. Generates anchor IDs from heading text
 * 3. Creates nested list structure based on heading levels
 * 4. Renders as a navigation element with proper ARIA labels
 * 
 * HEADING STRUCTURE:
 * ------------------
 * - H1: Reserved for post title (not included in TOC)
 * - H2: Main sections (top-level TOC items)
 * - H3: Subsections (nested under H2)
 * - H4-H6: Further nesting as needed
 * 
 * BEST PRACTICES FOR TOC:
 * -----------------------
 * - Use descriptive heading text
 * - Maintain proper heading hierarchy (don't skip levels)
 * - Keep headings concise but meaningful
 * - Use H2 for main sections, H3 for subsections
 * 
 * ANCHOR ID GENERATION:
 * ---------------------
 * Anchor IDs are generated from heading text:
 * - Converted to lowercase
 * - Spaces replaced with hyphens
 * - Special characters removed
 * - Example: "Getting Started" → "getting-started"
 * 
 * STYLING:
 * --------
 * TOC is styled via CSS classes:
 * - .table-of-contents: Main container
 * - .toc-title: TOC heading
 * - .toc-list: Unordered list
 * - .toc-item: List item
 * - .toc-link: Anchor link
 * - .toc-level-N: Level-specific styling (N = 2-6)
 * 
 * ============================================
 */

import { XmlElement, createElement } from '../xml/builder.js';

/**
 * Represents a heading extracted from content
 */
export interface Heading {
  level: number;  // 2-6 for H2-H6
  text: string;
  id: string;
}

/**
 * Represents a TOC entry with potential nested children
 */
export interface TocEntry {
  heading: Heading;
  children: TocEntry[];
}

/**
 * Generates a URL-friendly anchor ID from heading text
 */
export function generateAnchorId(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')  // Remove special characters
    .replace(/\s+/g, '-')       // Replace spaces with hyphens
    .replace(/-+/g, '-')        // Collapse multiple hyphens
    .replace(/^-|-$/g, '');     // Remove leading/trailing hyphens
}

/**
 * Parses H2-H6 headings from HTML content
 * Returns headings in document order
 */
export function parseHeadings(htmlContent: string): Heading[] {
  const headings: Heading[] = [];
  // Match H2-H6 tags with their content
  const headingRegex = /<h([2-6])(?:\s[^>]*)?>([^<]*(?:<(?!\/h[2-6])[^<]*)*)<\/h\1>/gi;
  
  let match;
  while ((match = headingRegex.exec(htmlContent)) !== null) {
    const level = parseInt(match[1], 10);
    // Strip any nested HTML tags to get plain text
    const text = match[2].replace(/<[^>]*>/g, '').trim();
    
    if (text) {
      const id = generateAnchorId(text);
      headings.push({ level, text, id });
    }
  }
  
  return headings;
}

/**
 * Builds a nested TOC structure from flat headings list
 * Maintains proper nesting based on heading levels
 */
export function buildTocTree(headings: Heading[]): TocEntry[] {
  if (headings.length === 0) return [];
  
  const root: TocEntry[] = [];
  const stack: { entry: TocEntry; level: number }[] = [];
  
  for (const heading of headings) {
    const entry: TocEntry = { heading, children: [] };
    
    // Pop stack until we find a parent with lower level
    while (stack.length > 0 && stack[stack.length - 1].level >= heading.level) {
      stack.pop();
    }
    
    if (stack.length === 0) {
      // Top-level entry
      root.push(entry);
    } else {
      // Add as child of the last item in stack
      stack[stack.length - 1].entry.children.push(entry);
    }
    
    stack.push({ entry, level: heading.level });
  }
  
  return root;
}


/**
 * Generates TOC list item element for a single entry
 */
function createTocItem(entry: TocEntry): XmlElement {
  const children: (XmlElement | string)[] = [
    createElement('a', { 
      href: `#${entry.heading.id}`,
      class: 'toc-link'
    }, [entry.heading.text])
  ];
  
  // Add nested list if there are children
  if (entry.children.length > 0) {
    children.push(createTocList(entry.children));
  }
  
  return createElement('li', { class: `toc-item toc-level-${entry.heading.level}` }, children);
}

/**
 * Generates TOC unordered list element
 */
function createTocList(entries: TocEntry[]): XmlElement {
  return createElement('ul', { class: 'toc-list' }, 
    entries.map(entry => createTocItem(entry))
  );
}

/**
 * Creates the complete TOC HTML structure
 * Returns null if no headings are found
 */
export function createTableOfContents(headings: Heading[]): XmlElement | null {
  if (headings.length === 0) return null;
  
  const tocTree = buildTocTree(headings);
  
  return createElement('nav', { 
    class: 'table-of-contents',
    'aria-label': 'Table of Contents'
  }, [
    createElement('h2', { class: 'toc-title' }, ['Table of Contents']),
    createTocList(tocTree)
  ]);
}

/**
 * Generates TOC from HTML content string
 * Main entry point for TOC generation
 */
export function generateToc(htmlContent: string): XmlElement | null {
  const headings = parseHeadings(htmlContent);
  return createTableOfContents(headings);
}

/**
 * Generates TOC HTML string from content
 * Returns empty string if no headings found
 */
export function generateTocHtml(htmlContent: string): string {
  const toc = generateToc(htmlContent);
  if (!toc) return '';
  return serializeTocElement(toc);
}

/**
 * Serializes TOC element to HTML string
 */
function serializeTocElement(element: XmlElement, indent: number = 0): string {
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
      return serializeTocElement(child, indent + 1);
    })
    .join('\n');
  
  return `${indentStr}<${element.tag}${attrs}>\n${childrenStr}\n${indentStr}</${element.tag}>`;
}

/**
 * Extracts TOC links from generated TOC HTML
 * Used for testing to verify link generation
 */
export function extractTocLinks(tocHtml: string): { href: string; text: string }[] {
  const links: { href: string; text: string }[] = [];
  // Match anchor tags with toc-link class, capturing href and inner text
  const linkRegex = /<a[^>]*href="([^"]*)"[^>]*class="toc-link"[^>]*>([\s\S]*?)<\/a>/gi;
  
  let match;
  while ((match = linkRegex.exec(tocHtml)) !== null) {
    // Trim whitespace from captured text (HTML serialization adds indentation)
    links.push({ href: match[1], text: match[2].trim() });
  }
  
  return links;
}
