/**
 * FAQ Section Component with Schema.org Support
 * Provides FAQ container structure with expandable Q&A format and FAQPage schema
 * 
 * Requirements: 4.5 - FAQ section with FAQ schema markup support
 */

import { XmlElement, createElement, escapeXml } from '../xml/builder.js';

/** FAQ item structure */
export interface FaqItem {
  question: string;
  answer: string;
}

/** FAQ section configuration */
export interface FaqSectionConfig {
  title?: string;
  items: FaqItem[];
}

/**
 * Creates a single FAQ item with expandable structure
 */
export function createFaqItem(item: FaqItem, index: number): XmlElement {
  const itemId = `faq-item-${index}`;
  const answerId = `faq-answer-${index}`;
  
  return createElement('div', {
    class: 'faq-item',
    itemscope: 'itemscope',
    itemprop: 'mainEntity',
    itemtype: 'https://schema.org/Question',
  }, [
    createElement('button', {
      class: 'faq-question',
      'aria-expanded': 'false',
      'aria-controls': answerId,
      id: itemId,
      type: 'button',
    }, [
      createElement('span', { itemprop: 'name', class: 'faq-question-text' }, [item.question]),
      createElement('span', { class: 'faq-toggle-icon', 'aria-hidden': 'true' }, ['+']),
    ]),
    createElement('div', {
      class: 'faq-answer',
      id: answerId,
      role: 'region',
      'aria-labelledby': itemId,
      itemscope: 'itemscope',
      itemprop: 'acceptedAnswer',
      itemtype: 'https://schema.org/Answer',
    }, [
      createElement('div', { itemprop: 'text', class: 'faq-answer-text' }, [item.answer]),
    ]),
  ]);
}


/**
 * Creates the FAQ section container with all items
 */
export function createFaqSection(config: FaqSectionConfig): XmlElement {
  const title = config.title || 'Frequently Asked Questions';
  
  return createElement('section', {
    class: 'faq-section',
    itemscope: 'itemscope',
    itemtype: 'https://schema.org/FAQPage',
    'aria-label': title,
  }, [
    createElement('h2', { class: 'faq-title' }, [title]),
    createElement('div', { class: 'faq-list' }, 
      config.items.map((item, index) => createFaqItem(item, index))
    ),
  ]);
}

/**
 * Generates FAQPage JSON-LD schema markup
 * Requirements: 4.5 - FAQPage schema markup support
 */
export function generateFaqSchema(items: FaqItem[]): string {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
  
  return JSON.stringify(schema, null, 2);
}

/**
 * Creates a script element containing FAQPage JSON-LD schema
 */
export function createFaqSchemaScript(items: FaqItem[]): XmlElement {
  const schemaJson = generateFaqSchema(items);
  return createElement('script', {
    type: 'application/ld+json',
  }, [schemaJson]);
}

/**
 * Validates that a FAQ schema object has the required structure
 */
export function validateFaqSchema(schema: unknown): boolean {
  if (typeof schema !== 'object' || schema === null) return false;
  
  const obj = schema as Record<string, unknown>;
  
  // Check required top-level properties
  if (obj['@context'] !== 'https://schema.org') return false;
  if (obj['@type'] !== 'FAQPage') return false;
  if (!Array.isArray(obj.mainEntity)) return false;
  
  // Check each question/answer pair
  for (const entity of obj.mainEntity) {
    if (typeof entity !== 'object' || entity === null) return false;
    
    const question = entity as Record<string, unknown>;
    if (question['@type'] !== 'Question') return false;
    if (typeof question.name !== 'string' || question.name.length === 0) return false;
    
    const answer = question.acceptedAnswer;
    if (typeof answer !== 'object' || answer === null) return false;
    
    const answerObj = answer as Record<string, unknown>;
    if (answerObj['@type'] !== 'Answer') return false;
    if (typeof answerObj.text !== 'string' || answerObj.text.length === 0) return false;
  }
  
  return true;
}

/**
 * Parses FAQ schema from JSON string
 */
export function parseFaqSchema(json: string): unknown {
  try {
    return JSON.parse(json);
  } catch {
    return null;
  }
}

/**
 * Generates CSS styles for FAQ section
 */
export function generateFaqStyles(): string {
  return `
/* FAQ Section Styles */
/* Requirements: 4.5 - FAQ section with expandable format */

.faq-section {
  margin: var(--space-xl) 0;
  padding: var(--space-lg);
  background-color: var(--color-backgroundAlt);
  border-radius: var(--radius-lg);
}

.faq-title {
  font-size: var(--font-size-2xl);
  font-weight: 600;
  margin-bottom: var(--space-lg);
  color: var(--color-text);
}

.faq-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.faq-item {
  background-color: var(--color-background);
  border-radius: var(--radius-md);
  overflow: hidden;
  border: 1px solid var(--color-backgroundAlt);
}

.faq-question {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-md) var(--space-lg);
  background: none;
  border: none;
  cursor: pointer;
  text-align: left;
  font-size: var(--font-size-base);
  font-weight: 500;
  color: var(--color-text);
  min-height: 44px;
  transition: background-color var(--transition-fast);
}

.faq-question:hover {
  background-color: var(--color-backgroundAlt);
}

.faq-question:focus {
  outline: 2px solid var(--color-primary);
  outline-offset: -2px;
}

.faq-question-text {
  flex: 1;
  padding-right: var(--space-md);
}

.faq-toggle-icon {
  font-size: var(--font-size-xl);
  font-weight: 300;
  color: var(--color-primary);
  transition: transform var(--transition-fast);
}

.faq-question[aria-expanded="true"] .faq-toggle-icon {
  transform: rotate(45deg);
}

.faq-answer {
  display: none;
  padding: 0 var(--space-lg) var(--space-lg);
}

.faq-question[aria-expanded="true"] + .faq-answer {
  display: block;
}

.faq-answer-text {
  font-size: var(--font-size-base);
  line-height: var(--line-height-relaxed);
  color: var(--color-text);
}

/* Microdata visibility - hide from visual but keep for schema */
.faq-item[itemscope] {
  /* Schema attributes don't affect visual display */
}
`.trim();
}

/**
 * Serializes a FAQ element to HTML string (for testing)
 */
export function serializeFaqElement(element: XmlElement, indent: number = 0): string {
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
      return serializeFaqElement(child, indent + 1);
    })
    .join('\n');
  
  return `${indentStr}<${element.tag}${attrs}>\n${childrenStr}\n${indentStr}</${element.tag}>`;
}

/**
 * Generates HTML for a FAQ section (for testing)
 */
export function generateFaqHtml(items: FaqItem[], title?: string): string {
  const section = createFaqSection({ items, title });
  return serializeFaqElement(section);
}

/**
 * Extracts FAQ items from generated HTML (for testing)
 */
export function extractFaqItemsFromHtml(html: string): { question: string; answer: string }[] {
  const items: { question: string; answer: string }[] = [];
  
  // Match question text - handle multiline content with [\s\S]
  const questionRegex = /itemprop="name"[^>]*>([\s\S]*?)<\/span>/g;
  const answerRegex = /itemprop="text"[^>]*>([\s\S]*?)<\/div>/g;
  
  const questions: string[] = [];
  const answers: string[] = [];
  
  let match;
  while ((match = questionRegex.exec(html)) !== null) {
    questions.push(match[1].trim());
  }
  while ((match = answerRegex.exec(html)) !== null) {
    answers.push(match[1].trim());
  }
  
  for (let i = 0; i < Math.min(questions.length, answers.length); i++) {
    items.push({ question: questions[i], answer: answers[i] });
  }
  
  return items;
}
