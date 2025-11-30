'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import {
  Home,
  FileText,
  User,
  Mail,
  Phone,
  Calendar,
  CreditCard,
  Upload,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowRight,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import membershipData from '@/../data/memberships.json';
import type { MembershipPlan } from '@/types/memberships';

interface FormData {
  // Company info
  companyName: string;
  companyProfile: string;
  commercialRegistration: string;
  representativeName: string;

  // Documents
  idDocument: File | null;
  vatCertificate: File | null;

  // Contact
  email: string;
  phone: string;

  // Subscription
  duration: string; // "1", "3", "6", "12" months
  startDate: string; // ISO date
  paymentMethod: string; // "bank_transfer"
  discountCode: string;

  // Bank Transfer
  bankTransferReceipt: File | null;

  // Notes
  notes: string;
}

export default function CheckoutPage() {
  const locale = useLocale();
  const searchParams = useSearchParams();
  const router = useRouter();
  const membershipCode = searchParams.get('code');

  const [plan, setPlan] = useState<MembershipPlan | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [error, setError] = useState('');

  const isArabic = locale === 'ar';

  // Check auth
  useEffect(() => {
    const userEmail = localStorage.getItem('userEmail');
    const authTimestamp = localStorage.getItem('authTimestamp');

    if (!userEmail || !authTimestamp) {
      // Redirect to OTP page if not authenticated
      router.push(
        `/${locale}/auth/otp${membershipCode ? `?membership=${membershipCode}` : ''}`
      );
      return;
    }

    // Find plan
    if (membershipCode) {
      const allPlans = [...membershipData.coworking, ...membershipData.program] as MembershipPlan[];
      const foundPlan = allPlans.find((p) => p.code.toLowerCase() === membershipCode.toLowerCase());
      if (foundPlan) {
        setPlan(foundPlan);
        setFormData((prev) => ({ ...prev, email: userEmail }));
      }
    }
  }, [membershipCode, router, locale]);

  const [formData, setFormData] = useState<FormData>({
    companyName: '',
    companyProfile: '',
    commercialRegistration: '',
    representativeName: '',
    idDocument: null,
    vatCertificate: null,
    email: '',
    phone: '',
    duration: '1',
    startDate: new Date().toISOString().split('T')[0],
    paymentMethod: 'bank_transfer',
    discountCode: '',
    bankTransferReceipt: null,
    notes: '',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [discountValid, setDiscountValid] = useState<boolean | null>(null);
  const [discountMessage, setDiscountMessage] = useState<string>('');
  const [verifyingDiscount, setVerifyingDiscount] = useState(false);

  const handleFileChange = (field: 'idDocument' | 'vatCertificate' | 'bankTransferReceipt', file: File | null) => {
    setFormData((prev) => ({ ...prev, [field]: file }));
  };

  const convertFileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
    });
  };

  const verifyDiscountCode = async () => {
    if (!formData.discountCode.trim()) {
      setDiscountValid(null);
      setDiscountMessage('');
      setDiscountAmount(0);
      return;
    }

    setVerifyingDiscount(true);
    try {
      const response = await fetch('/api/discounts/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: formData.discountCode,
          type: 'MEMBERSHIP',
          amount: plan ? plan.priceSar : 0,
        }),
      });

      const data = await response.json();

      if (data.valid) {
        setDiscountValid(true);
        setDiscountAmount(data.discount.discountAmount);
        setDiscountMessage(isArabic ? 'تم تطبيق الخصم بنجاح!' : 'Discount applied successfully!');
      } else {
        setDiscountValid(false);
        setDiscountAmount(0);
        setDiscountMessage(data.error || (isArabic ? 'كود الخصم غير صالح' : 'Invalid discount code'));
      }
    } catch (error) {
      setDiscountValid(false);
      setDiscountAmount(0);
      setDiscountMessage(isArabic ? 'حدث خطأ في التحقق من الكود' : 'Error verifying discount code');
    } finally {
      setVerifyingDiscount(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Validate required fields
      if (!formData.representativeName || !formData.phone || !formData.startDate) {
        throw new Error(isArabic ? 'يرجى تعبئة جميع الحقول المطلوبة' : 'Please fill all required fields');
      }

      if (!formData.companyProfile) {
        throw new Error(isArabic ? 'يرجى كتابة بروفايل الشركة' : 'Please write company profile');
      }

      if (!formData.idDocument) {
        throw new Error(isArabic ? 'يرجى رفع نسخة من الهوية/الإقامة' : 'Please upload ID/Iqama document');
      }

      if (!formData.bankTransferReceipt) {
        throw new Error(isArabic ? 'يرجى رفع إيصال التحويل البنكي' : 'Please upload bank transfer receipt');
      }

      // If plan requires commercial registration
      if (plan?.requiresCommercialRegistration) {
        if (!formData.companyName || !formData.commercialRegistration) {
          throw new Error(
            isArabic
              ? 'يرجى تعبئة اسم المؤسسة ورقم السجل التجاري'
              : 'Please fill company name and commercial registration number'
          );
        }
        if (!formData.vatCertificate) {
          throw new Error(isArabic ? 'يرجى رفع شهادة ضريبة القيمة المضافة' : 'Please upload VAT certificate');
        }
      }

      // Convert files to base64
      const [idDocumentBase64, vatCertificateBase64, bankTransferReceiptBase64] = await Promise.all([
        convertFileToBase64(formData.idDocument),
        formData.vatCertificate ? convertFileToBase64(formData.vatCertificate) : Promise.resolve(undefined),
        convertFileToBase64(formData.bankTransferReceipt),
      ]);

      // Calculate total price
      const totalMonths = parseInt(formData.duration);
      const monthlyPrice = plan.priceSar;
      const subtotal = monthlyPrice * totalMonths;
      const vat = subtotal * 0.15;
      const totalBeforeDiscount = subtotal + vat;
      const finalPrice = totalBeforeDiscount - discountAmount;

      // Apply discount code if valid
      if (discountValid && formData.discountCode) {
        try {
          await fetch('/api/discounts/apply', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ code: formData.discountCode }),
          });
        } catch (applyError) {
          console.warn('Failed to apply discount usage:', applyError);
          // Don't fail the booking if discount application fails
        }
      }

      // Create booking data
      const bookingData = {
        bookingType: 'MEMBERSHIP' as const,
        membershipPlanId: plan.id,
        companyName: formData.companyName || formData.representativeName,
        companyProfile: formData.companyProfile,
        contactName: formData.representativeName,
        contactEmail: formData.email,
        contactPhone: formData.phone,
        discountCode: formData.discountCode || undefined,
        discountAmount: discountAmount,
        finalPrice: finalPrice,
        notes: formData.notes,
        bankTransferReceipt: bankTransferReceiptBase64,
        idDocument: idDocumentBase64,
        vatCertificate: vatCertificateBase64,
      };

      // Submit booking
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to create booking');
      }

      const result = await response.json();

      setSubmitSuccess(true);
    } catch (err: any) {
      setError(err.message || (isArabic ? 'حدث خطأ. حاول مرة أخرى.' : 'An error occurred. Please try again.'));
    } finally {
      setLoading(false);
    }
  };

  if (submitSuccess) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center py-12">
        <div className="container max-w-2xl">
          <Card className="animate-scale-in text-center">
            <CardContent className="pt-12 pb-12">
              <div className="mx-auto mb-6 h-24 w-24 rounded-full bg-success/10 flex items-center justify-center">
                <CheckCircle2 className="h-16 w-16 text-success" />
              </div>
              <h2 className="text-4xl font-bold mb-4">
                {isArabic ? '🎉 تم إرسال طلبك بنجاح!' : '🎉 Application Submitted Successfully!'}
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                {isArabic
                  ? 'سيتواصل معك فريقنا خلال 24-48 ساعة لإتمام الإجراءات'
                  : 'Our team will contact you within 24-48 hours to complete the process'}
              </p>

              <Alert className="mb-6 text-start">
                <AlertCircle className="h-5 w-5" />
                <AlertDescription>
                  <p className="font-semibold mb-2">
                    {isArabic ? 'الخطوات التالية:' : 'Next Steps:'}
                  </p>
                  <ol className="list-decimal list-inside space-y-1 text-sm">
                    <li>
                      {isArabic
                        ? 'مراجعة المستندات المقدمة'
                        : 'Review submitted documents'}
                    </li>
                    <li>
                      {isArabic
                        ? 'إرسال تفاصيل الحساب البنكي للتحويل'
                        : 'Send bank account details for transfer'}
                    </li>
                    <li>
                      {isArabic
                        ? 'إصدار العقد الرسمي'
                        : 'Issue official contract'}
                    </li>
                    <li>
                      {isArabic
                        ? 'تفعيل عضويتك وإرسال بطاقة الدخول'
                        : 'Activate membership and send access card'}
                    </li>
                  </ol>
                </AlertDescription>
              </Alert>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button size="lg" asChild>
                  <a href={`/${locale}`}>
                    {isArabic ? 'العودة للصفحة الرئيسية' : 'Back to Home'}
                  </a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href={`/${locale}/memberships`}>
                    {isArabic ? 'تصفح العضويات' : 'Browse Memberships'}
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (!plan) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-muted-foreground">
            {isArabic ? 'جارٍ التحميل...' : 'Loading...'}
          </p>
        </div>
      </div>
    );
  }

  const planName = isArabic ? plan.name_ar : plan.name_en;
  const totalMonths = parseInt(formData.duration);
  const monthlyPrice = plan.priceSar;
  const subtotal = monthlyPrice * totalMonths;
  const vat = subtotal * 0.15;
  const total = subtotal + vat;

  return (
    <div className="py-12">
      <div className="container max-w-6xl">
        <div className="mb-8 animate-fade-in-up">
          <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">
            {isArabic ? 'إتمام الحجز' : 'Complete Booking'}
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">{isArabic ? 'نموذج بيانات العقد' : 'Contract Information'}</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            {isArabic
              ? 'يرجى تعبئة البيانات التالية لإتمام حجز العضوية'
              : 'Please fill in the following information to complete your membership booking'}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2 space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Company Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Home className="h-5 w-5 text-primary" />
                    {isArabic ? 'معلومات المؤسسة / الشركة' : 'Company Information'}
                  </CardTitle>
                  {!plan.requiresCommercialRegistration && (
                    <CardDescription>
                      {isArabic
                        ? '(اختياري لهذه العضوية)'
                        : '(Optional for this membership)'}
                    </CardDescription>
                  )}
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="companyName">
                      {isArabic ? 'اسم المؤسسة / الشركة' : 'Company/Institution Name'}
                      {plan.requiresCommercialRegistration && <span className="text-destructive">*</span>}
                    </Label>
                    <Input
                      id="companyName"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      required={plan.requiresCommercialRegistration}
                      disabled={loading}
                      className="h-12"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="companyProfile">
                      {isArabic ? 'بروفايل الشركة / وصف مختصر' : 'Company Profile / Brief Description'}
                      <span className="text-destructive">*</span>
                    </Label>
                    <Textarea
                      id="companyProfile"
                      value={formData.companyProfile}
                      onChange={(e) => setFormData({ ...formData, companyProfile: e.target.value })}
                      placeholder={
                        isArabic
                          ? 'اكتب وصفاً مختصراً عن شركتك، أهدافها، وما تقدمه...'
                          : 'Write a brief description about your company, its goals, and what it offers...'
                      }
                      required
                      disabled={loading}
                      rows={4}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="commercialRegistration">
                      {isArabic ? 'رقم السجل التجاري' : 'Commercial Registration Number'}
                      {plan.requiresCommercialRegistration && <span className="text-destructive">*</span>}
                    </Label>
                    <Input
                      id="commercialRegistration"
                      value={formData.commercialRegistration}
                      onChange={(e) =>
                        setFormData({ ...formData, commercialRegistration: e.target.value })
                      }
                      required={plan.requiresCommercialRegistration}
                      disabled={loading}
                      className="h-12"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Representative Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5 text-primary" />
                    {isArabic ? 'معلومات ممثل الجهة' : 'Representative Information'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="representativeName">
                      {isArabic ? 'الاسم الكامل' : 'Full Name'}
                      <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="representativeName"
                      value={formData.representativeName}
                      onChange={(e) =>
                        setFormData({ ...formData, representativeName: e.target.value })
                      }
                      required
                      disabled={loading}
                      className="h-12"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">
                        {isArabic ? 'البريد الإلكتروني' : 'Email'}
                        <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        disabled={loading}
                        className="h-12"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">
                        {isArabic ? 'رقم الجوال' : 'Phone Number'}
                        <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        dir="ltr"
                        placeholder="+966 5X XXX XXXX"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                        disabled={loading}
                        className="h-12"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Documents */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    {isArabic ? 'المستندات المطلوبة' : 'Required Documents'}
                  </CardTitle>
                  <CardDescription>
                    {isArabic ? 'يرجى رفع المستندات بصيغة PDF' : 'Please upload documents in PDF format'}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* ID Document */}
                  <div className="space-y-2">
                    <Label htmlFor="idDocument">
                      {isArabic ? 'نسخة من الهوية / الإقامة' : 'Copy of ID/Iqama'}
                      <span className="text-destructive">*</span>
                    </Label>
                    <div className="flex items-center gap-3">
                      <Input
                        id="idDocument"
                        type="file"
                        accept=".pdf"
                        onChange={(e) => handleFileChange('idDocument', e.target.files?.[0] || null)}
                        required
                        disabled={loading}
                        className="h-12"
                      />
                      {formData.idDocument && (
                        <CheckCircle2 className="h-5 w-5 text-success flex-shrink-0" />
                      )}
                    </div>
                  </div>

                  {/* VAT Certificate (conditional) */}
                  {plan.requiresCommercialRegistration && (
                    <div className="space-y-2">
                      <Label htmlFor="vatCertificate">
                        {isArabic ? 'شهادة ضريبة القيمة المضافة' : 'VAT Certificate'}
                        <span className="text-destructive">*</span>
                      </Label>
                      <div className="flex items-center gap-3">
                        <Input
                          id="vatCertificate"
                          type="file"
                          accept=".pdf"
                          onChange={(e) =>
                            handleFileChange('vatCertificate', e.target.files?.[0] || null)
                          }
                          required
                          disabled={loading}
                          className="h-12"
                        />
                        {formData.vatCertificate && (
                          <CheckCircle2 className="h-5 w-5 text-success flex-shrink-0" />
                        )}
                      </div>
                    </div>
                  )}

                  {/* Bank Transfer Receipt */}
                  <div className="space-y-2">
                    <Label htmlFor="bankTransferReceipt">
                      {isArabic ? 'إيصال التحويل البنكي' : 'Bank Transfer Receipt'}
                      <span className="text-destructive">*</span>
                    </Label>
                    <div className="flex items-center gap-3">
                      <Input
                        id="bankTransferReceipt"
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) =>
                          handleFileChange('bankTransferReceipt', e.target.files?.[0] || null)
                        }
                        required
                        disabled={loading}
                        className="h-12"
                      />
                      {formData.bankTransferReceipt && (
                        <CheckCircle2 className="h-5 w-5 text-success flex-shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {isArabic
                        ? 'يرجى رفع إيصال التحويل البنكي بعد إتمام الدفع'
                        : 'Please upload the bank transfer receipt after completing the payment'}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Subscription Details */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    {isArabic ? 'تفاصيل الاشتراك' : 'Subscription Details'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="duration">
                        {isArabic ? 'مدة الاشتراك' : 'Subscription Duration'}
                      </Label>
                      <Select
                        value={formData.duration}
                        onValueChange={(value) => setFormData({ ...formData, duration: value })}
                        disabled={loading}
                      >
                        <SelectTrigger className="h-12">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">
                            {isArabic ? 'شهر واحد' : '1 Month'}
                          </SelectItem>
                          <SelectItem value="3">
                            {isArabic ? '3 أشهر' : '3 Months'}
                          </SelectItem>
                          <SelectItem value="6">
                            {isArabic ? '6 أشهر' : '6 Months'}
                          </SelectItem>
                          <SelectItem value="12">
                            {isArabic ? '12 شهر (سنة)' : '12 Months (1 Year)'}
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="startDate">
                        {isArabic ? 'تاريخ بداية الاشتراك' : 'Start Date'}
                      </Label>
                      <Input
                        id="startDate"
                        type="date"
                        value={formData.startDate}
                        onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                        required
                        disabled={loading}
                        className="h-12"
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="discountCode">
                      {isArabic ? 'كود الخصم (اختياري)' : 'Discount Code (Optional)'}
                    </Label>
                    <div className="flex gap-2">
                      <Input
                        id="discountCode"
                        value={formData.discountCode}
                        onChange={(e) => {
                          setFormData({ ...formData, discountCode: e.target.value.toUpperCase() });
                          setDiscountValid(null);
                          setDiscountMessage('');
                          setDiscountAmount(0);
                        }}
                        placeholder={isArabic ? 'أدخل كود الخصم' : 'Enter discount code'}
                        disabled={loading}
                        className="h-12 uppercase"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        onClick={verifyDiscountCode}
                        disabled={verifyingDiscount || loading || !formData.discountCode.trim()}
                        className="h-12 px-4"
                      >
                        {verifyingDiscount ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          isArabic ? 'تحقق' : 'Verify'
                        )}
                      </Button>
                    </div>
                    {discountMessage && (
                      <p className={`text-sm ${discountValid ? 'text-green-600' : 'text-red-600'}`}>
                        {discountMessage}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="paymentMethod">
                      {isArabic ? 'طريقة الدفع' : 'Payment Method'}
                    </Label>
                    <Select
                      value={formData.paymentMethod}
                      onValueChange={(value) => setFormData({ ...formData, paymentMethod: value })}
                      disabled={loading}
                    >
                      <SelectTrigger className="h-12">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="bank_transfer">
                          {isArabic ? 'تحويل بنكي' : 'Bank Transfer'}
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <div className="text-xs text-muted-foreground space-y-1">
                      <p>
                      {isArabic
                        ? 'سيتم إرسال تفاصيل الحساب البنكي عبر البريد الإلكتروني'
                        : 'Bank account details will be sent via email'}
                    </p>
                      <p className="font-semibold text-primary">
                        {isArabic ? 'رقم الحساب البنكي (IBAN): SA25191919199111' : 'Bank Account (IBAN): SA25191919199111'}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Additional Notes */}
              <Card>
                <CardHeader>
                  <CardTitle>
                    {isArabic ? 'ملاحظات إضافية (اختياري)' : 'Additional Notes (Optional)'}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder={
                      isArabic
                        ? 'أي ملاحظات أو متطلبات خاصة...'
                        : 'Any special notes or requirements...'
                    }
                    disabled={loading}
                    rows={4}
                  />
                </CardContent>
              </Card>

              {/* Error Alert */}
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-5 w-5" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                size="lg"
                className="w-full h-14 text-lg font-bold"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="h-5 w-5 me-2 animate-spin" />
                    {isArabic ? 'جارٍ إرسال الطلب...' : 'Submitting...'}
                  </>
                ) : (
                  <>
                    {isArabic ? 'إرسال الطلب' : 'Submit Application'}
                    <ArrowRight className="h-5 w-5 ms-2" />
                  </>
                )}
              </Button>
            </form>
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle>{isArabic ? 'ملخص الطلب' : 'Order Summary'}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    {isArabic ? 'العضوية' : 'Membership'}
                  </p>
                  <p className="font-bold text-lg">{planName}</p>
                </div>

                <Separator />

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      {isArabic ? 'السعر الشهري' : 'Monthly Price'}
                    </span>
                    <span className="font-medium">
                      {monthlyPrice.toLocaleString()} {isArabic ? 'ر.س' : 'SAR'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      {isArabic ? 'عدد الأشهر' : 'Number of Months'}
                    </span>
                    <span className="font-medium">{totalMonths}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      {isArabic ? 'المجموع الفرعي' : 'Subtotal'}
                    </span>
                    <span className="font-medium">
                      {subtotal.toLocaleString()} {isArabic ? 'ر.س' : 'SAR'}
                    </span>
                  </div>
                  <div className="flex justify-between text-warning">
                    <span>{isArabic ? 'ضريبة القيمة المضافة (15%)' : 'VAT (15%)'}</span>
                    <span className="font-medium">
                      {vat.toLocaleString()} {isArabic ? 'ر.س' : 'SAR'}
                    </span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>{isArabic ? 'الخصم' : 'Discount'}</span>
                      <span className="font-medium">
                        -{discountAmount.toLocaleString()} {isArabic ? 'ر.س' : 'SAR'}
                      </span>
                    </div>
                  )}
                </div>

                <Separator />

                <div className="flex justify-between items-baseline">
                  <span className="text-lg font-bold">{isArabic ? 'المجموع النهائي' : 'Final Total'}</span>
                  <span className="text-3xl font-bold gradient-text">
                    {(total - discountAmount).toLocaleString()}
                    <span className="text-base text-muted-foreground ms-1">
                      {isArabic ? 'ر.س' : 'SAR'}
                    </span>
                  </span>
                </div>

                <Alert className="bg-info/5 border-info">
                  <CreditCard className="h-4 w-4" />
                  <AlertDescription className="text-xs">
                    {isArabic
                      ? 'سيتم إرسال تفاصيل التحويل البنكي بعد مراجعة الطلب'
                      : 'Bank transfer details will be sent after application review'}
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

