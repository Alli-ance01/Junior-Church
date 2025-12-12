# RCCG Almighty Parish Junior Church Website

> A production-ready, accessible, performant website for RCCG Almighty Parish Junior Church - serving 100+ children weekly across 5 age groups.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

---

## 🎯 Project Overview

This is a **static website** designed for easy content management by non-technical church staff. Built with modern web standards, accessibility-first principles, and mobile-responsive design.

### Key Features
- ✅ **Fully Responsive** - Mobile-first design (320px to 4K)
- ✅ **Accessible** - WCAG AA compliant, screen reader optimized
- ✅ **Fast** - Lighthouse score >85, <3s load on 3G
- ✅ **SEO Optimized** - Complete meta tags, Open Graph, Twitter Cards
- ✅ **Easy Content Updates** - JSON-based content management
- ✅ **5 Age Groups** - Customized experiences for each department
- ✅ **Production Ready** - Error handling, loading states, graceful degradation

---

## 📂 Project Structure

```
rccg-junior-church/
├── index.html                 # Homepage
├── styles/
│   ├── variables.css         # Design system (colors, spacing, fonts)
│   ├── reset.css             # Modern CSS reset
│   ├── main.css              # Global styles, grid system, utilities
│   └── components/           # Component styles
│       ├── navigation.css
│       ├── buttons.css
│       ├── cards.css
│       └── forms.css
├── scripts/
│   ├── main.js               # Core orchestration
│   └── modules/
│       ├── error-handler.js  # Global error boundary
│       ├── navigation.js     # Mobile menu, keyboard nav
│       └── content-loader.js # Dynamic JSON content loading
├── data/                     # Editable content (JSON)
│   ├── events.json
│   ├── team.json
│   └── schedule.json
├── assets/
│   ├── images/               # Photos and graphics
│   └── icons/                # Favicons, logos
├── pages/                    # Additional pages
│   ├── about.html
│   ├── services.html
│   ├── departments.html
│   ├── events.html
│   ├── resources.html
│   ├── gallery.html
│   └── contact.html
├── CONTENT-GUIDE.md          # Non-technical update guide
└── README.md                 # This file
```

---

## 🚀 Quick Start

### Option 1: Simple Local Server (Recommended)

```powershell
# Navigate to project folder
cd "RCCG Junior Church\rccg-junior-church"

# Using Python (if installed)
python -m http.server 8000

# OR using Node.js npx
npx serve

# Open browser to:
# http://localhost:8000
```

### Option 2: Live Server (VS Code Extension)

1. Install "Live Server" extension in VS Code
2. Right-click `index.html`
3. Select "Open with Live Server"

### Option 3: Direct File Opening (Limited Features)

Double-click `index.html` (Note: Some features like JSON loading may not work due to CORS)

---

## 🎨 Design System

### Colors

| Age Group | Primary Color | Usage |
|-----------|--------------|-------|
| **Nursery (0-5)** | Coral `#FF9A9A` | Safe, nurturing |
| **Beginners (6-8)** | Yellow `#FFB84D` | Energetic, joyful |
| **Juniors (9-12)** | Turquoise `#20B2AA` | Adventurous, confident |
| **Intermediates (13-15)** | Purple `#9370DB` | Transitional, thoughtful |
| **Seniors (16-19)** | Royal Blue `#4169E1` | Leadership, maturity |
| **RCCG Brand** | Blue `#004080` / Gold `#FFD700` | Authority, glory |

### Typography

- **Headings:** Montserrat (modern, professional)
- **Body:** Open Sans (readable, warm)
- **Kids Sections:** Nunito (friendly, playful)

### Spacing

4px baseline grid system (`--space-1` through `--space-32`)

---

## 📝 Content Management

### For Non-Technical Staff

See **[CONTENT-GUIDE.md](CONTENT-GUIDE.md)** for detailed instructions on:
- Adding/editing events
- Updating team members
- Changing service times
- Managing images

### For Developers

All content is in `data/*.json` files:

```javascript
// data/events.json
{
  "events": [
    {
      "id": 1,
      "title": "Event Name",
      "date": "YYYY-MM-DD",
      "time": "HH:MM",
      "ageGroups": ["all" | "0-5" | "6-8" | "9-12" | "13-15" | "16-19"],
      "description": "Event description",
      "location": "Location name",
      "image": "path/to/image.jpg",
      "badge": "OPTIONAL_BADGE"
    }
  ]
}
```

---

## 🖼️ Image Optimization

### Before Uploading Images

