# 🖼️ Image Asset Guide

This guide documents all images needed for the RCCG Junior Church website and how to create/optimize them.

---

## 📁 Image Directory Structure

```
assets/
├── images/
│   ├── age-groups/        # Age department photos
│   │   ├── nursery.jpg
│   │   ├── beginners.jpg
│   │   ├── juniors.jpg
│   │   ├── intermediates.jpg
│   │   └── seniors.jpg
│   ├── events/            # Event photos
│   │   ├── sunday-service.jpg
│   │   ├── celebration.jpg
│   │   ├── storytime.jpg
│   │   └── ...
│   ├── team/              # Staff photos
│   │   ├── pastor-david.jpg
│   │   ├── grace-okafor.jpg
│   │   └── ...
│   ├── og-image.jpg       # Social media share image
│   └── twitter-card.jpg   # Twitter share image
└── icons/
    ├── logo.svg           # Main logo
    ├── favicon-16x16.png
    ├── favicon-32x32.png
    ├── apple-touch-icon.png
    └── icon-*.png         # PWA icons (various sizes)
```

---

## 🎨 Required Images

### 1. Age Group Photos (5 images)

**Purpose:** Homepage department cards

**Specifications:**
- **Dimensions:** 800x480px (5:3 aspect ratio)
- **Format:** JPG or WebP
- **File Size:** < 150KB each
- **Subjects:** Children in age-appropriate church activities

| File | Age Group | Scene Suggestions |
|------|-----------|-------------------|
| `nursery.jpg` | 0-5 years | Toddlers in colorful classroom, Bible story time |
| `beginners.jpg` | 6-8 years | Children in Sunday school, hands raised, excited |
| `juniors.jpg` | 9-12 years | Preteens in group Bible study, taking notes |
| `intermediates.jpg` | 13-15 years | Teenagers in worship, casual seating |
| `seniors.jpg` | 16-19 years | Young adults in leadership training, discussion |

**How to Create:**
1. Take photos during actual church services (get parental consent!)
2. Use natural, bright lighting
3. Capture genuine joy and engagement
4. Include diverse group of children
5. Compress with TinyPNG before uploading

---

### 2. Event Photos (Variable)

**Purpose:** Events page and homepage event cards

**Specifications:**
- **Dimensions:** 800x480px (5:3 aspect ratio)
- **Format:** JPG or WebP
- **File Size:** < 200KB each

**Naming Convention:** `event-name.jpg` (use hyphens, lowercase)

Examples:
- `sunday-service.jpg`
- `christmas-party.jpg`
- `family-fun-day.jpg`

---

### 3. Team Member Photos (8-15 images)

**Purpose:** About/Team page staff directory

**Specifications:**
- **Dimensions:** 500x500px (1:1 square ratio)
- **Format:** JPG
- **File Size:** < 100KB each
- **Background:** Neutral or church setting
- **Style:** Professional headshots, smiling

**Naming Convention:** `firstname-lastname.jpg`

**Photography Tips:**
- Use natural light or soft studio lighting
- Plain background (gray, white, or church backdrop)
- Head and shoulders framing
- Consistent style across all photos

---

### 4. Social Media Share Images

#### Open Graph Image (Facebook/LinkedIn)

**File:** `assets/images/og-image.jpg`

**Specifications:**
- **Dimensions:** 1200x630px
- **Format:** JPG
- **File Size:** < 300KB
- **Safe Zone:** Keep important elements in center 1200x600px
- **Text:** Readable at small sizes

