# New Features

Features to add for better functionality, organized by priority.

---

## 🟠 High Priority

### 1. Search & Filter for Media Gallery

**Current:** All photos/videos displayed at once with no way to filter.

**Add:**
- Search by caption text
- Filter by media type (photos only, videos only)
- Filter by date range
- Integrate in both public gallery page and admin media manager

```
GET /api/media?search=beach&type=image&from=2025-01-01&to=2025-12-31
```

---

### 2. Media Reordering via Drag & Drop

**Current:** Media ordering relies on the `order` field set manually. `@dnd-kit` is already installed but unused.

**Add:** Drag-and-drop reordering in admin media page using @dnd-kit:
- Drag to reorder photos
- Save new order via `PATCH /api/media/reorder` (batch update)
- Visual drag handle on each card

---

### 3. Image Compression on Upload

**Current:** Images uploaded at original size (can be 5-10MB each).

**Add:** Server-side compression using `sharp`:
```bash
npm install sharp
```

In upload route:
- Resize images to max 1920px width
- Convert to WebP format
- Generate thumbnail (400px) for gallery grid
- Generate blur placeholder for loading state
- Keep original as backup

---

### 4. Bulk Operations in Admin

**Current:** Each item must be edited/deleted individually.

**Add:**
- Multi-select checkboxes on media, favorites, notes
- "Select All" option
- Bulk delete with confirmation
- Bulk category change for favorites

---

### 5. Music Upload via Admin

**Current:** Music files must be manually placed in `public/music/`. No admin UI.

**Add:**
- Music upload in admin panel
- Track metadata editing (title, artist)
- Playlist ordering
- Delete tracks from admin
- New model in Prisma for track metadata

---

### 6. Rich Text Editor for Notes

**Current:** Love notes are plain text only.

**Add:** A rich text editor (e.g., Tiptap or React Quill) allowing:
- Bold, italic, underline
- Emoji support
- Text alignment
- Basic formatting

---

## 🟡 Medium Priority

### 7. Visitor Guest Book

**Purpose:** Allow birthday visitors to leave messages.

**Add:**
- New `GuestMessage` model in Prisma
- Public-facing form (name + message)
- Moderation in admin (approve/reject)
- Display approved messages in a new section

```prisma
model GuestMessage {
  id        String   @id @default(cuid())
  name      String
  message   String   @db.Text
  approved  Boolean  @default(false)
  createdAt DateTime @default(now())
}
```

---

### 8. Social Sharing

**Purpose:** Let visitors share the birthday page.

**Add:**
- Open Graph meta tags (image, title, description)
- Twitter Card meta tags
- Share buttons (WhatsApp, Instagram, Twitter, Facebook, copy link)
- Custom share image generation (og:image)

---

### 9. Photo Slideshow Mode

**Purpose:** Auto-playing photo carousel for big-screen viewing.

**Add:**
- "Slideshow" button on gallery
- Full-screen sliding photos with captions
- Configurable speed (3s, 5s, 10s intervals)
- Background music integration
- Ken Burns zoom effect on photos

---

### 10. Multiple Admin Users

**Current:** Single admin with hardcoded credentials.

**Add:**
- Admin user management page
- Invite new admins via email
- Role-based permissions (admin / editor / viewer)
- Password change functionality
- Session management (view/revoke active sessions)

---

### 11. PWA Support (Progressive Web App)

**Purpose:** Allow installing the birthday site as a mobile app.

**Add:**
- `manifest.json` with app name, icons, theme color
- Service worker for offline caching
- Install prompt on mobile browsers
- Offline fallback page

---

### 12. Birthday Countdown Enhancements

**Current:** Simple days/hours/minutes/seconds countdown.

**Add:**
- Post-birthday mode (show "Happy Birthday!" with celebration)
- Countdown to next milestone (e.g., 1-month anniversary of birthday)
- Animated milestone celebrations (when a day passes)
- Time zone awareness

---

## 🟢 Low Priority

### 13. Analytics Dashboard

**Add:**
- Track page visits (total, unique)
- Most viewed sections
- Time spent per section
- Device breakdown (mobile/desktop)
- Display in admin dashboard
- Privacy-friendly (no third-party cookies)

Consider Plausible or Umami for self-hosted analytics.

---

### 14. Comment Reactions on Notes

**Add:**
- Heart, laugh, cry, wow reactions on love notes
- Reaction count display
- No login required (use fingerprint/cookie for dedup)

---

### 15. Birthday Wish Collection

**Add:**
- A dedicated page where friends/family can submit birthday wishes
- Video message recording (using MediaRecorder API)
- Photo upload with wish
- Display as a timeline or card wall

---

### 16. Personalized Bible Verse Selection

**Current:** Random verse from hardcoded 70+.

**Add:**
- Allow admin to pin specific verses
- "Verse of the Week" admin setting
- Bookmark favorite verses
- Verse categories (love, strength, faith, hope)

---

### 17. Theme Creator

**Current:** 5 hardcoded themes.

**Add:**
- Custom theme builder in admin settings
- Color pickers for primary, accent, background
- Preview before applying
- Save custom themes to database

---

### 18. Printable Birthday Card

**Add:**
- "Generate Card" button
- Combines photo + name + message into a printable layout
- PDF export using `html2canvas` + `jspdf`
- Multiple card templates

---

### 19. Notification System

**Add:**
- Email notification when someone leaves a guest message
- Admin notification for new uploads
- Birthday reminder email
- Optional push notifications (via Web Push API)

---

## Checklist

- [ ] Implement search & filter for media gallery
- [ ] Add drag-and-drop media reordering with @dnd-kit
- [ ] Add server-side image compression with sharp
- [ ] Build bulk operations UI in admin
- [ ] Add music upload functionality with admin UI
- [ ] Integrate rich text editor for notes
- [ ] Build visitor guest book feature
- [ ] Add social sharing with Open Graph tags
- [ ] Create photo slideshow mode
- [ ] Implement multi-admin user support
- [ ] Add PWA manifest and service worker
- [ ] Enhance birthday countdown with post-birthday mode
