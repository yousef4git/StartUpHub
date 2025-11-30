import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { Calendar, MapPin, Users, Sparkles, Clock, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatDate, formatDateTime } from '@/lib/utils';
import eventsData from '@/../data/events.json';

export const revalidate = 300; // Revalidate every 5 minutes

async function getUpcomingEvents() {
  try {
    // Filter events that are upcoming (after current date)
    const now = new Date();
    return eventsData.filter(event => new Date(event.date) > now);
  } catch (error) {
    console.error('Error loading upcoming events:', error);
    return [];
  }
}

export default async function EventsPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const t = await getTranslations('events');
  const tCommon = await getTranslations('common');
  const events = await getUpcomingEvents();

  return (
    <div className="flex flex-col gap-16">
      {/* Hero Section with Soft Blue Gradient Background */}
      <section className="relative overflow-hidden py-24 md:py-36 pt-20 md:pt-24 bg-gradient-hero-soft">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:40px_40px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-white/30" />
        
        <div className="container relative z-10">
          <div className="text-center max-w-4xl mx-auto animate-fade-in-up">
            <Badge className="mb-8 glass inline-flex items-center gap-3 px-8 py-4 text-sm font-medium text-slate-700 shadow-xl backdrop-blur-lg bg-white/60 border border-white/40 rounded-2xl hover:bg-white/70 transition-all duration-500">
              <Calendar className="h-5 w-5" />
              {locale === 'ar' ? 'فعاليات وورش عمل' : 'Events & Workshops'}
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-800 mb-8 drop-shadow-xl animate-fade-in-up stagger-1">
              {t('title')}
            </h1>
            <p className="text-xl md:text-2xl text-slate-700 drop-shadow-sm animate-fade-in-up stagger-2 font-light leading-relaxed">
              {t('subtitle')}
            </p>
          </div>
        </div>

        {/* Decorative elements - Soft Blue theme */}
        <div className="absolute top-20 left-10 w-80 h-80 bg-blue-200/30 rounded-full blur-3xl animate-float opacity-70" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-200/25 rounded-full blur-3xl animate-float opacity-70" style={{animationDelay: '1s'}} />
        <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-blue-300/20 rounded-full blur-3xl animate-float opacity-70" style={{animationDelay: '2s'}} />
      </section>

      {/* Events Grid */}
      <div className="container max-w-7xl -mt-8 relative z-20">
        {events.length === 0 ? (
          <Card className="card-enhanced text-center p-16 animate-scale-in glass backdrop-blur-xl bg-white/90 border-2 border-slate-200/60 shadow-2xl rounded-3xl">
            <CardContent className="space-y-6">
              <div className="inline-flex p-6 rounded-3xl bg-slate-100 mb-6 shadow-lg">
                <Calendar className="h-16 w-16 text-slate-400" />
              </div>
              <p className="text-xl text-slate-600 font-medium leading-relaxed">
                {locale === 'ar'
                  ? 'لا توجد فعاليات قادمة حالياً. تحقق مرة أخرى قريباً!'
                  : 'No upcoming events at the moment. Check back soon!'}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {events.map((event, index) => {
              const title = locale === 'ar' ? event.title_ar : event.title_en;
              const description = locale === 'ar' ? event.description_ar : event.description_en;

              return (
                <Card key={event.id} className={`relative overflow-hidden hover-lift shine group animate-scale-in glass backdrop-blur-xl bg-white/95 border-2 border-white/60 shadow-2xl rounded-3xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-3 stagger-${index + 1}`}>
                  {/* Capacity Badge */}
                  {event.capacity && (
                    <div className="absolute top-6 right-6 z-10">
                      <Badge className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-0 shadow-xl px-4 py-2 font-bold rounded-2xl">
                        <Users className="h-4 w-4 me-2" />
                        {event.capacity}
                      </Badge>
                    </div>
                  )}

                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>

                  <CardHeader className="relative z-10 pt-20">
                    <CardTitle className="text-3xl md:text-4xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors duration-300 mb-6">
                      {title}
                    </CardTitle>
                    <CardDescription className="text-lg leading-relaxed text-slate-600">
                      {description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="relative z-10 space-y-6 px-8">
                    <div className="h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent rounded-full" />

                    <div className="space-y-4">
                      {/* Date & Time */}
                      <div className="flex items-start gap-4 p-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl border-2 border-blue-200/60 shadow-lg">
                        <Calendar className="h-6 w-6 text-blue-500 mt-1" />
                        <div className="flex-1">
                          <div className="font-bold text-slate-800 text-lg">{formatDateTime(event.date, locale)}</div>
                          <div className="text-base text-slate-600 mt-2 flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            {locale === 'ar' ? 'حتى' : 'until'} {formatDateTime(event.endDate, locale)}
                          </div>
                        </div>
                      </div>

                      {/* Location */}
                      <div className="flex items-center gap-4 p-4 bg-slate-50/80 rounded-2xl border-2 border-slate-200/50 shadow-sm">
                        <MapPin className="h-6 w-6 text-cyan-500" />
                        <span className="font-semibold text-slate-700 text-lg">{event.location}</span>
                      </div>
                    </div>

                    <div className="pt-6">
                      <Button 
                        className="w-full h-16 text-lg font-semibold bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white shadow-xl hover:shadow-2xl hover-scale group rounded-2xl transition-all duration-500"
                        asChild
                      >
                        <Link href={`/${locale}/events/${event.slug}`} className="flex items-center justify-center gap-3">
                          {tCommon('readMore')}
                          <Sparkles className="h-5 w-5 group-hover:rotate-12 transition-transform" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      {/* Enhanced CTA Section */}
      <section className="container max-w-7xl py-24 relative">
        {/* Background with enhanced gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-cyan-600 to-blue-800 rounded-3xl blur-xl opacity-20"></div>
        <Card className="relative overflow-hidden border-0 text-white shadow-2xl animate-scale-in rounded-3xl" style={{background: 'bg-gradient-cta'}}>
          <div className="absolute inset-0 bg-grid-white/[0.08] bg-[size:20px_20px]" />

          {/* Floating decorative elements */}
          <div className="absolute top-6 right-6 w-16 h-16 bg-white/10 rounded-full blur-sm animate-float opacity-60" style={{animationDelay: '0s'}}></div>
          <div className="absolute bottom-6 left-6 w-12 h-12 bg-cyan-300/20 rounded-full blur-sm animate-float opacity-60" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/2 left-8 w-8 h-8 bg-blue-300/20 rounded-full blur-sm animate-float opacity-60" style={{animationDelay: '2s'}}></div>

          <CardContent className="relative z-10 p-16 md:p-20 text-center">
            {/* Enhanced badge with sparkle effect */}
            <div className="inline-flex items-center gap-3 glass rounded-full px-8 py-4 mb-8 animate-pulse backdrop-blur-lg bg-white/15 border border-white/20 shadow-xl">
              <div className="relative">
                <Users className="h-8 w-8 text-yellow-300 animate-pulse" />
                <div className="absolute inset-0 bg-yellow-300/30 rounded-full blur-md animate-ping"></div>
              </div>
              <span className="text-lg font-semibold">{locale === 'ar' ? '👥 كن جزءاً من المجتمع' : '👥 Be Part of the Community'}</span>
            </div>

            <h2 className="text-5xl md:text-7xl font-bold mb-8 drop-shadow-2xl leading-tight">
              <span className="relative inline-block">
                {locale === 'ar' ? 'انضم إلى' : 'Join Our'}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shine"></div>
              </span>
              <br />
              <span className="relative inline-block text-cyan-100">
                {locale === 'ar' ? 'مجتمعنا' : 'Community'}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-200/40 to-transparent animate-shine" style={{animationDelay: '0.5s'}}></div>
              </span>
            </h2>

            {/* Animated separator */}
            <div className="flex justify-center mb-10">
              <div className="relative w-32 h-1 bg-gradient-to-r from-transparent via-white/60 to-transparent rounded-full">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-300 to-transparent animate-pulse rounded-full"></div>
              </div>
            </div>

            <p className="text-xl md:text-2xl mb-12 text-blue-50 max-w-3xl mx-auto drop-shadow-lg font-light leading-relaxed">
              {locale === 'ar'
                ? 'انضم إلى شبكة رواد الأعمال والمبتكرين في الرياض واكتشف فرص التعاون والنمو'
                : 'Join Riyadh\'s network of entrepreneurs and innovators and discover collaboration and growth opportunities'}
            </p>

            <div className="flex flex-wrap gap-6 justify-center">
              <Button
                size="lg"
                className="bg-white hover:bg-blue-50 text-slate-800 hover:text-blue-800 h-16 px-12 text-lg font-bold shadow-2xl hover-scale group transition-all duration-500 rounded-2xl border-2 border-white/50 hover:border-blue-200"
                asChild
              >
                <Link href={`/${locale}/contact`} className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-xl group-hover:bg-blue-200 transition-colors">
                    <Sparkles className="h-5 w-5 text-blue-600" />
                  </div>
                  {tCommon('contactUs')}
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>

              <Button
                size="lg"
                className="bg-transparent border-2 border-white/90 text-white hover:bg-white hover:text-slate-800 h-16 px-12 text-lg font-bold shadow-2xl hover-scale group transition-all duration-500 rounded-2xl backdrop-blur-sm hover:shadow-white/25"
                asChild
              >
                <Link href={`/${locale}/memberships`} className="flex items-center gap-3">
                  <div className="p-2 bg-white/20 rounded-xl group-hover:bg-slate-200 transition-colors">
                    <Calendar className="h-5 w-5" />
                  </div>
                  {locale === 'ar' ? 'احجز مقعداً' : 'Reserve a Seat'}
                </Link>
              </Button>
            </div>

            {/* Additional trust indicators */}
            <div className="mt-12 flex flex-wrap justify-center gap-8 text-center">
              <div className="flex items-center gap-2 text-blue-100">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">{locale === 'ar' ? 'فعاليات شهرية' : 'Monthly Events'}</span>
              </div>
              <div className="flex items-center gap-2 text-blue-100">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                <span className="text-sm font-medium">{locale === 'ar' ? 'شبكة واسعة' : 'Wide Network'}</span>
              </div>
              <div className="flex items-center gap-2 text-blue-100">
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
                <span className="text-sm font-medium">{locale === 'ar' ? 'فرص تعاون' : 'Collaboration'}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
