# Architecture & Data Flow

## File Structure

```
src/
├── app/                        # Next.js App Router
│   ├── layout.tsx              # Root layout (fonts, theme provider, metadata)
│   ├── page.tsx                # Homepage — all sections rendered here
│   ├── globals.css             # Theme system, animations, global styles
│   ├── gallery/page.tsx        # Standalone masonry photo gallery
│   ├── admin/                  # Protected admin panel
│   │   ├── layout.tsx          # Admin sidebar + navigation shell
│   │   ├── page.tsx            # Admin dashboard (quick actions)
│   │   ├── login/page.tsx      # Admin login form
│   │   ├── media/page.tsx      # Photo/video CRUD manager
│   │   ├── favorites/page.tsx  # Favorites CRUD manager
│   │   ├── notes/page.tsx      # Love notes CRUD manager
│   │   └── settings/page.tsx   # Site settings editor
│   └── api/                    # REST API routes
│       ├── auth/[...nextauth]/ # NextAuth handler
│       ├── bible/              # Daily Bible verse (GET)
│       ├── favorites/          # Favorites CRUD
│       ├── media/              # Media CRUD
│       ├── music/              # Music file listing (GET)
│       ├── notes/              # Notes CRUD
│       ├── recommendations/    # Movie/song recommendations (GET)
│       ├── settings/           # Site settings (GET/PATCH)
│       └── upload/             # File upload handler (POST)
├── components/
│   ├── Confetti.tsx            # Canvas confetti animation
│   ├── CountdownTimer.tsx      # Live countdown to birthday
│   ├── CursorGlow.tsx          # Mouse-tracking glow + sparkles
│   ├── MusicPlayer.tsx         # Floating audio player
│   ├── ScrollReveal.tsx        # Intersection observer animations
│   ├── ThemeProvider.tsx       # Theme context provider
│   ├── ThemeSwitcher.tsx       # Theme color picker widget
│   └── sections/
│       ├── BibleSection.tsx        # Daily verse display
│       ├── FavoritesSection.tsx    # Tabbed favorites grid
│       ├── GiftBoxSection.tsx      # 3D gift reveal
│       ├── LoveNotesSection.tsx    # Note carousel + typewriter
│       ├── MemoriesSection.tsx     # Photo/video gallery + lightbox
│       └── RecommendationsSection.tsx  # Movies/songs tabs
├── lib/
│   ├── auth.ts                 # NextAuth config (credentials provider)
│   └── prisma.ts               # Prisma client singleton
└── store/
    └── useThemeStore.ts        # Zustand theme persistence
```

## Database Models (Prisma)

```
┌──────────────┐     ┌──────────────┐
│    User       │     │   Section    │
├──────────────┤     ├──────────────┤
│ id (CUID)    │     │ id (CUID)    │
│ email        │     │ name         │
│ password     │     │ order        │
│ createdAt    │     │ isActive     │
│ updatedAt    │     │ media[]  ────┼─────┐
└──────────────┘     └──────────────┘     │
                                          │
┌──────────────┐     ┌──────────────┐     │
│  Favorite    │     │    Media     │◄────┘
├──────────────┤     ├──────────────┤
│ id (CUID)    │     │ id (CUID)    │
│ category     │     │ url          │
│ title        │     │ type         │
│ description  │     │ caption      │
│ imageUrl     │     │ order        │
│ link         │     │ sectionId?   │
│ createdAt    │     │ createdAt    │
└──────────────┘     └──────────────┘

┌──────────────┐     ┌──────────────────┐
│    Note      │     │  SiteSetting     │
├──────────────┤     ├──────────────────┤
│ id (CUID)    │     │ id ("global")    │
│ from         │     │ countdownDate    │
│ content      │     │ activeTheme      │
│ date         │     │ siteTitle        │
└──────────────┘     │ herName          │
                     │ heroSubtext      │
                     │ giftMessage      │
                     │ isBirthdayMode   │
                     │ showMemories     │
                     │ showFavorites    │
                     │ showNotes        │
                     │ showGift         │
                     └──────────────────┘
```

## Data Flow

### Public Site (Homepage)
```
Browser → page.tsx
  ├── GET /api/settings → SiteSetting (theme, name, visibility)
  ├── GET /api/media → Media[] → MemoriesSection
  ├── GET /api/favorites → Favorite[] → FavoritesSection
  ├── GET /api/notes → Note[] → LoveNotesSection
  ├── GET /api/bible → dailyVerse → BibleSection
  ├── GET /api/recommendations → {movies, songs} → RecommendationsSection
  └── GET /api/music → tracks[] → MusicPlayer
```

### Admin Panel
```
Browser → /admin/login → POST /api/auth/callback/credentials
  ├── JWT issued → stored in HTTP-only cookie
  ├── middleware.ts verifies JWT on /admin/* routes
  └── Admin pages → CRUD via API routes → Prisma → PostgreSQL
```

### File Upload Flow
```
Admin Media Page → FormData → POST /api/upload
  ├── Validate file type (jpg, png, webp, gif, mp4, webm)
  ├── Generate unique filename (timestamp-random.ext)
  ├── Save to public/uploads/
  └── Return { url, type } → POST /api/media (create DB entry)
```

## Current Limitations

1. **No Server Components leveraged** — All pages use `"use client"` and fetch data on mount
2. **No ISR/SSG** — Homepage could be statically generated and revalidated
3. **No caching layer** — Every page load hits the database
4. **Single admin account** — No multi-user support
5. **Local filesystem uploads** — Won't work on serverless (Vercel)
6. **Section model unused** — Defined in schema but not used in frontend
7. **No API versioning** — Routes at `/api/*` with no version prefix
