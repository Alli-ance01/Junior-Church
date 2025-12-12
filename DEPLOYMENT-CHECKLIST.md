# 🚀 Pre-Launch Deployment Checklist

Complete this checklist before going live with the RCCG Junior Church website.

---

## 📋 Pre-Deployment Tasks

### Content Verification
- [ ] All placeholder text replaced with real content
- [ ] Contact information (email, phone, address) verified and correct
- [ ] All events in `data/events.json` are current and accurate
- [ ] Team members in `data/team.json` are up-to-date
- [ ] Service schedule in `data/schedule.json` is correct
- [ ] Social media links in footer point to correct accounts

### Images & Media
- [ ] All placeholder images replaced with real photos
- [ ] All images compressed (use TinyPNG or Squoosh)
- [ ] All images are < 500KB each
- [ ] All images have descriptive `alt` text for accessibility
- [ ] Favicon package created (all sizes)
  - [ ] 16x16, 32x32, 180x180 (Apple Touch)
  - [ ] PWA icons (72x72, 96x96, 128x128, 144x144, 152x152, 192x192, 384x384, 512x512)
- [ ] Open Graph share image created (1200x630px)
- [ ] Twitter Card image created (1200x675px)
- [ ] Logo added to `assets/icons/logo.svg`

### SEO & Meta Tags
- [ ] Update meta description in `index.html` with actual description
- [ ] Update all page titles in each HTML file
- [ ] Update canonical URLs to actual domain
- [ ] Update Open Graph URLs to actual domain
- [ ] Update sitemap.xml with actual domain
- [ ] Update robots.txt with actual domain
- [ ] Create Google Search Console account
- [ ] Submit sitemap to Google Search Console
- [ ] Set up Google Analytics 4 (optional)
  - [ ] Get GA4 measurement ID
  - [ ] Add tracking code to index.html
  - [ ] Enable privacy-conscious settings

### Forms & Functionality
- [ ] Test contact form submission (if implemented)
- [ ] Verify form emails go to correct address
- [ ] Test all navigation links (no 404s)
- [ ] Test all external links (open in new tabs)
- [ ] Test mobile menu on real devices
- [ ] Verify events load from JSON correctly
- [ ] Test on slow 3G connection

### Accessibility Testing
- [ ] Run axe DevTools scan (target: 0 violations)
- [ ] Test keyboard navigation (Tab, Enter, Esc)
- [ ] Test with screen reader (NVDA or VoiceOver)
- [ ] Verify color contrast meets WCAG AA (4.5:1 for text)
- [ ] Check focus indicators are visible
- [ ] Test with reduced motion enabled
- [ ] Verify skip link works

### Performance Testing
- [ ] Run Lighthouse audit (target: >85 all categories)
- [ ] Check First Contentful Paint < 1.5s
- [ ] Check Time to Interactive < 3s
- [ ] Check total page size < 2MB
- [ ] Test lazy loading on images
- [ ] Verify no console errors

### Browser & Device Testing
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (Mac/iOS)
- [ ] Edge (latest)
- [ ] Mobile Safari (iPhone)
- [ ] Chrome Mobile (Android)
- [ ] Tablet (iPad or Android tablet)
- [ ] Test on real mobile device (not just DevTools)

