'use client';

import * as React from 'react';
import { useTranslations } from 'next-intl';
import { ExternalLink } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { isExternalUrl } from '@/lib/utils';

interface ExternalLinkWarningProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export function ExternalLinkWarning({ href, children, className }: ExternalLinkWarningProps) {
  const t = useTranslations('externalLink');
  const [open, setOpen] = React.useState(false);
  const isExternal = isExternalUrl(href);

  const handleClick = (e: React.MouseEvent) => {
    if (isExternal) {
      e.preventDefault();
      setOpen(true);
    }
  };

  const handleContinue = () => {
    window.open(href, '_blank', 'noopener,noreferrer');
    setOpen(false);
  };

  return (
    <>
      <a
        href={href}
        onClick={handleClick}
        className={className}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
      >
        {children}
        {isExternal && <ExternalLink className="inline h-4 w-4 ms-1" aria-label="External link" />}
      </a>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <ExternalLink className="h-5 w-5" />
              {t('title')}
            </DialogTitle>
            <DialogDescription className="text-start">
              <span className="block mb-2">{t('description')}</span>
              <code className="block p-3 bg-muted rounded-md text-sm break-all">{href}</code>
              <span className="block mt-3 text-amber-600 dark:text-amber-500">{t('warning')}</span>
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setOpen(false)}>
              {t('cancel')}
            </Button>
            <Button onClick={handleContinue}>{t('continue')}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

export function ExternalLinkButton({ href, children, ...props }: ExternalLinkWarningProps & { variant?: any }) {
  const t = useTranslations('externalLink');
  const [open, setOpen] = React.useState(false);
  const isExternal = isExternalUrl(href);

  const handleClick = () => {
    if (isExternal) {
      setOpen(true);
    } else {
      window.location.href = href;
    }
  };

  const handleContinue = () => {
    window.open(href, '_blank', 'noopener,noreferrer');
    setOpen(false);
  };

  return (
    <>
      <Button onClick={handleClick} {...props}>
        {children}
        {isExternal && <ExternalLink className="h-4 w-4" />}
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <ExternalLink className="h-5 w-5" />
              {t('title')}
            </DialogTitle>
            <DialogDescription className="text-start">
              <span className="block mb-2">{t('description')}</span>
              <code className="block p-3 bg-muted rounded-md text-sm break-all">{href}</code>
              <span className="block mt-3 text-amber-600 dark:text-amber-500">{t('warning')}</span>
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setOpen(false)}>
              {t('cancel')}
            </Button>
            <Button onClick={handleContinue}>{t('continue')}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

