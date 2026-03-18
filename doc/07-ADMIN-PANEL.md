# Admin Panel Enhancements

---

## 1. Dashboard with Real Data

**Current:** Admin dashboard shows static quick-action cards only.

**Replace with a data-rich dashboard:**
- **Stats cards:** Total photos, total notes, total favorites, total tracks
- **Recent activity timeline:** "3 photos added on March 4", "Settings updated March 3"
- **Storage usage:** Total disk space used by uploads
- **Quick preview:** Thumbnail grid of latest 4 photos
- **Site status indicator:** Birthday mode ON/OFF, days until birthday

```typescript
// New route: GET /api/admin/stats
{
  mediaCount: 24,
  notesCount: 8,
  favoritesCount: 15,
  storageUsed: "142 MB",
  lastUpdated: "2026-03-04T10:30:00Z",
  birthdayCountdown: 1, // days
}
```

---

## 2. Media Manager Improvements

### Grid/List View Toggle
- Grid view (current) for visual browsing
- List view for quick editing of captions and ordering

### Drag-and-Drop Reordering
- Use @dnd-kit (already installed) for drag-and-drop
- Auto-save order on drop
- Batch order update endpoint

### Inline Caption Editing
- Click caption to edit in place (no modal needed)
- Auto-save on blur

### Video Preview
- Show video thumbnail in grid
- Play-on-hover preview

### Media Categories/Albums
- Use the existing `Section` model (currently unused)
- Assign media to sections/albums
- Filter by section in gallery

---

## 3. Favorites Manager Improvements

### Inline Editing
- Click any field to edit in place
- Tab to next field

### Drag to Reorder Within Category
- Reorder songs, movies, etc. independently

### Image URL Preview
- Show a thumbnail preview when image URL is entered
- URL validation feedback

### Import from External Services
- Import songs from Spotify (using Spotify API)
- Import movies from TMDB search
- Auto-fill title, description, image

---

## 4. Notes Manager Improvements

### Rich Text Editor
- Replace plain textarea with Tiptap or similar
- Bold, italic, emoji, links

### Preview Mode
- See how the note will look on the birthday page
- Live preview alongside editor

### Note Templates
- Pre-written templates to start from
- "Love letter", "Funny wish", "Heartfelt message"

---

## 5. Settings Page Improvements

### Live Preview Panel
- Split screen: settings on left, live preview on right
- See changes in real-time before saving

### Countdown Date Picker
- Replace raw date input with a proper calendar picker
- Show countdown from selected date

### Theme Preview
- Show a mini preview card for each theme (not just color dots)
- Include font samples, gradient, glass effect

### Export/Import Settings
- Export all settings + content as JSON
- Import to restore or duplicate setup

### Danger Zone
- Reset to defaults button (with confirmation)
- Delete all media / notes / favorites (with confirmation)

---

## 6. Activity Log

**New feature:** Track all admin actions.

```prisma
model ActivityLog {
  id        String   @id @default(cuid())
  action    String   // "CREATE" | "UPDATE" | "DELETE"
  entity    String   // "media" | "note" | "favorite" | "setting"
  entityId  String?
  details   String?  @db.Text
  createdAt DateTime @default(now())
}
```

Display in admin dashboard:
- Timeline of recent changes
- Filter by entity type
- Undo last action (where possible)

---

## 7. Admin UI Polish

### Breadcrumbs
```
Dashboard > Photos & Videos > Edit "Beach Sunset"
```

### Keyboard Shortcuts
- `Ctrl+S` — Save current form
- `Ctrl+N` — New item (context-aware)
- `Escape` — Close modal
- `/` — Focus search

### Table Pagination
- Show 20 items per page
- Page navigation controls
- Total count display

### Dark Mode for Admin
- The admin panel should have its own dark/light toggle
- Independent from the public site theme

---

## 8. Content Preview

### Preview Link
- "Preview as Visitor" button in admin navbar
- Opens public site in new tab
- Optional: Preview mode that shows drafts too

---

## Checklist

- [ ] Build data-rich admin dashboard with stats
- [ ] Add grid/list view toggle for media manager
- [ ] Implement drag-and-drop reordering for media
- [ ] Add inline editing for captions
- [ ] Enable media categories using Section model
- [ ] Add inline editing to favorites manager
- [ ] Add rich text editor for notes
- [ ] Build live preview panel for settings
- [ ] Add calendar date picker for countdown
- [ ] Implement export/import settings
- [ ] Add activity log model and display
- [ ] Add breadcrumbs to admin navigation
- [ ] Add keyboard shortcuts
- [ ] Build pagination for all admin lists
