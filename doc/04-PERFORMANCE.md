# Performance Optimizations

---

## 1. Leverage Server Components

**Problem:** The homepage (`page.tsx`) is a client component that fetches **all data on the client side** — settings, media, favorites, notes, bible, recommendations, music — on every visit. This means:
- 7+ network requests on page load
- No SEO content (search engines see empty shell)
- Slow initial paint (data loads after JS hydration)

**Fix:** Split the homepage into server and client parts:

```
page.tsx (Server Component)
├── Fetch settings, media, favorites, notes on the server
├── Pass data as props to client section components
└── Only interactive parts (music player, theme switcher, gift box) remain client
```

```typescript
// src/app/page.tsx (Server Component — no "use client")
import { prisma } from '@/lib/prisma';

export default async function HomePage() {
  const [settings, media, favorites, notes] = await Promise.all([
    prisma.siteSetting.findFirst(),
    prisma.media.findMany({ orderBy: { order: 'asc' } }),
    prisma.favorite.findMany({ orderBy: { createdAt: 'desc' } }),
    prisma.note.findMany({ orderBy: { date: 'desc' } }),
  ]);

  return (
    <>
      <MemoriesSection media={media} />
      <FavoritesSection favorites={favorites} />
      {/* ... */}
    </>
  );
}
```

---

## 2. Image Optimization

**Problem:** Uploaded images are served raw from `public/uploads/` with no optimization. Large photos (5MB+) are downloaded in full.

**Fix:**

### Option A: Use Next.js `<Image>` component
```typescript
import Image from 'next/image';

<Image
  src={media.url}
  alt={media.caption || ''}
  width={400}
  height={300}
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
  placeholder="blur"
  blurDataURL={media.blurHash} // generate on upload
/>
```

**Benefits:** Automatic WebP/AVIF conversion, responsive sizes, lazy loading.

### Option B: Use Cloudinary or imgproxy
Upload to Cloudinary and use transformation URLs for automatic resizing/compression.

### Additional steps:
- Add `blurDataURL` generation on upload (using `plaiceholder` or `sharp`)
- Set proper `sizes` attribute for responsive loading
- Configure `next.config.ts` image domains

---

## 3. Add API Response Caching

**Problem:** Every page load queries the database for every section.

**Fix:** Add HTTP cache headers to GET routes:

```typescript
// For data that rarely changes (settings, bible verse)
return NextResponse.json(data, {
  headers: {
    'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
  },
});

// For data that changes more often (media, notes)
return NextResponse.json(data, {
  headers: {
    'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120',
  },
});
```

---

## 4. Add Pagination to API Routes

**Problem:** All endpoints return every record. As content grows, response size and DB query time increase linearly.

**Fix:** Add cursor-based pagination:
```typescript
// GET /api/media?cursor=xxx&limit=20
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const cursor = searchParams.get('cursor');
  const limit = Math.min(parseInt(searchParams.get('limit') || '20'), 50);

  const media = await prisma.media.findMany({
    take: limit + 1,
    ...(cursor && { cursor: { id: cursor }, skip: 1 }),
    orderBy: { order: 'asc' },
  });

  const hasMore = media.length > limit;
  const items = hasMore ? media.slice(0, -1) : media;

  return NextResponse.json({
    items,
    nextCursor: hasMore ? items[items.length - 1].id : null,
  });
}
```

---

## 5. Lazy Load Below-the-Fold Sections

**Problem:** All 6 sections load their data and render immediately, even if the user never scrolls down.

**Fix:** Use `React.lazy` + `Suspense` or dynamic imports:
```typescript
import dynamic from 'next/dynamic';

const RecommendationsSection = dynamic(
  () => import('@/components/sections/RecommendationsSection'),
  { loading: () => <SectionSkeleton /> }
);
```

Or use Intersection Observer to trigger data fetching only when the section scrolls into view.

---

## 6. Optimize Animations

**Problem:** Multiple CSS animations (particles, glow, petals, butterflies) run simultaneously, potentially causing jank on low-end devices.

**Fix:**
- Use `will-change: transform` on animated elements
- Use `transform` and `opacity` only (GPU-accelerated properties)
- Reduce particle count on mobile (check `navigator.hardwareConcurrency`)
- Use `prefers-reduced-motion` media query:
```css
@media (prefers-reduced-motion: reduce) {
  .animate-float, .animate-petal-fall, .animate-shimmer {
    animation: none !important;
  }
}
```

---

## 7. Bundle Size Optimization

**Problem:** Unused dependencies (`three`, `@dnd-kit/*`) increase bundle size.

**Fix:**
- Remove unused packages (see Code Quality doc)
- Analyze bundle with `@next/bundle-analyzer`:
```bash
npm install -D @next/bundle-analyzer
```
- Tree-shake Lucide icons (import individually, not from barrel):
```typescript
// Good
import { Heart } from 'lucide-react';
// Bad (pulls in all icons)
import * as Icons from 'lucide-react';
```

---

## 8. Database Query Optimization

**Fix:**
- Add database indexes on frequently queried fields:
```prisma
model Favorite {
  // ...
  category String
  @@index([category])
}

model Media {
  // ...
  order Int @default(0)
  @@index([order])
}

model Note {
  // ...
  date DateTime @default(now())
  @@index([date])
}
```

---

## 9. Preload Critical Assets

**Fix:** Add preload hints for above-the-fold content:
```typescript
// In layout.tsx or page.tsx head
<link rel="preload" href="/api/settings" as="fetch" crossOrigin="anonymous" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="dns-prefetch" href="https://image.tmdb.org" />
```

---

## Checklist

- [ ] Convert homepage to Server Component with data fetching
- [ ] Replace `<img>` with Next.js `<Image>` throughout
- [ ] Add Cache-Control headers to GET API routes
- [ ] Implement pagination for media, favorites, and notes
- [ ] Lazy-load below-the-fold sections
- [ ] Add `prefers-reduced-motion` support
- [ ] Remove unused dependencies and analyze bundle
- [ ] Add database indexes on queried columns
- [ ] Preload critical fonts and API data
