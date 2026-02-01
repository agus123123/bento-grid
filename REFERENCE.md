# Clean Code Reference Guide

## 📚 Quick Reference untuk Pengembangan

### CSS Class Naming Convention

#### Bento Cards

```css
.bento-card              /* Base card style */
.bento-card:hover        /* Hover effect */
```

#### Skill Badges

```css
.skill-badge             /* Base badge */
.skill-badge-purple      /* Purple variant */
.skill-badge-blue        /* Blue variant */
.skill-badge-pink        /* Pink variant */
```

#### Tech Tags

```css
.tech-tag                /* Base tag */
.tech-tag-blue           /* Blue tech tag */
.tech-tag-green          /* Green tech tag */
.tech-tag-purple         /* Purple tech tag */
.tech-tag-orange         /* Orange tech tag */
.tech-tag-yellow         /* Yellow tech tag */
.tech-tag-cyan           /* Cyan tech tag */
.tech-tag-indigo         /* Indigo tech tag */
```

#### Project Headers

```css
.project-header-purple   /* Purple gradient */
.project-header-pink     /* Pink gradient */
.project-header-cyan     /* Cyan gradient */
```

---

## 🎨 Color Palette

### Primary Gradient

```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Badge Colors

| Color  | Background | Text      |
| ------ | ---------- | --------- |
| Purple | `#ede9fe`  | `#7c3aed` |
| Blue   | `#dbeafe`  | `#2563eb` |
| Pink   | `#fce7f3`  | `#db2777` |
| Green  | `#d1fae5`  | `#059669` |
| Orange | `#fed7aa`  | `#ea580c` |
| Yellow | `#fef3c7`  | `#d97706` |
| Cyan   | `#cffafe`  | `#0891b2` |
| Indigo | `#e0e7ff`  | `#4f46e5` |

---

## 🔧 JavaScript Functions

### Initialization

```javascript
init(); // Main initialization
initSmoothScroll(); // Smooth scrolling
initProfileAnimation(); // Profile animation
initLazyLoading(); // Lazy load images
```

### Event Handlers

```javascript
handleSmoothScroll(event); // Smooth scroll handler
handleImageIntersection(entries); // Lazy load handler
handleScrollButton(); // Scroll button visibility
```

### Utilities

```javascript
validateEmail(email); // Email validation
trackProjectClick(projectName); // Analytics tracking
trackSocialClick(platform); // Social tracking
scrollToTop(); // Scroll to top
```

---

## 📝 HTML Semantic Structure

```html
<body>
  <a href="#main-content" class="sr-only">Skip to content</a>

  <div class="max-w-7xl mx-auto">
    <header>
      <!-- Page header -->
    </header>

    <main id="main-content">
      <section aria-label="Portfolio sections">
        <article><!-- Profile --></article>
        <section aria-label="Technologies">
          <article><!-- Tech item --></article>
        </section>
        <section aria-label="Projects">
          <article><!-- Project --></article>
        </section>
        <section aria-label="Social media links">
          <a><!-- Social link --></a>
        </section>
      </section>
    </main>

    <footer>
      <!-- Page footer -->
    </footer>
  </div>
</body>
```

---

## 🎯 SEO Meta Tags Template

### Basic SEO

```html
<meta name="description" content="Your description (max 160 chars)" />
<meta name="keywords" content="keyword1, keyword2, keyword3" />
<meta name="author" content="Your Name" />
<meta name="robots" content="index, follow" />
<link rel="canonical" href="https://yourwebsite.com" />
```

### Open Graph

```html
<meta property="og:type" content="website" />
<meta property="og:title" content="Your Title" />
<meta property="og:description" content="Your Description" />
<meta property="og:url" content="https://yourwebsite.com" />
<meta property="og:image" content="https://yourwebsite.com/image.jpg" />
```

### Twitter Cards

```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Your Title" />
<meta name="twitter:description" content="Your Description" />
<meta name="twitter:image" content="https://yourwebsite.com/image.jpg" />
```

---

## 🚀 Common Tasks

### Menambah Project Baru

1. **Copy template project card** di `index.html`
2. **Update konten:**
   - Icon: `<i class="fas fa-your-icon">`
   - Title: `<h3>Project Name</h3>`
   - Description: `<p>Project description</p>`
   - Tech tags: `<span class="tech-tag tech-tag-blue">Tech</span>`

3. **Update aria-label:**
   ```html
   <button aria-label="View Your Project Name project"></button>
   ```

### Menambah Tech Stack Icon

1. **Copy template tech card** di `index.html`
2. **Update icon:**
   ```html
   <i class="fab fa-your-tech text-5xl md:text-6xl text-color-600"></i>
   <p>Tech Name</p>
   ```

