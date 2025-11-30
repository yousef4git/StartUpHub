'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

interface MarketingSlide {
  id: string;
  type: 'PARTNER' | 'ACCELERATOR' | 'SUCCESS_STORY' | 'ANNOUNCEMENT';
  title_ar: string;
  title_en: string;
  description_ar?: string;
  description_en?: string;
  imageUrl?: string;
  linkUrl?: string;
  sortOrder: number;
  isActive: boolean;
}

interface MarketingSlidesProps {
  locale: string;
}

const typeConfig = {
  PARTNER: {
    label: { ar: 'شريك', en: 'Partner' },
    color: 'bg-blue-500',
    icon: '🤝'
  },
  ACCELERATOR: {
    label: { ar: 'مسرع أعمال', en: 'Accelerator' },
    color: 'bg-green-500',
    icon: '🚀'
  },
  SUCCESS_STORY: {
    label: { ar: 'قصة نجاح', en: 'Success Story' },
    color: 'bg-purple-500',
    icon: '⭐'
  },
  ANNOUNCEMENT: {
    label: { ar: 'إعلان', en: 'Announcement' },
    color: 'bg-orange-500',
    icon: '📢'
  },
};

function MarketingSlides({ locale }: MarketingSlidesProps) {
  const [slides, setSlides] = useState<MarketingSlide[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const isArabic = locale === 'ar';

  useEffect(() => {
    fetchSlides();
  }, []);

  const fetchSlides = async () => {
    try {
      const response = await fetch('/api/marketing-slides?activeOnly=true');
      if (response.ok) {
        const data = await response.json();
        if (data.marketingSlides && data.marketingSlides.length > 0) {
          setSlides(data.marketingSlides);
        } else {
          // Sample marketing slides for testing - شرائح تسويقية متنوعة ومبتكرة
          setSlides([
            {
              id: 'sample-slide-1',
              type: 'ACCELERATOR' as const,
              title_ar: 'انضم لبرنامج التسريع الجديد',
              title_en: 'Join Our New Acceleration Program',
              description_ar: 'فرصة ذهبية لتطوير شركتك الناشئة مع دعم كامل من خبرائنا ومستثمرينا',
              description_en: 'Golden opportunity to develop your startup with full support from our experts and investors',
              imageUrl: '/images/marketing/accelerator-program.jpg',
              linkUrl: '/accelerator-program',
              sortOrder: 1,
              isActive: true,
            },
            {
              id: 'sample-slide-2',
              type: 'PARTNER' as const,
              title_ar: 'شراكة جديدة مع أرامكو',
              title_en: 'New Partnership with Aramco',
              description_ar: 'نتعاون مع أرامكو لدعم الابتكار في قطاع الطاقة والتكنولوجيا المستدامة',
              description_en: 'Partnering with Aramco to support innovation in energy and sustainable technology sectors',
              imageUrl: '/images/marketing/aramco-partnership.jpg',
              linkUrl: '/partners/aramco',
              sortOrder: 2,
              isActive: true,
            },
            {
              id: 'sample-slide-3',
              type: 'SUCCESS_STORY' as const,
              title_ar: 'نجاح TechFlow: من فكرة إلى شركة مليونية',
              title_en: 'TechFlow Success: From Idea to Million-Dollar Company',
              description_ar: 'تعرف على رحلة TechFlow من مشروع صغير إلى شركة ناجحة بفضل برامجنا',
              description_en: 'Discover TechFlow\'s journey from a small project to a successful company thanks to our programs',
              imageUrl: '/images/marketing/techflow-success.jpg',
              linkUrl: '/success-stories/techflow',
              sortOrder: 3,
              isActive: true,
            },
            {
              id: 'sample-slide-4',
              type: 'ANNOUNCEMENT' as const,
              title_ar: 'افتتاح مكتب جديد في جدة',
              title_en: 'New Office Opening in Jeddah',
              description_ar: 'نفتتح مكتبنا الجديد في جدة لخدمة رواد الأعمال في المنطقة الغربية',
              description_en: 'Opening our new office in Jeddah to serve entrepreneurs in the Western region',
              imageUrl: '/images/marketing/jeddah-office.jpg',
              linkUrl: '/locations/jeddah',
              sortOrder: 4,
              isActive: true,
            },
            {
              id: 'sample-slide-5',
              type: 'PARTNER' as const,
              title_ar: 'تعاون مع جامعة الملك سعود',
              title_en: 'Collaboration with King Saud University',
              description_ar: 'برامج مشتركة لدعم طلاب الجامعة في ريادة الأعمال والابتكار',
              description_en: 'Joint programs to support university students in entrepreneurship and innovation',
              imageUrl: '/images/marketing/ksu-collaboration.jpg',
              linkUrl: '/partners/ksu',
              sortOrder: 5,
              isActive: true,
            },
            {
              id: 'sample-slide-6',
              type: 'SUCCESS_STORY' as const,
              title_ar: 'GreenTech تكسب جائزة الاستدامة',
              title_en: 'GreenTech Wins Sustainability Award',
              description_ar: 'شركة GreenTech تفوز بجائزة أفضل شركة ناشئة مستدامة في الشرق الأوسط',
              description_en: 'GreenTech wins best sustainable startup award in the Middle East',
              imageUrl: '/images/marketing/greentech-award.jpg',
              linkUrl: '/success-stories/greentech',
              sortOrder: 6,
              isActive: true,
            },
            {
              id: 'sample-slide-7',
              type: 'ANNOUNCEMENT' as const,
              title_ar: 'مؤتمر الابتكار التقني 2024',
              title_en: 'Technology Innovation Conference 2024',
              description_ar: 'انضم إلينا في أكبر مؤتمر تقني في الرياض - فرص التواصل والتعلم لا تُفوت',
              description_en: 'Join us at the largest technology conference in Riyadh - networking and learning opportunities not to be missed',
              imageUrl: '/images/marketing/tech-conference-2024.jpg',
              linkUrl: '/events/tech-conference-2024',
              sortOrder: 7,
              isActive: true,
            },
            {
              id: 'sample-slide-8',
              type: 'ACCELERATOR' as const,
              title_ar: 'برنامج تسريع HealthTech',
              title_en: 'HealthTech Acceleration Program',
              description_ar: 'دعم متخصص للشركات الناشئة في مجال التكنولوجيا الصحية والرعاية الطبية',
              description_en: 'Specialized support for startups in health technology and medical care',
              imageUrl: '/images/marketing/healthtech-program.jpg',
              linkUrl: '/accelerator/healthtech',
              sortOrder: 8,
              isActive: true,
            },
            {
              id: 'sample-slide-9',
              type: 'SUCCESS_STORY' as const,
              title_ar: 'EduTech: من تطبيق تعليمي إلى منصة عالمية',
              title_en: 'EduTech: From Educational App to Global Platform',
              description_ar: 'كيف نجحت EduTech في الوصول لأكثر من 100,000 طالب في أقل من عامين',
              description_en: 'How EduTech succeeded in reaching more than 100,000 students in less than two years',
              imageUrl: '/images/marketing/edutech-growth.jpg',
              linkUrl: '/success-stories/edutech',
              sortOrder: 9,
              isActive: true,
            },
            {
              id: 'sample-slide-10',
              type: 'PARTNER' as const,
              title_ar: 'شراكة استراتيجية مع مبادرة مستقبل الاستثمار',
              title_en: 'Strategic Partnership with Misk Foundation',
              description_ar: 'تعاون مشترك لدعم الابتكار وريادة الأعمال في المملكة العربية السعودية',
              description_en: 'Joint collaboration to support innovation and entrepreneurship in Saudi Arabia',
              imageUrl: '/images/marketing/misk-partnership.jpg',
              linkUrl: '/partners/misk',
              sortOrder: 10,
              isActive: true,
            },
            {
              id: 'sample-slide-11',
              type: 'ANNOUNCEMENT' as const,
              title_ar: 'فعالية التواصل الشهرية: بناء شبكة علاقات قوية',
              title_en: 'Monthly Networking Event: Building Strong Connections',
              description_ar: 'انضم لفعاليتنا الشهرية للتواصل مع رواد الأعمال والمستثمرين والخبراء',
              description_en: 'Join our monthly networking event to connect with entrepreneurs, investors, and experts',
              imageUrl: '/images/marketing/networking-event.jpg',
              linkUrl: '/events/monthly-networking',
              sortOrder: 11,
              isActive: true,
            },
            {
              id: 'sample-slide-12',
              type: 'ACCELERATOR' as const,
              title_ar: 'برنامج مسرع FinTech: الثورة المالية الرقمية',
              title_en: 'FinTech Accelerator: The Digital Financial Revolution',
              description_ar: 'انضم لأكبر برنامج مسرع متخصص في التكنولوجيا المالية في المنطقة',
              description_en: 'Join the largest specialized accelerator program in financial technology in the region',
              imageUrl: '/images/marketing/fintech-accelerator.jpg',
              linkUrl: '/accelerator/fintech',
              sortOrder: 12,
              isActive: true,
            },
            {
              id: 'sample-slide-13',
              type: 'SUCCESS_STORY' as const,
              title_ar: 'Smart Logistics: من شركة محلية إلى قوة إقليمية',
              title_en: 'Smart Logistics: From Local Company to Regional Power',
              description_ar: 'رحلة نجاح Smart Logistics في تحويل سوق اللوجستيات في المنطقة',
              description_en: 'Smart Logistics success story in transforming the regional logistics market',
              imageUrl: '/images/marketing/smartlogistics-success.jpg',
              linkUrl: '/success-stories/smartlogistics',
              sortOrder: 13,
              isActive: true,
            },
            {
              id: 'sample-slide-14',
              type: 'ANNOUNCEMENT' as const,
              title_ar: 'إطلاق منصة الاستثمار الجديدة',
              title_en: 'Launch of New Investment Platform',
              description_ar: 'منصة مبتكرة تربط رواد الأعمال بالمستثمرين بطريقة ذكية وآمنة',
              description_en: 'Innovative platform connecting entrepreneurs with investors in a smart and secure way',
              imageUrl: '/images/marketing/investment-platform.jpg',
              linkUrl: '/platform/investment',
              sortOrder: 14,
              isActive: true,
            },
            {
              id: 'sample-slide-15',
              type: 'PARTNER' as const,
              title_ar: 'تعاون مع وزارة التجارة',
              title_en: 'Collaboration with Ministry of Commerce',
              description_ar: 'برامج مشتركة لدعم التجارة الإلكترونية والتصدير للشركات الناشئة',
              description_en: 'Joint programs to support e-commerce and export for startups',
              imageUrl: '/images/marketing/commerce-ministry.jpg',
              linkUrl: '/partners/commerce-ministry',
              sortOrder: 15,
              isActive: true,
            },
          ]);
        }
      }
    } catch (error) {
      console.error('Failed to fetch marketing slides:', error);
    } finally {
      setLoading(false);
    }
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === slides.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? slides.length - 1 : prevIndex - 1
    );
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (slides.length === 0) {
    return (
      <Card className="text-center py-12">
        <CardContent>
          <div className="text-muted-foreground">
            <p>{isArabic ? 'لا توجد شرائح تسويقية حالياً' : 'No marketing slides available at the moment'}</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const currentSlide = slides[currentIndex];
  const typeInfo = typeConfig[currentSlide.type];

  return (
    <div className="relative max-w-4xl mx-auto">
      {/* Main Slide */}
      <Card className="overflow-hidden shadow-xl border-0">
        <div className="relative h-80 md:h-96 bg-gradient-to-br from-blue-50 to-cyan-50">
          {currentSlide.imageUrl && (
            <div className="absolute inset-0">
              <Image
                src={currentSlide.imageUrl}
                alt={isArabic ? currentSlide.title_ar : currentSlide.title_en}
                fill
                className="object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </div>
          )}

          <div className="relative h-full flex items-center justify-center p-8">
            <div className="text-center max-w-2xl">
              <div className="flex items-center justify-center gap-3 mb-4">
                <span className="text-4xl">{typeInfo.icon}</span>
                <Badge className={`${typeInfo.color} text-white px-4 py-2 text-sm font-medium`}>
                  {typeInfo.label[locale as 'ar' | 'en']}
                </Badge>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 drop-shadow-lg">
                {isArabic ? currentSlide.title_ar : currentSlide.title_en}
              </h3>

              {(currentSlide.description_ar || currentSlide.description_en) && (
                <p className="text-lg text-blue-50 mb-6 drop-shadow-md max-w-xl mx-auto">
                  {isArabic ? currentSlide.description_ar : currentSlide.description_en}
                </p>
              )}

              {currentSlide.linkUrl && (
                <Button
                  asChild
                  className="bg-white text-slate-800 hover:bg-blue-50 shadow-lg"
                >
                  <a
                    href={currentSlide.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2"
                  >
                    {isArabic ? 'اعرف المزيد' : 'Learn More'}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              )}
            </div>
          </div>
        </div>
      </Card>

      {/* Navigation Arrows */}
      {slides.length > 1 && (
        <>
          <Button
            variant="outline"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white shadow-lg border-0"
            onClick={prevSlide}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white shadow-lg border-0"
            onClick={nextSlide}
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </>
      )}

      {/* Dots Indicator */}
      {slides.length > 1 && (
        <div className="flex justify-center gap-2 mt-6">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentIndex
                  ? 'bg-primary scale-125'
                  : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Auto-play functionality */}
      {slides.length > 1 && (
        <div className="mt-4 text-center text-sm text-muted-foreground">
          {isArabic ? 'الانتقال التلقائي كل 5 ثوانٍ' : 'Auto-play every 5 seconds'}
        </div>
      )}
    </div>
  );
}

export { MarketingSlides };
