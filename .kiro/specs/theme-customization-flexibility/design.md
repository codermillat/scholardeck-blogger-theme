# Design Document: Theme Customization Flexibility

## Overview

This design enhances the existing Blogger Education Theme to become a universal, production-grade template that any user can customize for any niche. The key principle is **widget-based customization** - users build their site by adding/removing widgets through Blogger's Layout interface, rather than editing code.

The theme will provide:
- Modular homepage sections that collapse when empty
- Flexible header with multiple logo options
- Fully customizable footer with editable/removable credits
- Extended SEO options via widgets and documented code
- Theme Designer variables for colors, fonts, and layout

## Architecture

### Widget Section Strategy

```
┌─────────────────────────────────────────────────────────────┐
│                        HEADER                                │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │ Logo/Title  │  │ Primary Nav │  │ Secondary Nav/Search│  │
│  │ (Header1)   │  │ (LinkList)  │  │ (LinkList/Search)   │  │
│  └─────────────┘  └─────────────┘  └─────────────────────┘  │
├─────────────────────────────────────────────────────────────┤
│                    HOMEPAGE SECTIONS                         │
│  ┌─────────────────────────────────────────────────────────┐│
│  │ Hero Section (b:section id="hero") - HTML widget        ││
│  │ [Collapses if empty]                                    ││
│  └─────────────────────────────────────────────────────────┘│
│  ┌─────────────────────────────────────────────────────────┐│
│  │ Featured Section (b:section id="featured") - HTML widget││
│  │ [Collapses if empty]                                    ││
│  └─────────────────────────────────────────────────────────┘│
│  ┌─────────────────────────────────────────────────────────┐│
│  │ Stats Section (b:section id="stats") - HTML widget      ││
│  │ [Collapses if empty]                                    ││
│  └─────────────────────────────────────────────────────────┘│
│  ┌─────────────────────────────────────────────────────────┐│
│  │ Posts Section (b:section id="posts") - Blog widget      ││
│  │ [Always shows recent posts]                             ││
│  └─────────────────────────────────────────────────────────┘│
├─────────────────────────────────────────────────────────────┤
│                    CONTENT + SIDEBAR                         │
│  ┌───────────────────────────┐  ┌─────────────────────────┐ │
│  │ Main Content              │  │ Sidebar                 │ │
│  │ (Blog1)                   │  │ (Multiple widgets)      │ │
│  │                           │  │ [Collapses if empty]    │ │
│  └───────────────────────────┘  └─────────────────────────┘ │
├─────────────────────────────────────────────────────────────┤
│                        FOOTER                                │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────────┐│
│  │ Column 1 │ │ Column 2 │ │ Column 3 │ │ Column 4         ││
│  │(LinkList)│ │(LinkList)│ │(LinkList)│ │(HTML - Contact)  ││
│  └──────────┘ └──────────┘ └──────────┘ └──────────────────┘│
│  ┌─────────────────────────────────────────────────────────┐│
│  │ Footer Credits (Text widget) - Editable/Deletable       ││
│  └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

### Section Collapsing Logic

Each optional section uses Blogger's conditional rendering:

```xml
<b:section id="hero" class="hero-section" showaddelement="yes">
  <!-- Section only renders if it contains widgets -->
  <!-- CSS handles visual collapse when empty -->
</b:section>
```

Combined with CSS:
```css
.hero-section:empty { display: none; }
```

## Components and Interfaces

### 1. Header Component (Enhanced)

**File:** `src/sections/header.ts`

```typescript
interface HeaderConfig {
  logoMode: 'image' | 'text' | 'both';
  showTagline: boolean;
  navPosition: 'inline' | 'below';
}

// Functions to implement:
createHeaderSection(): XmlElement
createLogoWidget(): XmlElement  // Supports image/text/both modes
createPrimaryNavSection(): XmlElement
createSecondaryNavSection(): XmlElement
createMobileNavigation(): XmlElement
```

**Logo Display Logic:**
```xml
<b:widget id="Header1" type="Header">
  <b:includable id="main">
    <!-- Image logo if uploaded -->
    <b:if cond="data:useImage">
      <img expr:src="data:sourceUrl" expr:alt="data:title"/>
    <b:else/>
      <!-- Text logo fallback -->
      <span class="site-title"><data:title/></span>
    </b:if>
  </b:includable>
