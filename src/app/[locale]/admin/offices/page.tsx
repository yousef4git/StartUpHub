'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, ArrowLeft, Trash2, Pencil, CheckCircle2, AlertCircle, Info } from 'lucide-react';
type Status = 'AVAILABLE' | 'RENTED' | 'MAINTENANCE';

interface Office {
  id: string;
  name: string;
  sizeSqm: number;
  monthlyPriceSar: number;
  floor?: number;
  status: Status;
  amenities: string[];
  photos: string[];
}

const statusBadgeClass: Record<Status, string> = {
  AVAILABLE:
    'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  RENTED:
    'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  MAINTENANCE:
    'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400',
};

const statusLabel: Record<Status, { ar: string; en: string }> = {
  AVAILABLE: { ar: 'متاح', en: 'Available' },
  RENTED: { ar: 'مؤجر', en: 'Rented' },
  MAINTENANCE: { ar: 'صيانة', en: 'Maintenance' },
};
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { FileUpload } from '@/components/ui/file-upload';
import { officesApi } from '@/lib/supabase';
import Link from 'next/link';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function AdminOfficesPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [photos, setPhotos] = useState<File[]>([]);
  const [offices, setOffices] = useState<Office[]>([]);
  const [editingOffice, setEditingOffice] = useState<Office | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const userStr = sessionStorage.getItem('user');
    if (!userStr) {
      router.push(`/${locale}/auth/signin`);
    } else {
      setUser(JSON.parse(userStr));
    }
    
    // تحميل المكاتب من قاعدة البيانات
    loadOffices();
  }, [locale, router]);

  const loadOffices = async () => {
    try {
      setIsLoading(true);
      const data = await officesApi.getAll();

      if (data && data.length > 0) {
        setOffices(data as Office[]);
      } else {
        // Sample data for testing - مجموعة متنوعة من المكاتب مع تفاصيل شاملة
        setOffices([
          {
            id: 'sample-001',
            name: 'مكتب الريادة الأول',
            sizeSqm: 28,
            monthlyPriceSar: 2800,
            floor: 3,
            status: 'AVAILABLE' as Status,
            amenities: ['إنترنت فائق السرعة', 'شاشة عرض 4K', 'طابعة ليزر', 'قهوة وشاي مجاني', 'مكيف هواء ذكي', 'إضاءة LED'],
            photos: ['/images/offices/prime-1.jpg', '/images/offices/prime-2.jpg'],
          },
          {
            id: 'sample-002',
            name: 'مكتب الإبداع',
            sizeSqm: 22,
            monthlyPriceSar: 2200,
            floor: 2,
            status: 'AVAILABLE' as Status,
            amenities: ['إنترنت عالي السرعة', 'لوح أبيض تفاعلي', 'طابعة', 'مطبخ مشترك', 'منطقة راحة', 'إضاءة متنوعة'],
            photos: ['/images/offices/creativity-1.jpg'],
          },
          {
            id: 'sample-003',
            name: 'مكتب التكنولوجيا',
            sizeSqm: 18,
            monthlyPriceSar: 1800,
            floor: 4,
            status: 'RENTED' as Status,
            amenities: ['إنترنت غيغابت', 'شاشات متعددة', 'أجهزة كمبيوتر', 'مكتبة تقنية', 'غرفة اجتماعات صغيرة'],
            photos: ['/images/offices/tech-1.jpg', '/images/offices/tech-2.jpg', '/images/offices/tech-3.jpg'],
          },
          {
            id: 'sample-004',
            name: 'مكتب الشركات الناشئة',
            sizeSqm: 25,
            monthlyPriceSar: 2500,
            floor: 1,
            status: 'AVAILABLE' as Status,
            amenities: ['إنترنت سريع', 'شاشة عرض', 'أريكة مريحة', 'مطبخ صغير', 'منطقة عمل خارجية', 'أقفال ذكية'],
            photos: ['/images/offices/startup-1.jpg'],
          },
          {
            id: 'sample-005',
            name: 'مكتب الاجتماعات التنفيذي',
            sizeSqm: 35,
            monthlyPriceSar: 3500,
            floor: 5,
            status: 'MAINTENANCE' as Status,
            amenities: ['إنترنت عالي السرعة', 'شاشة عرض كبيرة', 'نظام صوتي متطور', 'طاولة اجتماعات كبيرة', 'كراسي تنفيذية', 'مكيف مركزي'],
            photos: ['/images/offices/executive-1.jpg', '/images/offices/executive-2.jpg'],
          },
          {
            id: 'sample-006',
            name: 'مكتب التصميم الإبداعي',
            sizeSqm: 32,
            monthlyPriceSar: 3200,
            floor: 3,
            status: 'AVAILABLE' as Status,
            amenities: ['إنترنت فائق السرعة', 'شاشات كبيرة', 'أدوات تصميم', 'منطقة عرض', 'إضاءة احترافية', 'طاولات رسم'],
            photos: ['/images/offices/design-1.jpg', '/images/offices/design-2.jpg'],
          },
          {
            id: 'sample-007',
            name: 'مكتب الاستشارات',
            sizeSqm: 20,
            monthlyPriceSar: 2000,
            floor: 2,
            status: 'RENTED' as Status,
            amenities: ['إنترنت سريع', 'هاتف IP', 'مكتبة', 'غرفة اجتماعات', 'منطقة استقبال', 'أرشيف آمن'],
            photos: ['/images/offices/consulting-1.jpg'],
          },
          {
            id: 'sample-008',
            name: 'مكتب الفريق الصغير',
            sizeSqm: 40,
            monthlyPriceSar: 3800,
            floor: 4,
            status: 'AVAILABLE' as Status,
            amenities: ['إنترنت غيغابت', 'منطقة عمل مشتركة', 'غرفة اجتماعات', 'مطبخ', 'منطقة راحة', 'مكاتب مريحة'],
            photos: ['/images/offices/team-1.jpg', '/images/offices/team-2.jpg'],
          },
          {
            id: 'sample-009',
            name: 'مكتب الابتكار',
            sizeSqm: 30,
            monthlyPriceSar: 3000,
            floor: 1,
            status: 'AVAILABLE' as Status,
            amenities: ['إنترنت 5G', 'شاشة تعمل باللمس', 'طابعة 3D', 'مختبر صغير', 'منطقة تجارب', 'أدوات إبداعية'],
            photos: ['/images/offices/innovation-1.jpg'],
          },
          {
            id: 'sample-010',
            name: 'مكتب الشركاء',
            sizeSqm: 45,
            monthlyPriceSar: 4200,
            floor: 5,
            status: 'RENTED' as Status,
            amenities: ['إنترنت مخصص', 'قاعة اجتماعات كبيرة', 'مطبخ احترافي', 'غرفة استقبال', 'مكتبة شاملة', 'أجهزة عرض'],
            photos: ['/images/offices/partners-1.jpg', '/images/offices/partners-2.jpg', '/images/offices/partners-3.jpg'],
          },
        ] as Office[]);
      }
    } catch (error) {
      console.error('Error loading offices:', error);
      setMessage({
        type: 'error',
        text: locale === 'ar' ? 'فشل تحميل المكاتب' : 'Failed to load offices'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    const formData = new FormData(e.currentTarget);
    
    // TODO: رفع الصور إلى Supabase Storage لاحقاً
    // حالياً نحفظ البيانات فقط بدون الصور
    const photoUrls: string[] = [];

    const newOffice = {
      name: formData.get('name') as string,
      sizeSqm: Number(formData.get('sizeSqm')),
      monthlyPriceSar: Number(formData.get('monthlyPriceSar')),
      floor: formData.get('floor') ? Number(formData.get('floor')) : undefined,
      status: formData.get('status') as string,
      amenities: (formData.get('amenities') as string)
        .split(',')
        .map(a => a.trim())
        .filter(Boolean),
      photos: photoUrls,
    };

    try {
      await officesApi.create(newOffice);
      
      setMessage({
        type: 'success',
        text: locale === 'ar' ? 'تم إضافة المكتب بنجاح! ✅' : 'Office added successfully! ✅'
      });
      
      (e.target as HTMLFormElement).reset();
      setPhotos([]);
      
      // تحديث القائمة
      await loadOffices();
    } catch (error: any) {
      console.error('Error creating office:', error);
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

  const handleEdit = (office: any) => {
    setEditingOffice(office);
    setPhotos([]); // Reset photos for editing
    setMessage(null);
  };

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingOffice) return;
    
    setIsSubmitting(true);
    setMessage(null);

    const formData = new FormData(e.currentTarget);
    
    const updates = {
      name: formData.get('name') as string,
      sizeSqm: Number(formData.get('sizeSqm')),
      monthlyPriceSar: Number(formData.get('monthlyPriceSar')),
      floor: formData.get('floor') ? Number(formData.get('floor')) : undefined,
      status: formData.get('status') as string,
      amenities: (formData.get('amenities') as string)
        .split(',')
        .map(a => a.trim())
        .filter(Boolean),
      // TODO: Handle photo updates later
    };

    try {
      await officesApi.update(editingOffice.id, updates);
      
      setMessage({
        type: 'success',
        text: locale === 'ar' ? 'تم تحديث المكتب بنجاح! ✅' : 'Office updated successfully! ✅'
      });
      
      setEditingOffice(null);
      setPhotos([]);
      await loadOffices();
    } catch (error: any) {
      console.error('Error updating office:', error);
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
    if (!confirm(locale === 'ar' ? 'هل تريد حذف هذا المكتب؟' : 'Delete this office?')) {
      return;
    }

    try {
      await officesApi.delete(id);
      setMessage({
        type: 'success',
        text: locale === 'ar' ? 'تم حذف المكتب بنجاح!' : 'Office deleted successfully!'
      });
      await loadOffices();
    } catch (error: any) {
      console.error('Error deleting office:', error);
      setMessage({
        type: 'error',
        text: locale === 'ar' ? 'فشل حذف المكتب' : 'Failed to delete office'
      });
    }
  };

  if (!user) {
    return <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
      <p className="text-muted-foreground">{locale === 'ar' ? 'جاري التحميل...' : 'Loading...'}</p>
    </div>;
  }

  return (
    <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8 py-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-1">
            {locale === 'ar' ? 'إدارة المكاتب' : 'Manage Offices'}
          </h1>
          <p className="text-muted-foreground leading-relaxed">
            {locale === 'ar' ? 'إضافة وتعديل المكاتب المتاحة' : 'Add and edit available offices'}
          </p>
        </div>
        <Button asChild variant="secondary">
          <Link href={`/${locale}/admin`}>
            <ArrowLeft className="h-4 w-4 me-2" />
            {locale === 'ar' ? 'العودة' : 'Back'}
          </Link>
        </Button>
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Add Office Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 justify-between">
              <span className="flex items-center gap-2">
                {editingOffice ? <Pencil className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                {editingOffice 
                  ? (locale === 'ar' ? 'تعديل المكتب' : 'Edit Office')
                  : (locale === 'ar' ? 'إضافة مكتب جديد' : 'Add New Office')
                }
              </span>
              {editingOffice && (
                <Button 
                  type="button" 
                  variant="ghost" 
                  size="sm"
                  onClick={() => {
                    setEditingOffice(null);
                    setPhotos([]);
                    setMessage(null);
                  }}
                >
                  {locale === 'ar' ? 'إلغاء' : 'Cancel'}
                </Button>
              )}
            </CardTitle>
            <CardDescription>
              {editingOffice 
                ? (locale === 'ar' ? 'قم بتعديل بيانات المكتب' : 'Edit office details')
                : (locale === 'ar' ? 'املأ النموذج لإضافة مكتب جديد' : 'Fill out the form to add a new office')
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={editingOffice ? handleUpdate : handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">{locale === 'ar' ? 'اسم المكتب' : 'Office Name'} <span className="text-destructive">*</span></Label>
                <Input
                  id="name"
                  name="name"
                  defaultValue={editingOffice?.name || ''}
                  placeholder={locale === 'ar' ? 'مثال: مكتب 101' : 'e.g., Office 101'}
                  required
                  aria-required="true"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="sizeSqm">{locale === 'ar' ? 'المساحة (م²)' : 'Size (sqm)'} <span className="text-destructive">*</span></Label>
                  <Input
                    id="sizeSqm"
                    name="sizeSqm"
                    type="number"
                    step="0.1"
                    defaultValue={editingOffice?.sizeSqm || ''}
                    placeholder="25"
                    required
                    aria-required="true"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="floor">{locale === 'ar' ? 'الطابق' : 'Floor'} <span className="text-destructive">*</span></Label>
                  <Input
                    id="floor"
                    name="floor"
                    type="number"
                    defaultValue={editingOffice?.floor || ''}
                    placeholder="1"
                    required
                    aria-required="true"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="monthlyPriceSar">{locale === 'ar' ? 'السعر الشهري (ريال)' : 'Monthly Price (SAR)'} <span className="text-destructive">*</span></Label>
                <Input
                  id="monthlyPriceSar"
                  name="monthlyPriceSar"
                  type="number"
                  step="0.01"
                  defaultValue={editingOffice?.monthlyPriceSar || ''}
                  placeholder="2500"
                  required
                  aria-required="true"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="status">{locale === 'ar' ? 'الحالة' : 'Status'} <span className="text-destructive">*</span></Label>
                <Select name="status" defaultValue={editingOffice?.status || "AVAILABLE"} required aria-required="true">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="AVAILABLE">{locale === 'ar' ? 'متاح' : 'Available'}</SelectItem>
                    <SelectItem value="RENTED">{locale === 'ar' ? 'مؤجر' : 'Rented'}</SelectItem>
                    <SelectItem value="MAINTENANCE">{locale === 'ar' ? 'صيانة' : 'Maintenance'}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="amenities">{locale === 'ar' ? 'المرافق' : 'Amenities'}</Label>
                <Textarea 
                  id="amenities" 
                  name="amenities"
                  defaultValue={editingOffice?.amenities?.join(', ') || ''}
                  placeholder={locale === 'ar' ? 'واي فاي, مكيف, مكتب, كرسي (افصل بفاصلة)' : 'WiFi, AC, Desk, Chair (comma-separated)'}
                  rows={3}
                />
                <p className="text-xs text-muted-foreground">
                  {locale === 'ar' ? 'افصل المرافق بفاصلة' : 'Separate amenities with commas'}
                </p>
              </div>

              <div className="space-y-2">
                <Label>{locale === 'ar' ? 'صور المكتب' : 'Office Photos'}</Label>
                <FileUpload
                  label={locale === 'ar' ? 'اختر الصور' : 'Choose Photos'}
                  accept="image/*"
                  multiple={true}
                  maxFiles={5}
                  onChange={(files) => setPhotos(files)}
                  preview={true}
                />
                <p className="text-xs text-muted-foreground">
                  {editingOffice 
                    ? (locale === 'ar' ? 'اختر صور جديدة لتحديث صور المكتب' : 'Choose new photos to update office photos')
                    : (locale === 'ar' ? 'يمكنك رفع حتى 5 صور للمكتب' : 'You can upload up to 5 photos')
                  }
                </p>
              </div>

              {message && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex items-start gap-2 p-4 rounded-md text-sm border ${
                    message.type === 'success'
                      ? 'bg-green-50 text-green-800 dark:bg-green-900/30 dark:text-green-400 border-green-200/60 dark:border-green-900/50'
                      : 'bg-red-50 text-red-800 dark:bg-red-900/30 dark:text-red-400 border-red-200/60 dark:border-red-900/50'
                  }`}
                >
                  {message.type === 'success' ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  )}
                  <span>{message.text}</span>
                </div>
              )}

              <Button type="submit" className="w-full" disabled={isSubmitting} aria-busy={isSubmitting}>
                {isSubmitting ? (
                  editingOffice 
                    ? (locale === 'ar' ? 'جاري التحديث...' : 'Updating...')
                    : (locale === 'ar' ? 'جاري الإضافة...' : 'Adding...')
                ) : (
                  editingOffice
                    ? (locale === 'ar' ? 'تحديث المكتب' : 'Update Office')
                    : (locale === 'ar' ? 'إضافة مكتب' : 'Add Office')
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Existing Offices List (Mock) */}
        <Card>
          <CardHeader>
            <CardTitle>
              {locale === 'ar' ? 'المكاتب الحالية' : 'Current Offices'}
            </CardTitle>
            <CardDescription>
              {locale === 'ar' ? 'قائمة المكاتب المضافة' : 'List of added offices'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="p-4 border rounded-xl animate-pulse">
                    <div className="h-4 w-1/3 bg-muted rounded mb-3"></div>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="h-3 w-1/2 bg-muted rounded"></div>
                      <div className="h-3 w-1/3 bg-muted rounded"></div>
                      <div className="col-span-2 h-3 w-2/3 bg-muted rounded"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : offices.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <p>{locale === 'ar' ? 'لا توجد مكاتب مضافة بعد' : 'No offices added yet'}</p>
                <p className="text-sm mt-2">
                  {locale === 'ar'
                    ? 'أضف أول مكتب باستخدام النموذج'
                    : 'Add your first office using the form'}
                </p>
              </div>
            ) : (
              <div className="space-y-4 max-h-[600px] overflow-y-auto pr-1">
                {offices.map((office) => (
                  <div key={office.id} className="p-4 border rounded-xl hover:shadow-sm transition-all relative bg-background/50 backdrop-blur-sm">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-lg">{office.name}</h3>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs px-2 py-1 rounded-full ${statusBadgeClass[office.status as Status]}`}>
                          {office.status === 'AVAILABLE'
                            ? (locale === 'ar' ? statusLabel.AVAILABLE.ar : statusLabel.AVAILABLE.en)
                            : office.status === 'RENTED'
                            ? (locale === 'ar' ? statusLabel.RENTED.ar : statusLabel.RENTED.en)
                            : (locale === 'ar' ? statusLabel.MAINTENANCE.ar : statusLabel.MAINTENANCE.en)}
                        </span>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-primary hover:text-primary hover:bg-primary/10"
                            onClick={() => handleEdit(office)}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                            onClick={() => handleDelete(office.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <p><strong>{locale === 'ar' ? 'المساحة:' : 'Size:'}</strong> {office.sizeSqm} {locale === 'ar' ? 'م²' : 'sqm'}</p>
                      <p><strong>{locale === 'ar' ? 'الطابق:' : 'Floor:'}</strong> {office.floor || '-'}</p>
                      <p className="col-span-2"><strong>{locale === 'ar' ? 'السعر:' : 'Price:'}</strong> {Number(office.monthlyPriceSar)?.toLocaleString(locale === 'ar' ? 'ar-SA' : 'en-US')} {locale === 'ar' ? 'ريال/شهر' : 'SAR/month'}</p>
                      {office.amenities?.length > 0 && (
                        <p className="col-span-2 text-xs text-muted-foreground">
                          <strong>{locale === 'ar' ? 'المرافق:' : 'Amenities:'}</strong> {office.amenities.join(', ')}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

