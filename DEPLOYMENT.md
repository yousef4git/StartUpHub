# Deployment Guide

This guide provides step-by-step instructions for deploying StartUpHubRuh to production.

## Prerequisites

- Vercel account (recommended) or other Node.js hosting
- PostgreSQL database (Neon, Supabase, or similar)
- Domain name configured
- SMTP server or Resend account
- (Optional) ERB API credentials

## Environment Variables

Set the following environment variables in your deployment platform:

### Required

```bash
# Database
DATABASE_URL="postgresql://user:password@host:5432/database"

# NextAuth
NEXTAUTH_URL="https://startuphubruh.sa"
NEXTAUTH_SECRET="your-production-secret-min-32-chars"

# Email
EMAIL_SERVER_HOST="smtp.example.com"
EMAIL_SERVER_PORT="587"
EMAIL_SERVER_USER="your-email@example.com"
EMAIL_SERVER_PASSWORD="your-password"
EMAIL_FROM="StartUpHubRuh <no-reply@startuphubruh.sa>"

# Public URLs
NEXT_PUBLIC_APP_URL="https://startuphubruh.sa"
```

### Optional

```bash
# ERB Integration
ERB_API_BASE_URL="https://api.erb.example.com"
ERB_API_KEY="your-erb-api-key"
ERB_WEBHOOK_SECRET="your-webhook-secret"

# External Links
MAPS_URL="https://maps.app.goo.gl/q8EKw6gxCUxewJRb9?g_st=ic"
TOUR_BOOKING_URL="https://outlook.office365.com/owa/calendar/Bookings5@wadimakkah.sa/bookings/"
NOTION_GALLERY_URL="https://changeable-woolen-82c.notion.site/..."

# Theme Override
THEME_OVERRIDE_PATH=""
```

## Deployment Steps

### 1. Vercel Deployment (Recommended)

#### A. Via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod
```

#### B. Via GitHub Integration

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Configure environment variables in the Vercel dashboard
6. Click "Deploy"

### 2. Database Setup

#### Neon (Recommended for Serverless)

1. Create a Neon project at [neon.tech](https://neon.tech)
2. Copy the connection string
3. Add to `DATABASE_URL` in environment variables
4. Run migrations:

```bash
npx prisma generate
npx prisma db push
npx prisma db seed
```

#### Supabase

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Copy the Postgres connection string (not Supavisor)
3. Add to `DATABASE_URL` in environment variables
4. Run migrations (same as above)

### 3. Domain Configuration

#### Vercel

1. Go to your project settings
2. Navigate to "Domains"
3. Add your custom domain: `startuphubruh.sa`
4. Add subdomain redirects:
   - `www.startuphubruh.sa` → `startuphubruh.sa`
5. Configure DNS records as instructed by Vercel

#### DNS Records

Add these DNS records at your domain registrar:

```
A     @     76.76.21.21
CNAME www   cname.vercel-dns.com
```

### 4. Email Configuration

#### Option A: SMTP

Use any SMTP provider (Gmail, SendGrid, AWS SES, etc.)

#### Option B: Resend

1. Sign up at [resend.com](https://resend.com)
2. Verify your domain
3. Create an API key
4. Add to environment variables

### 5. Post-Deployment Tasks

1. **Verify Deployment**
   - Visit your site
   - Test both Arabic and English versions
   - Check all page routes

2. **Test Email**
   - Submit contact form
   - RSVP to an event
   - Verify email delivery

3. **ERB Integration** (if applicable)
   - Configure webhook URL in ERB system
   - Test manual sync from admin dashboard
   - Verify webhook receives updates

4. **SEO Setup**
   - Verify robots.txt: `https://startuphubruh.sa/robots.txt`
   - Check sitemap: `https://startuphubruh.sa/sitemap.xml`
   - Submit sitemap to Google Search Console

5. **Analytics** (optional)
   - Add Google Analytics
   - Add Facebook Pixel
   - Configure tracking

6. **Monitoring**
   - Set up error tracking (Sentry, LogRocket, etc.)
   - Configure uptime monitoring
   - Set up performance monitoring

### 6. Security Checklist

- [ ] HTTPS is enabled
- [ ] Environment variables are secure
- [ ] Database has strong password
- [ ] NEXTAUTH_SECRET is cryptographically random
- [ ] ERB_WEBHOOK_SECRET is configured
- [ ] Email credentials are secure
- [ ] Admin routes require authentication
- [ ] CORS is properly configured
- [ ] Rate limiting is enabled (via middleware)

### 7. Performance Optimization

The app is pre-optimized with:
- Image optimization (Next.js Image)
- Font optimization
- Code splitting
- ISR (Incremental Static Regeneration)
- Edge caching

**Verify Lighthouse scores:**
```bash
npm install -g lighthouse
lighthouse https://startuphubruh.sa --view
```

Target scores:
- Performance: ≥95
- Accessibility: ≥90
- Best Practices: ≥95
- SEO: ≥95

### 8. Continuous Deployment

GitHub Actions is configured to:
- Run linting and type checking
- Execute unit tests
- Run E2E tests
- Build the application

Merges to `main` branch will automatically deploy to production via Vercel.

## Rollback Procedure

If something goes wrong:

1. **Vercel Dashboard:**
   - Go to Deployments
   - Find the previous working deployment
   - Click "Promote to Production"

2. **Via CLI:**
   ```bash
   vercel rollback
   ```

## Monitoring

### Application Logs

View logs in Vercel dashboard or via CLI:
```bash
vercel logs
```

### Database Monitoring

- Neon: Check dashboard for connection pool, queries
- Supabase: Monitor via dashboard

### Error Tracking

Recommended: Integrate Sentry
```bash
npm install @sentry/nextjs
```

## Backup Strategy

1. **Database Backups**
   - Enable automatic backups in Neon/Supabase
   - Schedule weekly manual backups
   - Test restore procedure

2. **Code Backups**
   - Git repository is the source of truth
   - Keep production branch protected
   - Tag releases

## Support

For deployment issues:
- Check Vercel status: [vercel-status.com](https://vercel-status.com)
- Review logs: `vercel logs --follow`
- Contact support: support@startuphubruh.sa

## Update Procedure

To deploy updates:

```bash
# 1. Pull latest changes
git pull origin main

# 2. Test locally
npm run dev

# 3. Run tests
npm test
npm run test:e2e

# 4. Build
npm run build

# 5. Deploy
git push origin main
# (Vercel auto-deploys)
```

## Emergency Contacts

- Technical Lead: [contact info]
- DevOps: [contact info]
- Support: support@startuphubruh.sa

