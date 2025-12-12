# 🧪 Quick Testing Guide - RCCG Junior Church Site

Use this guide to verify your website is displaying correctly.

---

## 🚀 How to Start the Site

### Option 1: Python HTTP Server
```powershell
# Navigate to the project folder
cd "c:\Users\Latitude\OneDrive\Desktop\RCCG Junior Church\rccg-junior-church"

# Start the server
python -m http.server 8000

# Open browser to:
# http://localhost:8000
```

### Option 2: Live Server (VS Code)
1. Right-click `index.html` in VS Code
2. Select "Open with Live Server"
3. Site opens automatically

---

## ✅ What to Check

### 1. **Console Errors** (Most Important!)

**How to Check:**
1. Open browser (Chrome recommended)
2. Press `F12` to open Developer Tools
3. Click "Console" tab
4. Refresh the page (`Ctrl+R`)

**✅ Expected Result:**
- You should see ONLY these messages:
  ```
  ✅ Error handler initialized
  ✅ Main script initialized
  ✅ Navigation module initialized
  ✅ Content loader module initialized
  Loading events from data/events.json...
  ✅ Loaded 3 upcoming events
  ```

**❌ NO 404 Errors:**
- If you see `404 (Not Found)`, something is wrong
- The fix we applied should have eliminated all 404 errors

---

### 2. **Homepage Sections**

Scroll through the page and verify each section:

#### ✅ Hero Section (Top)
- [ ] Blue gradient background visible
- [ ] "Growing in Grace Together" heading shows
- [ ] Two yellow buttons visible ("Find Your Age Group" + "Upcoming Events")
- [ ] Text is readable (white on blue)

#### ✅ Our Departments Section
- [ ] "Our Departments" heading visible
- [ ] **5 age group cards** displayed in grid:
  - Nursery (Ages 0-5)
  - Beginners (Ages 6-8)
  - Juniors (Ages 9-12)
  - Intermediates (Ages 13-15)
  - Seniors (Ages 16-19)
- [ ] Each card shows placeholder image (blue gradient with "RCCG Almighty Parish Junior Church" text)
- [ ] Colored top border on each card (coral, yellow, turquoise, purple, royal blue)
- [ ] "Learn More" buttons at bottom of each card
- [ ] Cards are responsive (stack on mobile, grid on desktop)

#### ✅ Upcoming Events Section
- [ ] "Upcoming Events" heading visible
- [ ] **3 event cards** displayed (not skeleton loaders)
- [ ] Each card shows:
  - Placeholder SVG image (blue gradient with "Image Coming Soon")
  - Event title
  - Date box (day + month)
  - Time and location icons at bottom
- [ ] Cards have white background with subtle shadow
- [ ] Hover effect: cards lift slightly when you hover

#### ✅ Announcements Section
- [ ] Blue background section
- [ ] "Latest Announcements" heading
- [ ] 2 announcement boxes with gold highlights
- [ ] White text readable on blue background

#### ✅ Call to Action Section
- [ ] "First Time Visiting?" heading
- [ ] Description text
- [ ] "Get in Touch" and "Learn More About Us" buttons

#### ✅ Footer
- [ ] Dark gray/black background
- [ ] **4 columns** (should stack on mobile):
  1. Quick Links
  2. Departments (all 5 age groups)
  3. Connect With Us (social media)
  4. Contact Info
- [ ] Copyright year at bottom
- [ ] Gold colored headings
- [ ] White text readable

---

### 3. **Responsive Design Test**

**Desktop View (1440px+):**
- [ ] Full navigation menu visible horizontally
- [ ] Age group cards in 3-column grid
- [ ] Event cards in 3-column grid
- [ ] Footer in 4 columns

**Tablet View (768px - 1024px):**
1. Press `F12` → Click "Toggle Device Toolbar" (phone icon)
2. Select "iPad" or set width to 768px
- [ ] Navigation menu visible
- [ ] Age group cards in 2-column grid
- [ ] Event cards in 2-column grid
- [ ] Footer in 2 columns

**Mobile View (320px - 767px):**
1. Set width to 375px (iPhone size)
- [ ] **Hamburger menu icon** (three lines) visible in top right
- [ ] Click hamburger → menu slides in from right
- [ ] Click backdrop (dark overlay) → menu closes
- [ ] Age group cards stack vertically (1 column)
- [ ] Event cards stack vertically
- [ ] Footer stacks vertically (1 column)

---

### 4. **JavaScript Functionality Test**

