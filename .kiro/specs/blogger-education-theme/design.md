# Design Document: Blogger Education Theme

## Overview

This design document outlines the architecture and implementation approach for a lightweight, SEO-optimized Blogger (Blogspot) theme targeting Bangladeshi students and parents researching study opportunities in India. The theme prioritizes performance on low-bandwidth networks, mobile-first responsiveness, and trust-building design elements.

The theme will be delivered as a single Blogger XML file containing all HTML templates, CSS styles, and minimal JavaScript, following Blogger's template syntax and variable system.

## Architecture

### High-Level Structure

```
┌─────────────────────────────────────────────────────────────┐
│                    Blogger XML Theme                         │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────┐ │
│  │   Variables     │  │   Skin (CSS)    │  │  Templates  │ │
│  │   (b:skin)      │  │   Definitions   │  │  (b:template)│ │
│  └─────────────────┘  └─────────────────┘  └─────────────┘ │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────────┐│
│  │                    Page Sections                        ││
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌───────────┐  ││
│  │  │  Header  │ │   Main   │ │ Sidebar  │ │  Footer   │  ││
│  │  │ b:section│ │ b:section│ │ b:section│ │ b:section │  ││
│  │  └──────────┘ └──────────┘ └──────────┘ └───────────┘  ││
│  └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```


### Template Flow

```mermaid
flowchart TD
    A[XML Theme File] --> B{Page Type}
    B -->|Homepage| C[Index Template]
    B -->|Post| D[Item Template]
    B -->|Static Page| E[Static Template]
    B -->|Archive| F[Archive Template]
    
    C --> G[Header Section]
    D --> G
    E --> G
    F --> G
    
    G --> H[Navigation]
    H --> I[Main Content Area]
    I --> J[Sidebar Widgets]
    J --> K[Footer Section]
    K --> L[Schema Markup]
    L --> M[Rendered HTML]
```

## Components and Interfaces

### 1. Theme Variable System

The theme exposes customizable variables through Blogger's `<Variable>` tags:

| Variable Name | Type | Default | Purpose |
|--------------|------|---------|---------|
| `color.primary` | color | #1a365d | Primary brand color (navy) |
| `color.secondary` | color | #2f855a | Secondary accent (green) |
| `color.background` | color | #ffffff | Page background |
| `color.text` | color | #1a202c | Body text color |
| `font.body` | font | Inter | Body text font family |
| `font.heading` | font | Poppins | Heading font family |
| `layout.sidebar` | boolean | true | Show/hide sidebar |

### 2. Section Components

#### Header Section (`b:section id='header'`)
- Logo/site title with Blogger variable
- Primary navigation menu
- Mobile hamburger menu trigger
- Search toggle button

#### Main Content Section (`b:section id='main'`)
- Blog post loop with conditional templates
- Post article with semantic markup
- Table of contents generator
- Highlight boxes (eligibility, documents, fees, tips)
- FAQ section with schema support

#### Sidebar Section (`b:section id='sidebar'`)
- Widget containers for Popular Posts, Labels, Search
- Ad placement areas with reserved height
- Custom HTML widget support

#### Footer Section (`b:section id='footer'`)
- Multi-column link organization
- Disclaimer section
- Contact widget area
- Copyright with dynamic year


### 3. Widget Interfaces

```xml
<!-- Widget Include Pattern -->
<b:widget id='PopularPosts1' type='PopularPosts'>
  <b:includable id='main'>
    <!-- Custom rendering template -->
  </b:includable>
</b:widget>
```

Supported widget types:
- `Blog1` - Main blog posts
- `PopularPosts1` - Popular posts widget
- `Label1` - Category labels
- `HTML1-n` - Custom HTML widgets
- `ContactForm1` - Contact form

### 4. CTA Components

| Component | Position | Behavior |
|-----------|----------|----------|
| Primary CTA | Fixed bottom-right | "Get Free Counseling" button |
| Secondary CTA | Header/inline | "Apply Now" button |
| WhatsApp Button | Fixed bottom-left | Floating chat icon |

## Data Models

### Blog Post Data Structure (Blogger Variables)

