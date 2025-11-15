import { getTranslations } from 'next-intl/server';
import { Check, Star, Zap, Crown, Clock, Home, Users, AlertCircle, Sparkles } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import Link from 'next/link';
import membershipData from '@/../data/memberships.json';
import { getFeatureDisplay, getAccessDisplay, formatMembershipPrice } from '@/types/memberships';
import type { MembershipPlan } from '@/types/memberships';

export const revalidate = 3600;

export default async function MembershipsPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const t = await getTranslations('memberships');
  const tCommon = await getTranslations('common');

  const coworkingPlans = membershipData.coworking as MembershipPlan[];
  const programPlans = membershipData.program as MembershipPlan[];

  return (
    <div className="flex flex-col gap-16">
      {/* Hero Section with Soft Blue Gradient Background */}
      <section className="relative overflow-hidden py-24 md:py-36 -mt-6" style={{background: 'linear-gradient(135deg, #E0F2FE 0%, #B3E5FC 30%, #81D4FA 60%, #4FC3F7 100%)'}}>
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:40px_40px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-white/30" />

        <div className="container relative z-10">
          <div className="text-center max-w-4xl mx-auto animate-fade-in-up">
            <Badge className="mb-8 glass inline-flex items-center gap-3 px-8 py-4 text-sm font-medium text-slate-700 shadow-xl backdrop-blur-lg bg-white/60 border border-white/40 rounded-2xl hover:bg-white/70 transition-all duration-500">
              <Star className="h-5 w-5" />
              {locale === 'ar' ? 'خطط مرنة لكل الاحتياجات' : 'Flexible Plans for All Needs'}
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

      {/* VAT Notice - Enhanced */}
      <div className="container max-w-6xl -mt-12 relative z-20">
        <Alert variant="info" className="border-2 border-blue-200/60 bg-gradient-to-r from-blue-50 to-cyan-50 shadow-xl animate-scale-in rounded-2xl">
          <AlertCircle className="h-5 w-5" />
          <AlertDescription className="text-center text-lg ps-8">
            {locale === 'ar'
              ? '⚠️ جميع الأسعار المعروضة لا تشمل ضريبة القيمة المضافة 15%'
              : '⚠️ All prices shown exclude 15% VAT'}
          </AlertDescription>
        </Alert>
      </div>

      {/* Tabs Section */}
      <div className="container max-w-7xl">
        <Tabs defaultValue="coworking" className="w-full" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
          <TabsList className="glass grid w-full max-w-md mx-auto grid-cols-2 mb-12 h-16 p-1 shadow-lg animate-scale-in">
            <TabsTrigger value="coworking" className="text-base font-bold h-full data-[state=active]:bg-gradient-primary data-[state=active]:text-white data-[state=active]:shadow-lg transition-all">
              <Home className="h-5 w-5 me-2" />
              {locale === 'ar' ? 'العمل المشترك' : 'Coworking'}
            </TabsTrigger>
            <TabsTrigger value="program" className="text-base font-bold h-full data-[state=active]:bg-gradient-primary data-[state=active]:text-white data-[state=active]:shadow-lg transition-all">
              <Users className="h-5 w-5 me-2" />
              {locale === 'ar' ? 'برنامج العضويات' : 'Memberships'}
            </TabsTrigger>
          </TabsList>

          {/* Coworking Tab */}
          <TabsContent value="coworking" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {coworkingPlans.map((plan, index) => {
                const name = locale === 'ar' ? plan.name_ar : plan.name_en;
                const description = locale === 'ar' ? plan.description_ar : plan.description_en;
                const isPopular = index === 1; // Dedicated Desk is popular

                return (
                  <Card
                    key={plan.code}
                    className={`relative overflow-hidden hover-lift shine animate-scale-in group stagger-${index + 1} ${
                      isPopular
                        ? 'border-2 border-primary shadow-xl scale-105 bg-gradient-to-br from-card to-primary/5'
                        : 'border-2 border-border/50 bg-card'
                    }`}
                  >
                    {/* Popular badge */}
                    {isPopular && (
                      <div className="absolute top-0 right-0 left-0">
                        <div className="bg-gradient-primary text-white text-sm font-bold py-3 px-4 text-center shadow-lg">
                          <Crown className="h-4 w-4 inline-block me-1 animate-pulse" />
                          {locale === 'ar' ? '⭐ الأكثر طلباً' : '⭐ Most Popular'}
                        </div>
                      </div>
                    )}

                    {/* Gradient overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    <CardHeader className={`relative z-10 ${isPopular ? 'pt-20' : 'pt-8'}`}>
                      <CardTitle className="text-2xl md:text-3xl font-bold mb-2 group-hover:text-primary transition-colors">{name}</CardTitle>
                      <CardDescription className="text-sm md:text-base mb-6">{description}</CardDescription>
                      
                      <div className="flex items-baseline gap-2">
                        <span className="text-5xl md:text-6xl font-bold gradient-text">
                          {plan.priceSar.toLocaleString(locale === 'ar' ? 'ar-SA' : 'en-US')}
                        </span>
                        <div className="flex flex-col">
                          <span className="text-muted-foreground text-base font-semibold">
                            {locale === 'ar' ? 'ر.س' : 'SAR'}
                          </span>
                          <span className="text-muted-foreground text-sm">
                            {locale === 'ar' ? 'شهرياً' : '/month'}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mt-3 font-medium">
                        {locale === 'ar' ? '(قبل ضريبة القيمة المضافة 15%)' : '(Excludes 15% VAT)'}
                      </p>
                    </CardHeader>

                    <CardContent className="relative z-10 space-y-4">
                      <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

                      <div className="space-y-4 pt-2">
                        {plan.features.map((feature, idx) => (
                          <div key={idx} className="flex items-start gap-3 group/item">
                            <div
                              className={`mt-0.5 p-1.5 rounded-full ${
                                isPopular ? 'bg-gradient-primary shadow-md' : 'bg-primary/10'
                              }`}
                            >
                              <Check
                                className={`h-4 w-4 ${
                                  isPopular ? 'text-white' : 'text-primary'
                                }`}
                              />
                            </div>
                            <span className="text-sm md:text-base leading-relaxed">
                              {getFeatureDisplay(feature, locale as 'ar' | 'en')}
                            </span>
                          </div>
                        ))}

                        {/* Access info */}
                        <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-xl border border-border/50 mt-4">
                          <Clock className="h-5 w-5 mt-0.5 text-primary" />
                          <span className="text-sm md:text-base text-foreground font-medium">
                            {getAccessDisplay(plan.access, locale as 'ar' | 'en')}
                          </span>
                        </div>
                      </div>
                    </CardContent>

                    <CardFooter className="relative z-10 pt-6 flex flex-col gap-3">
                      <Button
                        className={`w-full h-14 text-base md:text-lg font-bold group ${
                          isPopular
                            ? 'bg-gradient-primary hover:shadow-xl hover:scale-105'
                            : 'bg-primary hover:bg-primary/90'
                        } transition-all duration-300`}
                        asChild
                      >
                        <Link
                          href={`/${locale}/memberships/${plan.code.toLowerCase()}`}
                          className="flex items-center justify-center gap-2"
                        >
                          {locale === 'ar' ? 'احجز الآن' : 'Book Now'}
                          <Zap className="h-5 w-5 group-hover:rotate-12 transition-transform" />
                        </Link>
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full h-12 text-base border-2 hover:border-primary hover:text-primary transition-all"
                        asChild
                      >
                        <Link href={`/${locale}/contact`}>
                          {locale === 'ar' ? 'احجز جولة' : 'Book a Tour'}
                        </Link>
                      </Button>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          {/* Program Tab */}
          <TabsContent value="program" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {programPlans.map((plan, index) => {
                const name = locale === 'ar' ? plan.name_ar : plan.name_en;
                const description = locale === 'ar' ? plan.description_ar : plan.description_en;
                const isVIP = plan.code.includes('VIP');
                const isPopular = plan.code === 'PIONEERS_PLUS';

                return (
                  <Card
                    key={plan.code}
                    className={`relative overflow-hidden hover-lift shine animate-scale-in group stagger-${index + 1} ${
                      isVIP
                        ? 'border-2 border-accent shadow-xl bg-gradient-to-br from-card to-accent/5'
                        : isPopular
                        ? 'border-2 border-primary shadow-xl scale-105 bg-gradient-to-br from-card to-primary/5'
                        : 'border-2 border-border/50 bg-card'
                    }`}
                  >
                    {/* Badge */}
                    {(isVIP || isPopular) && (
                      <div className="absolute top-0 right-0 left-0">
                        <div
                          className={`${
                            isVIP
                              ? 'bg-gradient-to-r from-accent to-warning'
                              : 'bg-gradient-primary'
                          } text-white text-sm font-bold py-3 px-4 text-center shadow-lg`}
                        >
                          <Crown className="h-4 w-4 inline-block me-1 animate-pulse" />
                          {isVIP
                            ? locale === 'ar'
                              ? '👑 عضوية مميزة'
                              : '👑 Premium'
                            : locale === 'ar'
                            ? '⭐ مُوصى به'
                            : '⭐ Recommended'}
                        </div>
                      </div>
                    )}

                    {/* Gradient overlay on hover */}
                    <div className={`absolute inset-0 ${
                      isVIP ? 'bg-gradient-to-br from-accent/5 to-warning/5' : 'bg-gradient-to-br from-primary/5 to-secondary/5'
                    } opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

                    <CardHeader className={`relative z-10 ${isVIP || isPopular ? 'pt-20' : 'pt-8'}`}>
                      <CardTitle className={`text-2xl md:text-3xl font-bold mb-2 transition-colors ${
                        isVIP ? 'group-hover:text-accent' : 'group-hover:text-primary'
                      }`}>{name}</CardTitle>
                      <CardDescription className="text-sm md:text-base mb-6">{description}</CardDescription>

                      <div className="flex items-baseline gap-2">
                        {plan.startingFrom && (
                          <span className="text-base text-muted-foreground font-semibold">
                            {locale === 'ar' ? 'يبدأ من' : 'From'}
                          </span>
                        )}
                        <span className="text-5xl md:text-6xl font-bold gradient-text">
                          {plan.priceSar.toLocaleString(locale === 'ar' ? 'ar-SA' : 'en-US')}
                        </span>
                        <div className="flex flex-col">
                          <span className="text-muted-foreground text-base font-semibold">
                            {locale === 'ar' ? 'ر.س' : 'SAR'}
                          </span>
                          <span className="text-muted-foreground text-sm">
                            {locale === 'ar' ? 'شهرياً' : '/month'}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mt-3 font-medium">
                        {locale === 'ar' ? '(قبل ضريبة القيمة المضافة 15%)' : '(Excludes 15% VAT)'}
                      </p>
                    </CardHeader>

                    <CardContent className="relative z-10 space-y-4">
                      <div className={`h-px bg-gradient-to-r from-transparent ${
                        isVIP ? 'via-accent/30' : 'via-primary/30'
                      } to-transparent`} />

                      <div className="space-y-4 pt-2">
                        {/* Access info - prominent */}
                        <div className={`flex items-start gap-3 p-4 rounded-xl border-2 ${
                          isVIP 
                            ? 'bg-accent/10 border-accent/30' 
                            : 'bg-primary/10 border-primary/30'
                        }`}>
                          <Clock className={`h-5 w-5 mt-0.5 ${isVIP ? 'text-accent' : 'text-primary'}`} />
                          <span className={`text-sm md:text-base font-bold ${
                            isVIP ? 'text-accent' : 'text-primary'
                          }`}>
                            {getAccessDisplay(plan.access, locale as 'ar' | 'en')}
                          </span>
                        </div>

                        {/* Features */}
                        {plan.features.map((feature, idx) => (
                          <div key={idx} className="flex items-start gap-3 group/item">
                            <div
                              className={`mt-0.5 p-1.5 rounded-full ${
                                isVIP 
                                  ? 'bg-gradient-to-r from-accent to-warning shadow-md' 
                                  : isPopular 
                                  ? 'bg-gradient-primary shadow-md' 
                                  : 'bg-primary/10'
                              }`}
                            >
                              <Check
                                className={`h-4 w-4 ${
                                  isVIP || isPopular ? 'text-white' : 'text-primary'
                                }`}
                              />
                            </div>
                            <span className="text-sm md:text-base leading-relaxed">
                              {getFeatureDisplay(feature, locale as 'ar' | 'en')}
                            </span>
                          </div>
                        ))}
                      </div>
                    </CardContent>

                    <CardFooter className="relative z-10 pt-6 flex flex-col gap-3">
                      <Button
                        className={`w-full h-14 text-base md:text-lg font-bold group transition-all duration-300 ${
                          isVIP
                            ? 'bg-gradient-to-r from-accent to-warning hover:shadow-xl hover:scale-105'
                            : isPopular
                            ? 'bg-gradient-primary hover:shadow-xl hover:scale-105'
                            : 'bg-primary hover:bg-primary/90'
                        }`}
                        asChild
                      >
                        <Link
                          href={`/${locale}/memberships/${plan.code.toLowerCase()}`}
                          className="flex items-center justify-center gap-2"
                        >
                          {locale === 'ar' ? 'احجز الآن' : 'Book Now'}
                          <Zap className="h-5 w-5 group-hover:rotate-12 transition-transform" />
                        </Link>
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full h-12 text-base border-2 hover:border-primary hover:text-primary transition-all"
                        asChild
                      >
                        <Link href={`/${locale}/contact`}>
                          {locale === 'ar' ? 'احجز جولة' : 'Book a Tour'}
                        </Link>
                      </Button>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* CTA Section */}
      <section className="container max-w-7xl py-16">
        <Card className="relative overflow-hidden border-0 bg-gradient-hero text-white shadow-2xl animate-scale-in">
          <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]"></div>
          <CardContent className="relative z-10 p-12 md:p-16 text-center">
            <div className="inline-flex p-4 rounded-full bg-white/10 backdrop-blur-sm mb-6 animate-pulse">
              <Sparkles className="h-12 w-12 text-yellow-300" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 drop-shadow-lg">
              {locale === 'ar' ? 'لديك أسئلة؟' : 'Have Questions?'}
            </h2>
            <p className="text-xl md:text-2xl mb-10 text-white/95 max-w-2xl mx-auto drop-shadow-md">
              {locale === 'ar'
                ? 'فريقنا جاهز لمساعدتك في اختيار الخطة المناسبة'
                : 'Our team is ready to help you choose the right plan'}
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-white/90 h-14 px-10 text-lg font-bold shadow-2xl hover-scale"
                asChild
              >
                <Link href={`/${locale}/contact`}>
                  {locale === 'ar' ? 'تواصل معنا' : 'Contact Us'}
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