#### Navigation Menu (Mobile)
1. Resize browser to mobile (< 768px)
2. Click hamburger icon (≡)
- [ ] Menu slides in from right smoothly
- [ ] Dark backdrop appears behind menu
- [ ] Click backdrop → menu closes
- [ ] Press `Esc` key → menu closes
- [ ] Body scroll is locked when menu is open

#### Smooth Scroll
1. Click "Find Your Age Group" button in hero
- [ ] Page smoothly scrolls to "Our Departments" section
- [ ] No jarring jump

2. Click "Upcoming Events" button in hero
- [ ] Page smoothly scrolls to events section

#### Dynamic Event Loading
- [ ] Events section shows 3 cards (not skeleton loaders)
- [ ] Each card has correct content from `events.json`
- [ ] If you edit `data/events.json` and refresh, changes appear

---

### 5. **Performance Check**

**Lighthouse Audit:**
1. Open Chrome DevTools (`F12`)
2. Click "Lighthouse" tab
3. Select "Desktop", check all categories
4. Click "Analyze page load"

**✅ Expected Scores:**
- Performance: **>85** (should be 95+ without real images)
- Accessibility: **>90**
- Best Practices: **>90**
- SEO: **>90**

---

### 6. **Accessibility Test**

#### Keyboard Navigation
1. Press `Tab` repeatedly
- [ ] Blue focus outline visible on every interactive element
- [ ] Can navigate to all buttons, links, menu items
- [ ] Pressing `Enter` on a link/button activates it
- [ ] Can navigate through entire site without mouse

#### Screen Reader Test (Optional)
1. Enable Windows Narrator (`Win + Ctrl + Enter`)
- [ ] Screen reader announces section names
- [ ] Reads button labels correctly
- [ ] Announces "Navigation" when reaching nav menu

---

## 🎨 Visual Quality Checklist

### Colors
- [ ] RCCG blue (#004080) used for primary elements
- [ ] Gold (#FFD700) used for accents
- [ ] Age group colors distinct and visible
- [ ] Good contrast everywhere (readable text)

### Typography
- [ ] Headings are bold and clear
- [ ] Body text is easily readable
- [ ] No text is cut off or overlapping
- [ ] Font sizes scale appropriately on mobile

### Spacing & Layout
- [ ] Consistent spacing between sections
- [ ] No elements touching edges (proper padding)
- [ ] Cards have equal spacing in grids
- [ ] Everything aligned properly (not crooked)

### Images
- [ ] Placeholder SVG displays correctly (blue gradient)
- [ ] "RCCG Almighty Parish Junior Church" text visible in placeholders
- [ ] "Image Coming Soon" text visible
- [ ] No broken image icons (❌)

---

## 🐛 Common Issues & Fixes

### ❌ Issue: "Styles not loading / Plain HTML only"
**Fix:** Make sure CSS files are in correct location:
```
styles/variables.css
styles/reset.css
styles/main.css
styles/components/navigation.css
styles/components/buttons.css
styles/components/cards.css
styles/components/forms.css
```

### ❌ Issue: "JavaScript not working"
**Check:**
1. Browser console for errors
2. Files exist: `scripts/main.js`, `scripts/modules/*.js`
3. Running from a server (not opening file directly)

### ❌ Issue: "Events not loading"
**Check:**
1. `data/events.json` exists
2. JSON is valid (use jsonlint.com)
3. Console shows "✅ Loaded X upcoming events"

### ❌ Issue: "Images not showing"
**Fix:** We're using placeholders - that's normal!
- They should show blue gradient with "Image Coming Soon"
- Replace with real photos later (see IMAGE-GUIDE.md)

---

## 📸 Take Screenshots

If everything looks good, take screenshots for documentation:

1. **Full homepage** (scroll capture)
2. **Mobile menu open** (phone view)
3. **Console with no errors** (F12 → Console tab)
4. **Lighthouse scores** (F12 → Lighthouse tab)

Share these with your team to show progress!

---

## ✅ Final Verification

Site is **WORKING PERFECTLY** if:
- ✅ Zero console errors
- ✅ All 8 sections visible and styled correctly
- ✅ Placeholder images displaying (blue gradients)
- ✅ Mobile menu works smoothly
- ✅ Responsive on all screen sizes
- ✅ All links and buttons hover/click properly
- ✅ Smooth scroll works
- ✅ Events load from JSON
- ✅ Lighthouse scores > 85

---

**Happy Testing! 🎉**

If you find any issues, check the console first - it usually tells you what's wrong!
