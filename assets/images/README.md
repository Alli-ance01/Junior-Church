# Image Placeholders - Quick Fix

All event images have been temporarily set to use `assets/images/placeholder.svg` - a simple RCCG-branded SVG that displays "Image Coming Soon".

## What Happened

The site was getting 404 errors because the JSON files referenced images that don't exist yet. This has been fixed.

## Next Steps

Replace placeholder.svg with real images by following these steps:

### 1. Take Photos
- Get parental consent for all child photos
- Use good lighting
- Show joyful, engaged children

### 2. Optimize Photos
- Resize to 800x480px  
- Compress at tinypng.com
- Keep under 200KB each

### 3. Save to Correct Folder
```
assets/images/events/your-event-name.jpg
```

### 4. Update JSON
Open `data/events.json` and change:
```json
"image": "assets/images/events/your-event-name.jpg"
```

## Placeholder SVG

The `placeholder.svg` file is a lightweight (< 2KB) SVG that shows:
- RCC G blue gradient background
- "RCCG Almighty Parish Junior Church" text
- "Image Coming Soon" subtext

It works perfectly while you gather real photos!
