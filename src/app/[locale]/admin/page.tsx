'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Calendar, Users, Briefcase, Plus, Settings, Home, Percent, Info } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function AdminDashboard({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const userStr = sessionStorage.getItem('user');
    if (!userStr) {
      router.push(`/${locale}/auth/signin`);
    } else {
      setUser(JSON.parse(userStr));
    }
  }, [locale, router]);

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
        <div className="text-center">
          <p className="text-muted-foreground">
            {locale === 'ar' ? 'جاري التحميل...' : 'Loading...'}
          </p>
        </div>
      </div>
    );
  }

  const stats = [
    {
      title: locale === 'ar' ? 'إجمالي المكاتب' : 'Total Offices',
      value: '23',
      icon: Home,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100 dark:bg-blue-900/30',
    },
    {
      title: locale === 'ar' ? 'المكاتب المتاحة' : 'Available Offices',
      value: '8',
      icon: Home,
      color: 'text-green-600',
      bgColor: 'bg-green-100 dark:bg-green-900/30',
    },
    {
      title: locale === 'ar' ? 'الفعاليات القادمة' : 'Upcoming Events',
      value: '12',
      icon: Calendar,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100 dark:bg-purple-900/30',
    },
    {
      title: locale === 'ar' ? 'خطط العضوية' : 'Membership Plans',
      value: '6',
      icon: Briefcase,
      color: 'text-amber-600',
      bgColor: 'bg-amber-100 dark:bg-amber-900/30',
    },
  ];

  const quickActions = [
    {
      title: locale === 'ar' ? 'إدارة المكاتب' : 'Manage Offices',
      description: locale === 'ar' ? 'إضافة وتعديل وحذف المكاتب' : 'Add, edit, and delete offices',
      href: `/${locale}/admin/offices`,
      icon: Home,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100 dark:bg-blue-900/30',
    },
    {
      title: locale === 'ar' ? 'إدارة العضويات' : 'Manage Memberships',
      description: locale === 'ar' ? 'إدارة خطط وأسعار العضويات' : 'Manage membership plans and pricing',
      href: `/${locale}/admin/memberships`,
      icon: Briefcase,
      color: 'text-amber-600',
      bgColor: 'bg-amber-100 dark:bg-amber-900/30',
    },
    {
      title: locale === 'ar' ? 'إدارة الفعاليات' : 'Manage Events',
      description: locale === 'ar' ? 'إنشاء وإدارة الفعاليات' : 'Create and manage events',
      href: `/${locale}/admin/events`,
      icon: Calendar,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100 dark:bg-purple-900/30',
    },
    {
      title: locale === 'ar' ? 'إدارة المجتمع' : 'Manage Community',
      description: locale === 'ar' ? 'إدارة الشركات والشركاء' : 'Manage companies and partners',
      href: `/${locale}/admin/community`,
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-100 dark:bg-green-900/30',
    },
    {
      title: locale === 'ar' ? 'إدارة الخصومات' : 'Manage Discounts',
      description: locale === 'ar' ? 'إنشاء وإدارة أكواد الخصم' : 'Create and manage discount codes',
      href: `/${locale}/admin/discounts`,
      icon: Percent,
      color: 'text-pink-600',
      bgColor: 'bg-pink-100 dark:bg-pink-900/30',
    },
  ];

  return (
    <div className="flex flex-col gap-8 py-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight mb-2">
          {locale === 'ar' ? 'لوحة الإدارة' : 'Admin Dashboard'}
        </h1>
        <p className="text-muted-foreground">
          {locale === 'ar' 
            ? `مرحباً ${user.name || 'Admin'} - نظرة عامة على النظام`
            : `Welcome ${user.name || 'Admin'} - System overview`}
        </p>
      </div>

      {/* Development Notice */}
      <Alert className="border-blue-200 bg-blue-50 dark:bg-blue-950/30 dark:border-blue-800">
        <Info className="h-4 w-4 text-blue-600" />
        <AlertDescription className="text-blue-800 dark:text-blue-200">
          {locale === 'ar'
            ? '🔄 البيانات المعروضة حالياً محلية لأغراض التطوير والاختبار. في المرحلة القادمة سيتم ربط النظام مع قاعدة بيانات Oracle ERP للحصول على البيانات الفعلية.'
            : '🔄 The displayed data is currently local for development and testing purposes. In the next phase, the system will be integrated with Oracle ERP database to fetch real-time data.'}
        </AlertDescription>
      </Alert>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                  <div className="text-3xl font-bold">{stat.value}</div>
                </div>
                <div className={`h-12 w-12 rounded-full ${stat.bgColor} flex items-center justify-center`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-2xl font-bold mb-4">
          {locale === 'ar' ? 'إجراءات سريعة' : 'Quick Actions'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {quickActions.map((action, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="flex items-center gap-2">
                      <div className={`h-10 w-10 rounded-full ${action.bgColor} flex items-center justify-center`}>
                        <action.icon className={`h-5 w-5 ${action.color}`} />
                      </div>
                      {action.title}
                    </CardTitle>
                    <CardDescription className="mt-2">{action.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <Link href={action.href}>
                    <Plus className="h-4 w-4 me-2" />
                    {locale === 'ar' ? 'إدارة' : 'Manage'}
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
