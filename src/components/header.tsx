import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { LocaleSwitcher } from '@/components/locale-switcher';
import { AuthButton } from '@/components/auth-button';

interface HeaderProps {
  locale: string;
}

export function Header({ locale }: HeaderProps) {
  const t = useTranslations('nav');

  const navItems = [
    { href: `/${locale}/memberships`, label: t('memberships') },
    { href: `/${locale}/offices`, label: t('offices') },
    { href: `/${locale}/rooms`, label: t('rooms') },
    { href: `/${locale}/events`, label: t('events') },
    { href: `/${locale}/community`, label: t('community') },
    { href: `/${locale}/partners`, label: t('partners') },
    { href: `/${locale}/contact`, label: t('contact') },
  ];

  return (
    <header className="sticky top-0 z-50 w-full glass border-b border-border/40">
      <div className="container flex h-20 items-center justify-between">
        {/* Logo الرسمي */}
        <Link href={`/${locale}`} className="flex items-center group">
          <div className="relative h-12 w-auto transition-transform group-hover:scale-105">
            <Image
              src="/images/logo.png"
              alt="StartUp Hub - مجمع الشركات الناشئة"
              width={280}
              height={48}
              className="h-12 w-auto object-contain"
              priority
            />
          </div>
        </Link>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors rounded-lg hover:bg-muted group"
            >
              {item.label}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-accent group-hover:w-3/4 transition-all duration-300" />
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 md:gap-3">
          <LocaleSwitcher currentLocale={locale} />
          <AuthButton locale={locale} />
        </div>
      </div>
    </header>
  );
}
