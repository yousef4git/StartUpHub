# 🚀 Quick Start Guide

Get StartUpHubRuh running in **5 minutes**!

## Step 1: Install Dependencies (1 min)

```bash
npm install
```

## Step 2: Setup Environment (30 sec)

Create `.env` file:

```bash
cp .env.example .env
```

**Minimum required** for local development:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/startuphubruh"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-min-32-characters-long"
```

## Step 3: Setup Database (1 min)

Make sure PostgreSQL is running, then:

```bash
# Push schema to database
npx prisma db push

# Seed with sample data (memberships, offices, events, etc.)
npx prisma db seed
```

**Don't have PostgreSQL?** Use these Docker commands:

```bash
docker run --name startuphubruh-db \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=startuphubruh \
  -p 5432:5432 \
  -d postgres:15

# Wait 5 seconds, then use this connection string:
# DATABASE_URL="postgresql://postgres:postgres@localhost:5432/startuphubruh"
```

## Step 4: Extract Theme (30 sec, optional)

```bash
npm run extract-theme
```

This fetches the theme from the live site. **Skip if network is unavailable** - a fallback theme will be used.

## Step 5: Run Development Server (30 sec)

```bash
npm run dev
```

Visit [http://localhost:3000/ar](http://localhost:3000/ar) 🎉

## ✅ What You'll See

### Homepage
- **Arabic (RTL) by default** at `/ar`
- Hero section with CTAs
- Stats cards (members, events, offices, partners)
- Features showcase

### Memberships (`/ar/memberships`)
- **Coworking Plans** tab:
  - Hot Desk: **1,015 SAR/month**
  - Dedicated Desk: **1,999 SAR/month** (Popular)
  - Private Office: **3,870 SAR/month**
  - VAT disclaimer shown
- **Program Memberships** tab:
  - Virtual, Pioneers, Pioneers+, VIP, VIP+
  - Features listed
  - "Contact for Pricing"

### Offices (`/ar/offices`)
- **Counters**: Available (2) / Rented (1) / Total (4)
- Only AVAILABLE offices shown (from seed data)
- Last updated timestamp

### Events (`/ar/events`)
- Sample events from seed data
- Click to RSVP

### Other Pages
- `/ar/rooms` - Meeting rooms
- `/ar/community` - Member companies
- `/ar/partners` - Partners
- `/ar/contact` - Contact form

### Switch to English
Click **"EN"** button in header → redirects to `/en`

## 🎨 Customization

### Change Seed Data

Edit `prisma/seed.ts`:

```typescript
// Add your own prices
const coworkingPlans = [
  {
    name_ar: 'مكتب مشترك',
    name_en: 'Hot Desk',
    priceSar: 1015, // ← Change this
    // ...
  },
];
```

Then re-seed:
```bash
npm run db:seed
```

### Change Translations

Edit `messages/ar.json` or `messages/en.json`:

```json
{
  "home": {
    "hero": {
      "title": "Your New Title", 
      // ...
    }
  }
}
```

Changes apply immediately (hot reload).

### Change Theme Colors

Edit `src/app/globals.css`:

```css
:root {
  --primary: 199 71% 29%;        /* Teal blue */
  --secondary: 159 55% 56%;      /* Green */
  --accent: 13 90% 60%;          /* Orange */
}
```

Or run `npm run extract-theme` to fetch from live site.

## 🧪 Run Tests

### Unit Tests
```bash
npm test
```

### E2E Tests
```bash
npm run test:e2e
```

**Note**: E2E tests will start dev server automatically.

## 🐛 Troubleshooting

### "Cannot connect to database"
- Check PostgreSQL is running: `psql -U postgres -c "SELECT version();"`
- Verify DATABASE_URL in `.env`
- Try: `npx prisma studio` (opens DB GUI)

### "Module not found"
```bash
rm -rf node_modules .next
npm install
```

### "Prisma Client not generated"
```bash
npx prisma generate
```

### Theme not applied
```bash
npm run extract-theme
# Or check src/app/globals.css for CSS variables
```

## 📚 Next Steps

1. **Read README.md** for full documentation
2. **Check PROJECT_SUMMARY.md** for feature list
3. **See DEPLOYMENT.md** for production deployment
4. **Explore code** - start with `src/app/[locale]/page.tsx`

## 🎯 Key Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm test` | Run unit tests |
| `npm run test:e2e` | Run E2E tests |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Type check TypeScript |
| `npm run extract-theme` | Extract theme from live site |
| `npx prisma studio` | Open database GUI |
| `npx prisma db seed` | Re-seed database |

## 💡 Tips

- **Use Prisma Studio** to view/edit data: `npx prisma studio`
- **Check Network tab** for API calls in browser DevTools
- **View logs** in terminal for debugging
- **RTL testing**: Switch to Arabic to see RTL layout
- **External link warnings**: Click "Book Tour" or "View Map"

## 🆘 Need Help?

1. Check console for errors
2. Review `README.md` for detailed info
3. Check file structure in `PROJECT_SUMMARY.md`
4. Look at test files in `tests/` for usage examples

---

**Ready to build?** Run `npm run dev` and start coding! 🚀

