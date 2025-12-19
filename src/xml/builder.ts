/**
 * XML Builder Utility for Blogger Theme Generation
 * Provides functions for creating valid Blogger XML with proper escaping and namespaces
 * 
 * ============================================
 * BLOGGER XML STRUCTURE REFERENCE
 * ============================================
 * 
 * This file provides the foundation for generating valid Blogger XML themes.
 * Understanding this structure helps with theme customization.
 * 
 * BLOGGER XML HIERARCHY:
 * ----------------------
 * <html xmlns:b="..." xmlns:data="..." xmlns:expr="...">
 *   <head>
 *     <!-- Meta tags, title, styles -->
 *     <b:skin>
 *       <!-- Theme variables and CSS -->
 *     </b:skin>
 *   </head>
 *   <body>
 *     <b:section id="..." class="...">
 *       <b:widget id="..." type="...">
 *         <b:includable id="main">
 *           <!-- Widget content -->
 *         </b:includable>
 *       </b:widget>
 *     </b:section>
 *   </body>
 * </html>
 * 
 * KEY BLOGGER ELEMENTS:
 * ---------------------
 * - b:section: Container for widgets, identified by unique ID
 *   - showaddelement="yes": Allows adding widgets via Layout interface
 * 
 * - b:widget: Individual widget/gadget
 *   - id: Unique identifier (e.g., "Header1", "Blog1")
 *   - type: Widget type (Header, Blog, LinkList, HTML, Text, etc.)
 * 
 * - b:includable: Template content within a widget
 *   - id="main": Primary template for the widget
 * 
 * - b:if/b:else: Conditional rendering
 *   - cond: Condition expression (e.g., 'data:blog.pageType == "item"')
 * 
 * - b:loop: Iteration over data
 *   - values: Data to iterate (e.g., 'data:posts')
 *   - var: Loop variable name
 * 
 * DATA EXPRESSIONS:
 * -----------------
 * - data:blog.title: Blog title
 * - data:blog.pageType: Current page type (index, item, static_page, etc.)
 * - data:post.title: Post title
 * - data:post.body: Post content
 * - data:post.author.name: Author name
 * - data:links: LinkList widget links
 * - data:content: HTML/Text widget content
 * 
 * ATTRIBUTE EXPRESSIONS:
 * ----------------------
 * - expr:href: Dynamic href attribute
 * - expr:src: Dynamic src attribute
 * - expr:class: Dynamic class attribute
 * 
 * ============================================
 */

/** Blogger XML namespace declarations */
export const BLOGGER_NAMESPACES = {
  b: 'http://www.google.com/2005/gml/b',
  data: 'http://www.google.com/2005/gml/data',
  expr: 'http://www.google.com/2005/gml/expr',
} as const;

/** XML element attributes */
export interface XmlAttributes {
  [key: string]: string | number | boolean | undefined;
}

/** XML element node */
export interface XmlElement {
  tag: string;
  attributes?: XmlAttributes;
  children?: (XmlElement | string)[];
  cdata?: string;
}

/**
 * Escapes special XML characters in text content
 */
export function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Unescapes XML entities back to original characters
 */
export function unescapeXml(text: string): string {
  return text
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&gt;/g, '>')
    .replace(/&lt;/g, '<')
    .replace(/&amp;/g, '&');
}


/**
 * Wraps content in a CDATA section for CSS and JavaScript
 */
export function wrapCdata(content: string): string {
  // Handle nested CDATA by escaping ]]> sequences
  const escapedContent = content.replace(/\]\]>/g, ']]]]><![CDATA[>');
  return `<![CDATA[${escapedContent}]]>`;
}

/**
 * Extracts content from a CDATA section
 */
export function unwrapCdata(cdata: string): string {
  const match = cdata.match(/^<!\[CDATA\[([\s\S]*)\]\]>$/);
  if (!match) return cdata;
  // Restore escaped ]]> sequences
  return match[1].replace(/\]\]><!\[CDATA\[>/g, ']]>');
}

/**
 * Creates namespace declaration attributes for Blogger XML
 */
export function createNamespaceDeclarations(): XmlAttributes {
  return {
    'xmlns:b': BLOGGER_NAMESPACES.b,
    'xmlns:data': BLOGGER_NAMESPACES.data,
    'xmlns:expr': BLOGGER_NAMESPACES.expr,
  };
}

/**
 * Serializes attributes to XML string
 * For Blogger 'cond' attributes, uses single quotes to allow double quotes inside expressions
 */
