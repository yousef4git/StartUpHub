import { getTranslations } from 'next-intl/server';
import { Users, Clock, Sparkles, Check, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { prisma } from '@/lib/prisma';
import { formatPrice } from '@/lib/utils';
import { ExternalLinkButton } from '@/components/external-link-warning';

export const revalidate = 3600;

async function getRooms() {
  // TODO: Re-enable database once connection is stable
  return [];
  
  // return prisma.room.findMany({
  //   where: { isPublic: true },
  //   orderBy: { capacity: 'asc' },
  // });
}

export default async function RoomsPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const t = await getTranslations('rooms');
  const tCommon = await getTranslations('common');
  const rooms = await getRooms();

  return (
    <div className="flex flex-col gap-16">
      {/* Hero Section with Soft Blue Gradient Background */}
      <section className="relative overflow-hidden py-24 md:py-36 -mt-6" style={{background: 'linear-gradient(135deg, #E0F2FE 0%, #B3E5FC 30%, #81D4FA 60%, #4FC3F7 100%)'}}>
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:40px_40px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-white/30" />

        <div className="container relative z-10">
          <div className="text-center max-w-4xl mx-auto animate-fade-in-up">
            <Badge className="mb-8 glass inline-flex items-center gap-3 px-8 py-4 text-sm font-medium text-slate-700 shadow-xl backdrop-blur-lg bg-white/60 border border-white/40 rounded-2xl hover:bg-white/70 transition-all duration-500">
              <Users className="h-5 w-5" />
              {locale === 'ar' ? 'قاعات اجتماعات مجهزة' : 'Fully Equipped Meeting Rooms'}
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

      {/* Rooms Grid */}
      <div className="container max-w-7xl -mt-8 relative z-20">
        {rooms.length === 0 ? (
          <Card className="card-enhanced text-center p-12 animate-scale-in">
            <CardContent className="space-y-4">
              <div className="inline-flex p-4 rounded-full bg-muted mb-4">
                <Users className="h-12 w-12 text-muted-foreground" />
              </div>
              <p className="text-lg text-muted-foreground font-medium">
                {locale === 'ar'
                  ? 'لا توجد قاعات متاحة حالياً'
                  : 'No rooms available at the moment'}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rooms.map((room, index) => (
              <Card key={room.id} className={`relative overflow-hidden hover-lift shine group animate-scale-in border-2 border-border/50 bg-card stagger-${index + 1}`}>
                {/* Capacity Badge */}
                <div className="absolute top-4 right-4 z-10">
                  <Badge className="bg-gradient-to-r from-primary to-secondary text-white border-0 shadow-lg px-3 py-1.5 font-bold">
                    <Users className="h-3 w-3 me-1" />
                    {room.capacity} {t('people')}
                  </Badge>
                </div>

                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <CardHeader className="relative z-10 pt-16">
                  <CardTitle className="text-2xl md:text-3xl font-bold group-hover:text-primary transition-colors">
                    {room.name}
                  </CardTitle>
                  <CardDescription className="flex items-center gap-3 pt-3 text-base">
                    <span className="flex items-center gap-2 font-semibold">
                      <Clock className="h-4 w-4 text-secondary" />
                      {formatPrice(Number(room.hourlyPriceSar), locale)}/{tCommon('perHour')}
                    </span>
                  </CardDescription>
                </CardHeader>

                <CardContent className="relative z-10 space-y-4">
                  <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

                  {/* Price Display */}
                  <div className="flex items-center justify-between p-4 bg-primary/10 rounded-xl border-2 border-primary/30">
                    <span className="text-muted-foreground font-semibold">{t('hourlyRate')}:</span>
                    <span className="text-2xl font-bold gradient-text">
                      {formatPrice(Number(room.hourlyPriceSar), locale)}
                    </span>
                  </div>

                  {/* Amenities */}
                  {room.amenities.length > 0 && (
                    <div className="pt-2">
                      <p className="text-sm font-bold mb-3 text-foreground">{t('amenities')}:</p>
                      <div className="flex flex-wrap gap-2">
                        {room.amenities.map((amenity, idx) => (
                          <Badge key={idx} className="bg-secondary/10 text-secondary border-secondary/30 hover:bg-secondary/20">
                            <Check className="h-3 w-3 me-1" />
                            {amenity}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>

                <CardFooter className="relative z-10 pt-6 flex gap-3">
                  <ExternalLinkButton
                    href={process.env.TOUR_BOOKING_URL!}
                    variant="default"
                    className="flex-1 h-14 text-lg font-bold bg-gradient-primary hover:shadow-xl hover:scale-105 transition-all duration-300"
                  >
                    {t('bookNow')}
                  </ExternalLinkButton>
                  <ExternalLinkButton
                    href={process.env.CALENDAR_VIEW_URL!}
                    variant="outline"
                    className="flex-1 h-14 text-lg border-2 hover:border-primary hover:text-primary"
                  >
                    {t('viewCalendar')}
                  </ExternalLinkButton>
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
                <Users className="h-8 w-8 text-yellow-300 animate-pulse" />
                <div className="absolute inset-0 bg-yellow-300/30 rounded-full blur-md animate-ping"></div>
              </div>
              <span className="text-lg font-semibold">{locale === 'ar' ? '🎯 احجز الآن' : '🎯 Book Now'}</span>
            </div>

            <h2 className="text-5xl md-text-7xl font-bold mb-8 drop-shadow-2xl leading-tight">
              <span className="relative inline-block">
                {locale === 'ar' ? 'احجز قاعتك' : 'Book Your Room'}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shine"></div>
              </span>
              <br />
              <span className="relative inline-block text-cyan-100">
                {locale === 'ar' ? 'الآن' : 'Now'}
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
                ? 'قاعات مجهزة بالكامل مع أحدث التقنيات لاجتماعاتك وفعالياتك المهنية'
                : 'Fully equipped rooms with the latest technology for your professional meetings and events'}
            </p>

            <div className="flex flex-wrap gap-6 justify-center">
              <ExternalLinkButton
                href={process.env.TOUR_BOOKING_URL!}
                size="lg"
                className="bg-white text-slate-800 hover:bg-blue-50 h-16 px-12 text-lg font-bold shadow-2xl hover-scale group rounded-2xl border-2 border-white/50 hover:border-blue-200 transition-all duration-500"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-xl group-hover:bg-blue-200 transition-colors">
                    <Users className="h-5 w-5 text-blue-600" />
                  </div>
                  {tCommon('contactUs')}
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </div>
              </ExternalLinkButton>
            </div>

            {/* Additional trust indicators */}
            <div className="mt-12 flex flex-wrap justify-center gap-8 text-center">
              <div className="flex items-center gap-2 text-blue-100">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">{locale === 'ar' ? 'معدات حديثة' : 'Modern Equipment'}</span>
              </div>
              <div className="flex items-center gap-2 text-blue-100">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                <span className="text-sm font-medium">{locale === 'ar' ? 'موقع متميز' : 'Prime Location'}</span>
              </div>
              <div className="flex items-center gap-2 text-blue-100">
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
                <span className="text-sm font-medium">{locale === 'ar' ? 'خدمة 24/7' : '24/7 Service'}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
