# Code Quality Improvements

---

## 1. Replace `any` Types with Proper Interfaces

**Problem:** Several components use `any` for state/props, losing TypeScript's safety benefits.

**Locations to fix:**
- `src/app/page.tsx` — `useState<any>(null)` for settings
- `src/app/admin/settings/page.tsx` — settings state typed as `any`
- Various API response handlers

**Fix:** Create `src/types/index.ts`:
```typescript
export interface SiteSetting {
  id: string;
  countdownDate: string;
  activeTheme: 'beige' | 'blue' | 'pink' | 'lavender' | 'white';
  siteTitle: string;
  herName: string;
  heroSubtext: string;
  giftMessage: string;
  isBirthdayMode: boolean;
  showMemories: boolean;
  showFavorites: boolean;
  showNotes: boolean;
  showGift: boolean;
}

export interface MediaItem {
  id: string;
  url: string;
  type: 'image' | 'video';
  caption?: string;
  order: number;
  createdAt: string;
}

export interface Favorite {
  id: string;
  category: 'Songs' | 'Movies' | 'Quotes' | 'Colors' | 'Hobbies';
  title: string;
  description?: string;
  imageUrl?: string;
  link?: string;
  createdAt: string;
}

export interface Note {
  id: string;
  from: string;
  content: string;
  date: string;
}

export interface Track {
  title: string;
  artist: string;
  src: string;
}

export interface BibleVerse {
  reference: string;
  text: string;
  date: string;
  translation: string;
}
```

Replace all `any` with these interfaces across the codebase.

---

## 2. Add React Error Boundaries

**Problem:** No error boundaries exist. An unhandled error in any section crashes the entire page.

**Fix:** Create `src/components/ErrorBoundary.tsx`:
```typescript
'use client';
import { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div className="p-8 text-center opacity-60">
          Something went wrong loading this section.
        </div>
      );
    }
    return this.props.children;
  }
}
```

Wrap each section in `page.tsx` with `<ErrorBoundary>`.

---

## 3. Remove Unused Dependencies

**Problem:** `three` and `@dnd-kit/*` are installed but never imported.

**Fix:**
```bash
npm uninstall three @types/three @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities
```

If Three.js is planned for a future 3D gift box upgrade, keep it — but add a comment in `package.json` explaining the intent. If @dnd-kit is planned for media reordering, same approach.

---

## 4. Use React Query for Data Fetching

**Problem:** `@tanstack/react-query` is installed but unused. All data fetching uses raw `fetch` in `useEffect` with manual loading/error states.

**Fix:** Create query hooks in `src/lib/queries.ts`:
```typescript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

export function useMedia() {
  return useQuery({
    queryKey: ['media'],
    queryFn: () => fetch('/api/media').then(r => r.json()),
  });
}

export function useSettings() {
  return useQuery({
    queryKey: ['settings'],
    queryFn: () => fetch('/api/settings').then(r => r.json()),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

// Similar for favorites, notes, bible, recommendations
```

**Benefits:**
- Automatic caching, deduplication, background refetching
- Built-in loading/error states
- Optimistic updates for mutations
- Removes ~30% of boilerplate in each admin page

---

## 5. Extract Magic Numbers to Constants

**Problem:** Hardcoded values scattered throughout the code.

**Fix:** Create `src/lib/constants.ts`:
```typescript
export const CONFETTI_COUNT = 150;
export const SCROLL_THRESHOLD = 600;
export const PARTICLE_COUNT = 8;
export const MAX_UPLOAD_SIZE = 10 * 1024 * 1024; // 10MB
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
export const ALLOWED_VIDEO_TYPES = ['video/mp4', 'video/webm'];
export const FAVORITE_CATEGORIES = ['Songs', 'Movies', 'Quotes', 'Colors', 'Hobbies'] as const;
export const THEME_OPTIONS = ['beige', 'blue', 'pink', 'lavender', 'white'] as const;
export const BIBLE_VERSE_COUNT = 70;
export const TMDB_CACHE_DURATION = 3600; // 1 hour in seconds
```

---

## 6. Move Hardcoded Data to Database or JSON Files

**Problem:** Bible verses (70+) and recommendation fallbacks are embedded directly in API route files, making the routes hundreds of lines long.

**Fix:**
- Move Bible verses → `src/data/bible-verses.json`
- Move fallback movies → `src/data/fallback-movies.json`
- Move fallback songs → `src/data/fallback-songs.json`

Import them in the route handlers:
```typescript
import bibleVerses from '@/data/bible-verses.json';
```

---

## 7. Consistent Error Handling Pattern

**Problem:** Error handling varies across routes — some log, some don't, error messages are inconsistent.

**Fix:** Create a utility in `src/lib/api-utils.ts`:
```typescript
import { NextResponse } from 'next/server';

export function apiError(message: string, status: number = 500) {
  return NextResponse.json({ error: message }, { status });
}

export function apiSuccess<T>(data: T, status: number = 200) {
  return NextResponse.json(data, { status });
}

export function handleApiError(error: unknown, context: string) {
  console.error(`[API] ${context}:`, error);
  return apiError(`Failed to ${context}`, 500);
}
```

---

## 8. Add `loading.tsx` and `error.tsx` Files

**Problem:** No Next.js built-in loading/error UI files exist.

**Fix:** Add:
- `src/app/loading.tsx` — Global loading spinner
- `src/app/error.tsx` — Global error fallback
- `src/app/admin/loading.tsx` — Admin loading state
- `src/app/gallery/loading.tsx` — Gallery loading state

---

## 9. Lint and Format Configuration

**Problem:** No Prettier configured, inconsistent code formatting possible.

**Fix:**
```bash
npm install -D prettier eslint-config-prettier
```

Create `.prettierrc`:
```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "all",
  "printWidth": 100
}
```

---

## Checklist

- [ ] Create `src/types/index.ts` and eliminate all `any` types
- [ ] Add `ErrorBoundary` component and wrap sections
- [ ] Audit and remove unused npm dependencies
- [ ] Migrate data fetching to React Query hooks
- [ ] Extract magic numbers to `src/lib/constants.ts`
- [ ] Move hardcoded data arrays to JSON files in `src/data/`
- [ ] Create consistent API error handling utilities
- [ ] Add `loading.tsx` / `error.tsx` files for each route group
- [ ] Configure Prettier for consistent formatting
