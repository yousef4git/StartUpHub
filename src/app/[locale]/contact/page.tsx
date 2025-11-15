'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Mail, MapPin, Phone, Sparkles, Send, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { ExternalLinkButton } from '@/components/external-link-warning';

export default function ContactPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const t = useTranslations('contact');
  const tCommon = useTranslations('common');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
      locale,
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setMessage({ type: 'success', text: t('form.success') });
        (e.target as HTMLFormElement).reset();
      } else {
        setMessage({ type: 'error', text: t('form.error') });
      }
    } catch (error) {
      setMessage({ type: 'error', text: t('form.error') });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-16">
      {/* Hero Section with Gradient Background */}
      <section className="relative overflow-hidden bg-gradient-hero py-20 md:py-32 -mt-6">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:30px_30px]"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/80"></div>
        
        <div className="container relative z-10">
          <div className="text-center max-w-3xl mx-auto animate-fade-in-up">
            <Badge className="mb-6 glass inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white shadow-lg">
              <Sparkles className="h-4 w-4 animate-pulse text-yellow-300" />
              {locale === 'ar' ? 'نحن هنا لمساعدتك' : "We're Here to Help"}
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 drop-shadow-2xl animate-fade-in-up stagger-1">
              {t('title')}
            </h1>
            <p className="text-xl md:text-2xl text-white/95 drop-shadow-lg animate-fade-in-up stagger-2">
              {t('subtitle')}
            </p>
          </div>
        </div>

        {/* Floating gradient orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/40 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/40 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
      </section>

      {/* Contact Content */}
      <div className="container max-w-7xl -mt-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <Card className="lg:col-span-2 card-enhanced animate-scale-in">
            <CardHeader>
              <CardTitle className="text-3xl font-bold gradient-text flex items-center gap-3">
                <Send className="h-8 w-8" />
                {t('form.submit')}
              </CardTitle>
              <CardDescription className="text-base pt-2">
                {locale === 'ar'
                  ? 'املأ النموذج أدناه وسنتواصل معك قريباً'
                  : 'Fill out the form below and we\'ll get back to you soon'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-base font-semibold">{t('form.name')}</Label>
                  <Input
                    id="name"
                    name="name"
                    required
                    className="h-12 text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-base font-semibold">{t('form.email')}</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="h-12 text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-base font-semibold">{t('form.message')}</Label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    className="text-base resize-none"
                  />
                </div>

                {message && (
                  <div
                    className={`p-4 rounded-xl border-2 font-medium ${
                      message.type === 'success'
                        ? 'bg-green-50 border-green-500 text-green-700 dark:bg-green-900/20 dark:text-green-400'
                        : 'bg-red-50 border-red-500 text-red-700 dark:bg-red-900/20 dark:text-red-400'
                    }`}
                  >
                    {message.text}
                  </div>
                )}

                <Button 
                  type="submit" 
                  disabled={isSubmitting} 
                  className="w-full h-14 text-lg font-bold bg-gradient-primary hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    locale === 'ar' ? 'جاري الإرسال...' : 'Sending...'
                  ) : (
                    <>
                      {t('form.submit')}
                      <Send className="h-5 w-5" />
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="card-enhanced animate-scale-in stagger-1">
              <CardHeader>
                <div className="inline-flex p-3 rounded-full bg-primary/10 mb-2">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold">{t('info.address')}</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-muted-foreground">
                  {locale === 'ar'
                    ? 'الرياض، المملكة العربية السعودية'
                    : 'Riyadh, Saudi Arabia'}
                </p>
                <div className="mt-4">
                  <ExternalLinkButton
                    href={process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL || '#'}
                    variant="outline"
                    className="w-full border-2 hover:border-primary hover:text-primary"
                  >
                    {t('viewMap')}
                  </ExternalLinkButton>
                </div>
              </CardContent>
            </Card>

            <Card className="card-enhanced animate-scale-in stagger-2">
              <CardHeader>
                <div className="inline-flex p-3 rounded-full bg-primary/10 mb-2">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold">{t('info.phone')}</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <a 
                  href={`tel:${process.env.NEXT_PUBLIC_PHONE || ''}`} 
                  className="text-muted-foreground hover:text-primary transition-colors font-medium text-lg"
                >
                  {process.env.NEXT_PUBLIC_PHONE}
                </a>
              </CardContent>
            </Card>

            <Card className="card-enhanced animate-scale-in stagger-3">
              <CardHeader>
                <div className="inline-flex p-3 rounded-full bg-primary/10 mb-2">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold">{t('info.email')}</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <a 
                  href={`mailto:${process.env.NEXT_PUBLIC_EMAIL || ''}`} 
                  className="text-muted-foreground hover:text-primary transition-colors font-medium break-all"
                >
                  {process.env.NEXT_PUBLIC_EMAIL}
                </a>
              </CardContent>
            </Card>

            <Card className="card-enhanced bg-gradient-to-br from-primary/5 to-secondary/5 border-2 border-primary/20 animate-scale-in stagger-4">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-2">{t('info.hours')}</h3>
                    <p className="text-muted-foreground font-medium">
                      {t('info.hoursValue')}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