### Mengubah Warna Tema

1. **Edit `css/style.css`**
2. **Update gradient:**

   ```css
   body {
     background: linear-gradient(135deg, #newcolor1 0%, #newcolor2 100%);
   }

   .gradient-text {
     background: linear-gradient(135deg, #newcolor1 0%, #newcolor2 100%);
   }
   ```

### Menambah Fungsi JavaScript

1. **Edit `js/main.js`**
2. **Tambah fungsi dengan JSDoc:**

   ```javascript
   /**
    * Description of your function
    * @param {type} paramName - Parameter description
    * @returns {type} - Return value description
    */
   function yourFunction(paramName) {
     // Your code here
   }
   ```

3. **Panggil di `init()`:**
   ```javascript
   function init() {
     // ... existing code
     yourFunction();
   }
   ```

---

## ♿ Accessibility Checklist

- [ ] Alt text pada semua gambar
- [ ] ARIA labels pada interactive elements
- [ ] Proper heading hierarchy (H1 → H2 → H3)
- [ ] Skip to content link
- [ ] Focus states visible
- [ ] Keyboard navigation works
- [ ] Color contrast sufficient
- [ ] Screen reader friendly

---

## 📊 Performance Checklist

- [ ] External CSS/JS files
- [ ] Preconnect to external domains
- [ ] Image lazy loading
- [ ] Minify CSS/JS (production)
- [ ] Optimize images
- [ ] Enable browser caching
- [ ] Use CDN for libraries
- [ ] Compress files (gzip)

---

## 🔍 SEO Checklist

- [ ] Descriptive title tag
- [ ] Meta description (max 160 chars)
- [ ] Keywords meta tag
- [ ] Canonical URL
- [ ] Open Graph tags
- [ ] Twitter Card tags
- [ ] Structured data (JSON-LD)
- [ ] Semantic HTML
- [ ] Alt text on images
- [ ] Mobile-friendly
- [ ] Fast page load
- [ ] HTTPS (production)

---

## 📱 Responsive Breakpoints

```css
/* Mobile First Approach */

/* Mobile: Default (< 768px) */
.element {
  /* Mobile styles */
}

/* Tablet: 768px and up */
@media (min-width: 768px) {
  .element {
    /* Tablet styles */
  }
}

/* Desktop: 1024px and up */
@media (min-width: 1024px) {
  .element {
    /* Desktop styles */
  }
}
```

---

## 🎨 Tailwind CSS Classes Used

### Layout

- `grid`, `grid-cols-1`, `md:grid-cols-12`
- `flex`, `flex-col`, `items-center`, `justify-center`
- `gap-4`, `md:gap-6`
- `p-4`, `p-6`, `md:p-8`

### Spacing

- `mb-2`, `mb-4`, `mb-6`, `mb-8`
- `mt-2`, `mt-6`
- `mx-auto`

### Typography

- `text-xl`, `text-2xl`, `text-3xl`, `text-4xl`, `text-5xl`
- `font-bold`, `font-semibold`
- `text-white`, `text-gray-600`, `text-gray-700`

### Colors

- `bg-white`, `bg-gray-900`
- `bg-purple-600`, `bg-blue-600`, `bg-red-600`
- `text-purple-700`, `text-blue-700`

### Effects

- `rounded-xl`, `rounded-full`
- `shadow-lg`
- `hover:bg-gray-100`

---

## 🛠️ Development Workflow

1. **Planning**
   - Sketch layout
   - Define color scheme
   - List features

2. **HTML Structure**
   - Semantic elements
   - Proper hierarchy
   - Accessibility attributes

3. **CSS Styling**
   - Organize sections
   - Reusable classes
   - Responsive design

4. **JavaScript Functionality**
   - Modular functions
   - Event handlers
   - Documentation

5. **Testing**
   - Cross-browser
   - Responsive
   - Accessibility
   - Performance

6. **Optimization**
   - Minify files
   - Optimize images
   - SEO check

7. **Deployment**
   - Upload files
   - Test live
   - Monitor performance

---

## 📚 Resources

### Documentation

- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Font Awesome Icons](https://fontawesome.com/icons)
- [MDN Web Docs](https://developer.mozilla.org/)
- [Schema.org](https://schema.org/)

### Tools

- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [W3C Validator](https://validator.w3.org/)
- [WAVE Accessibility](https://wave.webaim.org/)
- [Google Rich Results Test](https://search.google.com/test/rich-results)

---

**Quick Reference by aguspurwanto**  
**AG Web Store License**
