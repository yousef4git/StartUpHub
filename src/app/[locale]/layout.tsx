import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { locales } from '@/i18n/request';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { Inter, Cairo } from 'next/font/google';
import '../globals.css';

const inter = Inter({ 
  subsets: ['latin'], 
  variable: '--font-inter',
  display: 'swap',
});

const cairo = Cairo({ 
  subsets: ['arabic', 'latin'], 
  variable: '--font-cairo',
  display: 'swap',
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: { locale: string } }) {
  const { locale } = params;

  const titles = {
    ar: 'StartUpHubRuh -مجمع الشركات الناشئة',
    en: 'StartUpHubRuh - Startup Hub Riyadh',
  };

  const descriptions = {
    ar: 'مساحة عمل مشتركة حديثة لرواد الأعمال والشركات الناشئة في الرياض',
    en: 'A modern coworking space for entrepreneurs and startups in Riyadh',
  };

  return {
    title: titles[locale as keyof typeof titles] || titles.ar,
    description: descriptions[locale as keyof typeof descriptions] || descriptions.ar,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ar: '/ar',
        en: '/en',
      },
    },
    openGraph: {
      title: titles[locale as keyof typeof titles] || titles.ar,
      description: descriptions[locale as keyof typeof descriptions] || descriptions.ar,
      locale: locale === 'ar' ? 'ar_SA' : 'en_US',
      type: 'website',
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const { locale } = params;

  if (!locales.includes(locale as any)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} suppressHydrationWarning>
      <body className={`${inter.variable} ${cairo.variable} ${locale === 'ar' ? 'font-cairo' : 'font-sans'} antialiased`}>
        <NextIntlClientProvider messages={messages}>
          <div className="relative flex min-h-screen flex-col">
            <Header locale={locale} />
            <main className="flex-1">
              <div className="container">
                <Breadcrumbs locale={locale} />
                {children}
              </div>
            </main>
            <Footer locale={locale} />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

