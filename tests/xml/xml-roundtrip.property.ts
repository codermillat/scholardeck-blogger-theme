/**
 * Property Test: XML Round-Trip Consistency
 * **Feature: blogger-education-theme, Property 1: XML Round-Trip Consistency**
 * **Validates: Requirements 10.2, 10.4**
 * 
 * For any valid theme XML content, serializing the theme to a string and then
 * parsing it back should produce an equivalent XML structure with identical content.
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
  XmlElement,
  XmlAttributes,
  createElement,
  createCdataElement,
  serializeElement,
  parseXmlElement,
  escapeXml,
  unescapeXml,
  wrapCdata,
  unwrapCdata,
} from '../../src/xml/builder.js';

// Arbitrary for valid XML tag names (simplified)
const xmlTagArb = fc.stringOf(
  fc.constantFrom(...'abcdefghijklmnopqrstuvwxyz'.split('')),
  { minLength: 1, maxLength: 10 }
).map(s => s.toLowerCase());

// Arbitrary for valid XML attribute names
// Filter out special JavaScript property names like __proto__, constructor, etc.
const xmlAttrNameArb = fc.stringOf(
  fc.constantFrom(...'abcdefghijklmnopqrstuvwxyz-_'.split('')),
  { minLength: 1, maxLength: 10 }
).filter(name => !['__proto__', 'constructor', 'prototype', '__defineGetter__', '__defineSetter__', '__lookupGetter__', '__lookupSetter__'].includes(name));

// Arbitrary for attribute values (avoiding special chars that break parsing)
const xmlAttrValueArb = fc.stringOf(
  fc.constantFrom(...'abcdefghijklmnopqrstuvwxyz0123456789 '.split('')),
  { minLength: 0, maxLength: 20 }
);

// Arbitrary for text content
const xmlTextArb = fc.stringOf(
  fc.constantFrom(...'abcdefghijklmnopqrstuvwxyz0123456789 '.split('')),
  { minLength: 1, maxLength: 50 }
);

// Arbitrary for CDATA content
const cdataContentArb = fc.stringOf(
  fc.constantFrom(...'abcdefghijklmnopqrstuvwxyz0123456789 {}[]();:.#-_'.split('')),
  { minLength: 1, maxLength: 100 }
);


// Arbitrary for XML attributes
const xmlAttributesArb: fc.Arbitrary<XmlAttributes> = fc.dictionary(
  xmlAttrNameArb,
  xmlAttrValueArb
).filter(attrs => Object.keys(attrs).length <= 5);

// Arbitrary for simple XML elements (no children)
const simpleXmlElementArb: fc.Arbitrary<XmlElement> = fc.record({
  tag: xmlTagArb,
  attributes: fc.option(xmlAttributesArb, { nil: undefined }),
});

// Arbitrary for XML elements with CDATA
const cdataXmlElementArb: fc.Arbitrary<XmlElement> = fc.record({
  tag: xmlTagArb,
  attributes: fc.option(xmlAttributesArb, { nil: undefined }),
  cdata: cdataContentArb,
});

describe('XML Round-Trip Consistency', () => {
  /**
   * Property 1: XML escape/unescape round-trip
   * For any string, escaping and then unescaping should return the original
   */
  it('escape/unescape round-trip preserves content', () => {
    fc.assert(
      fc.property(fc.string(), (text) => {
        const escaped = escapeXml(text);
        const unescaped = unescapeXml(escaped);
        expect(unescaped).toBe(text);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 1: CDATA wrap/unwrap round-trip
   * For any content, wrapping in CDATA and unwrapping should return the original
   */
  it('CDATA wrap/unwrap round-trip preserves content', () => {
    fc.assert(
      fc.property(cdataContentArb, (content) => {
        const wrapped = wrapCdata(content);
        const unwrapped = unwrapCdata(wrapped);
        expect(unwrapped).toBe(content);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 1: Simple element serialize/parse round-trip
   * For any simple XML element, serializing and parsing should preserve structure
   */
  it('simple element serialize/parse round-trip preserves structure', () => {
    fc.assert(
      fc.property(simpleXmlElementArb, (element) => {
        const serialized = serializeElement(element);
        const parsed = parseXmlElement(serialized);
        
        expect(parsed).not.toBeNull();
        expect(parsed!.tag).toBe(element.tag);
        
        // Check attributes match (accounting for undefined vs empty)
        if (element.attributes && Object.keys(element.attributes).length > 0) {
          expect(parsed!.attributes).toBeDefined();
          for (const [key, value] of Object.entries(element.attributes)) {
            if (value !== undefined) {
              expect(parsed!.attributes![key]).toBe(String(value));
            }
          }
        }
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 1: CDATA element serialize/parse round-trip
   * For any CDATA element, serializing and parsing should preserve content
   */
  it('CDATA element serialize/parse round-trip preserves content', () => {
    fc.assert(
      fc.property(cdataXmlElementArb, (element) => {
        const serialized = serializeElement(element);
        const parsed = parseXmlElement(serialized);
        
        expect(parsed).not.toBeNull();
        expect(parsed!.tag).toBe(element.tag);
        expect(parsed!.cdata).toBe(element.cdata);
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 1: Nested element structure preservation
   * For elements with children, structure should be preserved through round-trip
   */
  it('nested element structure is preserved through round-trip', () => {
    fc.assert(
      fc.property(
        xmlTagArb,
        xmlTagArb,
        xmlTextArb,
        (parentTag, childTag, textContent) => {
          const child = createElement(childTag, undefined, [textContent]);
          const parent = createElement(parentTag, undefined, [child]);
          
          const serialized = serializeElement(parent);
          const parsed = parseXmlElement(serialized);
          
          expect(parsed).not.toBeNull();
          expect(parsed!.tag).toBe(parentTag);
          expect(parsed!.children).toBeDefined();
          expect(parsed!.children!.length).toBeGreaterThan(0);
          
          const parsedChild = parsed!.children![0] as XmlElement;
          expect(parsedChild.tag).toBe(childTag);
        }
      ),
      { numRuns: 100 }
    );
  });
});
