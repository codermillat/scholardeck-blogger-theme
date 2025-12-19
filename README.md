# ScholarDeck - Blogger Theme

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Blogger](https://img.shields.io/badge/Platform-Blogger-orange.svg)](https://www.blogger.com)

A modular, SEO-optimized, production-ready Blogger theme designed for any niche. Build magazine-style sites, classic blogs, portfolios, or business websites using Blogger's native Layout interface.

**[Live Demo](https://scholardeck.blogspot.com)** | **[Documentation](#documentation)** | **[Installation](#installation)**

![ScholarDeck Theme Preview](https://via.placeholder.com/1200x630/1a365d/ffffff?text=ScholarDeck+Blogger+Theme)

## ✨ Features

### 🎨 Fully Customizable
- **Modular Homepage** - Add/remove hero, featured, stats, and posts sections via Layout
- **Flexible Footer** - 4 independent column sections + editable credits
- **Multiple Logo Modes** - Image logo, text logo, or both
- **Theme Designer Support** - Customize colors, fonts, and layout without code

### 🔍 SEO Optimized
- **Schema.org Markup** - BlogPosting, BreadcrumbList, Organization, FAQ schemas
- **Open Graph Tags** - Perfect social media sharing
- **Twitter Cards** - Optimized Twitter previews
- **Semantic HTML5** - Proper heading hierarchy and landmark roles
- **Canonical URLs** - Prevent duplicate content issues

### ⚡ Performance First
- **Lazy Loading** - Native image lazy loading
- **Font Display Swap** - No invisible text during font loading
- **Minimal JavaScript** - Only essential scripts included
- **CSS Optimization** - Efficient selectors, minimal specificity
- **CLS Prevention** - Reserved ad container heights

### ♿ Accessible
- **WCAG 2.1 Compliant** - 4.5:1 contrast ratio for text
- **Keyboard Navigation** - Full keyboard support with visible focus
- **ARIA Labels** - Proper landmark roles and labels
- **Touch Targets** - Minimum 44x44px touch targets

### 📱 Responsive Design
- **Mobile First** - Optimized for all screen sizes
- **Hamburger Menu** - Slide-out navigation on mobile
- **Collapsible Sidebar** - Auto-hides on mobile, expands content
- **Responsive Images** - Scale within containers

## 📦 Installation

### Quick Install

1. Download `scholardeck-theme.xml` from the [dist folder](./dist/)
2. Go to **Blogger Dashboard** → **Theme** → **Customize** → **Edit HTML**
3. Select all existing code and delete it
4. Paste the contents of `scholardeck-theme.xml`
5. Click **Save**

### From Source

```bash
# Clone the repository
git clone https://github.com/codermillat/scholardeck-blogger-theme.git
cd scholardeck-blogger-theme

# Install dependencies
npm install

# Generate the theme
npm run generate

# Theme will be at dist/scholardeck-theme.xml
```

## 🎯 Quick Start

After installing the theme:

1. **Add Your Logo**
   - Go to **Layout** → Find **Header** section
   - Click on the Header widget → Upload your logo image
   - Or leave empty for text-only logo

2. **Customize Navigation**
   - Go to **Layout** → Find **Primary Navigation** section
   - Add a **Link List** widget with your menu items

3. **Configure Homepage**
   - Go to **Layout** → Find **Hero**, **Featured**, **Stats** sections
   - Add **HTML/JavaScript** widgets with your content
   - Empty sections automatically collapse

4. **Set Up Footer**
   - Go to **Layout** → Find **Footer Column 1-4** sections
   - Add **Link List** or **HTML** widgets as needed

5. **Customize Colors**
   - Go to **Theme** → **Customize** → **Advanced**
   - Adjust primary, secondary, accent colors
   - Change fonts for headings and body

## 📐 Theme Structure

```
┌─────────────────────────────────────────────────────────────┐
│                        HEADER                                │
│  [Logo/Title]  [Primary Nav]  [Secondary Nav/Search]        │
├─────────────────────────────────────────────────────────────┤
│                    HOMEPAGE SECTIONS                         │
│  [Hero Section]        - Collapsible                        │
│  [Featured Section]    - Collapsible                        │
│  [Stats Section]       - Collapsible                        │
│  [Latest Posts]        - Always visible                     │
├─────────────────────────────────────────────────────────────┤
│                    CONTENT + SIDEBAR                         │
│  [Main Content]                    [Sidebar - Collapsible]  │
├─────────────────────────────────────────────────────────────┤
│                        FOOTER                                │
│  [Column 1] [Column 2] [Column 3] [Column 4]                │
│  [Footer Credits - Editable/Removable]                      │
│  [Copyright]                                                 │
└─────────────────────────────────────────────────────────────┘
```

## 🔧 Widget Sections

| Section ID | Purpose | Collapsible |
|------------|---------|-------------|
| `header` | Logo and navigation | No |
| `hero` | Welcome banner, CTA | Yes |
| `featured` | Featured content | Yes |
| `stats` | Trust indicators | Yes |
| `latest-posts` | Recent blog posts | No |
| `main-content` | Blog posts/pages | No |
| `sidebar` | Widgets column | Yes |
| `footer-col-1` to `footer-col-4` | Footer columns | Yes |
| `footer-credits` | Site credits | Yes |
| `ad-header` | Header ad slot | Yes |
| `ad-in-content` | In-content ad | Yes |
| `ad-footer` | Footer ad slot | Yes |
| `custom-seo` | Custom SEO tags | Yes |

## 🎨 Theme Variables

Customize these in **Theme** → **Customize** → **Advanced**:

### Colors
- `color.primary` - Primary brand color
- `color.secondary` - Secondary/accent color
- `color.background` - Page background
- `color.backgroundAlt` - Alternate background
- `color.text` - Main text color
- `color.textMuted` - Secondary text color

### Typography
- `font.body` - Body text font
- `font.heading` - Heading font

### Layout
- `layout.sidebarPosition` - left, right, or none
- `layout.contentWidth` - normal, wide, or full



## 🔍 SEO Features

### Built-in Schema Markup
- **BlogPosting** - For individual blog posts
- **BreadcrumbList** - Navigation breadcrumbs
- **Organization** - Site/brand information
- **WebSite** - Site-wide search action
- **FAQPage** - For FAQ content

### Meta Tags
- Dynamic title tags
- Meta descriptions from post snippets
- Canonical URLs
- Robots directives (index/noindex)
- Open Graph tags
- Twitter Card tags

### Custom SEO Section
Add custom meta tags via Layout:
1. Go to **Layout** → Find **custom-seo** section
2. Add **HTML/JavaScript** widget
3. Add your verification codes, keywords, etc.

Example custom tags:
```html
<!-- Google Search Console -->
<meta name="google-site-verification" content="YOUR_CODE"/>

<!-- Bing Webmaster -->
<meta name="msvalidate.01" content="YOUR_CODE"/>

<!-- Custom Keywords -->
<meta name="keywords" content="your, keywords, here"/>
```

## 📱 Responsive Breakpoints

| Breakpoint | Width | Layout |
|------------|-------|--------|
| Mobile | < 768px | Single column, hamburger menu |
| Tablet | 768px - 1023px | Two columns, adapted spacing |
| Desktop | ≥ 1024px | Full layout with sidebar |

## 🛠️ Development

### Prerequisites
- Node.js 18+
- npm 9+

### Setup
```bash
npm install
```

### Commands
```bash
# Build TypeScript
npm run build

# Generate theme XML
npm run generate

# Run tests
npm run test

# Watch tests
npm run test:watch
```

### Project Structure
```
scholardeck-blogger-theme/
├── src/
│   ├── css/           # Stylesheet generation
│   ├── sections/      # Theme section components
│   ├── theme/         # Theme assembly & variables
│   ├── xml/           # XML builder utilities
│   ├── generate-theme.ts
│   └── index.ts
├── tests/             # Property-based tests
├── dist/              # Generated theme XML
├── package.json
└── README.md
```

## 🧪 Testing

The theme includes comprehensive property-based tests using [fast-check](https://github.com/dubzzz/fast-check):

- XML structure validation
- Schema.org markup verification
- Accessibility compliance
- CSS property validation
- Widget section existence
- SEO documentation presence

Run tests:
```bash
npm run test
```

## 📄 License

MIT License - see [LICENSE](LICENSE) file.

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests (`npm run test`)
5. Submit a pull request

## 🙏 Credits

Created by [@codermillat](https://github.com/codermillat)

---

**[⬆ Back to Top](#scholardeck---blogger-theme)**
