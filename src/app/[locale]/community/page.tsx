import { getTranslations } from 'next-intl/server';
import Image from 'next/image';
import { Globe, Sparkles, Users, Star, ArrowRight, Building, Crown } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLinkWarning } from '@/components/external-link-warning';
import companiesData from '@/../data/companies.json';
import { prisma } from '@/lib/prisma';

export const revalidate = 3600;

async function getCompanies() {
  try {
    // Get companies with active memberships
    const companiesWithMemberships = await prisma.booking.findMany({
      where: {
        bookingType: 'MEMBERSHIP',
        status: 'APPROVED'
      },
      select: {
        companyName: true,
        companyProfile: true,
      },
      distinct: ['companyName']
    });

    // Convert membership companies to company format
    const membershipCompanies = companiesWithMemberships.map((booking, index) => ({
      id: `membership-${index}`,
      name: booking.companyName,
      oneLiner_ar: booking.companyProfile || booking.companyName,
      oneLiner_en: booking.companyProfile || booking.companyName,
      logoUrl: null,
      website: null,
      isMember: true,
    }));

    // Combine with static companies data
    return [...companiesData, ...membershipCompanies];
  } catch (error) {
    console.error('Error loading companies:', error);
    // Fallback to static data
    return companiesData;
  }
}

export default async function CommunityPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const t = await getTranslations('community');
  const tCommon = await getTranslations('common');
  const companies = await getCompanies();

  return (
    <div className="flex flex-col gap-16">
      {/* Ultimate Community Hero Section */}
      <section className="relative overflow-hidden py-28 md:py-40 pt-20 md:pt-24" style={{background: 'bg-gradient-hero-soft'}}>
        <div className="absolute inset-0 bg-grid-white/[0.06] bg-[size:50px_50px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-transparent to-white/35" />

        {/* Enhanced background blur effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/15 via-cyan-500/10 to-blue-800/15 rounded-3xl blur-2xl opacity-60"></div>

        <div className="container relative z-10">
          <div className="text-center max-w-5xl mx-auto animate-fade-in-up">
            {/* Enhanced Badge with Sparkle Effect */}
            <div className="inline-flex items-center gap-4 glass rounded-full px-10 py-5 text-lg font-semibold text-slate-700 shadow-2xl backdrop-blur-xl bg-white/70 border-2 border-white/50 rounded-3xl hover:bg-white/80 transition-all duration-700 hover:scale-105 animate-pulse mb-8">
              <div className="relative">
                <Users className="h-7 w-7 text-yellow-400 animate-pulse" />
                <div className="absolute inset-0 bg-yellow-400/40 rounded-full blur-lg animate-ping"></div>
              </div>
              <span className="font-bold">{locale === 'ar' ? '👥 مجتمع الشركات الناشئة' : '👥 Startups Community'}</span>
            </div>

            {/* Ultimate Main Heading with Multi-layer Shine Effects */}
            <h1 className="text-6xl md:text-8xl font-black tracking-tight text-slate-800 animate-fade-in-up stagger-1 drop-shadow-2xl mt-12 leading-tight">
              <span className="relative inline-block block mb-4">
                <span className="relative z-10">
                  {locale === 'ar' ? 'رواد الأعمال' : 'Entrepreneurs'}
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400/50 to-transparent animate-shine rounded-lg"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-300/30 to-transparent animate-shine rounded-lg" style={{animationDelay: '0.3s'}}></div>
              </span>
              <span className="relative inline-block text-blue-700">
                <span className="relative z-10">
                  {locale === 'ar' ? 'في الرياض' : 'in Riyadh'}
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
                ? 'انضم إلى شبكة رواد الأعمال والشركات الناشئة في الرياض. تبادل الخبرات، اكتشف فرص التعاون، وكن جزءاً من مجتمع يدعم النمو والنجاح'
                : 'Join Riyadh\'s network of entrepreneurs and startups. Share experiences, discover collaboration opportunities, and be part of a community that supports growth and success'}
            </p>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-8 mt-12">
              <div className="flex items-center gap-3 text-slate-600 animate-fade-in-up stagger-3">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse shadow-lg"></div>
                <span className="text-lg font-medium">{locale === 'ar' ? 'شبكة واسعة' : 'Wide Network'}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-600 animate-fade-in-up stagger-4">
                <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse shadow-lg" style={{animationDelay: '0.5s'}}></div>
                <span className="text-lg font-medium">{locale === 'ar' ? 'فعاليات منتظمة' : 'Regular Events'}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-600 animate-fade-in-up stagger-5">
                <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse shadow-lg" style={{animationDelay: '1s'}}></div>
                <span className="text-lg font-medium">{locale === 'ar' ? 'دعم متبادل' : 'Mutual Support'}</span>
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

      {/* Companies Grid */}
      <div className="container max-w-7xl -mt-8 relative z-20">
        {companies.length === 0 ? (
          <Card className="card-enhanced text-center p-12 animate-scale-in">
            <CardContent className="space-y-4">
              <div className="inline-flex p-4 rounded-full bg-muted mb-4">
                <Users className="h-12 w-12 text-muted-foreground" />
              </div>
              <p className="text-lg text-muted-foreground font-medium">
                {locale === 'ar'
                  ? 'قريباً: ستعرض هنا الشركات الأعضاء في مجتمعنا.'
                  : 'Coming soon: Member companies will be showcased here.'}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {companies.map((company, index) => {
              const oneLiner = locale === 'ar' ? company.oneLiner_ar : company.oneLiner_en;

              return (
                <Card key={company.id} className={`relative overflow-hidden hover-lift shine group animate-scale-in border-2 border-border/50 bg-card stagger-${index + 1}`}>
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  <CardHeader className="relative z-10">
                    {company.logoUrl && (
                      <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mb-4 overflow-hidden border-2 border-border/50 group-hover:border-primary/50 transition-colors shadow-md">
                        <Image
                          src={company.logoUrl}
                          alt={company.name}
                          width={80}
                          height={80}
                          className="object-contain p-2"
                        />
                      </div>
                    )}
                    <CardTitle className="text-2xl font-bold group-hover:text-primary transition-colors flex items-center gap-3">
                      {company.name}
                      {company.isMember && (
                        <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-0 px-2 py-1 text-xs font-bold shadow-lg">
                          <Crown className="h-3 w-3 mr-1" />
                          {locale === 'ar' ? 'عضو' : 'Member'}
                        </Badge>
                      )}
                    </CardTitle>
                    <CardDescription className="text-base leading-relaxed pt-2">
                      {oneLiner}
                    </CardDescription>
                  </CardHeader>

                  {company.website && (
                    <CardContent className="relative z-10 pt-4">
                      <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mb-4" />
                      <ExternalLinkWarning
                        href={company.website}
                        className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-semibold text-base group-hover:gap-3 transition-all"
                      >
                        <Globe className="h-5 w-5" />
                        {t('companyProfile.visitWebsite')}
                      </ExternalLinkWarning>
                    </CardContent>
                  )}
                </Card>
              );
            })}
          </div>
        )}
      </div>

      {/* CTA Section */}
      <section className="container max-w-7xl py-16">
        <Card className="relative overflow-hidden border-0 bg-gradient-hero text-white shadow-2xl animate-scale-in">
          <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]"></div>
          <CardContent className="relative z-10 p-12 md:p-16 text-center">
            <div className="inline-flex p-4 rounded-full bg-white/10 backdrop-blur-sm mb-6 animate-pulse">
              <Users className="h-12 w-12 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 drop-shadow-lg">
              {locale === 'ar' ? 'كن جزءاً من مجتمعنا' : 'Be Part of Our Community'}
            </h2>
            <p className="text-xl md:text-2xl mb-10 text-white/95 max-w-2xl mx-auto drop-shadow-md">
              {locale === 'ar'
                ? 'انضم إلى شبكة رواد الأعمال والشركات الناشئة'
                : 'Join our network of entrepreneurs and startups'}
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-white/90 h-14 px-10 text-lg font-bold shadow-2xl hover-scale"
                asChild
              >
                <a href={`/${locale}/contact`}>
                  {tCommon('contactUs')}
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
