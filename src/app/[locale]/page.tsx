import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { ArrowRight, Users, Calendar, Home, Handshake, Sparkles, Zap, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ExternalLinkButton } from '@/components/external-link-warning';
import { MarketingSlides } from '@/components/marketing-slides';
import { officesApi, eventsApi, partnersApi } from '@/lib/supabase';

export const revalidate = 60;

async function getStats() {
  try {
    const [availableOffices, totalEvents, totalPartners] = await Promise.all([
      officesApi.count('AVAILABLE'),
      eventsApi.count(),
      partnersApi.count(),
    ]);
    
    return {
      members: 150, // Static for now
      availability: '24/7', // Always available
      services: 50, // Static for now
      offices: availableOffices,
    };
  } catch (error) {
    console.error('Error loading stats:', error);
    // Fallback to static data if database fails
    return {
      members: 150,
      availability: '24/7',
      services: 50,
      offices: 8,
    };
  }
}

export default async function HomePage({ params }: { params: { locale: string } }) {
  const t = await getTranslations('home');
  const tCommon = await getTranslations('common');
  const stats = await getStats();
  const { locale } = params;

  const features = [
    {
      icon: Home,
      title: t('features.workspace.title'),
      description: t('features.workspace.description'),
      gradient: 'from-primary to-secondary',
    },
    {
      icon: Users,
      title: t('features.community.title'),
      description: t('features.community.description'),
      gradient: 'from-secondary to-primary',
    },
    {
      icon: Calendar,
      title: t('features.events.title'),
      description: t('features.events.description'),
      gradient: 'from-primary to-secondary',
    },
    {
      icon: Handshake,
      title: t('features.support.title'),
      description: t('features.support.description'),
      gradient: 'from-secondary to-primary',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Ultimate Hero Section with Stunning Blue Design */}
      <section className="relative overflow-hidden py-28 md:py-40 pt-20 md:pt-24 bg-gradient-hero-soft">
        <div className="absolute inset-0 bg-grid-white/[0.06] bg-[size:50px_50px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-transparent to-white/35" />

        {/* Enhanced background blur effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/15 via-cyan-500/10 to-blue-800/15 rounded-3xl blur-2xl opacity-60"></div>
        
        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
            {/* Main Content - 8 columns */}
            <div className="lg:col-span-8 text-center lg:text-right">
              {/* Enhanced Badge with Sparkle Effect */}
              <div className="inline-flex items-center gap-4 glass rounded-full px-10 py-5 text-lg font-semibold text-slate-700 shadow-2xl backdrop-blur-xl bg-white/70 border-2 border-white/50 rounded-3xl hover:bg-white/80 transition-all duration-700 hover:scale-105 animate-pulse">
                <div className="relative">
                  <Sparkles className="h-7 w-7 text-yellow-400 animate-pulse" />
                  <div className="absolute inset-0 bg-yellow-400/40 rounded-full blur-lg animate-ping"></div>
                </div>
                <span className="font-bold">{locale === 'ar' ? '🏢 مجمع الشركات الناشئة الأول في الرياض' : '🏢 Leading Entrepreneurship Hub in Riyadh'}</span>
            </div>

              {/* Ultimate Main Heading with Multi-layer Shine Effects */}
              <h1 className="text-6xl md:text-8xl font-black tracking-tight text-slate-800 animate-fade-in-up stagger-1 drop-shadow-2xl mt-12 leading-tight">
                <span className="relative inline-block block mb-4">
                  <span className="relative z-10">
                    {locale === 'ar' ? 'مساحة العمل' : 'Perfect Workspace'}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400/50 to-transparent animate-shine rounded-lg"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-300/30 to-transparent animate-shine rounded-lg" style={{animationDelay: '0.3s'}}></div>
                </span>
                <span className="relative inline-block text-blue-700">
                  <span className="relative z-10">
                    {locale === 'ar' ? 'المثالية' : 'Solutions'}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent animate-shine rounded-lg"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/40 to-transparent animate-shine rounded-lg" style={{animationDelay: '0.6s'}}></div>
                </span>
            </h1>
            
              {/* Enhanced Animated Separator */}
              <div className="flex justify-center lg:justify-end mt-12 mb-12">
                <div className="relative">
                  <div className="w-40 h-2 bg-gradient-to-r from-transparent via-slate-400/60 to-transparent rounded-full">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/80 to-transparent animate-pulse rounded-full"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent animate-pulse rounded-full" style={{animationDelay: '0.5s'}}></div>
                  </div>
                </div>
              </div>

              {/* Enhanced Description */}
              <p className="max-w-3xl text-2xl md:text-3xl text-slate-700 animate-fade-in-up stagger-2 drop-shadow-lg leading-relaxed font-light">
                {locale === 'ar'
                  ? 'نقدم لك مساحات عمل مرنة ومجهزة بالكامل، مجتمعاً داعماً من رواد الأعمال، وخدمات متكاملة لتنمية أعمالك في قلب الرياض'
                  : 'We offer fully equipped flexible workspaces, a supportive entrepreneurial community, and comprehensive services to grow your business in the heart of Riyadh'}
            </p>

              {/* Ultimate CTA Buttons with Enhanced Design */}
              <div className="flex flex-wrap gap-8 justify-center lg:justify-start mt-16 animate-fade-in-up stagger-3">
              <Button 
                size="lg" 
                  className="bg-white hover:bg-blue-50 text-slate-800 hover:text-blue-800 shadow-2xl h-18 px-12 text-xl font-bold hover-scale group transition-all duration-700 rounded-3xl border-3 border-white/60 hover:border-blue-300 hover:shadow-blue-200/50"
                asChild
              >
                  <Link href={`/${locale}/memberships`} className="flex items-center gap-4">
                    <div className="p-3 bg-blue-100 rounded-2xl group-hover:bg-blue-200 transition-all duration-300 group-hover:rotate-12">
                      <Target className="h-6 w-6 text-blue-600" />
                    </div>
                    <span>{t('hero.cta.memberships')}</span>
                    <ArrowRight className="h-6 w-6 group-hover:translate-x-2 transition-transform duration-300" />
                </Link>
              </Button>
              
              <Button
                size="lg"
                  className="bg-transparent border-3 border-white/80 text-slate-700 hover:bg-white hover:text-blue-700 shadow-2xl h-18 px-12 text-xl font-bold hover-scale group transition-all duration-700 rounded-3xl backdrop-blur-lg hover:shadow-white/50"
                asChild
              >
                  <Link href={`/${locale}/contact`} className="flex items-center gap-4">
                    <div className="p-3 bg-white/20 rounded-2xl group-hover:bg-slate-200 transition-all duration-300 group-hover:rotate-12">
                      <Sparkles className="h-6 w-6" />
                    </div>
                    <span>{t('hero.cta.bookTour')}</span>
                </Link>
              </Button>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-6 mt-12">
                <div className="flex items-center gap-3 text-slate-600 animate-fade-in-up stagger-4">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse shadow-lg"></div>
                  <span className="text-lg font-medium">{locale === 'ar' ? 'مجتمع نابض' : 'Vibrant Community'}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-600 animate-fade-in-up stagger-5">
                  <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse shadow-lg" style={{animationDelay: '0.5s'}}></div>
                  <span className="text-lg font-medium">{locale === 'ar' ? 'دعم متواصل' : 'Ongoing Support'}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-600 animate-fade-in-up stagger-6">
                  <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse shadow-lg" style={{animationDelay: '1s'}}></div>
                  <span className="text-lg font-medium">{locale === 'ar' ? 'نمو مضمون' : 'Guaranteed Growth'}</span>
                </div>
              </div>
            </div>

            {/* Enhanced Stats Card - 4 columns */}
            <div className="lg:col-span-4">
              <Card className="glass card-enhanced animate-scale-in backdrop-blur-2xl bg-white/90 border-3 border-white/60 shadow-3xl rounded-3xl overflow-hidden hover:shadow-4xl transition-all duration-700 hover:-translate-y-2">
                <CardContent className="p-12">
                  <div className="space-y-10">
                    {/* Enhanced Stats with Better Visual Hierarchy */}
                    <div className="text-center relative">
                      <div className="absolute -top-2 -right-2 w-4 h-4 bg-yellow-400 rounded-full animate-ping opacity-60"></div>
                      <div className="text-6xl md:text-7xl font-black text-slate-800 mb-4 drop-shadow-xl">
                        150+
                      </div>
                      <p className="text-slate-600 font-bold text-xl">
                        {locale === 'ar' ? 'عضو نشط' : 'Active Members'}
                      </p>
                    </div>

                    <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-400/60 to-transparent rounded-full">
                      <div className="w-full h-px bg-gradient-to-r from-transparent via-blue-500/80 to-transparent animate-pulse rounded-full"></div>
                    </div>

                    <div className="text-center relative">
                      <div className="absolute -top-2 -left-2 w-3 h-3 bg-green-400 rounded-full animate-pulse opacity-70"></div>
                      <div className="text-6xl md:text-7xl font-black text-slate-800 mb-4 drop-shadow-xl">
                        24/7
                      </div>
                      <p className="text-slate-600 font-bold text-xl">
                        {locale === 'ar' ? 'متاح' : 'Available'}
                      </p>
                    </div>

                    <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-400/60 to-transparent rounded-full">
                      <div className="w-full h-px bg-gradient-to-r from-transparent via-cyan-500/80 to-transparent animate-pulse rounded-full" style={{animationDelay: '0.5s'}}></div>
                    </div>

                    <div className="text-center relative">
                      <div className="absolute -bottom-2 -right-2 w-3 h-3 bg-blue-400 rounded-full animate-pulse opacity-70"></div>
                      <div className="text-6xl md:text-7xl font-black text-slate-800 mb-4 drop-shadow-xl">
                        50+
                      </div>
                      <p className="text-slate-600 font-bold text-xl">
                        {locale === 'ar' ? 'خدمة' : 'Services'}
                      </p>
                    </div>
                  </div>

                  {/* Enhanced Floating Dots */}
                  <div className="absolute top-8 right-8 w-4 h-4 bg-blue-300 rounded-full animate-pulse opacity-80 shadow-lg"></div>
                  <div className="absolute bottom-8 left-8 w-3.5 h-3.5 bg-cyan-400 rounded-full animate-pulse opacity-80 shadow-lg" style={{animationDelay: '0.5s'}}></div>
                  <div className="absolute top-1/2 left-10 w-3 h-3 bg-blue-400 rounded-full animate-pulse opacity-80 shadow-lg" style={{animationDelay: '1s'}}></div>
                  <div className="absolute top-16 left-16 w-2.5 h-2.5 bg-yellow-400 rounded-full animate-pulse opacity-60" style={{animationDelay: '1.5s'}}></div>
                </CardContent>
              </Card>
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

      {/* Stats Section with Cards */}
      <section className="container py-24 -mt-20 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {[
            { value: stats.members, label: locale === 'ar' ? 'عضو نشط' : 'Active Members', icon: Users },
            { value: stats.availability, label: locale === 'ar' ? 'متاح' : 'Available', icon: Calendar },
            { value: stats.services, label: locale === 'ar' ? 'خدمة' : 'Services', icon: Handshake },
            { value: stats.offices, label: locale === 'ar' ? 'مكتب متاح' : 'Available Offices', icon: Home },
          ].map((stat, index) => (
            <Card key={index} className="card-enhanced hover-lift text-center animate-scale-in stagger-${index + 1} glass backdrop-blur-xl bg-white/90 border-2 border-white/60 shadow-2xl rounded-3xl overflow-hidden hover:shadow-3xl transition-all duration-500 hover:-translate-y-2">
              <CardContent className="pt-8 pb-8 px-6">
                <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-blue-100 to-cyan-100 mb-6 shadow-lg">
                  <stat.icon className="h-7 w-7 text-blue-600" />
                </div>
                <div className="text-4xl md:text-5xl font-bold text-slate-800 mb-3 drop-shadow-sm">
                  {stat.value}{typeof stat.value === 'number' ? '+' : ''}
                </div>
                <p className="text-base text-slate-600 font-medium">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="container py-20">
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            <span className="gradient-text">{t('features.title')}</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            {locale === 'ar' 
              ? 'كل ما تحتاجه لتنمية أعمالك في مكان واحد'
              : 'Everything you need to grow your business in one place'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className={`group relative overflow-hidden gradient-border hover-lift shine animate-slide-in-right stagger-${index + 1}`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
              <CardHeader className="relative z-10">
                <div className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.gradient} mb-4 shadow-glow-md group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                  <feature.icon className="h-7 w-7 text-white" />
                </div>
                <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                <CardDescription className="text-base leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section with Enhanced Blue Gradient */}
      <section className="container py-24 relative">
        {/* Background with enhanced gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-cyan-600 to-blue-800 rounded-3xl blur-xl opacity-20"></div>
        <Card className="relative overflow-hidden border-0 text-white animate-scale-in shadow-2xl bg-gradient-cta">
          <div className="absolute inset-0 bg-grid-white/[0.08] bg-[size:20px_20px]" />

          {/* Floating decorative elements */}
          <div className="absolute top-6 right-6 w-16 h-16 bg-white/10 rounded-full blur-sm animate-float opacity-60" style={{animationDelay: '0s'}}></div>
          <div className="absolute bottom-6 left-6 w-12 h-12 bg-cyan-300/20 rounded-full blur-sm animate-float opacity-60" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/2 left-8 w-8 h-8 bg-blue-300/20 rounded-full blur-sm animate-float opacity-60" style={{animationDelay: '2s'}}></div>

          <CardContent className="relative z-10 p-16 md:p-20 text-center">
            {/* Enhanced badge with sparkle effect */}
            <div className="inline-flex items-center gap-3 glass rounded-full px-8 py-4 mb-8 animate-pulse backdrop-blur-lg bg-white/15 border border-white/20 shadow-xl">
              <div className="relative">
                <Zap className="h-8 w-8 text-yellow-300 animate-pulse" />
                <div className="absolute inset-0 bg-yellow-300/30 rounded-full blur-md animate-ping"></div>
              </div>
              <span className="text-lg font-semibold">{locale === 'ar' ? '🚀 ابدأ رحلتك اليوم' : '🚀 Start Your Journey Today'}</span>
            </div>

            <h2 className="text-5xl md:text-7xl font-bold mb-8 drop-shadow-2xl leading-tight">
              <span className="relative inline-block">
                {locale === 'ar' ? 'هل أنت جاهز' : 'Are You Ready'}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shine"></div>
              </span>
              <br />
              <span className="relative inline-block text-cyan-100">
                {locale === 'ar' ? 'للانضمام؟' : 'to Join?'}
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
                ? 'انضم إلى مجتمع رواد الأعمال في الرياض واكتشف فرصاً لا حصر لها لتنمية أعمالك'
                : 'Join Riyadh\'s entrepreneurial community and discover endless opportunities to grow your business'}
            </p>

            <div className="flex flex-wrap gap-6 justify-center">
              <Button 
                size="lg" 
                className="bg-white hover:bg-blue-50 text-slate-800 hover:text-blue-800 h-16 px-12 text-lg font-bold shadow-2xl hover-scale group transition-all duration-500 rounded-2xl border-2 border-white/50 hover:border-blue-200"
                asChild
              >
                <Link href={`/${locale}/memberships`} className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-xl group-hover:bg-blue-200 transition-colors">
                    <Target className="h-5 w-5 text-blue-600" />
                  </div>
                  {locale === 'ar' ? 'استكشف العضويات' : 'Explore Memberships'}
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              
              <Button 
                size="lg" 
                className="bg-transparent border-2 border-white/90 text-white hover:bg-white hover:text-slate-800 h-16 px-12 text-lg font-bold shadow-2xl hover-scale group transition-all duration-500 rounded-2xl backdrop-blur-sm hover:shadow-white/25"
                asChild
              >
                <Link href={`/${locale}/contact`} className="flex items-center gap-3">
                  <div className="p-2 bg-white/20 rounded-xl group-hover:bg-slate-200 transition-colors">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  {locale === 'ar' ? 'تواصل معنا' : 'Contact Us'}
                </Link>
              </Button>
            </div>

            {/* Additional stats or trust indicators */}
            <div className="mt-12 flex flex-wrap justify-center gap-8 text-center">
              <div className="flex items-center gap-2 text-blue-100">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">{locale === 'ar' ? 'متاح 24/7' : 'Available 24/7'}</span>
              </div>
              <div className="flex items-center gap-2 text-blue-100">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                <span className="text-sm font-medium">{locale === 'ar' ? 'دعم فني' : 'Technical Support'}</span>
              </div>
              <div className="flex items-center gap-2 text-blue-100">
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
                <span className="text-sm font-medium">{locale === 'ar' ? 'استشارات مجانية' : 'Free Consultation'}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Marketing Slides Section */}
      <section className="py-16 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              {locale === 'ar' ? 'شركاؤنا ونجاحاتنا' : 'Our Partners & Success Stories'}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {locale === 'ar'
                ? 'نفخر بشركائنا ونجاحات رواد الأعمال الذين دعمناهم في رحلتهم'
                : 'We pride ourselves on our partners and the success stories of entrepreneurs we\'ve supported on their journey'}
            </p>
          </div>

          <MarketingSlides locale={locale} />
        </div>
      </section>

      {/* Decorative bottom gradient */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary via-secondary to-transparent opacity-50" />
    </div>
  );
}