function serializeAttributes(attributes: XmlAttributes): string {
  const parts: string[] = [];
  for (const [key, value] of Object.entries(attributes)) {
    if (value !== undefined) {
      const strValue = String(value);
      // For 'cond' attributes in Blogger, use single quotes to allow double quotes in expressions
      if (key === 'cond') {
        // Use single quotes for the attribute, keep double quotes inside for Blogger expressions
        parts.push(`${key}='${strValue}'`);
      } else {
        parts.push(`${key}="${escapeXml(strValue)}"`);
      }
    }
  }
  return parts.length > 0 ? ' ' + parts.join(' ') : '';
}

/**
 * Creates an XML element
 */
export function createElement(
  tag: string,
  attributes?: XmlAttributes,
  children?: (XmlElement | string)[]
): XmlElement {
  return { tag, attributes, children };
}

/**
 * Creates an XML element with CDATA content
 */
export function createCdataElement(
  tag: string,
  cdataContent: string,
  attributes?: XmlAttributes
): XmlElement {
  return { tag, attributes, cdata: cdataContent };
}


/**
 * Serializes an XML element to string
 * Special handling for Blogger b:if/b:else structures
 */
export function serializeElement(element: XmlElement, indent: number = 0): string {
  const indentStr = '  '.repeat(indent);
  const attrs = element.attributes ? serializeAttributes(element.attributes) : '';
  
  // Handle CDATA content
  if (element.cdata !== undefined) {
    return `${indentStr}<${element.tag}${attrs}>${wrapCdata(element.cdata)}</${element.tag}>`;
  }
  
  // Handle empty elements (but not b:else which needs special handling)
  if ((!element.children || element.children.length === 0) && element.tag !== 'b:else') {
    return `${indentStr}<${element.tag}${attrs}/>`;
  }
  
  // Special handling for script tags - wrap content in CDATA to handle & and < characters
  if (element.tag === 'script' && element.children) {
    const scriptContent = element.children
      .map(child => (typeof child === 'string' ? child : serializeElement(child, 0)))
      .join('');
    // Check if content already has CDATA markers (from head.ts HTTPS redirect)
    if (scriptContent.includes('//<![CDATA[') || scriptContent.includes('/*<![CDATA[*/')) {
      // Content already has CDATA, use as-is
      return `${indentStr}<${element.tag}${attrs}>${scriptContent}</${element.tag}>`;
    }
    // Wrap in CDATA for XML validity
    return `${indentStr}<${element.tag}${attrs}>//<![CDATA[\n${scriptContent.trim()}\n//]]></${element.tag}>`;
  }
  
  // Special handling for b:if with b:else children
  // In Blogger, b:else must be a self-closing tag separator within b:if
  if (element.tag === 'b:if' && element.children) {
    const elseIndex = element.children.findIndex(
      child => typeof child !== 'string' && child.tag === 'b:else'
    );
    
    if (elseIndex !== -1) {
      // Split children into before and after b:else
      const beforeElse = element.children.slice(0, elseIndex);
      const elseElement = element.children[elseIndex] as XmlElement;
      const elseChildren = elseElement.children || [];
      
      // Serialize the true branch
      const trueBranchStr = beforeElse
        .map(child => {
          if (typeof child === 'string') {
            return `${indentStr}  ${escapeXml(child)}`;
          }
          return serializeElement(child, indent + 1);
        })
        .join('\n');
      
      // Serialize the false branch (b:else children)
      const falseBranchStr = elseChildren
        .map(child => {
          if (typeof child === 'string') {
            return `${indentStr}  ${escapeXml(child)}`;
          }
          return serializeElement(child, indent + 1);
        })
        .join('\n');
      
      // Build the complete b:if/b:else structure
      let result = `${indentStr}<${element.tag}${attrs}>`;
      if (trueBranchStr) {
        result += `\n${trueBranchStr}`;
      }
      result += `\n${indentStr}<b:else/>`;
      if (falseBranchStr) {
        result += `\n${falseBranchStr}`;
      }
      result += `\n${indentStr}</${element.tag}>`;
      return result;
    }
  }
  
  // Handle b:else as empty (it will be handled by parent b:if)
  if (element.tag === 'b:else') {
    // This shouldn't be reached if properly nested, but handle gracefully
    return `${indentStr}<b:else/>`;
  }
  
  // Handle elements with children (standard case)
  if (!element.children || element.children.length === 0) {
    return `${indentStr}<${element.tag}${attrs}/>`;
  }
  
  const childrenStr = element.children
    .map(child => {
      if (typeof child === 'string') {
        return `${indentStr}  ${escapeXml(child)}`;
      }
      return serializeElement(child, indent + 1);
    })
    .join('\n');
  
  return `${indentStr}<${element.tag}${attrs}>\n${childrenStr}\n${indentStr}</${element.tag}>`;
}

/**
 * Creates the root HTML element for a Blogger theme with namespaces
 */
export function createBloggerRoot(children: (XmlElement | string)[]): XmlElement {
  return createElement('html', createNamespaceDeclarations(), children);
}