</b:widget>
```

### 2. Homepage Sections (Modular)

**File:** `src/sections/homepage.ts`

Each homepage section is an independent b:section that:
- Accepts widgets via Layout
- Collapses when empty
- Has default content that shows only if widget is empty

```typescript
createHeroSection(): XmlElement      // b:section id="hero"
createFeaturedSection(): XmlElement  // b:section id="featured"
createStatsSection(): XmlElement     // b:section id="stats"
createPostsSection(): XmlElement     // b:section id="latest-posts"
```

### 3. Footer Component (Enhanced)

**File:** `src/sections/footer.ts`

```typescript
createFooterSection(): XmlElement
createFooterColumnSection(id: string): XmlElement  // Multiple columns
createFooterCreditsWidget(): XmlElement  // Editable Text widget
createCopyrightSection(): XmlElement  // Dynamic year
```

**Credits Widget Structure:**
```xml
<b:section id="footer-credits" showaddelement="yes">
  <b:widget id="Text2" type="Text">
    <b:includable id="main">
      <b:if cond="data:content">
        <div class="footer-credits">
          <data:content/>
        </div>
      </b:if>
      <!-- No default text - completely user controlled -->
    </b:includable>
  </b:widget>
</b:section>
```

### 4. SEO Extensions

**File:** `src/sections/head.ts`

```typescript
createCustomSeoSection(): XmlElement  // HTML widget in head
generateSeoComments(): string  // Documented code comments
```

**SEO Widget in Head:**
```xml
<!-- 
  ============================================
  CUSTOM SEO TAGS SECTION
  ============================================
  Add your custom meta tags, verification codes, and SEO elements here.
  
  EXAMPLES:
  
  Google Search Console Verification:
  <meta name="google-site-verification" content="YOUR_CODE_HERE"/>
  
  Bing Webmaster Verification:
  <meta name="msvalidate.01" content="YOUR_CODE_HERE"/>
  
  Pinterest Verification:
  <meta name="p:domain_verify" content="YOUR_CODE_HERE"/>
  
  Custom Meta Keywords (for older search engines):
  <meta name="keywords" content="keyword1, keyword2, keyword3"/>
  
  Author Meta Tag:
  <meta name="author" content="Your Name"/>
  
  Geo Tags (for local SEO):
  <meta name="geo.region" content="BD"/>
  <meta name="geo.placename" content="Dhaka"/>
  ============================================
-->
<b:section id="custom-seo" class="custom-seo-section">
  <b:widget id="HTML6" type="HTML">
    <b:includable id="main">
      <data:content/>
    </b:includable>
  </b:widget>
</b:section>
```

### 5. Theme Variables (Enhanced)

**File:** `src/theme/variables.ts`

```typescript
interface ThemeVariableGroup {
  name: string;
  variables: ThemeVariable[];
}

// Variable groups:
// - Colors (primary, secondary, accent, background, text)
// - Typography (heading font, body font, base size)
// - Layout (sidebar position, content width, spacing)
// - Features (show hero, show featured, show stats)

createAllThemeVariables(): XmlElement[]
createColorVariables(): XmlElement[]
createTypographyVariables(): XmlElement[]
createLayoutVariables(): XmlElement[]
```

**New Variables to Add:**
```xml
<Variable name="layout.sidebarPosition" description="Sidebar Position" type="string" default="right" value="right"/>
<Variable name="layout.contentWidth" description="Content Width" type="string" default="normal" value="normal"/>
<Variable name="layout.showHero" description="Show Hero Section" type="string" default="true" value="true"/>
<Variable name="layout.showFeatured" description="Show Featured Section" type="string" default="true" value="true"/>
<Variable name="layout.showStats" description="Show Stats Section" type="string" default="true" value="true"/>
```

## Data Models

### Widget Section Configuration

```typescript
interface WidgetSection {
  id: string;
  class: string;
  showAddElement: boolean;  // Allow adding widgets via Layout
  maxWidgets?: number;      // Optional limit
  preferredWidgetTypes?: string[];  // Suggested widget types
}

