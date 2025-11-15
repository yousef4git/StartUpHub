'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight, Home } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface BreadcrumbsProps {
  locale: string;
}

export function Breadcrumbs({ locale }: BreadcrumbsProps) {
  const pathname = usePathname();
  const t = useTranslations('nav');

  // Remove locale prefix from pathname
  const pathWithoutLocale = pathname.replace(`/${locale}`, '') || '/';
  
  if (pathWithoutLocale === '/') {
    return null; // Don't show breadcrumbs on homepage
  }

  const segments = pathWithoutLocale.split('/').filter(Boolean);

  const breadcrumbMap: Record<string, string> = {
    memberships: t('memberships'),
    offices: t('offices'),
    rooms: t('rooms'),
    events: t('events'),
    community: t('community'),
    partners: t('partners'),
    photos: t('photos'),
    mazaya: t('mazaya'),
    contact: t('contact'),
    admin: t('admin'),
  };

  return (
    <nav aria-label="Breadcrumb" className="py-4">
      <ol className="flex items-center gap-2 text-sm text-muted-foreground">
        <li>
          <Link
            href={`/${locale}`}
            className="flex items-center gap-1 hover:text-foreground transition-colors"
          >
            <Home className="h-4 w-4" />
            <span className="sr-only">{t('home')}</span>
          </Link>
        </li>

        {segments.map((segment, index) => {
          const path = `/${locale}/${segments.slice(0, index + 1).join('/')}`;
          const isLast = index === segments.length - 1;
          const label = breadcrumbMap[segment] || segment;

          return (
            <React.Fragment key={path}>
              <ChevronRight className="h-4 w-4" />
              <li>
                {isLast ? (
                  <span className="font-medium text-foreground" aria-current="page">
                    {label}
                  </span>
                ) : (
                  <Link href={path} className="hover:text-foreground transition-colors">
                    {label}
                  </Link>
                )}
              </li>
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
}

