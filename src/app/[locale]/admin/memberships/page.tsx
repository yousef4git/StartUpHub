'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FileCheck, Plus, ArrowLeft, Trash2, Pencil } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { membershipPlansApi } from '@/lib/supabase';
import Link from 'next/link';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function AdminMembershipsPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [plans, setPlans] = useState<any[]>([]);
  const [editingPlan, setEditingPlan] = useState<any | null>(null);

  useEffect(() => {
    const userStr = sessionStorage.getItem('user');
    if (!userStr) {
      router.push(`/${locale}/auth/signin`);
    } else {
      setUser(JSON.parse(userStr));
    }
    
    loadPlans();
  }, [locale, router]);

  const loadPlans = async () => {
    try {
      const data = await membershipPlansApi.getAll();
      setPlans(data || []);
    } catch (error) {
      console.error('Error loading membership plans:', error);
    }
  };

  const handleEdit = (plan: any) => {
    setEditingPlan(plan);
    setMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    const formData = new FormData(e.currentTarget);
    
    const planData = {
      kind: formData.get('kind') as string,
      code: formData.get('code') as string,
      name_ar: formData.get('name_ar') as string,
      name_en: formData.get('name_en') as string,
      priceSar: formData.get('priceSar') ? Number(formData.get('priceSar')) : null,
      vatIncluded: formData.get('vatIncluded') === 'on',
      features_ar: (formData.get('features_ar') as string).split(',').map(s => s.trim()).filter(Boolean),
      features_en: (formData.get('features_en') as string).split(',').map(s => s.trim()).filter(Boolean),
      sortOrder: formData.get('sortOrder') ? Number(formData.get('sortOrder')) : 0,
    };

    try {
      await membershipPlansApi.create(planData);
      
      setMessage({
        type: 'success',
        text: locale === 'ar' ? 'تم إضافة خطة العضوية بنجاح! ✅' : 'Membership plan added successfully! ✅'
      });
      
      (e.target as HTMLFormElement).reset();
      await loadPlans();
    } catch (error: any) {
      console.error('Error creating membership plan:', error);
      setMessage({
        type: 'error',
        text: locale === 'ar' 
          ? `حدث خطأ: ${error.message}` 
          : `Error: ${error.message}`
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingPlan) return;
    
    setIsSubmitting(true);
    setMessage(null);

    const formData = new FormData(e.currentTarget);
    
    const updates = {
      kind: formData.get('kind') as string,
      code: formData.get('code') as string,
      name_ar: formData.get('name_ar') as string,
      name_en: formData.get('name_en') as string,
      priceSar: formData.get('priceSar') ? Number(formData.get('priceSar')) : null,
      vatIncluded: formData.get('vatIncluded') === 'on',
      features_ar: (formData.get('features_ar') as string).split(',').map(s => s.trim()).filter(Boolean),
      features_en: (formData.get('features_en') as string).split(',').map(s => s.trim()).filter(Boolean),
      sortOrder: formData.get('sortOrder') ? Number(formData.get('sortOrder')) : 0,
    };

    try {
      await membershipPlansApi.update(editingPlan.id, updates);
      
      setMessage({
        type: 'success',
        text: locale === 'ar' ? 'تم تحديث خطة العضوية بنجاح! ✅' : 'Membership plan updated successfully! ✅'
      });
      
      setEditingPlan(null);
      await loadPlans();
    } catch (error: any) {
      console.error('Error updating membership plan:', error);
      setMessage({
        type: 'error',
        text: locale === 'ar' 
          ? `حدث خطأ: ${error.message}` 
          : `Error: ${error.message}`
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm(locale === 'ar' ? 'هل تريد حذف هذه الخطة؟' : 'Delete this plan?')) {
      return;
    }

    try {
      await membershipPlansApi.delete(id);
      setMessage({
        type: 'success',
        text: locale === 'ar' ? 'تم حذف الخطة بنجاح!' : 'Plan deleted successfully!'
      });
      await loadPlans();
    } catch (error: any) {
      console.error('Error deleting plan:', error);
      setMessage({
        type: 'error',
        text: locale === 'ar' ? 'فشل حذف الخطة' : 'Failed to delete plan'
      });
    }
  };

  if (!user) {
    return <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
      <p className="text-muted-foreground">{locale === 'ar' ? 'جاري التحميل...' : 'Loading...'}</p>
    </div>;
  }

  return (
    <div className="flex flex-col gap-8 py-8 container">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link href={`/${locale}/admin`}>
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">{locale === 'ar' ? 'إدارة خطط العضوية' : 'Manage Membership Plans'}</h1>
          <p className="text-muted-foreground">
            {locale === 'ar' ? 'إضافة وتعديل خطط العضوية' : 'Add and edit membership plans'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Add/Edit Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 justify-between">
              <span className="flex items-center gap-2">
                {editingPlan ? <Pencil className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                {editingPlan 
                  ? (locale === 'ar' ? 'تعديل خطة العضوية' : 'Edit Membership Plan')
                  : (locale === 'ar' ? 'إضافة خطة عضوية' : 'Add Membership Plan')
                }
              </span>
              {editingPlan && (
                <Button 
                  type="button" 
                  variant="ghost" 
                  size="sm"
                  onClick={() => {
                    setEditingPlan(null);
                    setMessage(null);
                  }}
                >
                  {locale === 'ar' ? 'إلغاء' : 'Cancel'}
                </Button>
              )}
            </CardTitle>
            <CardDescription>
              {editingPlan 
                ? (locale === 'ar' ? 'قم بتعديل بيانات الخطة' : 'Edit plan details')
                : (locale === 'ar' ? 'املأ البيانات لإضافة خطة جديدة' : 'Fill in the details to add a new plan')
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={editingPlan ? handleUpdate : handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="kind">{locale === 'ar' ? 'نوع العضوية' : 'Membership Type'} *</Label>
                <Select name="kind" defaultValue={editingPlan?.kind || "COWORKING"} required>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="COWORKING">{locale === 'ar' ? 'مساحات عمل مشتركة' : 'Coworking'}</SelectItem>
                    <SelectItem value="PROGRAM">{locale === 'ar' ? 'برنامج احتضان/تسريع' : 'Program'}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="code">{locale === 'ar' ? 'رمز الخطة' : 'Plan Code'} *</Label>
                <Input 
                  id="code" 
                  name="code" 
                  defaultValue={editingPlan?.code || ''}
                  placeholder="BASIC_COWORKING" 
                  required 
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name_ar">{locale === 'ar' ? 'اسم الخطة (عربي)' : 'Plan Name (Arabic)'} *</Label>
                  <Input 
                    id="name_ar" 
                    name="name_ar" 
                    defaultValue={editingPlan?.name_ar || ''}
                    placeholder="عضوية أساسية" 
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="name_en">{locale === 'ar' ? 'اسم الخطة (إنجليزي)' : 'Plan Name (English)'} *</Label>
                  <Input 
                    id="name_en" 
                    name="name_en" 
                    defaultValue={editingPlan?.name_en || ''}
                    placeholder="Basic Membership" 
                    required 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="priceSar">{locale === 'ar' ? 'السعر (ريال)' : 'Price (SAR)'}</Label>
                  <Input 
                    id="priceSar" 
                    name="priceSar" 
                    type="number" 
                    step="0.01" 
                    defaultValue={editingPlan?.priceSar || ''}
                    placeholder="500.00" 
                  />
                  <p className="text-xs text-muted-foreground">
                    {locale === 'ar' ? 'اتركه فارغاً إذا كان يتطلب التواصل' : 'Leave empty if requires contact'}
                  </p>
                </div>
                <div className="flex items-center space-x-2 mt-8">
                  <Checkbox 
                    id="vatIncluded" 
                    name="vatIncluded" 
                    defaultChecked={editingPlan?.vatIncluded || false}
                  />
                  <Label htmlFor="vatIncluded">{locale === 'ar' ? 'السعر شامل الضريبة' : 'VAT Included'}</Label>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="features_ar">{locale === 'ar' ? 'الميزات (عربي)' : 'Features (Arabic)'}</Label>
                <Textarea
                  id="features_ar"
                  name="features_ar"
                  defaultValue={editingPlan?.features_ar?.join(', ') || ''}
                  placeholder={locale === 'ar' ? 'إنترنت عالي السرعة, قهوة مجانية (افصل بفاصلة)' : 'High-speed internet, Free coffee (comma-separated)'}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="features_en">{locale === 'ar' ? 'الميزات (إنجليزي)' : 'Features (English)'}</Label>
                <Textarea
                  id="features_en"
                  name="features_en"
                  defaultValue={editingPlan?.features_en?.join(', ') || ''}
                  placeholder="High-speed internet, Free coffee (comma-separated)"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="sortOrder">{locale === 'ar' ? 'ترتيب العرض' : 'Sort Order'}</Label>
                <Input 
                  id="sortOrder" 
                  name="sortOrder" 
                  type="number" 
                  defaultValue={editingPlan?.sortOrder || 0}
                  placeholder="0" 
                />
              </div>

              {message && (
                <div
                  className={`p-4 rounded-md text-sm ${
                    message.type === 'success'
                      ? 'bg-green-50 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                      : 'bg-red-50 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                  }`}
                >
                  {message.text}
                </div>
              )}

              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? (
                  editingPlan 
                    ? (locale === 'ar' ? 'جاري التحديث...' : 'Updating...')
                    : (locale === 'ar' ? 'جاري الإضافة...' : 'Adding...')
                ) : (
                  editingPlan
                    ? (locale === 'ar' ? 'تحديث الخطة' : 'Update Plan')
                    : (locale === 'ar' ? 'إضافة خطة' : 'Add Plan')
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Plans List */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileCheck className="h-5 w-5" />
              {locale === 'ar' ? 'خطط العضوية الحالية' : 'Current Membership Plans'}
            </CardTitle>
            <CardDescription>
              {locale === 'ar' ? 'قائمة خطط العضوية المضافة' : 'List of added membership plans'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {plans.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <FileCheck className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>{locale === 'ar' ? 'لا توجد خطط مضافة بعد' : 'No plans added yet'}</p>
              </div>
            ) : (
              <div className="space-y-4 max-h-[600px] overflow-y-auto">
                {plans.map((plan) => {
                  const name = locale === 'ar' ? plan.name_ar : plan.name_en;
                  
                  return (
                    <div key={plan.id} className="p-4 border rounded-lg hover:border-primary transition-colors">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-bold text-lg">{name}</h3>
                          <p className="text-xs text-muted-foreground">{plan.code}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            plan.kind === 'COWORKING' 
                              ? 'bg-primary/10 text-primary'
                              : 'bg-secondary/10 text-secondary'
                          }`}>
                            {plan.kind === 'COWORKING' 
                              ? (locale === 'ar' ? 'مساحات عمل' : 'Coworking')
                              : (locale === 'ar' ? 'برنامج' : 'Program')
                            }
                          </span>
                          <div className="flex gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-primary hover:text-primary hover:bg-primary/10"
                              onClick={() => handleEdit(plan)}
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                              onClick={() => handleDelete(plan.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                      <div className="text-sm">
                        <p className="font-semibold text-primary">
                          {plan.priceSar ? `${Number(plan.priceSar).toLocaleString('ar-SA')} ${locale === 'ar' ? 'ريال' : 'SAR'}` : (locale === 'ar' ? 'السعر عند التواصل' : 'Contact for price')}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