/**
 * Creates a Blogger section element
 * @param id - The section ID
 * @param className - Optional CSS class name (defaults to id)
 * @param children - Optional child elements
 * @param showAddElement - Whether to show "Add a Gadget" in Layout interface (default: false)
 */
export function createSection(
  id: string,
  className?: string,
  children?: (XmlElement | string)[],
  showAddElement?: boolean
): XmlElement {
  const attrs: XmlAttributes = { class: className || id, id };
  if (showAddElement) {
    attrs.showaddelement = 'yes';
  }
  return createElement('b:section', attrs, children);
}

/**
 * Creates a Blogger widget element
 */
export function createWidget(
  id: string,
  type: string,
  children?: (XmlElement | string)[]
): XmlElement {
  return createElement('b:widget', { id, type, version: '2' }, children);
}

/**
 * Creates a Blogger includable element
 */
export function createIncludable(
  id: string,
  children: (XmlElement | string)[]
): XmlElement {
  return createElement('b:includable', { id }, children);
}


/**
 * Creates a Blogger Variable element for theme customization
 */
export function createVariable(
  name: string,
  description: string,
  type: 'color' | 'font' | 'length' | 'string' | 'automatic',
  defaultValue: string
): XmlElement {
  return createElement('Variable', {
    name,
    description,
    type,
    default: defaultValue,
    value: defaultValue,
  });
}

/**
 * Creates a b:skin element with CSS content
 */
export function createSkin(
  variables: XmlElement[],
  cssContent: string
): XmlElement {
  // Variables go before the CSS in b:skin
  const variablesXml = variables.map(v => serializeElement(v, 0)).join('\n');
  const fullContent = `${variablesXml}\n${cssContent}`;
  return createCdataElement('b:skin', fullContent);
}

/**
 * Generates the XML declaration with DOCTYPE for Blogger compatibility
 * Blogger requires both the XML declaration and DOCTYPE html
 */
export function xmlDeclaration(): string {
  return '<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE html>';
}

/**
 * Generates a complete Blogger theme XML string
 */
export function generateThemeXml(root: XmlElement): string {
  return `${xmlDeclaration()}\n${serializeElement(root)}`;
}

/**
 * Parses XML attributes from a string (simple parser for round-trip testing)
 */
export function parseAttributes(attrString: string): XmlAttributes {
  const attrs: XmlAttributes = {};
  const regex = /(\S+)="([^"]*)"/g;
  let match;
  while ((match = regex.exec(attrString)) !== null) {
    attrs[match[1]] = unescapeXml(match[2]);
  }
  return attrs;
}

/**
 * Simple XML parser for round-trip testing
 * Note: This is a basic parser for testing purposes, not a full XML parser
 */
export function parseXmlElement(xml: string): XmlElement | null {
  const trimmed = xml.trim();
  
  // Match opening tag
  const openTagMatch = trimmed.match(/^<(\S+?)(\s[^>]*)?\/?>/);
  if (!openTagMatch) return null;
  
  const tag = openTagMatch[1];
  const attrString = openTagMatch[2] || '';
  const attributes = parseAttributes(attrString);
  
  // Self-closing tag
  if (trimmed.endsWith('/>') && !trimmed.includes(`</${tag}>`)) {
    return { tag, attributes: Object.keys(attributes).length > 0 ? attributes : undefined };
  }
  
  // Find content between tags
  const closeTagIndex = trimmed.lastIndexOf(`</${tag}>`);
  if (closeTagIndex === -1) return null;
  
  const openTagEnd = trimmed.indexOf('>') + 1;
  const content = trimmed.slice(openTagEnd, closeTagIndex);
  
  // Check for CDATA
  const cdataMatch = content.match(/^<!\[CDATA\[([\s\S]*)\]\]>$/);
  if (cdataMatch) {
    return {
      tag,
      attributes: Object.keys(attributes).length > 0 ? attributes : undefined,
      cdata: unwrapCdata(content),
    };
  }
  
  // Parse children (simplified - handles basic cases)
  const children: (XmlElement | string)[] = [];
  const trimmedContent = content.trim();
  
  if (trimmedContent && !trimmedContent.startsWith('<')) {
    // Text content
    children.push(unescapeXml(trimmedContent));
  } else if (trimmedContent) {
    // Try to parse child elements
    const childMatches = trimmedContent.match(/<[^>]+>[\s\S]*?<\/[^>]+>|<[^>]+\/>/g);
    if (childMatches) {
      for (const childXml of childMatches) {
        const child = parseXmlElement(childXml);
        if (child) children.push(child);
      }
    }
  }
  
  return {
    tag,
    attributes: Object.keys(attributes).length > 0 ? attributes : undefined,
    children: children.length > 0 ? children : undefined,
  };
}