**Design Elements:**
- RCCG logo
- Church name: "RCCG Almighty Parish Junior Church"
- Tagline: "Growing in Grace Together"
- Brand colors (blue #004080, gold #FFD700)
- Happy children image (background)

#### Twitter Card Image

**File:** `assets/images/twitter-card.jpg`

**Specifications:**
- **Dimensions:** 1200x675px (16:9 ratio)
- **Format:** JPG
- **File Size:** < 300KB

---

### 5. Logo & Icons

#### Main Logo

**File:** `assets/icons/logo.svg`

**Specifications:**
- **Format:** SVG (vector) or PNG
- **Size:** Scalable (SVG) or 512x512px (PNG)
- **Colors:** RCCG blue (#004080) and gold (#FFD700)
- **Background:** Transparent

**Design Elements:**
- RCCG dove or church symbol
- Text: "RCCG Junior Church" (optional)
- Clean, recognizable at small sizes

#### Favicons

Create in multiple sizes for different devices:

| File | Size | Usage |
|------|------|-------|
| `favicon-16x16.png` | 16x16px | Browser tabs |
| `favicon-32x32.png` | 32x32px | Browser tabs (retina) |
| `apple-touch-icon.png` | 180x180px | iOS home screen |

**Tool:** Use [RealFaviconGenerator](https://realfavicongenerator.net) to create all sizes automatically.

#### PWA Icons

For add-to-home-screen functionality:

- `icon-72x72.png`
- `icon-96x96.png`
- `icon-128x128.png`
- `icon-144x144.png`
- `icon-152x152.png`
- `icon-192x192.png`
- `icon-384x384.png`
- `icon-512x512.png`

**Tool:** Use [PWA Asset Generator](https://www.pwabuilder.com/imageGenerator) or Canva.

---

## 🛠️ Image Optimization Workflow

### Step 1: Prepare Image
1. Open in photo editor (Canva, Photoshop, GIMP, Photopea)
2. Crop to required dimensions
3. Adjust brightness/contrast if needed
4. Export as JPG (quality 80-90%)

### Step 2: Compress
1. Go to [TinyPNG.com](https://tinypng.com) OR [Squoosh.app](https://squoosh.app)
2. Upload image
3. Download compressed version
4. Verify file size is under target

### Step 3: Convert to WebP (Optional, Advanced)
1. Go to [CloudConvert](https://cloudconvert.com)
2. Convert JPG → WebP
3. Compare file sizes
4. Use WebP if significantly smaller

### Step 4: Add Alt Text
When adding to HTML, ALWAYS include descriptive alt text:

```html
<img 
  src="assets/images/age-groups/nursery.jpg" 
  alt="Happy toddlers sitting in circle during Bible storytime in the nursery classroom"
  loading="lazy">
```

---

## 📸 Photography Best Practices

### For Church Events
1. **Get Permission:** Always get parental consent before photographing children
2. **Natural Moments:** Capture genuine joy and engagement
3. **Lighting:** Use natural light when possible
4. **Focus:** Keep children's faces in focus
5. **Diversity:** Show the diversity of your church community
6. **Safety:** Blur faces of children whose parents declined consent

### Copyright & Licensing
- **Use Original Photos:** Always use photos taken by your church
- **Stock Photos:** If using stock, ensure you have proper license
  - [Unsplash](https://unsplash.com) - Free, no attribution required
  - [Pexels](https://pexels.com) - Free, no attribution required
  - [Pixabay](https://pixabay.com) - Free, no attribution required
- **Attribution:** Credit photographers if required

---

## 🎨 Design Tools (Free)

| Tool | Use Case | Link |
|------|----------|------|
| **Canva** | Social media images, graphics | canva.com |
| **Photopea** | Photo editing (Photoshop alternative) | photopea.com |
| **GIMP** | Advanced photo editing | gimp.org |
| **Remove.bg** | Background removal | remove.bg |
| **TinyPNG** | Image compression | tinypng.com |
| **Squoosh** | Advanced compression | squoosh.app |

---

## ✅ Image Checklist

Before going live, ensure:

- [ ] All age group images are real photos (not placeholders)
- [ ] All images are compressed (< target file size)
- [ ] All images have descriptive alt text
- [ ] Logo is in place and displays correctly
- [ ] Favicons are created (all sizes)
- [ ] PWA icons are created (all sizes)
- [ ] Open Graph image created and tested
- [ ] Twitter Card image created
- [ ] All team photos have consistent style
- [ ] Parental consent obtained for all child photos
- [ ] No copyrighted images without proper license

---

## 🆘 Quick Help

### "My images are too large!"
→ Use TinyPNG or reduce dimensions

### "Images look blurry!"
→ Don't scale up small images. Use correct dimensions from start.

### "I don't have professional photos!"
→ Start with free stock photos from Unsplash/Pexels, replace later with real ones.

### "How do I create a logo?"
→ Use Canva's free logo maker or hire a designer on Fiverr ($5-30).

---

**Happy Creating! 📷✨**
