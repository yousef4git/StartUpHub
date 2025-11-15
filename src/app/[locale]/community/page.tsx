import { getTranslations } from 'next-intl/server';
import Image from 'next/image';
import { Globe, Sparkles, Users } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLinkWarning } from '@/components/external-link-warning';
import { companiesApi } from '@/lib/supabase';

export const revalidate = 3600;

async function getCompanies() {
  try {
    return await companiesApi.getAll();
  } catch (error) {
    console.error('Error loading companies:', error);
    return [];
  }
}

export default async function CommunityPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const t = await getTranslations('community');
  const tCommon = await getTranslations('common');
  const companies = await getCompanies();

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
              {locale === 'ar' ? 'مجتمع ريادي نابض' : 'Vibrant Entrepreneurial Community'}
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
                    <CardTitle className="text-2xl font-bold group-hover:text-primary transition-colors">
                      {company.name}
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
