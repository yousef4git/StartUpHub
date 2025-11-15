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
      {/* Ultimate Contact Hero Section */}
      <section className="relative overflow-hidden py-28 md:py-40 -mt-6" style={{background: 'linear-gradient(135deg, #E0F2FE 0%, #B3E5FC 25%, #81D4FA 50%, #4FC3F7 75%, #29B6F6 100%)'}}>
        <div className="absolute inset-0 bg-grid-white/[0.06] bg-[size:50px_50px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-transparent to-white/35" />

        {/* Enhanced background blur effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/15 via-cyan-500/10 to-blue-800/15 rounded-3xl blur-2xl opacity-60"></div>

        <div className="container relative z-10">
          <div className="text-center max-w-5xl mx-auto animate-fade-in-up">
            {/* Enhanced Badge with Sparkle Effect */}
            <div className="inline-flex items-center gap-4 glass rounded-full px-10 py-5 text-lg font-semibold text-slate-700 shadow-2xl backdrop-blur-xl bg-white/70 border-2 border-white/50 rounded-3xl hover:bg-white/80 transition-all duration-700 hover:scale-105 animate-pulse mb-8">
              <div className="relative">
                <Sparkles className="h-7 w-7 text-yellow-400 animate-pulse" />
                <div className="absolute inset-0 bg-yellow-400/40 rounded-full blur-lg animate-ping"></div>
              </div>
              <span className="font-bold">{locale === 'ar' ? '💬 نحن هنا للمساعدة' : '💬 We\'re Here to Help'}</span>
            </div>

            {/* Ultimate Main Heading with Multi-layer Shine Effects */}
            <h1 className="text-6xl md:text-8xl font-black tracking-tight text-slate-800 animate-fade-in-up stagger-1 drop-shadow-2xl mt-12 leading-tight">
              <span className="relative inline-block block mb-4">
                <span className="relative z-10">
                  {locale === 'ar' ? 'تواصل معنا' : 'Contact Us'}
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400/50 to-transparent animate-shine rounded-lg"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-300/30 to-transparent animate-shine rounded-lg" style={{animationDelay: '0.3s'}}></div>
              </span>
              <span className="relative inline-block text-blue-700">
                <span className="relative z-10">
                  {locale === 'ar' ? 'الآن' : 'Now'}
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent animate-shine rounded-lg"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/40 to-transparent animate-shine rounded-lg" style={{animationDelay: '0.6s'}}></div>
              </span>
            </h1>

            {/* Enhanced Animated Separator */}
            <div className="flex justify-center mt-12 mb-12">
              <div className="relative">
                <div className="w-40 h-2 bg-gradient-to-r from-transparent via-slate-400/60 to-transparent rounded-full">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/80 to-transparent animate-pulse rounded-full"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent animate-pulse rounded-full" style={{animationDelay: '0.5s'}}></div>
                </div>
              </div>
            </div>

            {/* Enhanced Description */}
            <p className="max-w-4xl text-2xl md:text-3xl text-slate-700 animate-fade-in-up stagger-2 drop-shadow-lg leading-relaxed font-light">
              {locale === 'ar'
                ? 'فريقنا جاهز للإجابة على جميع استفساراتك ومساعدتك في رحلتك الريادية. تواصل معنا اليوم ودعنا نساعدك في تحقيق أهدافك'
                : 'Our team is ready to answer all your questions and help you on your entrepreneurial journey. Contact us today and let us help you achieve your goals'}
            </p>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-8 mt-12">
              <div className="flex items-center gap-3 text-slate-600 animate-fade-in-up stagger-3">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse shadow-lg"></div>
                <span className="text-lg font-medium">{locale === 'ar' ? 'استجابة سريعة' : 'Fast Response'}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-600 animate-fade-in-up stagger-4">
                <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse shadow-lg" style={{animationDelay: '0.5s'}}></div>
                <span className="text-lg font-medium">{locale === 'ar' ? 'دعم فني' : 'Technical Support'}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-600 animate-fade-in-up stagger-5">
                <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse shadow-lg" style={{animationDelay: '1s'}}></div>
                <span className="text-lg font-medium">{locale === 'ar' ? 'استشارات مجانية' : 'Free Consultation'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Ultimate Decorative Elements */}
        <div className="absolute top-24 left-12 w-96 h-96 bg-blue-200/40 rounded-full blur-3xl animate-float opacity-80" />
        <div className="absolute bottom-24 right-12 w-80 h-80 bg-cyan-200/35 rounded-full blur-3xl animate-float opacity-80" style={{animationDelay: '1s'}} />
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-blue-300/30 rounded-full blur-3xl animate-float opacity-80" style={{animationDelay: '2s'}} />
        <div className="absolute bottom-1/3 left-1/4 w-64 h-64 bg-sky-200/40 rounded-full blur-3xl animate-float opacity-80" style={{animationDelay: '3s'}} />
        <div className="absolute top-1/4 left-1/3 w-48 h-48 bg-indigo-200/35 rounded-full blur-2xl animate-float opacity-70" style={{animationDelay: '4s'}} />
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
