/**
 * Comment System Template for Blogger Education Theme
 * Provides SEO-friendly Blogger comment system integration with semantic markup
 * 
 * Requirements: 7.6 (SEO-friendly Blogger comment system integration)
 * 
 * ============================================
 * COMMENTS SECTION OVERVIEW
 * ============================================
 * 
 * The comments section uses Blogger's native comment system with enhanced
 * semantic markup for better SEO and accessibility.
 * 
 * FEATURES:
 * ---------
 * - Schema.org Comment markup for SEO
 * - Semantic HTML structure (article, header, footer)
 * - Accessible comment form with proper labels
 * - Comment count display
 * - Author avatars and links
 * - Timestamps with ISO 8601 format
 * 
 * COMMENT SETTINGS:
 * -----------------
 * Comments are managed through Blogger's built-in settings:
 * 1. Go to Blogger Dashboard > Settings > Posts, comments and sharing
 * 2. Configure comment settings:
 *    - Who can comment (Anyone, Registered users, etc.)
 *    - Comment moderation
 *    - Comment form placement
 *    - Show word verification
 * 
 * STYLING:
 * --------
 * Comments are styled via CSS in the theme stylesheet.
 * The comment section uses these CSS classes:
 * - .comments-section: Main container
 * - .comment-item: Individual comment
 * - .comment-header: Author and date info
 * - .comment-body: Comment content
 * - .comment-form-container: Comment form wrapper
 * 
 * ============================================
 */

import { 
  XmlElement, 
  createElement, 
  createWidget, 
  createIncludable 
} from '../xml/builder.js';

/**
 * Creates a single comment item with semantic markup
 * Uses proper article element for each comment for SEO
 */
export function createCommentItem(): XmlElement {
  return createElement('article', { 
    class: 'comment-item',
    'expr:id': '"comment-" + data:comment.id',
    itemscope: 'itemscope',
    itemtype: 'https://schema.org/Comment'
  }, [
    createElement('header', { class: 'comment-header' }, [
      createElement('div', { class: 'comment-avatar' }, [
        createElement('img', {
          'expr:src': 'data:comment.authorAvatarSrc',
          'expr:alt': 'data:comment.author + " avatar"',
          class: 'comment-avatar-image',
          width: '48',
          height: '48',
          loading: 'lazy'
        })
      ]),
      createElement('div', { class: 'comment-meta' }, [
        createElement('span', { 
          class: 'comment-author',
          itemprop: 'author',
          itemscope: 'itemscope',
          itemtype: 'https://schema.org/Person'
        }, [
          createElement('b:if', { cond: 'data:comment.authorUrl' }, [
            createElement('a', {
              'expr:href': 'data:comment.authorUrl',
              class: 'comment-author-link',
              rel: 'nofollow external',
              itemprop: 'url'
            }, [
              createElement('span', { itemprop: 'name' }, [
                createElement('data:comment.author', {})
              ])
            ]),
            createElement('b:else', {}, [
              createElement('span', { itemprop: 'name' }, [
                createElement('data:comment.author', {})
              ])
            ])
          ])
        ]),
        createElement('time', {
          'expr:datetime': 'data:comment.timestampISO8601',
          class: 'comment-date',
          itemprop: 'dateCreated'
        }, [
          createElement('data:comment.timestamp', {})
        ])
      ])
    ]),
    createElement('div', { 
      class: 'comment-body',
      itemprop: 'text'
    }, [
      createElement('data:comment.body', {})
    ]),
    createElement('footer', { class: 'comment-footer' }, [
      createElement('a', {
        'expr:href': 'data:comment.url',
        class: 'comment-permalink touch-target',
        rel: 'bookmark',
        'aria-label': 'Permalink to this comment'
      }, [
        'Permalink'
      ])
    ])
  ]);
}


/**
 * Creates the comment list container with semantic markup
 */
export function createCommentList(): XmlElement {
  return createElement('section', { 
    class: 'comments-list',
    'aria-label': 'Comments'
  }, [
    createElement('b:loop', { values: 'data:post.comments', var: 'comment' }, [
      createCommentItem()
    ])
  ]);
}

/**
 * Creates the comment form with accessible labels
 */
export function createCommentForm(): XmlElement {
  return createElement('div', { class: 'comment-form-container' }, [
    createElement('h3', { 
      class: 'comment-form-title',
      id: 'comment-form-heading'
    }, ['Leave a Comment']),
    createElement('p', { class: 'comment-form-description' }, [
      'Share your thoughts or questions about this article.'
    ]),
    createElement('div', { class: 'comment-form-wrapper' }, [
      // Blogger's native comment form will be injected here
      createElement('b:include', { 
        data: 'post',
        name: 'comment-form'
      })
    ])
  ]);
}

/**
 * Creates the comments section header with count
 */
export function createCommentsHeader(): XmlElement {
  return createElement('header', { class: 'comments-header' }, [
    createElement('h2', { 
      class: 'comments-title',
      id: 'comments-section'
    }, [
      createElement('span', { class: 'comments-count' }, [
        createElement('data:post.numberOfComments', {})
      ]),
      ' ',
      createElement('b:if', { cond: 'data:post.numberOfComments == 1' }, [
        'Comment',
        createElement('b:else', {}, [
          'Comments'
        ])
      ])
    ])
  ]);
}

/**
 * Creates the no comments message
 */
export function createNoCommentsMessage(): XmlElement {
  return createElement('p', { class: 'no-comments-message' }, [
    'Be the first to share your thoughts on this article!'
  ]);
}

/**
 * Creates the complete comments section with semantic structure
 * Requirements: 7.6 - SEO-friendly Blogger comment system integration
 */
export function createCommentsSection(): XmlElement {
  return createElement('section', { 
    class: 'comments-section',
    id: 'comments',
    'aria-labelledby': 'comments-section'
  }, [
    createCommentsHeader(),
    createElement('b:if', { cond: 'data:post.numberOfComments > 0' }, [
      createCommentList(),
      createElement('b:else', {}, [
        createNoCommentsMessage()
      ])
    ]),
    createElement('b:if', { cond: 'data:post.allowComments' }, [
      createCommentForm()
    ])
  ]);
}

/**
 * Creates the Blogger comment widget with custom template
 * Requirements: 7.6 - SEO-friendly Blogger comment system integration
 */
export function createCommentWidget(): XmlElement {
  return createWidget('Comments1', 'Blog', [
    createIncludable('comments', [
      createCommentsSection()
    ])
  ]);
}

/**
 * Generates the comments section HTML string for testing
 */
export function generateCommentsHtml(): string {
  const comments = createCommentsSection();
  return serializeCommentsElement(comments);
}

/**
 * Simple serializer for comments elements (for testing purposes)
 */
function serializeCommentsElement(element: XmlElement, indent: number = 0): string {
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
      return serializeCommentsElement(child, indent + 1);
    })
    .join('\n');
  
  return `${indentStr}<${element.tag}${attrs}>\n${childrenStr}\n${indentStr}</${element.tag}>`;
}
