/**
 * Performance Optimization Utilities for Blogger Education Theme
 * Provides lazy loading for images and iframes, and reduced data mode support
 * 
 * Requirements: 2.4 (lazy loading), 2.7 (reduced data mode)
 */

import { XmlElement, createElement } from '../xml/builder.js';

/**
 * Creates a lazy-loaded image element
 * Requirements: 2.4 - defer loading using native lazy loading attributes
 * 
 * @param src - Image source URL or Blogger expression
 * @param alt - Alt text or Blogger expression
 * @param options - Additional image attributes
 */
export function createLazyImage(
  src: string,
  alt: string,
  options: {
    class?: string;
    width?: string;
    height?: string;
    isBloggerExpr?: boolean;
  } = {}
): XmlElement {
  const { class: className, width, height, isBloggerExpr = false } = options;
  
  const attributes: Record<string, string> = {
    loading: 'lazy',
  };
  
  // Use expr: prefix for Blogger variable expressions
  if (isBloggerExpr) {
    attributes['expr:src'] = src;
    attributes['expr:alt'] = alt;
  } else {
    attributes.src = src;
    attributes.alt = alt;
  }
  
  if (className) attributes.class = className;
  if (width) attributes.width = width;
  if (height) attributes.height = height;
  
  return createElement('img', attributes);
}

/**
 * Creates a lazy-loaded iframe element
 * Requirements: 2.4 - implement native lazy loading for iframes
 * 
 * @param src - Iframe source URL
 * @param title - Accessible title for the iframe
 * @param options - Additional iframe attributes
 */
export function createLazyIframe(
  src: string,
  title: string,
  options: {
    class?: string;
    width?: string;
    height?: string;
    allowfullscreen?: boolean;
    allow?: string;
  } = {}
): XmlElement {
  const { class: className, width, height, allowfullscreen, allow } = options;
  
  const attributes: Record<string, string> = {
    src,
    title,
    loading: 'lazy',
  };
  
  if (className) attributes.class = className;
  if (width) attributes.width = width;
  if (height) attributes.height = height;
  if (allowfullscreen) attributes.allowfullscreen = 'true';
  if (allow) attributes.allow = allow;
  
  return createElement('iframe', attributes);
}

/**
 * Creates an embedded video container with lazy-loaded iframe
 * Common pattern for YouTube/Vimeo embeds
 */
export function createLazyVideoEmbed(
  videoUrl: string,
  title: string,
  options: {
    class?: string;
    aspectRatio?: '16:9' | '4:3' | '1:1';
  } = {}
): XmlElement {
  const { class: className = 'video-embed', aspectRatio = '16:9' } = options;
  
  return createElement('div', { 
    class: `${className} aspect-ratio-${aspectRatio.replace(':', '-')}` 
  }, [
    createLazyIframe(videoUrl, title, {
      class: 'video-iframe',
      width: '100%',
      height: '100%',
      allowfullscreen: true,
      allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture',
    })
  ]);
}

/**
 * Checks if an element has lazy loading attribute
 * Used for property testing
 */
export function hasLazyLoading(element: XmlElement): boolean {
  return element.attributes?.loading === 'lazy';
}

/**
 * Recursively finds all elements with a specific tag in an XML tree
 */
export function findElementsByTag(element: XmlElement, tag: string): XmlElement[] {
  const results: XmlElement[] = [];
  
  if (element.tag === tag) {
    results.push(element);
  }
  
  if (element.children) {
    for (const child of element.children) {
      if (typeof child !== 'string') {
        results.push(...findElementsByTag(child, tag));
      }
    }
  }
  
  return results;
}

/**
 * Checks if all images in an element tree have lazy loading
 * (except for above-the-fold images which should not be lazy loaded)
 */
export function allBelowFoldImagesHaveLazyLoading(
  element: XmlElement,
  aboveFoldSelectors: string[] = ['hero-', 'logo']
): boolean {
  const images = findElementsByTag(element, 'img');
  
  for (const img of images) {
    const className = String(img.attributes?.class || '');
    const isAboveFold = aboveFoldSelectors.some(selector => 
      className.includes(selector)
    );
    
    // Below-fold images must have lazy loading
    if (!isAboveFold && !hasLazyLoading(img)) {
      return false;
    }
  }
  
  return true;
}

/**
 * Checks if all iframes in an element tree have lazy loading
 */
export function allIframesHaveLazyLoading(element: XmlElement): boolean {
  const iframes = findElementsByTag(element, 'iframe');
  return iframes.every(iframe => hasLazyLoading(iframe));
}
