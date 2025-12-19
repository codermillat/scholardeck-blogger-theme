/**
 * Highlight Box Components for Educational Content
 * Provides styled containers for eligibility, documents, fees, and tips sections
 * 
 * Requirements: 4.4 - styled highlight boxes for educational content
 */

import { XmlElement, createElement } from '../xml/builder.js';

/** Types of highlight boxes available */
export type HighlightBoxType = 'eligibility' | 'documents' | 'fees' | 'tips';

/** Highlight box configuration */
export interface HighlightBoxConfig {
  type: HighlightBoxType;
  title: string;
  icon: string;
  colorClass: string;
}

/** Default configurations for each box type */
export const HIGHLIGHT_BOX_CONFIGS: Record<HighlightBoxType, HighlightBoxConfig> = {
  eligibility: {
    type: 'eligibility',
    title: 'Eligibility Requirements',
    icon: '✓',
    colorClass: 'highlight-box--eligibility',
  },
  documents: {
    type: 'documents',
    title: 'Documents Required',
    icon: '📄',
    colorClass: 'highlight-box--documents',
  },
  fees: {
    type: 'fees',
    title: 'Fees & Costs',
    icon: '💰',
    colorClass: 'highlight-box--fees',
  },
  tips: {
    type: 'tips',
    title: 'Important Tips',
    icon: '💡',
    colorClass: 'highlight-box--tips',
  },
};

/**
 * Creates a highlight box element with the specified type and content
 */
export function createHighlightBox(
  type: HighlightBoxType,
  content: (XmlElement | string)[]
): XmlElement {
  const config = HIGHLIGHT_BOX_CONFIGS[type];
  
  return createElement('div', {
    class: `highlight-box ${config.colorClass}`,
    role: 'region',
    'aria-label': config.title,
  }, [
    createElement('div', { class: 'highlight-box__header' }, [
      createElement('span', { class: 'highlight-box__icon', 'aria-hidden': 'true' }, [config.icon]),
      createElement('h3', { class: 'highlight-box__title' }, [config.title]),
    ]),
    createElement('div', { class: 'highlight-box__content' }, content),
  ]);
}


/**
 * Creates an eligibility box for admission requirements
 */
export function createEligibilityBox(content: (XmlElement | string)[]): XmlElement {
  return createHighlightBox('eligibility', content);
}

/**
 * Creates a documents required box
 */
export function createDocumentsBox(content: (XmlElement | string)[]): XmlElement {
  return createHighlightBox('documents', content);
}

/**
 * Creates a fees/cost box
 */
export function createFeesBox(content: (XmlElement | string)[]): XmlElement {
  return createHighlightBox('fees', content);
}

/**
 * Creates a tips/important notes box
 */
export function createTipsBox(content: (XmlElement | string)[]): XmlElement {
  return createHighlightBox('tips', content);
}

/**
 * Generates CSS styles for highlight boxes
 * Requirements: 4.4, 5.1, 5.2 - distinct styling with theme colors
 */
export function generateHighlightBoxStyles(): string {
  return `
/* Highlight Box Components */
/* Requirements: 4.4 - styled highlight boxes for educational content */

.highlight-box {
  border-radius: var(--radius-lg);
  padding: var(--space-lg);
  margin-bottom: var(--space-lg);
  border-left: 4px solid;
}

.highlight-box__header {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  margin-bottom: var(--space-md);
}

.highlight-box__icon {
  font-size: var(--font-size-xl);
  line-height: 1;
}

.highlight-box__title {
  font-size: var(--font-size-lg);
  font-weight: 600;
  margin: 0;
  color: inherit;
}

.highlight-box__content {
  font-size: var(--font-size-base);
  line-height: var(--line-height-relaxed);
}

.highlight-box__content ul,
.highlight-box__content ol {
  margin: var(--space-sm) 0;
  padding-left: var(--space-lg);
}

.highlight-box__content ul {
  list-style-type: disc;
}

.highlight-box__content ol {
  list-style-type: decimal;
}

.highlight-box__content li {
  margin-bottom: var(--space-xs);
}

/* Eligibility Box - Green theme for requirements */
.highlight-box--eligibility {
  background-color: #f0fff4;
  border-color: var(--color-secondary);
  color: #22543d;
}

.highlight-box--eligibility .highlight-box__title {
  color: #22543d;
}

/* Documents Box - Blue theme for paperwork */
.highlight-box--documents {
  background-color: #ebf8ff;
  border-color: var(--color-link);
  color: #2c5282;
}

.highlight-box--documents .highlight-box__title {
  color: #2c5282;
}

/* Fees Box - Orange/amber theme for costs */
.highlight-box--fees {
  background-color: #fffaf0;
  border-color: #dd6b20;
  color: #744210;
}

.highlight-box--fees .highlight-box__title {
  color: #744210;
}

/* Tips Box - Purple theme for important notes */
.highlight-box--tips {
  background-color: #faf5ff;
  border-color: #805ad5;
  color: #44337a;
}

.highlight-box--tips .highlight-box__title {
  color: #44337a;
}
`.trim();
}

/**
 * Serializes a highlight box element to HTML string (for testing)
 */
export function serializeHighlightBox(element: XmlElement, indent: number = 0): string {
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
      return serializeHighlightBox(child, indent + 1);
    })
    .join('\n');
  
  return `${indentStr}<${element.tag}${attrs}>\n${childrenStr}\n${indentStr}</${element.tag}>`;
}

/**
 * Generates HTML for a highlight box (for testing)
 */
export function generateHighlightBoxHtml(type: HighlightBoxType, contentItems: string[]): string {
  const content = contentItems.map(item => createElement('li', {}, [item]));
  const list = createElement('ul', {}, content);
  const box = createHighlightBox(type, [list]);
  return serializeHighlightBox(box);
}