// Homepage sections
const homepageSections: WidgetSection[] = [
  { id: 'hero', class: 'hero-section', showAddElement: true },
  { id: 'featured', class: 'featured-section', showAddElement: true },
  { id: 'stats', class: 'stats-section', showAddElement: true },
  { id: 'latest-posts', class: 'posts-section', showAddElement: true },
];

// Footer sections
const footerSections: WidgetSection[] = [
  { id: 'footer-col-1', class: 'footer-column', showAddElement: true },
  { id: 'footer-col-2', class: 'footer-column', showAddElement: true },
  { id: 'footer-col-3', class: 'footer-column', showAddElement: true },
  { id: 'footer-col-4', class: 'footer-column', showAddElement: true },
  { id: 'footer-credits', class: 'footer-credits', showAddElement: true },
];
```

### Theme Variable Schema

```typescript
interface ThemeVariable {
  name: string;
  description: string;
  type: 'color' | 'font' | 'length' | 'string';
  default: string;
  group?: string;
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Widget Sections Exist for All Customizable Areas

*For any* generated theme XML, the output SHALL contain b:section elements with IDs for: hero, featured, stats, latest-posts, sidebar, footer-col-1, footer-col-2, footer-col-3, footer-col-4, footer-credits, and custom-seo.

**Validates: Requirements 1.1, 2.1, 4.1, 9.1, 10.1, 12.1**

### Property 2: Footer Credits Widget is Editable

*For any* generated theme XML, the footer-credits section SHALL contain a Text or HTML widget that renders only when data:content is non-empty, with no hardcoded default attribution text.

**Validates: Requirements 2.2, 2.3**

### Property 3: Header Supports Multiple Logo Modes

*For any* generated theme XML, the Header widget SHALL contain conditional logic (b:if) to display either an image logo (when data:useImage is true) or text logo (blog title), with proper alt attributes on images.

**Validates: Requirements 3.1, 3.2, 3.3, 3.4**

### Property 4: Navigation Sections Use Proper Structure

*For any* generated theme XML, navigation LinkList widgets SHALL be wrapped in nav elements with role="navigation" and aria-label attributes.

**Validates: Requirements 3.5, 3.6**

### Property 5: Theme Variables Include Layout Options

*For any* generated theme XML, the b:skin section SHALL contain Variable elements for: sidebar position, content width, and section visibility toggles.

**Validates: Requirements 8.1, 8.2, 8.3, 8.5**

### Property 6: SEO Documentation Comments Exist

*For any* generated theme XML, the head section SHALL contain XML comments documenting how to add: Google/Bing/Pinterest verification codes, custom meta keywords, author tags, and geo tags.

**Validates: Requirements 12.3, 12.4, 12.5, 12.6**

### Property 7: Sidebar Collapses When Empty

*For any* generated theme XML, the sidebar section SHALL have CSS rules or conditional logic that hides the sidebar and expands main content when the sidebar contains no widgets.

**Validates: Requirements 4.3**

## Error Handling

### Empty Widget Sections
- Sections with no widgets collapse via CSS `:empty` selector
- No placeholder text or "Add widget here" messages in production

### Missing Logo Image
- Fallback to styled text logo using blog title
- No broken image icons

### Invalid Theme Variables
- CSS custom properties have fallback values
- Invalid values don't break layout

## Testing Strategy

### Property-Based Testing (fast-check)

Each correctness property will be implemented as a property-based test:

1. **Widget Sections Test**: Generate theme XML, parse it, verify all required section IDs exist
2. **Footer Credits Test**: Verify footer-credits section structure has no hardcoded text
3. **Header Logo Test**: Verify Header widget has b:if conditional for image/text modes
4. **Navigation Test**: Verify nav elements have proper ARIA attributes
5. **Theme Variables Test**: Parse b:skin, verify all required Variable elements exist
6. **SEO Comments Test**: Verify head section contains documentation comments
7. **Sidebar Collapse Test**: Verify CSS or conditional logic for sidebar hiding

### Unit Tests

- Test individual component generators
- Test variable creation functions
- Test XML serialization

### Integration Tests

- Generate complete theme and validate structure
- Upload to Blogger and verify Layout interface shows correct sections
