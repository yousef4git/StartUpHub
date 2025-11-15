import { getTranslations } from 'next-intl/server';
import { Home, MapPin, Ruler, Sparkles, Check, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { officesApi } from '@/lib/supabase';
import { formatPrice, formatDateTime } from '@/lib/utils';
import Link from 'next/link';

export const revalidate = 60; // Revalidate every 60 seconds for near real-time updates

async function getOfficeStats() {
  try {
    const [available, rented, maintenance] = await Promise.all([
      officesApi.count('AVAILABLE'),
      officesApi.count('RENTED'),
      officesApi.count('MAINTENANCE'),
    ]);
    
    return {
      available,
      rented,
      total: available + rented + maintenance,
    };
  } catch (error) {
    console.error('Error loading office stats:', error);
    return {
      available: 0,
      rented: 0,
      total: 0,
    };
  }
}

async function getAvailableOffices() {
  try {
    return await officesApi.getAvailable();
  } catch (error) {
    console.error('Error loading available offices:', error);
    return [];
  }
}

export default async function OfficesPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const t = await getTranslations('offices');
  const tCommon = await getTranslations('common');
  const stats = await getOfficeStats();
  const offices = await getAvailableOffices();
  const lastUpdated = new Date();

  return (
    <div className="flex flex-col gap-16">
      {/* Hero Section with Soft Blue Gradient Background */}
      <section className="relative overflow-hidden py-24 md:py-36 -mt-6" style={{background: 'linear-gradient(135deg, #E0F2FE 0%, #B3E5FC 30%, #81D4FA 60%, #4FC3F7 100%)'}}>
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:40px_40px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-white/30" />

        <div className="container relative z-10">
          <div className="text-center max-w-4xl mx-auto animate-fade-in-up">
            <Badge className="mb-8 glass inline-flex items-center gap-3 px-8 py-4 text-sm font-medium text-slate-700 shadow-xl backdrop-blur-lg bg-white/60 border border-white/40 rounded-2xl hover:bg-white/70 transition-all duration-500">
              <Home className="h-5 w-5" />
              {locale === 'ar' ? 'مكاتب مجهزة بالكامل' : 'Fully Equipped Offices'}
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

      {/* Stats Cards - Soft Blue Theme */}
      <div className="container max-w-7xl -mt-12 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="card-enhanced hover-lift text-center animate-scale-in stagger-1 glass backdrop-blur-xl bg-white/90 border-2 border-green-200/60 shadow-2xl rounded-3xl overflow-hidden hover:shadow-3xl transition-all duration-500 hover:-translate-y-2">
            <CardContent className="pt-10 pb-10 px-6">
              <div className="inline-flex p-5 rounded-3xl bg-gradient-to-br from-green-100 to-emerald-100 mb-6 shadow-lg">
                <Home className="h-9 w-9 text-green-600" />
              </div>
              <div className="text-5xl font-bold text-slate-800 mb-3 drop-shadow-sm">
                {stats.available}
              </div>
              <p className="text-lg text-slate-600 font-medium">{t('counters.available')}</p>
            </CardContent>
          </Card>

          <Card className="card-enhanced hover-lift text-center animate-scale-in stagger-2 glass backdrop-blur-xl bg-white/90 border-2 border-amber-200/60 shadow-2xl rounded-3xl overflow-hidden hover:shadow-3xl transition-all duration-500 hover:-translate-y-2">
            <CardContent className="pt-10 pb-10 px-6">
              <div className="inline-flex p-5 rounded-3xl bg-gradient-to-br from-amber-100 to-orange-100 mb-6 shadow-lg">
                <Home className="h-9 w-9 text-amber-600" />
              </div>
              <div className="text-5xl font-bold text-slate-800 mb-3 drop-shadow-sm">
                {stats.rented}
              </div>
              <p className="text-lg text-slate-600 font-medium">{t('counters.rented')}</p>
            </CardContent>
          </Card>

          <Card className="card-enhanced hover-lift text-center animate-scale-in stagger-3 glass backdrop-blur-xl bg-white/90 border-2 border-blue-200/60 shadow-2xl rounded-3xl overflow-hidden hover:shadow-3xl transition-all duration-500 hover:-translate-y-2">
            <CardContent className="pt-10 pb-10 px-6">
              <div className="inline-flex p-5 rounded-3xl bg-gradient-to-br from-blue-100 to-cyan-100 mb-6 shadow-lg">
                <Home className="h-9 w-9 text-blue-600" />
              </div>
              <div className="text-5xl font-bold text-slate-800 mb-3 drop-shadow-sm">
                {stats.total}
              </div>
              <p className="text-lg text-slate-600 font-medium">{t('counters.total')}</p>
            </CardContent>
          </Card>
        </div>

        {/* Last Updated */}
        <div className="text-center text-base text-slate-500 mt-8 animate-fade-in-up font-light">
          {t('lastUpdated')}: {formatDateTime(lastUpdated, locale)}
        </div>
      </div>

      {/* Available Offices List */}
      <div className="container max-w-7xl">
        <div className="text-center max-w-4xl mx-auto mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-slate-800">
            <span className="relative inline-block">
              {t('counters.available')}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400/30 to-transparent animate-shine"></div>
            </span>
          </h2>
          <p className="text-xl md:text-2xl text-slate-600 font-light leading-relaxed">
            {stats.available} {locale === 'ar' ? 'مكتب متاح للحجز الآن' : 'offices available for booking now'}
          </p>
        </div>

        {offices.length === 0 ? (
          <Card className="card-enhanced text-center p-16 animate-scale-in glass backdrop-blur-xl bg-white/90 border-2 border-slate-200/60 shadow-2xl rounded-3xl">
            <CardContent className="space-y-6">
              <div className="inline-flex p-6 rounded-3xl bg-slate-100 mb-6 shadow-lg">
                <Home className="h-16 w-16 text-slate-400" />
              </div>
              <p className="text-xl text-slate-600 font-medium leading-relaxed">
                {locale === 'ar'
                  ? 'لا توجد مكاتب متاحة حالياً. يرجى التحقق لاحقاً أو الاتصال بنا.'
                  : 'No offices available at the moment. Please check back later or contact us.'}
              </p>
              <Button size="lg" className="mt-8 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white shadow-xl hover:shadow-2xl h-16 px-12 text-lg font-semibold hover-scale group rounded-2xl transition-all duration-500" asChild>
                <Link href={`/${locale}/contact`} className="flex items-center gap-3">
                  {tCommon('contactUs')}
                  <Sparkles className="h-5 w-5 group-hover:rotate-12 transition-transform" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {offices.map((office, index) => (
              <Card key={office.id} className="relative overflow-hidden hover-lift shine group animate-scale-in glass backdrop-blur-xl bg-white/95 border-2 border-white/60 shadow-2xl rounded-3xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-3 stagger-${index + 1}">
                {/* Status Badge - Always show as Available */}
                <div className="absolute top-6 right-6 z-10">
                  <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0 shadow-xl px-4 py-2 font-bold rounded-2xl">
                    <Check className="h-4 w-4 me-2" />
                    {tCommon('available')}
                  </Badge>
                </div>

                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>

                <CardHeader className="relative z-10 pt-20">
                  <CardTitle className="text-3xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors duration-300">
                    {office.name}
                  </CardTitle>
                  <CardDescription className="flex items-center gap-3 text-lg mt-4 text-slate-600">
                    <MapPin className="h-5 w-5 text-blue-500" />
                    {t('details.floor')} {office.floor || '—'}
                  </CardDescription>
                </CardHeader>

                <CardContent className="relative z-10 space-y-6 px-8">
                  <div className="h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent rounded-full" />

                  {/* Office Details */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-slate-50/80 rounded-2xl border-2 border-slate-200/50 shadow-sm">
                      <span className="flex items-center gap-3 text-slate-600 font-semibold">
                        <Ruler className="h-6 w-6 text-blue-500" />
                        {t('details.size')}
                      </span>
                      <span className="font-bold text-xl text-slate-800">
                        {office.sizeSqm} {t('details.sqm')}
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl border-2 border-blue-200/60 shadow-lg">
                      <span className="text-slate-600 font-bold text-lg">{t('details.price')}</span>
                      <span className="font-bold text-3xl text-blue-700 drop-shadow-sm">
                        {formatPrice(Number(office.monthlyPriceSar), locale)}
                      </span>
                    </div>
                  </div>

                  {/* Amenities */}
                  {office.amenities.length > 0 && (
                    <div className="pt-6">
                      <p className="text-lg font-bold mb-4 text-slate-700">{t('details.amenities')}:</p>
                      <div className="flex flex-wrap gap-3">
                        {office.amenities.slice(0, 3).map((amenity, idx) => (
                          <Badge key={idx} className="bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 border-2 border-blue-200/50 hover:from-blue-200 hover:to-cyan-200 px-4 py-2 text-sm font-semibold rounded-xl shadow-sm transition-all duration-300">
                            {amenity}
                          </Badge>
                        ))}
                        {office.amenities.length > 3 && (
                          <Badge className="bg-gradient-to-r from-slate-100 to-slate-200 text-slate-600 border-2 border-slate-300 px-4 py-2 text-sm font-semibold rounded-xl shadow-sm">
                            +{office.amenities.length - 3}
                          </Badge>
                        )}
                      </div>
                    </div>
                  )}
                </CardContent>

                <CardFooter className="relative z-10 pt-8 pb-8 px-8">
                  <Button
                    className="w-full h-16 text-lg font-semibold bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white shadow-xl hover:shadow-2xl hover-scale group rounded-2xl transition-all duration-500"
                    asChild
                  >
                    <Link href={`/${locale}/contact`} className="flex items-center justify-center gap-3">
                      {tCommon('contactUs')}
                      <Sparkles className="h-5 w-5 group-hover:rotate-12 transition-transform" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Enhanced CTA Section */}
      <section className="container max-w-7xl py-24 relative">
        {/* Background with enhanced gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-cyan-600 to-blue-800 rounded-3xl blur-xl opacity-20"></div>
        <Card className="relative overflow-hidden border-0 text-white shadow-2xl animate-scale-in rounded-3xl" style={{background: 'linear-gradient(135deg, #007B8E 0%, #00BCD4 50%, #26C6DA 100%)'}}>
          <div className="absolute inset-0 bg-grid-white/[0.08] bg-[size:20px_20px]" />

          {/* Floating decorative elements */}
          <div className="absolute top-6 right-6 w-16 h-16 bg-white/10 rounded-full blur-sm animate-float opacity-60" style={{animationDelay: '0s'}}></div>
          <div className="absolute bottom-6 left-6 w-12 h-12 bg-cyan-300/20 rounded-full blur-sm animate-float opacity-60" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/2 left-8 w-8 h-8 bg-blue-300/20 rounded-full blur-sm animate-float opacity-60" style={{animationDelay: '2s'}}></div>

          <CardContent className="relative z-10 p-16 md:p-20 text-center">
            {/* Enhanced badge with sparkle effect */}
            <div className="inline-flex items-center gap-3 glass rounded-full px-8 py-4 mb-8 animate-pulse backdrop-blur-lg bg-white/15 border border-white/20 shadow-xl">
              <div className="relative">
                <Sparkles className="h-8 w-8 text-yellow-300 animate-pulse" />
                <div className="absolute inset-0 bg-yellow-300/30 rounded-full blur-md animate-ping"></div>
              </div>
              <span className="text-lg font-semibold">{locale === 'ar' ? '💬 نحن هنا للمساعدة' : '💬 We\'re Here to Help'}</span>
            </div>

            <h2 className="text-5xl md:text-7xl font-bold mb-8 drop-shadow-2xl leading-tight">
              <span className="relative inline-block">
                {locale === 'ar' ? 'لم تجد ما' : "Didn't Find What"}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shine"></div>
              </span>
              <br />
              <span className="relative inline-block text-cyan-100">
                {locale === 'ar' ? 'تبحث عنه؟' : "You're Looking For?"}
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
                ? 'فريقنا من الخبراء جاهز لمساعدتك في العثور على المساحة المثالية التي تلبي احتياجات عملك'
                : 'Our expert team is ready to help you find the perfect space that meets your business needs'}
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
                    <Home className="h-5 w-5" />
                  </div>
                  {locale === 'ar' ? 'عرض العضويات' : 'View Memberships'}
                </Link>
              </Button>
            </div>

            {/* Additional trust indicators */}
            <div className="mt-12 flex flex-wrap justify-center gap-8 text-center">
              <div className="flex items-center gap-2 text-blue-100">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">{locale === 'ar' ? 'استشارة مجانية' : 'Free Consultation'}</span>
              </div>
              <div className="flex items-center gap-2 text-blue-100">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                <span className="text-sm font-medium">{locale === 'ar' ? 'جولة افتراضية' : 'Virtual Tour'}</span>
              </div>
              <div className="flex items-center gap-2 text-blue-100">
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
                <span className="text-sm font-medium">{locale === 'ar' ? 'دعم مستمر' : 'Ongoing Support'}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