```
Post {
  id: string              // <data:post.id/>
  title: string           // <data:post.title/>
  body: html              // <data:post.body/>
  url: string             // <data:post.url/>
  timestamp: datetime     // <data:post.timestamp/>
  lastUpdated: datetime   // <data:post.lastUpdatedISO8601/>
  author: {
    name: string          // <data:post.author.name/>
    url: string           // <data:post.author.profileUrl/>
  }
  labels: Label[]         // <b:loop values='data:post.labels' var='label'>
  thumbnailUrl: string    // <data:post.featuredImage/>
}
```

### Schema Markup Models

#### BlogPosting Schema
```json
{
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
    "name": "<data:blog.title/>"
  }
}
```

#### BreadcrumbList Schema
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {"@type": "ListItem", "position": 1, "name": "Home", "item": "<data:blog.homepageUrl/>"},
    {"@type": "ListItem", "position": 2, "name": "<data:post.title/>"}
  ]
}
```

#### FAQPage Schema (for FAQ sections)
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Question text",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Answer text"
      }
    }
  ]
}
```


## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

Based on the prework analysis, the following correctness properties have been identified:

### Property 1: XML Round-Trip Consistency
*For any* valid theme XML content, serializing the theme to a string and then parsing it back should produce an equivalent XML structure with identical content.
**Validates: Requirements 10.2, 10.4**

### Property 2: Single H1 Per Post
*For any* generated blog post HTML output, there should be exactly one H1 element present in the document.
**Validates: Requirements 3.1**

### Property 3: Semantic Element Presence
*For any* generated page HTML, the output should contain all required semantic HTML5 elements: header, main, article (for posts), nav, and footer.
**Validates: Requirements 3.2**

### Property 4: Heading Hierarchy Integrity
*For any* generated HTML with multiple headings, the heading levels should not skip (e.g., H1 followed by H3 without H2 is invalid).
**Validates: Requirements 3.3**

### Property 5: Required Meta Tags Present
*For any* generated page HTML, the head section should contain title, description, and robots meta tags.
**Validates: Requirements 3.4**

### Property 6: BlogPosting Schema Completeness
*For any* generated blog post HTML, the JSON-LD script should contain a valid BlogPosting schema with headline, datePublished, author, and publisher properties.
**Validates: Requirements 3.6**

### Property 7: BreadcrumbList Schema Structure
*For any* generated page with breadcrumbs, the JSON-LD should contain a valid BreadcrumbList schema with properly ordered itemListElement entries.
**Validates: Requirements 3.7**

### Property 8: Table of Contents Generation
*For any* blog post content containing H2-H6 headings, the generated TOC should contain links corresponding to each heading in document order.
**Validates: Requirements 4.3**

### Property 9: FAQ Schema Validity
*For any* FAQ section in a blog post, the JSON-LD should contain a valid FAQPage schema with Question and Answer entities.
**Validates: Requirements 4.5**

### Property 10: Date Display Consistency
*For any* blog post with a lastUpdated date different from publishDate, both dates should be displayed in the rendered output.
**Validates: Requirements 4.7**

### Property 11: Minimum Font Size Compliance
*For any* text element in the generated CSS, the computed font-size for body text should be at least 16px (1rem).
**Validates: Requirements 5.4**

### Property 12: Valid Blogger XML Structure
*For any* generated theme file, the XML should be valid with proper Blogger namespace declarations (xmlns:b, xmlns:data, xmlns:expr).
**Validates: Requirements 7.1, 10.1**

### Property 13: Theme Variable Exposure
*For any* generated theme XML, there should be Variable tags defined for colors, fonts, and layout options within the b:skin section.
**Validates: Requirements 7.2**

### Property 14: Widget Section Availability
*For any* generated theme XML, there should be b:section elements with ids for header, main/content, sidebar, and footer areas.
**Validates: Requirements 7.3**

### Property 15: Ad Container Height Reservation
*For any* ad placement container in the CSS, there should be a min-height property defined to prevent layout shift.
**Validates: Requirements 8.2**

### Property 16: Mobile Sidebar Ad Hiding
*For any* CSS media query targeting mobile viewports (max-width ≤ 768px), sidebar ad containers should have display: none or visibility: hidden.
**Validates: Requirements 8.3**

