# 📝 Content Update Guide for Teachers

**Last Updated:** December 2025

This guide shows you how to update website content **without touching any code**. All content is stored in simple JSON files that you can edit with any text editor (like Notepad).

---

## 📍 Where Are the Content Files?

All editable content is located in the `data/` folder:

```
rccg-junior-church/
  └── data/
      ├── events.json      ← Add/edit events here
      ├── team.json        ← Add/edit staff here
      └── schedule.json    ← Update service times here
```

---

## 📅 How to Add a New Event

### Step 1: Open the Events File
1. Navigate to `data/events.json`
2. Open with **Notepad** (or any text editor)

### Step 2: Copy an Existing Event
Find an existing event and copy its entire block. It looks like this:

```json
{
  "id": 1,
  "title": "Children's Sunday Service",
  "date": "2025-12-14",
  "time": "09:00",
  "ageGroups": ["all"],
  "description": "Join us for our weekly Sunday service...",
  "location": "Junior Church Main Hall",
  "image": "assets/images/events/sunday-service.jpg",
  "badge": ""
}
```

### Step 3: Paste and Edit
1. Paste the copied block **after** the last event
2. **Important:** Add a comma `,` after the previous event
3. Change the details:
   - `id`: Use the next number in sequence
   - `title`: Your event name
   - `date`: Format as `YYYY-MM-DD` (e.g., `2025-12-25`)
   - `time`: 24-hour format `HH:MM` (e.g., `14:00` for 2 PM)
   - `ageGroups`: Choose from: `"all"`, `"0-5"`, `"6-8"`, `"9-12"`, `"13-15"`, `"16-19"`
   - `description`: What the event is about
   - `location`: Where it's happening
   - `image`: Photo path (see Image Guide below)
   - `badge`: Leave empty `""` or add `"NEW"`, `"SPECIAL"`, etc.

### Step 4: Check Your Work
**CRITICAL:** Make sure you have:
- ✅ Commas between events (but NOT after the last one)
- ✅ All text in "quotes"
- ✅ All dates in correct format
- ✅ Square brackets `[]` around ageGroups

### Example of Adding a New Event

**BEFORE:**
```json
{
  "events": [
    {
      "id": 1,
      "title": "Sunday Service",
      ...
    }
  ]
}
```

**AFTER:**
```json
{
  "events": [
    {
      "id": 1,
      "title": "Sunday Service",
      ...
    },
    {
      "id": 2,
      "title": "Christmas Party",
      "date": "2025-12-25",
      "time": "15:00",
      "ageGroups": ["all"],
      "description": "Celebrate Christmas with games, food, and drama!",
      "location": "Church Hall",
      "image": "assets/images/events/christmas.jpg",
      "badge": "SPECIAL"
    }
  ]
}
```

---

## 👥 How to Update Team Members

Open `data/team.json` and follow the same process:

```json
{
  "id": 9,
  "name": "Sister Joy Adebayo",
  "role": "Assistant Coordinator",
  "ageGroup": "6-8",
  "bio": "Sister Joy loves teaching children about Jesus...",
  "photo": "assets/images/team/joy-adebayo.jpg",
  "email": "joy.adebayo@rccgalmighty.org.ng",
  "phone": "+234 123 456 7890"
}
```

**Field Explanations:**
- `ageGroup`: `"all"`, `"0-5"`, `"6-8"`, `"9-12"`, `"13-15"`, `"16-19"`
- `email`: Optional, can be empty `""`
- `phone`: Optional, can be empty `""`

---

## 🕐 How to Update Service Times

Open `data/schedule.json` and update the times:

```json
"beginners": {
  "time": "09:00 - 10:30",
  "activities": ["Worship", "Bible Story", "Craft", "Prayer"]
}
```

Just change the time or add/remove activities from the list.

---

## 🖼️ How to Add Images

### Option 1: Use Existing Images
Reference images already in the `assets/images/` folder.

### Option 2: Add New Images

1. **Prepare Your Image:**
   - Use `.jpg` or `.webp` format
   - Keep file size under 500KB (use [TinyPNG.com](https://tinypng.com) to compress)
   - Recommended size: 1200px wide maximum

2. **Save to Correct Folder:**
   - Event photos → `assets/images/events/`
   - Team photos → `assets/images/team/`
   - Age group photos → `assets/images/age-groups/`

3. **Name Your File:**
   - Use simple names: `christmas-party.jpg`
   - No spaces (use dashes `-` instead)
   - All lowercase

4. **Reference in JSON:**
   ```json
   "image": "assets/images/events/christmas-party.jpg"
   ```

---

## ⚠️ Common Mistakes to Avoid

### ❌ Missing Comma
```json
{
  "id": 1,
  "title": "Event 1"
}  ← Missing comma here!
{
  "id": 2,
  "title": "Event 2"
}
```

### ✅ Correct
```json
{
  "id": 1,
  "title": "Event 1"
},  ← Comma added
{
  "id": 2,
  "title": "Event 2"
}
```

### ❌ Extra Comma at End
```json
{
  "events": [
    {"id": 1, "title": "Event 1"},
    {"id": 2, "title": "Event 2"},  ← Remove this comma!
  ]
}
```

### ❌ Wrong Date Format
```json
"date": "14/12/2025"  ← Wrong!
"date": "2025-12-14"  ← Correct!
```

### ❌ Missing Quotes
```json
"title": Event Name  ← Wrong!
"title": "Event Name"  ← Correct!
```

---

## 🔍 How to Check for Errors

### Method 1: Use an Online Validator
1. Copy your entire JSON file content
2. Go to [JSONLint.com](https://jsonlint.com)
3. Paste and click "Validate"
4. Fix any errors shown in red

### Method 2: Check the Browser
1. Save your changes
2. Open the website in your browser
3. Press `F12` to open Developer Tools
4. Look at the "Console" tab
5. Any errors will show in red with line numbers

---

## 🆘 Need Help?

### If the Website Breaks:
1. **Don't Panic!** You can always undo your changes
2. Open the JSON file
3. Use `Ctrl + Z` to undo recent changes
4. Or restore from the backup (see below)

### Creating Backups
**Before editing**, always:
1. Right-click the JSON file
2. Select "Copy"
3. Paste in the same folder
4. Rename to `events-backup-2025-12-11.json`

### Getting Technical Help
Contact the web team:
- **Email:** tech@rccgalmighty.org.ng
- **Phone:** [Your tech support contact]

---

## ✨ Quick Reference

| Task | File to Edit | What to Change |
|------|-------------|----------------|
| Add event | `data/events.json` | Copy event block, update details |
| Update service time | `data/schedule.json` | Change time field |
| Add staff member | `data/team.json` | Copy team block, update details |
| Change event date | `data/events.json` | Update `"date"` field |
| Add event photo | `assets/images/events/` | Save image, reference path |

---

## 📞 Support

If you get stuck, **call Pastor David** at [phone number] or email **juniorchurch@rccgalmighty.org.ng**.

**Remember:** It's okay to make mistakes! Everything can be fixed. Start with small changes and test frequently.

---

**God Bless Your Ministry! 🙏**
