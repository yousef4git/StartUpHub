import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Check, Clock, ArrowRight, AlertCircle, Shield } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import Link from 'next/link';
import membershipData from '@/../data/memberships.json';
import { getFeatureDisplay, getAccessDisplay } from '@/types/memberships';
import type { MembershipPlan } from '@/types/memberships';

interface Props {
  params: {
    locale: string;
    code: string;
  };
}

// Generate static params for all membership codes
export function generateStaticParams() {
  const allPlans = [...membershipData.coworking, ...membershipData.program];
  return allPlans.map((plan) => ({
    code: plan.code.toLowerCase(),
  }));
}

export default async function MembershipDetailPage({ params }: Props) {
  const { locale, code } = params;
  const t = await getTranslations('memberships');

  // Find the plan
  const allPlans = [...membershipData.coworking, ...membershipData.program] as MembershipPlan[];
  const plan = allPlans.find((p) => p.code.toLowerCase() === code.toLowerCase());

  if (!plan) {
    notFound();
  }

  const name = locale === 'ar' ? plan.name_ar : plan.name_en;
  const description = locale === 'ar' ? plan.description_ar : plan.description_en;
  const isCoworking = plan.kind === 'COWORKING';

  return (
    <div className="flex flex-col gap-12 py-12">
      {/* Header */}
      <div className="container max-w-4xl">
        <div className="animate-fade-in-up">
          <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">
            {isCoworking
              ? locale === 'ar'
                ? 'العمل المشترك'
                : 'Coworking'
              : locale === 'ar'
              ? 'برنامج العضويات'
              : 'Membership Program'}
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
            <span className="gradient-text">{name}</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8">{description}</p>

          {/* Price */}
          <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
            <CardContent className="p-8">
              <div className="flex items-center justify-between flex-wrap gap-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {locale === 'ar' ? 'السعر الشهري' : 'Monthly Price'}
                  </p>
                  <div className="flex items-baseline gap-2">
                    {plan.startingFrom && (
                      <span className="text-lg text-muted-foreground">
                        {locale === 'ar' ? 'يبدأ من' : 'From'}
                      </span>
                    )}
                    <span className="text-5xl md:text-6xl font-bold gradient-text">
                      {plan.priceSar.toLocaleString(locale === 'ar' ? 'ar-SA' : 'en-US')}
                    </span>
                    <span className="text-2xl text-muted-foreground">
                      {locale === 'ar' ? 'ر.س' : 'SAR'}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    {locale === 'ar'
                      ? '(قبل ضريبة القيمة المضافة 15%)'
                      : '(Excludes 15% VAT)'}
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <Button
                    size="lg"
                    className="h-14 px-8 text-lg font-bold bg-primary hover:bg-primary/90 group"
                    asChild
                  >
                    <Link
                      href={`/${locale}/auth/otp?membership=${plan.code}`}
                      className="flex items-center gap-2"
                    >
                      {locale === 'ar' ? 'احجز الآن' : 'Book Now'}
                      <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-14 px-8 text-lg"
                    asChild
                  >
                    <Link href={`/${locale}/contact`}>
                      {locale === 'ar' ? 'تواصل معنا' : 'Contact Us'}
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Details Grid */}
      <div className="container max-w-6xl">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Features */}
          <Card className="animate-scale-in">
            <CardHeader>
              <CardTitle className="text-2xl">
                {locale === 'ar' ? 'المزايا المتضمنة' : 'Included Features'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3 group/item">
                    <div className="mt-0.5 p-1.5 rounded-full bg-primary/10">
                      <Check className="h-5 w-5 text-primary" />
                    </div>
                    <span className="text-base leading-relaxed">
                      {getFeatureDisplay(feature, locale as 'ar' | 'en')}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Access & Requirements */}
          <div className="space-y-6">
            {/* Access Hours */}
            <Card className="animate-scale-in">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <Clock className="h-6 w-6 text-primary" />
                  {locale === 'ar' ? 'أوقات الوصول' : 'Access Hours'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg">
                  {getAccessDisplay(plan.access, locale as 'ar' | 'en')}
                </p>
              </CardContent>
            </Card>

            {/* Requirements Alert */}
            <Alert className={plan.requiresCommercialRegistration ? 'border-warning bg-warning/5' : 'border-info bg-info/5'}>
              <Shield className="h-5 w-5" />
              <AlertDescription>
                <p className="font-semibold mb-2">
                  {locale === 'ar' ? 'المتطلبات:' : 'Requirements:'}
                </p>
                {plan.requiresCommercialRegistration ? (
                  <ul className="list-disc list-inside space-y-1 text-sm">
                    <li>{locale === 'ar' ? 'اسم المؤسسة / الشركة' : 'Company/Institution name'}</li>
                    <li>{locale === 'ar' ? 'رقم السجل التجاري' : 'Commercial registration number'}</li>
                    <li>{locale === 'ar' ? 'اسم ممثل الجهة' : 'Representative name'}</li>
                    <li>{locale === 'ar' ? 'نسخة من الهوية / الإقامة' : 'Copy of ID/Iqama'}</li>
                    <li>{locale === 'ar' ? 'شهادة ضريبة القيمة المضافة' : 'VAT certificate'}</li>
                  </ul>
                ) : (
                  <p className="text-sm">
                    {locale === 'ar'
                      ? 'لا يتطلب سجل تجاري أو شهادة ضريبة القيمة المضافة. يكفي الهوية/الإقامة فقط.'
                      : 'No commercial registration or VAT certificate required. ID/Iqama only.'}
                  </p>
                )}
              </AlertDescription>
            </Alert>

            {/* Next Steps */}
            <Card className="border-primary/20 bg-primary/5">
              <CardHeader>
                <CardTitle className="text-xl">
                  {locale === 'ar' ? 'الخطوات التالية' : 'Next Steps'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="list-decimal list-inside space-y-2 text-sm">
                  <li>
                    {locale === 'ar'
                      ? 'انقر على "احجز الآن" أعلاه'
                      : 'Click "Book Now" above'}
                  </li>
                  <li>
                    {locale === 'ar'
                      ? 'سجّل دخولك عبر رمز التحقق (OTP)'
                      : 'Sign in with OTP verification'}
                  </li>
                  <li>
                    {locale === 'ar'
                      ? 'أكمل نموذج بيانات العقد'
                      : 'Complete the contract information form'}
                  </li>
                  <li>
                    {locale === 'ar'
                      ? 'ارفع المستندات المطلوبة'
                      : 'Upload required documents'}
                  </li>
                  <li>
                    {locale === 'ar'
                      ? 'اختر مدة الاشتراك وطريقة الدفع'
                      : 'Choose subscription period and payment method'}
                  </li>
                </ol>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* FAQ / Additional Info */}
      <div className="container max-w-4xl">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">
              {locale === 'ar' ? 'معلومات إضافية' : 'Additional Information'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <p className="font-semibold mb-1">
                  {locale === 'ar' ? 'سياسة الإلغاء' : 'Cancellation Policy'}
                </p>
                <p className="text-sm text-muted-foreground">
                  {locale === 'ar'
                    ? 'يمكنك إلغاء الاشتراك قبل 30 يوماً من تجديد الاشتراك التالي.'
                    : 'You can cancel your subscription 30 days before the next renewal.'}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <p className="font-semibold mb-1">
                  {locale === 'ar' ? 'طريقة الدفع' : 'Payment Method'}
                </p>
                <p className="text-sm text-muted-foreground">
                  {locale === 'ar'
                    ? 'حالياً: التحويل البنكي فقط. سنرسل لك تفاصيل الحساب البنكي بعد إتمام التسجيل.'
                    : 'Currently: Bank transfer only. We will send you bank account details after registration.'}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <p className="font-semibold mb-1">
                  {locale === 'ar' ? 'الحصص الشهرية' : 'Monthly Quotas'}
                </p>
                <p className="text-sm text-muted-foreground">
                  {locale === 'ar'
                    ? 'يتم تجديد حصص ساعات قاعات الاجتماعات والعصف الذهني في بداية كل شهر ميلادي.'
                    : 'Meeting room and brainstorm room hour quotas reset at the beginning of each calendar month.'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