### Property 17: Text Contrast Ratio Compliance
*For any* text color and background color pair in the theme CSS, the contrast ratio should be at least 4.5:1.
**Validates: Requirements 9.1**

### Property 18: Focus Indicator Presence
*For any* interactive element (button, link, input) in the CSS, there should be a :focus or :focus-visible rule with visible styling.
**Validates: Requirements 9.2**

### Property 19: Image Alt Attribute Template
*For any* img element template in the theme, there should be an alt attribute (even if using Blogger variable substitution).
**Validates: Requirements 9.3**

### Property 20: Navigation ARIA Labels
*For any* nav element in the generated HTML, there should be an aria-label or aria-labelledby attribute.
**Validates: Requirements 9.4**

### Property 21: Lazy Loading Attribute
*For any* img element below the initial viewport in the template, the loading="lazy" attribute should be present.
**Validates: Requirements 2.4**

### Property 22: Font Display Swap
*For any* @font-face rule or Google Fonts link in the theme, font-display: swap should be specified.
**Validates: Requirements 2.5**

### Property 23: Touch Target Minimum Size
*For any* interactive element (button, link) in mobile CSS, the minimum dimensions should be 44x44 pixels.
**Validates: Requirements 1.4**


## Error Handling

### XML Parsing Errors
- Invalid XML characters must be escaped within CDATA sections
- Blogger variable syntax errors should be caught during template validation
- Missing required sections should produce clear error messages

### Runtime Graceful Degradation
- Missing featured images: Display placeholder or hide thumbnail container
- Empty labels: Hide label section rather than showing empty container
- Missing author info: Fall back to blog title as author
- JavaScript disabled: Core content remains accessible, only interactive features (TOC smooth scroll, mobile menu) are affected

### Widget Fallbacks
- If Popular Posts widget has no data: Hide section
- If custom HTML widget is empty: Collapse container
- If AdSense fails to load: Reserved space prevents layout shift

## Testing Strategy

### Dual Testing Approach

The theme will be tested using both unit tests and property-based tests to ensure comprehensive coverage.

#### Property-Based Testing Library
**Library:** fast-check (JavaScript/TypeScript)

Property-based tests will verify universal properties across generated outputs using random input generation.

#### Unit Testing Framework
**Framework:** Vitest

Unit tests will verify specific examples, edge cases, and integration points.

### Test Categories

#### 1. XML Structure Tests
- Validate theme XML against Blogger schema
- Verify namespace declarations
- Test CDATA escaping for special characters
- **Property tests:** XML round-trip, valid structure

#### 2. HTML Output Tests
- Verify semantic element presence
- Validate heading hierarchy
- Check meta tag generation
- **Property tests:** Single H1, semantic elements, heading hierarchy

#### 3. Schema Markup Tests
- Validate BlogPosting JSON-LD structure
- Verify BreadcrumbList generation
- Test FAQPage schema output
- **Property tests:** Schema completeness and validity

#### 4. CSS Validation Tests
- Verify color contrast ratios
- Check font-size minimums
- Validate responsive breakpoints
- **Property tests:** Contrast ratio, font size, touch targets

#### 5. Accessibility Tests
- Verify ARIA attributes
- Check focus indicators
- Validate alt text templates
- **Property tests:** ARIA labels, focus indicators, alt attributes

### Test Configuration
- Property-based tests: Minimum 100 iterations per property
- Each property test must reference the correctness property it implements using format: `**Feature: blogger-education-theme, Property {number}: {property_text}**`

### Test File Structure
```
tests/
├── xml/
│   ├── xml-structure.test.ts      # XML validation tests
│   └── xml-roundtrip.property.ts  # Property: XML round-trip
├── html/
│   ├── semantic-elements.test.ts  # Semantic HTML tests
│   └── heading-hierarchy.property.ts # Property: Heading hierarchy
├── schema/
│   ├── blogposting.test.ts        # BlogPosting schema tests
│   └── schema-validity.property.ts # Property: Schema completeness
├── css/
│   ├── accessibility.test.ts      # CSS accessibility tests
│   └── contrast-ratio.property.ts # Property: Contrast ratio
└── generators/
    ├── post-generator.ts          # Random post content generator
    ├── theme-generator.ts         # Theme variation generator
    └── css-generator.ts           # CSS rule generator
```
