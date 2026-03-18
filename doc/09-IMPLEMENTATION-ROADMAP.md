# Implementation Roadmap

A phased plan for improving Agasaro. Each phase builds on the previous one.

---

## Phase 1 — Security & Stability (Critical)

> **Goal:** Make the app safe for production use.  
> **Effort:** ~2-3 days

| # | Task | File(s) | Doc Reference |
|---|------|---------|---------------|
| 1.1 | Install bcryptjs, hash admin password | `src/lib/auth.ts` | [02-SECURITY](02-SECURITY-FIXES.md#1) |
| 1.2 | Add auth checks to all mutation routes | `src/app/api/*/route.ts` | [02-SECURITY](02-SECURITY-FIXES.md#4) |
| 1.3 | Protect upload endpoint | `src/app/api/upload/route.ts` | [02-SECURITY](02-SECURITY-FIXES.md#2) |
| 1.4 | Install Zod, validate all API inputs | All route files | [02-SECURITY](02-SECURITY-FIXES.md#3) |
| 1.5 | Add environment variable validation | New `src/lib/env.ts` | [02-SECURITY](02-SECURITY-FIXES.md#5) |
| 1.6 | Configure security headers | `next.config.ts` | [02-SECURITY](02-SECURITY-FIXES.md#8) |
| 1.7 | Add file size limit to uploads | `src/app/api/upload/route.ts` | [02-SECURITY](02-SECURITY-FIXES.md#2) |

**Deliverables:**
- All API mutations require authentication
- All inputs validated with Zod schemas
- Password properly hashed
- Security headers active

---

## Phase 2 — Code Quality & Type Safety

> **Goal:** Clean up technical debt and improve maintainability.  
> **Effort:** ~2 days

| # | Task | File(s) | Doc Reference |
|---|------|---------|---------------|
| 2.1 | Create TypeScript interfaces | New `src/types/index.ts` | [03-QUALITY](03-CODE-QUALITY.md#1) |
| 2.2 | Replace all `any` types | Multiple files | [03-QUALITY](03-CODE-QUALITY.md#1) |
| 2.3 | Add ErrorBoundary component | New `src/components/ErrorBoundary.tsx` | [03-QUALITY](03-CODE-QUALITY.md#2) |
| 2.4 | Remove unused dependencies | `package.json` | [03-QUALITY](03-CODE-QUALITY.md#3) |
| 2.5 | Extract magic numbers to constants | New `src/lib/constants.ts` | [03-QUALITY](03-CODE-QUALITY.md#5) |
| 2.6 | Move hardcoded data to JSON files | New `src/data/*.json` | [03-QUALITY](03-CODE-QUALITY.md#6) |
| 2.7 | Create API error utilities | New `src/lib/api-utils.ts` | [03-QUALITY](03-CODE-QUALITY.md#7) |
| 2.8 | Add loading.tsx / error.tsx | Multiple files | [03-QUALITY](03-CODE-QUALITY.md#8) |
| 2.9 | Configure Prettier | New `.prettierrc` | [03-QUALITY](03-CODE-QUALITY.md#9) |

**Deliverables:**
- Zero `any` types in codebase
- Error boundaries on every section
- Clean dependency tree
- Consistent code formatting

---

## Phase 3 — Performance

> **Goal:** Faster loads, better Core Web Vitals.  
> **Effort:** ~2-3 days

| # | Task | File(s) | Doc Reference |
|---|------|---------|---------------|
| 3.1 | Convert homepage to Server Component | `src/app/page.tsx` | [04-PERF](04-PERFORMANCE.md#1) |
| 3.2 | Replace `<img>` with `<Image>` | Section components | [04-PERF](04-PERFORMANCE.md#2) |
| 3.3 | Add Cache-Control headers | All GET routes | [04-PERF](04-PERFORMANCE.md#3) |
| 3.4 | Add pagination to API routes | `src/app/api/*/route.ts` | [04-PERF](04-PERFORMANCE.md#4) |
| 3.5 | Lazy load below-fold sections | `src/app/page.tsx` | [04-PERF](04-PERFORMANCE.md#5) |
| 3.6 | Add reduced-motion support | `globals.css`, components | [04-PERF](04-PERFORMANCE.md#6) |
| 3.7 | Add database indexes | `prisma/schema.prisma` | [04-PERF](04-PERFORMANCE.md#8) |

**Deliverables:**
- Lighthouse Performance > 90
- First Contentful Paint < 1.5s
- Client-side bundle reduced by ~30%

---

## Phase 4 — UX & Accessibility

> **Goal:** Make the site usable by everyone.  
> **Effort:** ~2 days

| # | Task | File(s) | Doc Reference |
|---|------|---------|---------------|
| 4.1 | Add ARIA labels to all widgets | All components | [06-UX](06-UX-ACCESSIBILITY.md#1) |
| 4.2 | Add alt text to all images | Section components | [06-UX](06-UX-ACCESSIBILITY.md#2) |
| 4.3 | Ensure keyboard navigation | Custom widgets | [06-UX](06-UX-ACCESSIBILITY.md#3) |
| 4.4 | Add skeleton loading screens | All sections + admin | [06-UX](06-UX-ACCESSIBILITY.md#8) |
| 4.5 | Add toast notifications (sonner) | Global + admin pages | [06-UX](06-UX-ACCESSIBILITY.md#11) |
| 4.6 | Custom confirmation modals | Admin pages | [06-UX](06-UX-ACCESSIBILITY.md#12) |
| 4.7 | Custom 404 page | New `src/app/not-found.tsx` | [06-UX](06-UX-ACCESSIBILITY.md#14) |
| 4.8 | Add empty states | All data sections | [06-UX](06-UX-ACCESSIBILITY.md#9) |

**Deliverables:**
- WCAG 2.1 AA compliant
- Full keyboard navigation
- Consistent loading/error/empty states

---

## Phase 5 — Admin Panel Enhancements

> **Goal:** More powerful and pleasant admin experience.  
> **Effort:** ~3 days

| # | Task | File(s) | Doc Reference |
|---|------|---------|---------------|
| 5.1 | Build stats dashboard | `src/app/admin/page.tsx` | [07-ADMIN](07-ADMIN-PANEL.md#1) |
| 5.2 | Add drag-and-drop media reordering | `src/app/admin/media/page.tsx` | [07-ADMIN](07-ADMIN-PANEL.md#2) |
| 5.3 | Add inline editing | Admin pages | [07-ADMIN](07-ADMIN-PANEL.md#2) |
| 5.4 | Rich text editor for notes | `src/app/admin/notes/page.tsx` | [07-ADMIN](07-ADMIN-PANEL.md#4) |
| 5.5 | Live preview for settings | `src/app/admin/settings/page.tsx` | [07-ADMIN](07-ADMIN-PANEL.md#5) |
| 5.6 | Bulk operations | Admin pages | [07-ADMIN](07-ADMIN-PANEL.md) |
| 5.7 | Activity log | New model + admin UI | [07-ADMIN](07-ADMIN-PANEL.md#6) |

**Deliverables:**
- Rich admin dashboard with live stats
- Drag-and-drop media ordering
- WYSIWYG note editing

---

## Phase 6 — New Features

> **Goal:** Add features that enhance the birthday experience.  
> **Effort:** ~4-5 days

| # | Task | Doc Reference |
|---|------|---------------|
| 6.1 | Search & filter in gallery | [05-FEATURES](05-NEW-FEATURES.md#1) |
| 6.2 | Image compression on upload | [05-FEATURES](05-NEW-FEATURES.md#3) |
| 6.3 | Music upload via admin | [05-FEATURES](05-NEW-FEATURES.md#5) |
| 6.4 | Visitor guest book | [05-FEATURES](05-NEW-FEATURES.md#7) |
| 6.5 | Social sharing + Open Graph | [05-FEATURES](05-NEW-FEATURES.md#8) |
| 6.6 | Photo slideshow mode | [05-FEATURES](05-NEW-FEATURES.md#9) |
| 6.7 | PWA support | [05-FEATURES](05-NEW-FEATURES.md#11) |
| 6.8 | Post-birthday countdown mode | [05-FEATURES](05-NEW-FEATURES.md#12) |

**Deliverables:**
- Searchable, filterable gallery
- Optimized image uploads
- Installable as mobile app
- Guest book for visitor messages

---

## Phase 7 — Deployment & Production

> **Goal:** Production-ready, monitored, and maintainable.  
> **Effort:** ~1-2 days

| # | Task | Doc Reference |
|---|------|---------------|
| 7.1 | Set up cloud file storage | [08-DEPLOY](08-DEPLOYMENT.md) |
| 7.2 | Configure CI/CD pipeline | [08-DEPLOY](08-DEPLOYMENT.md) |
| 7.3 | Set up error monitoring (Sentry) | [08-DEPLOY](08-DEPLOYMENT.md) |
| 7.4 | Add health check endpoint | [08-DEPLOY](08-DEPLOYMENT.md) |
| 7.5 | Configure automated backups | [08-DEPLOY](08-DEPLOYMENT.md) |
| 7.6 | Deploy to production | [08-DEPLOY](08-DEPLOYMENT.md) |
| 7.7 | Run Lighthouse + axe audit | [08-DEPLOY](08-DEPLOYMENT.md) |

**Deliverables:**
- Live production deployment
- CI/CD auto-deploys on push
- Error monitoring active
- Automated daily backups

---

## Summary

| Phase | Focus | Status |
|-------|-------|--------|
| Phase 1 | Security & Stability | ⬜ Not started |
| Phase 2 | Code Quality | ⬜ Not started |
| Phase 3 | Performance | ⬜ Not started |
| Phase 4 | UX & Accessibility | ⬜ Not started |
| Phase 5 | Admin Enhancements | ⬜ Not started |
| Phase 6 | New Features | ⬜ Not started |
| Phase 7 | Deployment | ⬜ Not started |

> **Total Estimated Effort:** ~16-20 days  
> **Recommended order:** Phases 1 → 2 → 3 → 7 → 4 → 5 → 6  
> *(Deploy early with security fixes, then iterate on features)*
