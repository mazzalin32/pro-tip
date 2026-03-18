# Security Fixes

> All items in this document should be addressed **before production deployment**.

---

## 🔴 Critical Priority

### 1. Add Password Hashing

**Problem:** Admin password compared as plaintext in `src/lib/auth.ts`.  
**Risk:** If database is compromised, passwords are instantly exposed.

**Fix:**
```bash
npm install bcryptjs
npm install -D @types/bcryptjs
```

Update `src/lib/auth.ts`:
```typescript
import bcrypt from 'bcryptjs';

// In authorize():
const isValid = await bcrypt.compare(credentials.password, storedHashedPassword);
```

Create a one-time password hashing script for initial setup and store hashed passwords in the database or `.env`.

---

### 2. Protect the Upload Endpoint

**Problem:** `POST /api/upload` has **no authentication check**. Anyone with the URL can upload files.  
**Risk:** Arbitrary file upload, disk exhaustion, malicious content hosting.

**Fix:** Add session check in `src/app/api/upload/route.ts`:
```typescript
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  // ... existing logic
}
```

Also add:
- **File size limit** (e.g., 10MB max)
- **Content-type validation** (verify actual file content, not just extension)
- **Virus scanning** integration (optional but recommended)

---

### 3. Add Input Validation with Zod

**Problem:** API routes accept JSON bodies without schema validation. Malformed data can be inserted into the database.  
**Risk:** Data corruption, unexpected errors, potential injection vectors.

**Fix:**
```bash
npm install zod
```

Create validation schemas in `src/lib/validations.ts`:
```typescript
import { z } from 'zod';

export const createFavoriteSchema = z.object({
  category: z.enum(['Songs', 'Movies', 'Quotes', 'Colors', 'Hobbies']),
  title: z.string().min(1).max(200),
  description: z.string().max(1000).optional(),
  imageUrl: z.string().url().optional(),
  link: z.string().url().optional(),
});

export const createNoteSchema = z.object({
  from: z.string().min(1).max(100),
  content: z.string().min(1).max(5000),
});

export const createMediaSchema = z.object({
  url: z.string().min(1),
  type: z.enum(['image', 'video']).default('image'),
  caption: z.string().max(500).optional(),
  order: z.number().int().min(0).optional(),
});

export const updateSettingsSchema = z.object({
  activeTheme: z.enum(['beige', 'blue', 'pink', 'lavender', 'white']).optional(),
  herName: z.string().max(100).optional(),
  siteTitle: z.string().max(200).optional(),
  heroSubtext: z.string().max(500).optional(),
  giftMessage: z.string().max(2000).optional(),
  isBirthdayMode: z.boolean().optional(),
  showMemories: z.boolean().optional(),
  showFavorites: z.boolean().optional(),
  showNotes: z.boolean().optional(),
  showGift: z.boolean().optional(),
});
```

Apply in each route:
```typescript
const body = await request.json();
const parsed = createFavoriteSchema.safeParse(body);
if (!parsed.success) {
  return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
}
// Use parsed.data instead of body
```

---

### 4. Protect All Mutation Endpoints

**Problem:** `POST`, `PATCH`, `DELETE` on favorites, notes, media, and settings have no auth checks.  
**Risk:** Anyone can modify or delete all content.

**Fix:** Add session verification to every mutation route:
```typescript
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

// At the top of every POST/PATCH/DELETE handler:
const session = await getServerSession(authOptions);
if (!session) {
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
}
```

---

## 🟠 High Priority

### 5. Environment Variable Validation

**Problem:** App silently fails or uses insecure defaults when env vars are missing.

**Fix:** Create `src/lib/env.ts`:
```typescript
import { z } from 'zod';

const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  NEXTAUTH_SECRET: z.string().min(32),
  ADMIN_EMAIL: z.string().email(),
  ADMIN_PASSWORD: z.string().min(12),
  NEXTAUTH_URL: z.string().url().optional(),
  TMDB_API_KEY: z.string().optional(),
});

export const env = envSchema.parse(process.env);
```

Import and use `env` instead of `process.env` directly.

---

### 6. Add Rate Limiting

**Problem:** No protection against brute-force login attacks or API abuse.

**Fix:** Use `next-rate-limit` or implement a simple in-memory rate limiter:
```bash
npm install rate-limiter-flexible
```

Apply especially to:
- `POST /api/auth/callback/credentials` (login attempts)
- `POST /api/upload` (file uploads)
- All `POST` routes (content creation)

---

### 7. Add CSRF Protection

**Problem:** No Cross-Site Request Forgery protection on mutation endpoints.

**Fix:** NextAuth handles CSRF for its own routes. For custom API routes, verify the `Origin` or `Referer` header, or use a custom CSRF token pattern.

---

### 8. Security Headers

**Problem:** No security headers configured.

**Fix:** Add to `next.config.ts`:
```typescript
const nextConfig = {
  async headers() {
    return [{
      source: '/(.*)',
      headers: [
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        { key: 'X-XSS-Protection', value: '1; mode=block' },
      ],
    }];
  },
};
```

---

## 🟡 Medium Priority

### 9. File Upload to Cloud Storage

**Problem:** Files stored on local filesystem (`public/uploads/`). Won't persist on serverless platforms like Vercel.

**Fix:** Migrate to cloud storage:
- **Vercel Blob** (simplest for Vercel deployment)
- **AWS S3** + CloudFront CDN
- **Cloudinary** (includes image optimization)

---

### 10. Content Security Policy (CSP)

**Problem:** No CSP header means scripts/styles from any origin can load.

**Fix:** Add a strict CSP header that allows only your domain, Google Fonts, and TMDB image CDN.

---

## Checklist

- [ ] Install bcryptjs and hash admin password
- [ ] Add auth checks to `/api/upload`
- [ ] Add auth checks to all `POST`/`PATCH`/`DELETE` routes
- [ ] Install Zod and validate all API inputs
- [ ] Create env validation module
- [ ] Add rate limiting to auth and upload endpoints
- [ ] Configure security headers in next.config.ts
- [ ] Add CSRF protection to mutation endpoints
- [ ] Migrate file uploads to cloud storage
- [ ] Add Content Security Policy header
