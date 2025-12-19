/**
 * Lead Generation Components for Blogger Education Theme
 * Provides optional sticky CTA buttons and floating WhatsApp button
 * 
 * Requirements: 9.1, 9.2, 9.3, 9.4 (optional lead generation components)
 * 
 * CUSTOMIZATION INSTRUCTIONS:
 * ==========================
 * These lead generation sections are OPTIONAL. They only render when you add widgets via Layout.
 * 
 * To add sticky CTA buttons:
 * 1. Go to Layout in your Blogger dashboard
 * 2. Find the "Sticky Actions" section
 * 3. Click "Add a Gadget" and select "Link List"
 * 4. Add your CTA links (e.g., "Get Free Counseling", "Apply Now")
 * 
 * To add WhatsApp button:
 * 1. Go to Layout in your Blogger dashboard
 * 2. Find the "Floating WhatsApp" section
 * 3. Click "Add a Gadget" and select "Link List"
 * 4. Add a single link with your WhatsApp URL (e.g., https://wa.me/1234567890)
 * 
 * If you don't add any widgets, these sections will not appear on your site.
 */

import {
  XmlElement,
  createElement,
  createSection,
  createWidget,
  createIncludable
} from '../xml/builder.js';

/** WhatsApp brand color */
export const WHATSAPP_COLOR = '#25D366';

/** Default WhatsApp number placeholder */
export const DEFAULT_WHATSAPP_NUMBER = '+919999999999';

/**
 * Creates the sticky CTA container using a LinkList widget
 * Section only renders when widgets are present (no default content)
 * Users can add widgets via Layout interface with showaddelement="yes"
 * 
 * Requirements: 9.1, 9.2, 9.3, 9.4
 */
export function createStickyCTAContainer(): XmlElement {
  // Use showAddElement=true to allow adding widgets via Layout
  return createSection('sticky-actions', 'sticky-actions-section', [
    createWidget('LinkList1', 'LinkList', [
      createIncludable('main', [
        // Only render when links are present - no fallback/default content
        createElement('b:if', { cond: 'data:links.notEmpty' }, [
          createElement('div', {
            class: 'sticky-cta-container',
            role: 'complementary',
            'aria-label': 'Quick actions'
          }, [
            createElement('b:loop', { values: 'data:links', var: 'link' }, [
              createElement('a', {
                'expr:href': 'data:link.target',
                'expr:class': '"cta-button " + (data:link.name contains "Apply" ? "cta-apply" : "cta-counseling") + " touch-target"',
                role: 'button'
              }, [
                // Icon based on link name
                createElement('b:if', { cond: 'data:link.name contains "Apply"' }, [
                  createElement('span', { class: 'cta-icon', 'aria-hidden': 'true' }, [
                    createElement('svg', { width: '20', height: '20', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' }, [
                      createElement('path', { d: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' }),
                      createElement('polyline', { points: '14 2 14 8 20 8' })
                    ])
                  ]),
                ]),
                createElement('b:else', {}, [
                  createElement('span', { class: 'cta-icon', 'aria-hidden': 'true' }, [
                    createElement('svg', { width: '20', height: '20', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' }, [
                      createElement('path', { d: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z' })
                    ])
                  ])
                ]),
                createElement('span', { class: 'cta-text' }, [
                  createElement('data:link.name', {})
                ])
              ])
            ])
          ])
        ])
        // No b:else fallback - section remains empty when no widgets are configured
      ])
    ])
  ], true); // showAddElement=true
}

/**
 * Creates the floating WhatsApp button using a LinkList widget
 * Section only renders when widgets are present (no default content)
 * Users can add widgets via Layout interface with showaddelement="yes"
 * 
 * Requirements: 9.1, 9.2, 9.3, 9.4
 */
export function createWhatsAppButton(): XmlElement {
  // Use showAddElement=true to allow adding widgets via Layout
  return createSection('floating-whatsapp', 'floating-whatsapp-section', [
    createWidget('LinkList2', 'LinkList', [
      createIncludable('main', [
        // Only render when links are present - no fallback/default content
        createElement('b:if', { cond: 'data:links.notEmpty' }, [
          createElement('b:loop', { values: 'data:links', var: 'link' }, [
            createElement('a', {
              'expr:href': 'data:link.target',
              class: 'whatsapp-button touch-target',
              target: '_blank',
              rel: 'noopener noreferrer',
              'aria-label': 'Chat on WhatsApp',
              role: 'button'
            }, [
              createElement('svg', { class: 'whatsapp-icon', width: '28', height: '28', viewBox: '0 0 24 24', fill: 'currentColor' }, [
                createElement('path', { d: 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z' })
              ])
            ])
          ])
        ])
        // No b:else fallback - section remains empty when no widgets are configured
      ])
    ])
  ], true); // showAddElement=true
}

/**
 * Creates the complete lead generation components container
 * Includes sticky CTAs and WhatsApp button
 * Requirements: 6.1, 6.2
 */
export function createLeadGenerationComponents(): XmlElement {
  return createElement('div', { class: 'lead-generation-components' }, [
    createStickyCTAContainer(),
    createWhatsAppButton()
  ]);
}

/**
 * Generates the lead generation components HTML string for testing
 */
export function generateLeadGenerationHtml(): string {
  const components = createLeadGenerationComponents();
  return serializeElement(components);
}

/**
 * Simple serializer for elements (for testing purposes)
 */
function serializeElement(element: XmlElement, indent: number = 0): string {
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
      return serializeElement(child, indent + 1);
    })
    .join('\n');

  return `${indentStr}<${element.tag}${attrs}>\n${childrenStr}\n${indentStr}</${element.tag}>`;
}