1. **Format:** Use `.webp` with `.jpg` fallback
2. **Compression:** Use [TinyPNG](https://tinypng.com) or [Squoosh](https://squoosh.app)
3. **Dimensions:** Max 1200px width
4. **File Size:** Target <500KB per image
5. **Alt Text:** Always provide descriptive alt text

### Recommended Tools
- **Compression:** TinyPNG, Squoosh
- **Conversion:** CloudConvert (to .webp)
- **Editing:** Canva, Photopea

---

## ✅ Browser Support

| Browser | Version |
|---------|---------|
| Chrome | Last 2 versions ✅ |
| Firefox | Last 2 versions ✅ |
| Safari | Last 2 versions ✅ |
| Edge | Last 2 versions ✅ |
| Mobile Safari | iOS 12+ ✅ |
| Chrome Mobile | Android 5+ ✅ |

---

## 📊 Performance Targets

- **Lighthouse Performance:** >85
- **First Contentful Paint:** <1.5s
- **Time to Interactive:** <3s
- **Total Page Size:** <2MB
- **Mobile Load (3G):** <3s

---

## ♿ Accessibility Features

- **WCAG 2.1 Level AA** compliance
- **Keyboard Navigation** - Full site navigable without mouse
- **Screen Reader** - Optimized with ARIA landmarks and labels
- **Focus Management** - Clear focus indicators, proper tab order
- **Color Contrast** - All text meets 4.5:1 minimum ratio
- **Reduced Motion** - Respects prefers-reduced-motion
- **Skip Links** - Jump to main content

---

## 🚢 Deployment

### Recommended Platforms (Free Tier Available)

#### 1. Netlify (Recommended)
```powershell
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
cd rccg-junior-church
netlify deploy --prod
```

- ✅ Free SSL certificate
- ✅ Custom domain support
- ✅ Automatic deployments from Git
- ✅ Form handling

#### 2. Vercel
```powershell
# Install Vercel CLI
npm install -g vercel

# Deploy
cd rccg-junior-church
vercel --prod
```

#### 3. GitHub Pages
1. Create GitHub repository
2. Push code
3. Enable Pages in Settings
4. Site live at `username.github.io/repo-name`

### Custom Domain Setup

Once deployed, point your custom domain:
- **Recommended:** `juniorchurch.rccgalmighty.org.ng`
- Update DNS A record to hosting provider's IP
- Enable SSL (automatic with Netlify/Vercel)

---

## 🔧 Development

### Prerequisites
- Modern web browser
- Text editor (VS Code recommended)
- Basic knowledge of HTML/CSS (for customization)

### Local Development
```powershell
# Clone/download the project
cd rccg-junior-church

# Start local server
python -m http.server 8000

# Open browser
start http://localhost:8000
```

### Code Style
- **CSS:** BEM methodology (`.block__element--modifier`)
- **JavaScript:** ES6+, functional programming
- **HTML:** Semantic, accessible markup
- **Comments:** Explain WHY, not WHAT

---

## 📱 Testing Checklist

### Before Going Live

- [ ] **Validate HTML** - [W3C Validator](https://validator.w3.org)
- [ ] **Validate CSS** - [CSS Validator](https://jigsaw.w3.org/css-validator/)
- [ ] **Test Accessibility** - [axe DevTools](https://www.deque.com/axe/devtools/)
- [ ] **Run Lighthouse** - Chrome DevTools > Lighthouse
- [ ] **Test on Real Devices** - iPhone, Android phone, tablet
- [ ] **Check All Links** - Ensure no 404 errors
- [ ] **Test Forms** - Contact form submissions work
- [ ] **Verify JSON** - All content loading correctly
- [ ] **Check Images** - All images display, alt text present
- [ ] **Test Offline** - Error messages display gracefully

### Browser Testing
- [ ] Chrome (Windows/Mac)
- [ ] Firefox
- [ ] Safari (Mac/iOS)
- [ ] Edge
- [ ] Mobile browsers (Chrome, Safari)

---

## 🐛 Troubleshooting

### Events Not Loading
1. Check browser console (F12 > Console tab)
2. Verify `data/events.json` is valid JSON ([JSONLint](https://jsonlint.com))
3. Ensure web server is running (not opening file directly)

### Images Not Displaying
1. Check file paths match exactly (case-sensitive)
2. Verify images exist in `assets/images/` folder
3. Check image format (.jpg, .png, .webp supported)

### Mobile Menu Not Working
1. Ensure JavaScript files are loading
2. Check browser console for errors
3. Verify `scripts/modules/navigation.js` is loaded

---

## 📞 Support

### For Church Members
- **Email:** juniorchurch@rccgalmighty.org.ng
- **Phone:** Contact church office for assistance

### Content Updates
- See **[CONTENT-GUIDE.md](CONTENT-GUIDE.md)**
- Contact church admin team

---

## 📜 License

MIT License - Free to use, modify, and distribute

---

## 🙏 Acknowledgments

Built with ❤️ for RCCG Almighty Parish Junior Church

**Tech Stack:**
- HTML5, CSS3, JavaScript (ES6+)
- Google Fonts (Montserrat, Open Sans, Nunito)
- No frameworks - Pure, performant, maintainable code

---

**For God's Glory** ✨
