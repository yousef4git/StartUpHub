'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Mail, ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useLocale } from 'next-intl';

type Step = 'email' | 'otp' | 'verified';

export default function OTPAuthPage() {
  const locale = useLocale();
  const searchParams = useSearchParams();
  const router = useRouter();
  const membershipCode = searchParams.get('membership');

  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const isArabic = locale === 'ar';

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validate email
    if (!email || !email.includes('@')) {
      setError(isArabic ? 'البريد الإلكتروني غير صحيح' : 'Invalid email address');
      return;
    }

    setLoading(true);

    try {
      // TODO: Integrate with actual email service (Resend/Nodemailer)
      // For now, simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // In production, send OTP via email
      console.log('Sending OTP to:', email);

      setStep('otp');
    } catch (err) {
      setError(isArabic ? 'حدث خطأ. حاول مرة أخرى.' : 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!otp || otp.length !== 6) {
      setError(isArabic ? 'رمز التحقق يجب أن يكون 6 أرقام' : 'OTP must be 6 digits');
      return;
    }

    setLoading(true);

    try {
      // TODO: Verify OTP with backend
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // For demo, accept any 6-digit code
      console.log('Verifying OTP:', otp);

      // Store user session (in production, use proper session management)
      localStorage.setItem('userEmail', email);
      localStorage.setItem('authTimestamp', Date.now().toString());

      setStep('verified');

      // Redirect to checkout after 1.5s
      setTimeout(() => {
        const checkoutUrl = `/${locale}/memberships/checkout${
          membershipCode ? `?code=${membershipCode}` : ''
        }`;
        router.push(checkoutUrl);
      }, 1500);
    } catch (err) {
      setError(isArabic ? 'رمز التحقق غير صحيح' : 'Invalid OTP code');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12">
      <div className="container max-w-md">
        <Card className="animate-scale-in">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
              {step === 'verified' ? (
                <CheckCircle2 className="h-8 w-8 text-success" />
              ) : (
                <Mail className="h-8 w-8 text-primary" />
              )}
            </div>
            <CardTitle className="text-3xl">
              {step === 'email' && (isArabic ? 'تسجيل الدخول' : 'Sign In')}
              {step === 'otp' && (isArabic ? 'تأكيد البريد الإلكتروني' : 'Verify Email')}
              {step === 'verified' && (isArabic ? 'تم التحقق بنجاح!' : 'Verified Successfully!')}
            </CardTitle>
            <CardDescription>
              {step === 'email' &&
                (isArabic
                  ? 'أدخل بريدك الإلكتروني لتلقي رمز التحقق'
                  : 'Enter your email to receive a verification code')}
              {step === 'otp' &&
                (isArabic
                  ? `أرسلنا رمز التحقق إلى ${email}`
                  : `We sent a verification code to ${email}`)}
              {step === 'verified' &&
                (isArabic ? 'جارٍ نقلك إلى صفحة الحجز...' : 'Redirecting to checkout...')}
            </CardDescription>
          </CardHeader>

          <CardContent>
            {error && (
              <Alert variant="destructive" className="mb-4">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {step === 'email' && (
              <form onSubmit={handleSendOTP} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">
                    {isArabic ? 'البريد الإلكتروني' : 'Email Address'}
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder={isArabic ? 'example@email.com' : 'example@email.com'}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={loading}
                    className="h-12 text-lg"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 text-base font-bold"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-5 w-5 me-2 animate-spin" />
                      {isArabic ? 'جارٍ الإرسال...' : 'Sending...'}
                    </>
                  ) : (
                    <>
                      {isArabic ? 'إرسال رمز التحقق' : 'Send Verification Code'}
                      <ArrowRight className="h-5 w-5 ms-2" />
                    </>
                  )}
                </Button>
              </form>
            )}

            {step === 'otp' && (
              <form onSubmit={handleVerifyOTP} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="otp">
                    {isArabic ? 'رمز التحقق (6 أرقام)' : 'Verification Code (6 digits)'}
                  </Label>
                  <Input
                    id="otp"
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]{6}"
                    maxLength={6}
                    placeholder="123456"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                    required
                    disabled={loading}
                    className="h-12 text-2xl text-center tracking-widest font-mono"
                    autoFocus
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 text-base font-bold"
                  disabled={loading || otp.length !== 6}
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-5 w-5 me-2 animate-spin" />
                      {isArabic ? 'جارٍ التحقق...' : 'Verifying...'}
                    </>
                  ) : (
                    <>
                      {isArabic ? 'تأكيد' : 'Verify'}
                      <ArrowRight className="h-5 w-5 ms-2" />
                    </>
                  )}
                </Button>

                <Button
                  type="button"
                  variant="ghost"
                  className="w-full"
                  onClick={() => {
                    setStep('email');
                    setOtp('');
                    setError('');
                  }}
                  disabled={loading}
                >
                  {isArabic ? 'تغيير البريد الإلكتروني' : 'Change Email'}
                </Button>

                <div className="text-center">
                  <Button
                    type="button"
                    variant="link"
                    onClick={handleSendOTP}
                    disabled={loading}
                    className="text-sm"
                  >
                    {isArabic ? 'لم يصلك الرمز؟ إعادة الإرسال' : "Didn't receive code? Resend"}
                  </Button>
                </div>
              </form>
            )}

            {step === 'verified' && (
              <div className="text-center py-8">
                <div className="mx-auto mb-4 h-20 w-20 rounded-full bg-success/10 flex items-center justify-center animate-scale-in">
                  <CheckCircle2 className="h-12 w-12 text-success" />
                </div>
                <p className="text-muted-foreground">
                  {isArabic
                    ? 'تم التحقق من بريدك الإلكتروني بنجاح'
                    : 'Your email has been verified successfully'}
                </p>
                <div className="flex items-center justify-center gap-2 mt-4 text-primary">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="text-sm">
                    {isArabic ? 'جارٍ التحويل...' : 'Redirecting...'}
                  </span>
                </div>
              </div>
            )}

            {membershipCode && step === 'email' && (
              <Alert className="mt-4 bg-primary/5 border-primary/20">
                <AlertDescription className="text-sm">
                  {isArabic
                    ? `سيتم حجز عضوية: ${membershipCode}`
                    : `You are booking membership: ${membershipCode}`}
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Help text */}
        <p className="text-center text-sm text-muted-foreground mt-6">
          {isArabic
            ? 'بتسجيل الدخول، أنت توافق على شروط الخدمة وسياسة الخصوصية'
            : 'By signing in, you agree to our Terms of Service and Privacy Policy'}
        </p>
      </div>
    </div>
  );
}

