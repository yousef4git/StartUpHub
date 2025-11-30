# StartUpHubRuh - Startup Hub Riyadh

A production-grade web application for StartUpHubRuh, a modern coworking space and entrepreneurship hub in Riyadh, Saudi Arabia.

## 🚀 Features

- **Bilingual Support**: Arabic (RTL, default) and English
- **Membership Plans**: Coworking spaces and program memberships with clear pricing
- **Office Management**: Real-time availability tracking integrated with ERB property management system
- **Meeting Rooms**: Public room listings with booking integration
- **Events & RSVP**: Event management with email confirmations and ICS calendar files
- **Community Directory**: Showcase member companies and partners
- **Admin Dashboard**: Management interface for employees
- **External Link Warning**: Security warnings for external links
- **Accessibility**: WCAG 2.1 AA compliant
- **Performance**: Optimized for Lighthouse scores ≥95

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js (email magic links)
- **Internationalization**: next-intl
- **Email**: Resend / SMTP
- **Testing**: Playwright (E2E) + Vitest (Unit)
- **Deployment**: Vercel

## 📋 Prerequisites

- Node.js 18+ 
- PostgreSQL database
- SMTP server or Resend API key
- (Optional) ERB API credentials

## 🔧 Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd "Startup hub web RUH"
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up environment variables**

Copy `.env.example` to `.env` and fill in your credentials:

```bash
cp .env.example .env
```

4. **Set up the database**

```bash
npx prisma db push
npx prisma db seed
```

5. **Extract theme from current site** (optional)

```bash
npm run extract-theme
```

This will fetch the current site's theme and generate matching styles.

6. **Run development server**

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the app.

## 🏗️ Project Structure

```
├── prisma/
│   ├── schema.prisma       # Database schema
│   └── seed.ts            # Database seeding
├── src/
│   ├── app/               # Next.js app router
│   │   ├── [locale]/     # Localized routes
│   │   ├── api/          # API routes
│   │   └── globals.css   # Global styles
│   ├── components/       # React components
│   │   ├── ui/          # shadcn/ui components
│   │   └── ...          # Custom components
│   ├── lib/             # Utility functions
│   │   ├── prisma.ts   # Prisma client
│   │   ├── erb.ts      # ERB integration
│   │   ├── email.ts    # Email utilities
│   │   └── utils.ts    # General utilities
│   ├── i18n/           # Internationalization config
│   └── middleware.ts   # Next.js middleware
├── messages/           # i18n message files
│   ├── ar.json        # Arabic translations
│   └── en.json        # English translations
├── scripts/           # Utility scripts
│   └── extract-theme-from-site.ts
└── tests/            # Test files
```

## 🎨 Theme Customization

The app uses a theme extracted from the current StartUpHubRuh website. To update the theme:

1. Run the theme extraction script:
```bash
npm run extract-theme
```

2. Or manually provide a theme override:
```bash
THEME_OVERRIDE_PATH=./custom-theme.json npm run extract-theme
```

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run typecheck` - Type check with TypeScript
- `npm test` - Run unit tests
- `npm run test:e2e` - Run E2E tests
- `npm run db:push` - Push Prisma schema to database
- `npm run db:seed` - Seed database with sample data
- `npm run extract-theme` - Extract theme from live site

## 🌐 Internationalization

The app supports Arabic (default, RTL) and English. Translation files are located in `/messages`:

- `ar.json` - Arabic translations
- `en.json` - English translations

To add a new locale:
1. Add the locale to `src/i18n/request.ts`
2. Create a new message file in `/messages`
3. Update the middleware configuration

## 🔐 Authentication

The app uses NextAuth.js with email magic links. Users receive a login link via email.

To configure additional providers (e.g., Azure AD):
1. Install the provider package
2. Add provider configuration in `src/app/api/auth/[...nextauth]/route.ts`
3. Update environment variables

## 🔗 ERB Integration

The app integrates with an external ERB property management system:

- **Sync Endpoint**: Manually sync offices and contracts from ERB
- **Webhook**: Real-time updates when offices/contracts change
- **API**: Fetch office availability and contract data

Configure ERB credentials in `.env`:
```
ERB_API_BASE_URL=
ERB_API_KEY=
ERB_WEBHOOK_SECRET=
```

## 🔄 حالة التطوير الحالية

### النموذج التجريبي الحالي
- **البيانات المحلية**: النظام يستخدم بيانات تجريبية محلية لأغراض التطوير والاختبار
- **البيانات التجريبية**: جميع واجهات الإدارة تعرض بيانات تجريبية شاملة للمكاتب والعضويات والفعاليات والمجتمع
- **تنبيهات التطوير**: جميع صفحات الإدارة تحتوي على تنبيهات زرقاء تشير لوضع البيانات المحلية

### ربط Oracle ERP (المرحلة التالية)
- **اتصال Oracle ERP**: سيتم ربط النظام مع قاعدة بيانات Oracle ERP للحصول على بيانات فورية
- **مزامنة تلقائية**: مزامنة تلقائية لتوفر المكاتب والحجوزات وبيانات الأعضاء
- **بيانات مركزية**: جميع بيانات الأعمال مصدرها النظام الرئيسي Oracle ERP
- **ميزات محسنة**: تقارير متقدمة وتحليلات ومعلومات تجارية

**ملاحظة**: البيانات التجريبية الحالية تشمل 8 مكاتب متاحة، 150+ عضو نشط، 50+ خدمة، ومعلومات شاملة عن الفعاليات والمجتمع لأغراض الاختبار.

## 📧 Email Configuration

Configure SMTP or Resend for email functionality:

**Option 1: SMTP**
```
EMAIL_SERVER_HOST=smtp.example.com
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER=your-email
EMAIL_SERVER_PASSWORD=your-password
```

**Option 2: Resend**
```
RESEND_API_KEY=your-resend-key
```

## 🧪 Testing

**Unit Tests** (Vitest)
```bash
npm test
```

**E2E Tests** (Playwright)
```bash
npm run test:e2e
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Configure environment variables
4. Deploy

### Other Platforms

1. Build the app:
```bash
npm run build
```

2. Start the production server:
```bash
npm start
```

## 📊 Performance

The app is optimized for:
- **Performance**: ≥95 Lighthouse score
- **Accessibility**: ≥90 Lighthouse score
- **SEO**: ≥95 Lighthouse score
- **Best Practices**: ≥95 Lighthouse score

Optimizations include:
- Image optimization with Next.js Image
- Font optimization
- Code splitting
- ISR (Incremental Static Regeneration)
- Edge caching

## 📄 License

Copyright © 2025 StartUpHubRuh. All rights reserved.

## 🤝 Contributing

This is a proprietary project for StartUpHubRuh. For inquiries, please contact the development team.

## 📞 Support

For support, email: info@startuphubruh.sa

