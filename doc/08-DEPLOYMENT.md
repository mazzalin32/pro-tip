# Deployment & Production Readiness

---

## Environment Configuration

### Required Environment Variables

```env
# Database
DATABASE_URL=postgresql://user:password@host:5432/agasaro

# Authentication
NEXTAUTH_SECRET=<generate-with: openssl rand -base64 32>
NEXTAUTH_URL=https://your-domain.com
ADMIN_EMAIL=your-email@domain.com
ADMIN_PASSWORD=<strong-password-16chars-minimum>

# Optional
TMDB_API_KEY=<your-tmdb-api-key>
NODE_ENV=production
```

### Environment Validation
Implement validation at startup (see Security doc):
- Fail fast if required vars missing
- Log warnings for optional vars
- Never log secrets

---

## Deployment Options

### Option A: Vercel (Recommended)

**Pros:** Zero-config Next.js hosting, automatic deploys, edge network, free tier.

**Steps:**
1. Push code to GitHub
2. Connect repo to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy

**Caveats:**
- **File uploads won't work** — serverless functions have no persistent filesystem
- **Solution:** Use Vercel Blob or S3 for uploads
- **Database:** Use Vercel Postgres, Neon, or Supabase

### Option B: VPS (DigitalOcean, AWS EC2, Hetzner)

**Pros:** Full control, persistent filesystem, cheaper for always-on.

**Steps:**
1. Set up Ubuntu server with Node.js 20+
2. Clone repo, install deps
3. Configure PostgreSQL
4. Run `npx prisma migrate deploy`
5. Build with `npm run build`
6. Run with `pm2 start npm -- start`
7. Set up Nginx reverse proxy with SSL (Let's Encrypt)

### Option C: Docker

**Add `Dockerfile`:**
```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npx prisma generate
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/prisma ./prisma

EXPOSE 3000
CMD ["npm", "start"]
```

**Add `docker-compose.yml`:**
```yaml
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgresql://agasaro:password@db:5432/agasaro
      - NEXTAUTH_SECRET=${NEXTAUTH_SECRET}
    depends_on:
      - db

  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: agasaro
      POSTGRES_PASSWORD: password
      POSTGRES_DB: agasaro
    volumes:
      - pgdata:/var/lib/postgresql/data

volumes:
  pgdata:
```

---

## Database Management

### Migrations
```bash
# Development: Create and apply migration
npx prisma migrate dev --name description

# Production: Apply pending migrations
npx prisma migrate deploy

# Reset (development only)
npx prisma migrate reset
```

### Backups
Set up automated PostgreSQL backups:
```bash
# Daily backup cron job
0 3 * * * pg_dump -U agasaro agasaro | gzip > /backups/agasaro-$(date +\%Y\%m\%d).sql.gz

# Retention: Keep last 30 days
find /backups -name "agasaro-*.sql.gz" -mtime +30 -delete
```

### Seeding
Create `prisma/seed.ts` for initial data:
```typescript
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  await prisma.siteSetting.upsert({
    where: { id: 'global' },
    update: {},
    create: {
      countdownDate: new Date('2026-03-06'),
      activeTheme: 'beige',
      siteTitle: 'Agasaro',
      herName: 'Agasaro',
    },
  });
}

main().finally(() => prisma.$disconnect());
```

---

## CI/CD Pipeline

### GitHub Actions Workflow

Create `.github/workflows/deploy.yml`:
```yaml
name: CI/CD

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  lint-and-build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npx prisma generate
      - run: npm run lint
      - run: npm run build
```

---

## Monitoring

### Error Tracking
Consider adding Sentry for error monitoring:
```bash
npm install @sentry/nextjs
```

### Health Check Endpoint
Create `src/app/api/health/route.ts`:
```typescript
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return Response.json({ status: 'healthy', timestamp: new Date().toISOString() });
  } catch {
    return Response.json({ status: 'unhealthy' }, { status: 503 });
  }
}
```

### Uptime Monitoring
- Use UptimeRobot, Better Uptime, or similar
- Monitor `/api/health` endpoint
- Alert on downtime

---

## SSL/HTTPS

- **Vercel:** Automatic SSL via Let's Encrypt
- **VPS:** Use Certbot with Nginx:
```bash
sudo certbot --nginx -d your-domain.com
```

---

## Domain & DNS

1. Register domain (Namecheap, Cloudflare, Google Domains)
2. Point DNS to hosting provider
3. Configure in `NEXTAUTH_URL`
4. Update Next.js `next.config.ts` with allowed image domains

---

## Pre-Launch Checklist

- [ ] All security fixes implemented (see 02-SECURITY-FIXES.md)
- [ ] Environment variables set (no defaults/hardcoded secrets)
- [ ] Database migrated with `prisma migrate deploy`
- [ ] File upload storage configured (cloud for serverless)
- [ ] SSL/HTTPS enabled
- [ ] Security headers configured
- [ ] Error monitoring set up (Sentry)
- [ ] Automated database backups running
- [ ] Health check endpoint active
- [ ] Custom domain configured
- [ ] Admin password changed from default
- [ ] Test all features in production environment
- [ ] Performance tested (Lighthouse score > 90)
- [ ] Accessibility tested (axe-core scan clean)
