import { getTranslations } from 'next-intl/server';
import Image from 'next/image';
import { Sparkles, Handshake } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLinkWarning } from '@/components/external-link-warning';
import { partnersApi } from '@/lib/supabase';

export const revalidate = 3600;

async function getPartners() {
  try {
    return await partnersApi.getAll();
  } catch (error) {
    console.error('Error loading partners:', error);
    return [];
  }
}

export default async function PartnersPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const t = await getTranslations('partners');
  const tCommon = await getTranslations('common');
  const partners = await getPartners();

  return (
    <div className="flex flex-col gap-16">
      {/* Hero Section with Soft Blue Gradient Background */}
      <section className="relative overflow-hidden py-24 md:py-36 -mt-6" style={{background: 'linear-gradient(135deg, #E0F2FE 0%, #B3E5FC 30%, #81D4FA 60%, #4FC3F7 100%)'}}>
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:40px_40px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-white/30" />

        <div className="container relative z-10">
          <div className="text-center max-w-4xl mx-auto animate-fade-in-up">
            <Badge className="mb-8 glass inline-flex items-center gap-3 px-8 py-4 text-sm font-medium text-slate-700 shadow-xl backdrop-blur-lg bg-white/60 border border-white/40 rounded-2xl hover:bg-white/70 transition-all duration-500">
              <Handshake className="h-5 w-5" />
              {locale === 'ar' ? 'شركاء النجاح' : 'Success Partners'}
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

      {/* Partners Grid */}
      <div className="container max-w-7xl -mt-8 relative z-20">
        {partners.length === 0 ? (
          <Card className="card-enhanced text-center p-16 animate-scale-in glass backdrop-blur-xl bg-white/90 border-2 border-slate-200/60 shadow-2xl rounded-3xl">
            <CardContent className="space-y-6">
              <div className="inline-flex p-6 rounded-3xl bg-slate-100 mb-6 shadow-lg">
                <Handshake className="h-16 w-16 text-slate-400" />
              </div>
              <p className="text-xl text-slate-600 font-medium leading-relaxed">
                {locale === 'ar'
                  ? 'قريباً: سنعرض شركاءنا الاستراتيجيين هنا.'
                  : 'Coming soon: Our strategic partners will be showcased here.'}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {partners.map((partner, index) => {
              const description = locale === 'ar' ? partner.description_ar : partner.description_en;

              return (
                <Card key={partner.id} className={`relative overflow-hidden hover-lift shine group animate-scale-in glass backdrop-blur-xl bg-white/95 border-2 border-white/60 shadow-2xl rounded-3xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-3 stagger-${index + 1}`}>
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>

                  <CardHeader className="relative z-10">
                    {partner.logoUrl && (
                      <div className="h-32 w-full rounded-3xl bg-gradient-to-br from-slate-50/80 to-slate-100/80 flex items-center justify-center mb-6 p-6 overflow-hidden border-2 border-slate-200/50 group-hover:border-blue-200/60 transition-colors shadow-lg">
                        <Image
                          src={partner.logoUrl}
                          alt={partner.name}
                          width={240}
                          height={112}
                          className="object-contain max-h-full"
                        />
                      </div>
                    )}
                    <CardTitle className="text-2xl font-bold group-hover:text-primary transition-colors">
                      {partner.name}
                    </CardTitle>
                    {description && (
                      <CardDescription className="text-base leading-relaxed pt-2">
                        {description}
                      </CardDescription>
                    )}
                  </CardHeader>

                  {partner.website && (
                    <CardContent className="relative z-10 pt-4">
                      <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mb-4" />
                      <ExternalLinkWarning
                        href={partner.website}
                        className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-semibold text-base group-hover:gap-3 transition-all"
                      >
                        {t('learnMore')}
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
              <Handshake className="h-12 w-12 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 drop-shadow-lg">
              {locale === 'ar' ? 'كن شريكاً لنا' : 'Become a Partner'}
            </h2>
            <p className="text-xl md:text-2xl mb-10 text-white/95 max-w-2xl mx-auto drop-shadow-md">
              {locale === 'ar'
                ? 'انضم إلى شبكة شركائنا ودعم مجتمع ريادة الأعمال'
                : 'Join our partner network and support the entrepreneurial community'}
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
