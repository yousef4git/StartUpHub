'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Home } from 'lucide-react';

export default function SignInPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const t = useTranslations('auth');
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simple demo authentication - in production, use proper NextAuth
    // Admin email: admin@startuphubruh.sa, password: admin123
    if (email === 'admin@startuphubruh.sa' && password === 'admin123') {
      // Store in sessionStorage for demo
      sessionStorage.setItem('user', JSON.stringify({ email, role: 'EMPLOYEE', name: 'Admin' }));
      router.push(`/${locale}/admin`);
    } else {
      setError(locale === 'ar' ? 'البريد الإلكتروني أو كلمة المرور غير صحيحة' : 'Invalid email or password');
      setIsLoading(false);
    }
  };

  return (
    <div className="container flex items-center justify-center min-h-[calc(100vh-8rem)] py-8">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-4">
          <div className="flex justify-center">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Home className="h-6 w-6 text-primary" />
            </div>
          </div>
          <div className="text-center">
            <CardTitle className="text-2xl">{locale === 'ar' ? 'تسجيل الدخول' : 'Sign In'}</CardTitle>
            <CardDescription>
              {locale === 'ar' 
                ? 'قم بتسجيل الدخول للوصول إلى لوحة الإدارة' 
                : 'Sign in to access the admin dashboard'}
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">{locale === 'ar' ? 'البريد الإلكتروني' : 'Email'}</Label>
              <Input
                id="email"
                type="email"
                placeholder={locale === 'ar' ? 'admin@startuphubruh.sa' : 'admin@startuphubruh.sa'}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">{locale === 'ar' ? 'كلمة المرور' : 'Password'}</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>

            {error && (
              <div className="p-3 rounded-md bg-red-50 text-red-800 dark:bg-red-900/30 dark:text-red-400 text-sm">
                {error}
              </div>
            )}

            <div className="p-3 rounded-md bg-blue-50 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 text-xs">
              <strong>{locale === 'ar' ? 'للتجربة:' : 'Demo credentials:'}</strong>
              <br />
              {locale === 'ar' ? 'البريد:' : 'Email:'} admin@startuphubruh.sa
              <br />
              {locale === 'ar' ? 'كلمة المرور:' : 'Password:'} admin123
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading 
                ? (locale === 'ar' ? 'جاري تسجيل الدخول...' : 'Signing in...') 
                : (locale === 'ar' ? 'تسجيل الدخول' : 'Sign In')}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

