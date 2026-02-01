# Portfolio Bento Grid

Portfolio website modern dengan desain Bento Grid menggunakan HTML dan Tailwind CSS dengan clean code architecture dan SEO optimization.

## 📋 Deskripsi

Website portfolio satu halaman dengan layout Bento Grid yang responsif dan modern. Menampilkan profil, tech stack, project showcase, dan link sosial media dalam kartu-kartu modular dengan sudut membulat dan shadow halus.

## ✨ Fitur

- **Bento Grid Layout** - Desain modular dengan kartu-kartu yang responsif
- **Profil & Foto** - Kartu besar untuk menampilkan informasi profil
- **Tech Stack Icons** - Kartu-kartu kecil untuk menampilkan teknologi yang dikuasai
- **Project Showcase** - Kartu persegi panjang untuk menampilkan portfolio project
- **Social Media Links** - Kartu untuk link ke berbagai platform sosial media
- **Responsive Design** - Layout otomatis menjadi satu kolom vertikal di mobile
- **Smooth Animations** - Hover effects dan transisi yang halus
- **Modern UI/UX** - Desain yang clean dan profesional
- **Clean Code Architecture** - File CSS dan JavaScript terpisah
- **SEO Optimized** - Meta tags lengkap dan structured data

## 🛠️ Teknologi

- HTML5 (Semantic)
- CSS3 (External stylesheet)
- JavaScript (ES6+)
- Tailwind CSS (via CDN)
- Font Awesome Icons
- Google Fonts (Inter)

## 🔍 SEO Features

Website ini dilengkapi dengan optimasi SEO lengkap:

### Meta Tags

- **Basic SEO**: Description, keywords, author, robots
- **Open Graph**: Untuk sharing di Facebook dan LinkedIn
- **Twitter Cards**: Untuk preview di Twitter
- **Canonical URL**: Mencegah duplicate content

### Structured Data (JSON-LD)

- Schema.org Person markup
- Rich snippets untuk search engines
- Knowledge graph optimization

### Semantic HTML

- Penggunaan tag `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`
- Proper heading hierarchy (H1, H2, H3)
- ARIA labels untuk accessibility

### Performance

- Preconnect untuk external resources
- Optimized loading strategy
- Lazy loading support

## 🚀 Cara Menggunakan

1. Clone atau download repository ini
2. Buka file `index.html` di browser
3. Customize konten sesuai kebutuhan Anda:
   - Ganti informasi profil di `index.html`
   - Update tech stack icons
   - Tambahkan project Anda
   - Perbarui link sosial media
   - Sesuaikan warna di `css/style.css`
   - Tambahkan fungsi JavaScript di `js/main.js`

## 📱 Responsiveness

Website ini sepenuhnya responsif:

- **Desktop** - Grid layout dengan multiple columns
- **Tablet** - Grid layout yang disesuaikan
- **Mobile** - Single column vertical layout

## 🎨 Customization

### Mengubah Warna

Edit bagian gradient di file HTML:

```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Menambah Project

Tambahkan kartu project baru dengan struktur:

```html
<div
  class="md:col-span-4 bento-card bg-white rounded-xl shadow-lg overflow-hidden project-card"
>
  <!-- Konten project kamu-->
</div>
```

### Mengubah Tech Stack

Ganti icon dan nama teknologi di bagian tech stack grid.

## 📄 Lisensi

**AG Web Store License**

Copyright © 2026 dev.agwebstore. All Rights Reserved.

- **Author**: dev.agwebstore
- **Developer**: dev.agwebstore
- **License Type**: Personal Use Only

⚠️ **Penting**:

- Proyek ini dilisensikan untuk **penggunaan pribadi** saja
- **TIDAK untuk diperjualbelikan** atau didistribusikan secara komersial
- Anda boleh menggunakan dan memodifikasi untuk proyek pribadi Anda
- Lihat file [LICENSE](LICENSE) untuk detail lengkap

## 👨‍💻 Author

**dev.agwebstore**

## 🙏 Acknowledgments

- Tailwind CSS untuk framework CSS yang powerful
- Font Awesome untuk icon library
- Google Fonts untuk typography

---

**Made with ❤️ by dev.agwebstore**