### Code Quality
- [ ] Validate HTML (https://validator.w3.org)
- [ ] Validate CSS (https://jigsaw.w3.org/css-validator/)
- [ ] Validate all JSON files (https://jsonlint.com)
- [ ] Remove all console.log() statements (or set to production mode)
- [ ] Check for broken images (no missing assets)
- [ ] Review all inline styles (minimize usage)

---

## 🌐 Domain & Hosting Setup

### Domain Configuration
- [ ] Purchase custom domain: `juniorchurch.rccgalmighty.org.ng`
- [ ] Or set up subdomain on existing RCCG domain
- [ ] Configure DNS settings from registrar
- [ ] Point A record to hosting provider IP
- [ ] Wait for DNS propagation (24-48 hours)

### Hosting Setup (Choose One)

#### Option A: Netlify (Recommended)
- [ ] Create Netlify account
- [ ] Connect GitHub repository (or manual upload)
- [ ] Configure build settings (none needed for static site)
- [ ] Add custom domain in Netlify settings
- [ ] Enable HTTPS/SSL (automatic with Netlify)
- [ ] Set up form notifications (if using Netlify Forms)
- [ ] Configure redirects if needed
- [ ] Test deployment URL before custom domain

#### Option B: Vercel
- [ ] Create Vercel account
- [ ] Import project from Git or upload
- [ ] Add custom domain
- [ ] Enable SSL (automatic)
- [ ] Configure environment variables if needed

#### Option C: GitHub Pages
- [ ] Create GitHub repository
- [ ] Push code to main branch
- [ ] Enable Pages in repository Settings
- [ ] Configure custom domain (optional)
- [ ] Enable HTTPS in settings

### SSL Certificate
- [ ] SSL certificate installed (automatic with Netlify/Vercel)
- [ ] Force HTTPS redirect enabled
- [ ] Test https:// version of site
- [ ] Update all http:// links to https://

---

## 📧 Email & Communication Setup

- [ ] Set up church email addresses:
  - [ ] `juniorchurch@rccgalmighty.org.ng`
  - [ ] `tech@rccgalmighty.org.ng` (for tech support)
- [ ] Configure email forwarding to appropriate staff
- [ ] Test contact form email delivery
- [ ] Add email addresses to all documentation

---

## 🔒 Security

- [ ] SSL certificate active and forced
- [ ] No sensitive data in JSON files (passwords, personal info)
- [ ] Form spam protection (if using forms)
- [ ] Content Security Policy headers (optional, advanced)
- [ ] Regular backup strategy in place

---

## 📱 Mobile & PWA

- [ ] Test add-to-home-screen functionality
- [ ] Verify PWA manifest.json works
- [ ] Test PWA icons display correctly
- [ ] Ensure offline fallback works (if implemented)

---

## 📊 Analytics & Monitoring

- [ ] Set up Google Analytics 4
  - [ ] Create GA4 property
  - [ ] Add tracking code to all pages
  - [ ] Configure goals (form submissions, clicks)
  - [ ] Enable demographics (age, gender, location)
  - [ ] Set data retention to 14 months
- [ ] Set up Google Search Console
  - [ ] Verify domain ownership
  - [ ] Submit sitemap.xml
  - [ ] Check for crawl errors
- [ ] Set up uptime monitoring (optional)
  - [ ] UptimeRobot (free)
  - [ ] Pingdom
  - [ ] StatusCake

---

## 📝 Documentation & Handoff

- [ ] Share CONTENT-GUIDE.md with church staff
- [ ] Create backup of all JSON files
- [ ] Document login credentials (hosting, domain, analytics)
- [ ] Store credentials securely (password manager)
- [ ] Schedule training session for content editors
- [ ] Create emergency contact list (dev, hosting support)

---

## ✅ Launch Day Tasks

- [ ] Final backup of all files
- [ ] Deploy to production
- [ ] Test live site thoroughly
- [ ] Announce launch on social media
- [ ] Send launch email to congregation
- [ ] Monitor analytics for first week
- [ ] Check for errors in browser console
- [ ] Monitor Hosting dashboard for issues

---

## 🔄 Post-Launch (First Week)

- [ ] Monitor Google Analytics daily
- [ ] Check Search Console for crawl errors
- [ ] Review form submissions (if applicable)
- [ ] Collect user feedback
- [ ] Fix any reported bugs
- [ ] Update content as needed
- [ ] Schedule regular content review (weekly/monthly)

---

## 📞 Emergency Contacts

| Role | Name | Contact |
|------|------|---------|
| **Web Developer** | [Your Name] | [Your Phone/Email] |
| **Hosting Support** | Netlify/Vercel | support@netlify.com |
| **Domain Registrar** | [Provider] | [Support contact] |
| **Content Manager** | [Church Staff] | [Phone/Email] |
| **IT Coordinator** | [Pastor/Admin] | [Phone/Email] |

---

## 🎉 Launch Checklist Summary

**Total Tasks:** ~90+

**Estimated Time:** 2-4 hours (depending on experience)

**Priority Order:**
1. Content & Images (High)
2. Testing & Validation (High)
3. Domain & Hosting (High)
4. SEO & Analytics (Medium)
5. Documentation (Medium)

---

**Ready to Launch? 🚀**

Once all checkboxes are complete, your site is ready for production!

**God Bless Your Ministry! 🙏**
