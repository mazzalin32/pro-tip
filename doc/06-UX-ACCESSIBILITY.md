# UX & Accessibility Improvements

---

## Accessibility (A11y)

### 1. Add ARIA Labels & Roles

**Problem:** Interactive elements lack ARIA attributes. Screen readers cannot navigate the site.

**Fix areas:**
```typescript
// Navigation
<nav aria-label="Main sections">

// Buttons
<button aria-label="Open gift box" role="button">
<button aria-label="Play music" aria-pressed={isPlaying}>
<button aria-label="Next photo" aria-controls="lightbox">

// Sections
<section id="memories" aria-labelledby="memories-heading">
  <h2 id="memories-heading">Our Memories</h2>

// Modal/Lightbox
<div role="dialog" aria-modal="true" aria-label="Photo viewer">

// Theme switcher
<div role="radiogroup" aria-label="Theme selection">
  <button role="radio" aria-checked={theme === 'beige'} aria-label="Beige theme">
```

---

### 2. Add Alt Text for All Images

**Problem:** Images in the gallery use empty or missing `alt` attributes.

**Fix:**
- Use caption as alt text: `alt={media.caption || 'Birthday memory photo'}`
- Add alt text field in admin media upload form
- Fallback: `alt="Photo ${index + 1} from birthday memories"`

---

### 3. Keyboard Navigation

**Problem:** Custom UI elements (theme switcher, lightbox, music player) are not keyboard accessible.

**Fix:**
- Lightbox: Arrow keys (already done), Escape (done), Tab through controls
- Music player: Space for play/pause, arrow keys for seek
- Theme switcher: Tab + Enter to select
- Gallery: Enter to open photo, Tab between photos
- Add visible focus indicators:
```css
:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
```

---

### 4. Reduced Motion Support

**Problem:** Heavy animations (confetti, particles, butterflies, glow) can cause discomfort for motion-sensitive users.

**Fix:** Already described in Performance doc. Add to `globals.css`:
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

Also check in React:
```typescript
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// Disable confetti, particles, cursor glow if true
```

---

### 5. Color Contrast

**Problem:** Some theme combinations may not meet WCAG AA contrast ratios (4.5:1 for normal text).

**Fix:**
- Audit each theme's text/background contrast
- Ensure all text meets WCAG AA minimum
- Add high-contrast mode option in theme switcher

---

### 6. Screen Reader Announcements

**Fix:** Add live regions for dynamic content:
```typescript
<div aria-live="polite" className="sr-only">
  {/* Announce when settings saved, photo changes, music track changes */}
  {announcement}
</div>
```

---

## UX Improvements

### 7. Smooth Scroll Navigation Enhancement

**Current:** Scroll-to buttons exist but no persistent navigation.

**Add:**
- Sticky section indicator dots (like a page stepper)
- Current section highlight based on scroll position
- Swipe gesture support between sections on mobile

---

### 8. Loading States & Skeletons

**Current:** Some sections show loading spinners, others show nothing.

**Fix:** Add consistent skeleton screens for every section:
```typescript
function MediaSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="aspect-square bg-gray-200 animate-pulse rounded-xl" />
      ))}
    </div>
  );
}
```

---

### 9. Empty States

**Current:** Some sections show nothing when data is empty.

**Fix:** Add friendly empty states with call-to-action:
- "No memories yet — upload your first photo in the admin panel"
- "No favorites added — head to the admin to curate your list"
- Include relevant icons and links to admin pages

---

### 10. Mobile-First Optimizations

**Improvements:**
- Increase touch targets to minimum 44x44px (WCAG guideline)
- Add swipe gestures in lightbox (instead of arrow buttons only)
- Bottom sheet instead of modal on mobile for admin forms
- Floating action button for quick add in admin
- Pull-to-refresh on public pages

---

### 11. Toast Notifications

**Current:** Success/error feedback is inconsistent — some pages show inline text, others show nothing.

**Fix:** Add a global toast system:
```bash
npm install sonner  # or react-hot-toast
```

Use for:
- "Settings saved successfully"
- "Photo uploaded"
- "Note deleted"
- "Error: Failed to save"

---

### 12. Confirmation Dialogs

**Current:** Browser `confirm()` used for delete operations (ugly, inconsistent).

**Fix:** Build a custom confirmation modal component:
- Themed to match the site
- Animated entrance/exit
- Clear destructive action styling (red button for delete)

---

### 13. Responsive Typography

**Fix:** Use `clamp()` for fluid typography:
```css
h1 { font-size: clamp(2rem, 5vw, 4rem); }
h2 { font-size: clamp(1.5rem, 3vw, 2.5rem); }
body { font-size: clamp(0.9rem, 1.5vw, 1.1rem); }
```

---

### 14. Better 404 Page

**Current:** Default Next.js 404.

**Add:** Custom `src/app/not-found.tsx`:
- Themed design matching the site
- Link back to homepage
- Friendly message

---

## Checklist

- [ ] Add ARIA labels to all interactive elements
- [ ] Add meaningful alt text to all images
- [ ] Ensure full keyboard navigation for custom widgets
- [ ] Add `prefers-reduced-motion` support
- [ ] Audit and fix color contrast ratios per theme
- [ ] Add screen reader live regions for dynamic updates
- [ ] Implement sticky section navigation dots
- [ ] Add skeleton loading screens to all sections
- [ ] Design empty states for all data-driven sections
- [ ] Increase touch targets to 44x44px minimum on mobile
- [ ] Add global toast notification system
- [ ] Replace `confirm()` with custom confirmation modals
- [ ] Add fluid typography with `clamp()`
- [ ] Create custom 404 page
