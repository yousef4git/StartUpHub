'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Percent, Plus, ArrowLeft, Trash2, Pencil, Copy, Eye, EyeOff, BarChart3 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import Link from 'next/link';
import { format } from 'date-fns';
import { ar } from 'date-fns/locale';

export default function AdminDiscountsPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [discounts, setDiscounts] = useState<any[]>([]);
  const [editingDiscount, setEditingDiscount] = useState<any | null>(null);
  const [selectedDiscount, setSelectedDiscount] = useState<any | null>(null);
  const [showStats, setShowStats] = useState(false);

  useEffect(() => {
    const userStr = sessionStorage.getItem('user');
    if (!userStr) {
      router.push(`/${locale}/auth/signin`);
    } else {
      setUser(JSON.parse(userStr));
    }

    loadDiscounts();
  }, [locale, router]);

  const loadDiscounts = async () => {
    try {
      const response = await fetch('/api/discounts');
      if (response.ok) {
        const data = await response.json();
        setDiscounts(data.discounts || []);
      } else {
        // Sample data for testing
        setDiscounts([
          {
            id: 'sample-1',
            code: 'WELCOME10',
            description: 'خصم ترحيبي للعملاء الجدد',
            type: 'PERCENTAGE',
            value: 10,
            maxUses: 100,
            usedCount: 23,
            validFrom: '2024-01-01T00:00:00Z',
            validUntil: '2024-12-31T23:59:59Z',
            isActive: true,
            applicableTo: ['MEMBERSHIP', 'OFFICE'],
            minimumAmount: 100,
            createdAt: '2024-01-01T00:00:00Z',
          },
          {
            id: 'sample-2',
            code: 'SAVE50',
            description: 'خصم خاص على حجوزات المكاتب',
            type: 'FIXED',
            value: 50,
            maxUses: 50,
            usedCount: 12,
            validFrom: '2024-02-01T00:00:00Z',
            validUntil: '2024-06-30T23:59:59Z',
            isActive: true,
            applicableTo: ['OFFICE'],
            minimumAmount: 200,
            createdAt: '2024-02-01T00:00:00Z',
          },
          {
            id: 'sample-3',
            code: 'EVENT20',
            description: 'خصم على تذاكر الفعاليات',
            type: 'PERCENTAGE',
            value: 20,
            maxUses: null,
            usedCount: 45,
            validFrom: '2024-03-01T00:00:00Z',
            validUntil: '2024-05-31T23:59:59Z',
            isActive: false,
            applicableTo: ['EVENT'],
            minimumAmount: 0,
            createdAt: '2024-03-01T00:00:00Z',
          },
        ]);
      }
    } catch (error) {
      console.error('Error loading discounts:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    const formData = new FormData(e.currentTarget);

    const discountData = {
      code: formData.get('code') as string,
      description: formData.get('description') as string,
      type: formData.get('type') as string,
      value: Number(formData.get('value')),
      maxUses: formData.get('maxUses') ? Number(formData.get('maxUses')) : null,
      validFrom: formData.get('validFrom') as string,
      validUntil: formData.get('validUntil') as string,
      isActive: formData.get('isActive') === 'on',
      applicableTo: formData.getAll('applicableTo') as string[],
      minimumAmount: Number(formData.get('minimumAmount')) || 0,
    };

    try {
      const response = await fetch('/api/discounts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(discountData),
      });

      if (response.ok) {
        setMessage({
          type: 'success',
          text: locale === 'ar' ? 'تم إضافة كود الخصم بنجاح! ✅' : 'Discount code added successfully! ✅'
        });
        (e.target as HTMLFormElement).reset();
        await loadDiscounts();
      } else {
        throw new Error('Failed to create discount');
      }
    } catch (error: any) {
      console.error('Error creating discount:', error);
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
    if (!editingDiscount) return;

    setIsSubmitting(true);
    setMessage(null);

    const formData = new FormData(e.currentTarget);

    const updates = {
      code: formData.get('code') as string,
      description: formData.get('description') as string,
      type: formData.get('type') as string,
      value: Number(formData.get('value')),
      maxUses: formData.get('maxUses') ? Number(formData.get('maxUses')) : null,
      validFrom: formData.get('validFrom') as string,
      validUntil: formData.get('validUntil') as string,
      isActive: formData.get('isActive') === 'on',
      applicableTo: formData.getAll('applicableTo') as string[],
      minimumAmount: Number(formData.get('minimumAmount')) || 0,
    };

    try {
      const response = await fetch(`/api/discounts/${editingDiscount.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });

      if (response.ok) {
        setMessage({
          type: 'success',
          text: locale === 'ar' ? 'تم تحديث كود الخصم بنجاح! ✅' : 'Discount code updated successfully! ✅'
        });
        setEditingDiscount(null);
        await loadDiscounts();
      } else {
        throw new Error('Failed to update discount');
      }
    } catch (error: any) {
      console.error('Error updating discount:', error);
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
    if (!confirm(locale === 'ar' ? 'هل تريد حذف كود الخصم هذا؟' : 'Delete this discount code?')) {
      return;
    }

    try {
      const response = await fetch(`/api/discounts/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setMessage({
          type: 'success',
          text: locale === 'ar' ? 'تم حذف كود الخصم بنجاح!' : 'Discount code deleted successfully!'
        });
        await loadDiscounts();
      } else {
        throw new Error('Failed to delete discount');
      }
    } catch (error: any) {
      console.error('Error deleting discount:', error);
      setMessage({
        type: 'error',
        text: locale === 'ar' ? 'فشل حذف كود الخصم' : 'Failed to delete discount code'
      });
    }
  };

  const toggleDiscountStatus = async (id: string, isActive: boolean) => {
    try {
      const response = await fetch(`/api/discounts/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive }),
      });

      if (response.ok) {
        await loadDiscounts();
        setMessage({
          type: 'success',
          text: locale === 'ar' ? 'تم تحديث حالة كود الخصم بنجاح!' : 'Discount code status updated successfully!'
        });
      } else {
        throw new Error('Failed to update discount status');
      }
    } catch (error) {
      console.error('Error updating discount status:', error);
      setMessage({
        type: 'error',
        text: locale === 'ar' ? 'فشل تحديث حالة كود الخصم' : 'Failed to update discount code status'
      });
    }
  };

  const copyToClipboard = (code: string) => {
    navigator.clipboard.writeText(code);
    setMessage({
      type: 'success',
      text: locale === 'ar' ? 'تم نسخ كود الخصم!' : 'Discount code copied!'
    });
  };

  const getDiscountTypeLabel = (type: string) => {
    switch (type) {
      case 'PERCENTAGE':
        return locale === 'ar' ? 'نسبة مئوية' : 'Percentage';
      case 'FIXED':
        return locale === 'ar' ? 'مبلغ ثابت' : 'Fixed Amount';
      default:
        return type;
    }
  };

  const getApplicableToLabel = (applicableTo: string[]) => {
    const labels = applicableTo.map(type => {
      switch (type) {
        case 'MEMBERSHIP':
          return locale === 'ar' ? 'العضويات' : 'Memberships';
        case 'OFFICE':
          return locale === 'ar' ? 'المكاتب' : 'Offices';
        case 'ROOM':
          return locale === 'ar' ? 'الغرف' : 'Rooms';
        case 'EVENT':
          return locale === 'ar' ? 'الفعاليات' : 'Events';
        default:
          return type;
      }
    });
    return labels.join(', ');
  };

  if (!user) {
    return <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
      <p className="text-muted-foreground">{locale === 'ar' ? 'جاري التحميل...' : 'Loading...'}</p>
    </div>;
  }

  return (
    <div className="flex flex-col gap-8 py-8 container">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">
            {locale === 'ar' ? 'إدارة الخصومات' : 'Discount Management'}
          </h1>
          <p className="text-muted-foreground">
            {locale === 'ar' ? 'إنشاء وإدارة أكواد الخصم' : 'Create and manage discount codes'}
          </p>
        </div>
        <div className="flex gap-4">
          <Button
            variant="outline"
            onClick={() => setShowStats(!showStats)}
            className="flex items-center gap-2"
          >
            <BarChart3 className="h-4 w-4" />
            {locale === 'ar' ? 'الإحصائيات' : 'Statistics'}
          </Button>
          <Button variant="outline" asChild>
            <Link href={`/${locale}/admin`}>
              <ArrowLeft className="h-4 w-4 me-2" />
              {locale === 'ar' ? 'العودة' : 'Back'}
            </Link>
          </Button>
        </div>
      </div>

      {message && (
        <div className={`p-4 rounded-md text-sm ${
          message.type === 'success'
            ? 'bg-green-50 text-green-800 dark:bg-green-900/30 dark:text-green-400'
            : 'bg-red-50 text-red-800 dark:bg-red-900/30 dark:text-red-400'
        }`}>
          {message.text}
        </div>
      )}

      {/* Statistics Cards */}
      {showStats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {locale === 'ar' ? 'إجمالي الأكواد' : 'Total Codes'}
              </CardTitle>
              <Percent className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{discounts.length}</div>
              <p className="text-xs text-muted-foreground">
                {locale === 'ar' ? 'أكواد خصم نشطة وغير نشطة' : 'Active and inactive discount codes'}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {locale === 'ar' ? 'الاستخدام الإجمالي' : 'Total Usage'}
              </CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {discounts.reduce((acc, discount) => acc + (discount.usedCount || 0), 0)}
              </div>
              <p className="text-xs text-muted-foreground">
                {locale === 'ar' ? 'مرات استخدام الأكواد' : 'Times codes have been used'}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {locale === 'ar' ? 'متوسط التوفير' : 'Average Savings'}
              </CardTitle>
              <Percent className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {discounts.length > 0
                  ? Math.round(discounts.reduce((acc, discount) => {
                      if (discount.type === 'PERCENTAGE') {
                        return acc + discount.value;
                      }
                      return acc;
                    }, 0) / discounts.filter(d => d.type === 'PERCENTAGE').length) || 0
                  : 0}%
              </div>
              <p className="text-xs text-muted-foreground">
                {locale === 'ar' ? 'متوسط نسبة الخصم' : 'Average discount percentage'}
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Add/Edit Form */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 justify-between">
              <span className="flex items-center gap-2">
                {editingDiscount ? <Pencil className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                {editingDiscount
                  ? (locale === 'ar' ? 'تعديل كود الخصم' : 'Edit Discount Code')
                  : (locale === 'ar' ? 'إضافة كود خصم' : 'Add Discount Code')
                }
              </span>
              {editingDiscount && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setEditingDiscount(null);
                    setMessage(null);
                  }}
                >
                  {locale === 'ar' ? 'إلغاء' : 'Cancel'}
                </Button>
              )}
            </CardTitle>
            <CardDescription>
              {editingDiscount
                ? (locale === 'ar' ? 'قم بتعديل بيانات كود الخصم' : 'Edit discount code details')
                : (locale === 'ar' ? 'املأ البيانات لإضافة كود خصم جديد' : 'Fill in the details to add a new discount code')
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={editingDiscount ? handleUpdate : handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="code">{locale === 'ar' ? 'كود الخصم *' : 'Discount Code *'}</Label>
                <Input
                  id="code"
                  name="code"
                  defaultValue={editingDiscount?.code || ''}
                  placeholder="WELCOME10"
                  required
                  className="uppercase"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">{locale === 'ar' ? 'الوصف' : 'Description'}</Label>
                <Textarea
                  id="description"
                  name="description"
                  defaultValue={editingDiscount?.description || ''}
                  placeholder={locale === 'ar' ? 'وصف كود الخصم' : 'Discount code description'}
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="type">{locale === 'ar' ? 'نوع الخصم *' : 'Discount Type *'}</Label>
                  <Select name="type" defaultValue={editingDiscount?.type || "PERCENTAGE"} required>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="PERCENTAGE">{locale === 'ar' ? 'نسبة مئوية' : 'Percentage'}</SelectItem>
                      <SelectItem value="FIXED">{locale === 'ar' ? 'مبلغ ثابت' : 'Fixed Amount'}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="value">{locale === 'ar' ? 'قيمة الخصم *' : 'Discount Value *'}</Label>
                  <Input
                    id="value"
                    name="value"
                    type="number"
                    defaultValue={editingDiscount?.value || ''}
                    placeholder="10"
                    required
                    min="0"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="maxUses">{locale === 'ar' ? 'الحد الأقصى للاستخدام' : 'Maximum Uses'}</Label>
                <Input
                  id="maxUses"
                  name="maxUses"
                  type="number"
                  defaultValue={editingDiscount?.maxUses || ''}
                  placeholder={locale === 'ar' ? 'اتركه فارغاً لعدد غير محدود' : 'Leave empty for unlimited'}
                  min="1"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="validFrom">{locale === 'ar' ? 'صالح من *' : 'Valid From *'}</Label>
                  <Input
                    id="validFrom"
                    name="validFrom"
                    type="datetime-local"
                    defaultValue={editingDiscount?.validFrom ? editingDiscount.validFrom.slice(0, 16) : ''}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="validUntil">{locale === 'ar' ? 'صالح حتى *' : 'Valid Until *'}</Label>
                  <Input
                    id="validUntil"
                    name="validUntil"
                    type="datetime-local"
                    defaultValue={editingDiscount?.validUntil ? editingDiscount.validUntil.slice(0, 16) : ''}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="minimumAmount">{locale === 'ar' ? 'الحد الأدنى للمبلغ' : 'Minimum Amount'}</Label>
                <Input
                  id="minimumAmount"
                  name="minimumAmount"
                  type="number"
                  defaultValue={editingDiscount?.minimumAmount || '0'}
                  placeholder="0"
                  min="0"
                />
              </div>

              <div className="space-y-2">
                <Label>{locale === 'ar' ? 'ينطبق على' : 'Applicable To'}</Label>
                <div className="space-y-2">
                  {[
                    { value: 'MEMBERSHIP', label: locale === 'ar' ? 'العضويات' : 'Memberships' },
                    { value: 'OFFICE', label: locale === 'ar' ? 'المكاتب' : 'Offices' },
                    { value: 'ROOM', label: locale === 'ar' ? 'الغرف' : 'Rooms' },
                    { value: 'EVENT', label: locale === 'ar' ? 'الفعاليات' : 'Events' },
                  ].map((option) => (
                    <div key={option.value} className="flex items-center space-x-2">
                      <Checkbox
                        id={`applicable-${option.value}`}
                        name="applicableTo"
                        value={option.value}
                        defaultChecked={editingDiscount?.applicableTo?.includes(option.value)}
                      />
                      <Label htmlFor={`applicable-${option.value}`} className="text-sm">
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="isActive"
                  name="isActive"
                  defaultChecked={editingDiscount?.isActive ?? true}
                />
                <Label htmlFor="isActive" className="text-sm">
                  {locale === 'ar' ? 'نشط' : 'Active'}
                </Label>
              </div>

              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting
                  ? (locale === 'ar' ? 'جاري الحفظ...' : 'Saving...')
                  : (editingDiscount
                      ? (locale === 'ar' ? 'تحديث كود الخصم' : 'Update Discount Code')
                      : (locale === 'ar' ? 'إضافة كود الخصم' : 'Add Discount Code')
                    )
                }
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Discounts List */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Percent className="h-5 w-5" />
              {locale === 'ar' ? 'أكواد الخصم' : 'Discount Codes'}
            </CardTitle>
            <CardDescription>
              {locale === 'ar' ? 'قائمة أكواد الخصم المضافة' : 'List of added discount codes'}
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{locale === 'ar' ? 'الكود' : 'Code'}</TableHead>
                  <TableHead>{locale === 'ar' ? 'النوع' : 'Type'}</TableHead>
                  <TableHead>{locale === 'ar' ? 'القيمة' : 'Value'}</TableHead>
                  <TableHead>{locale === 'ar' ? 'الاستخدام' : 'Usage'}</TableHead>
                  <TableHead>{locale === 'ar' ? 'الحالة' : 'Status'}</TableHead>
                  <TableHead>{locale === 'ar' ? 'الإجراءات' : 'Actions'}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {discounts.map((discount) => (
                  <TableRow key={discount.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <code className="bg-muted px-2 py-1 rounded text-sm font-mono">
                          {discount.code}
                        </code>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyToClipboard(discount.code)}
                          className="h-6 w-6 p-0"
                        >
                          <Copy className="h-3 w-3" />
                        </Button>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {getDiscountTypeLabel(discount.type)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="font-medium">
                        {discount.type === 'PERCENTAGE' ? `${discount.value}%` : `${discount.value} ${locale === 'ar' ? 'ر.س' : 'SAR'}`}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {discount.usedCount || 0} / {discount.maxUses || '∞'}
                      </div>
                      {discount.maxUses && (
                        <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{
                              width: `${Math.min(((discount.usedCount || 0) / discount.maxUses) * 100, 100)}%`
                            }}
                          />
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Badge className={discount.isActive ? 'bg-green-500' : 'bg-gray-500'}>
                          {discount.isActive ? (locale === 'ar' ? 'نشط' : 'Active') : (locale === 'ar' ? 'غير نشط' : 'Inactive')}
                        </Badge>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleDiscountStatus(discount.id, !discount.isActive)}
                          className="h-6 w-6 p-0"
                        >
                          {discount.isActive ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                        </Button>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="ghost" size="sm" onClick={() => setSelectedDiscount(discount)}>
                              <Eye className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>{locale === 'ar' ? 'تفاصيل كود الخصم' : 'Discount Code Details'}</DialogTitle>
                            </DialogHeader>
                            {selectedDiscount && (
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <p className="font-medium">{locale === 'ar' ? 'الكود:' : 'Code:'}</p>
                                    <p className="font-mono bg-muted px-2 py-1 rounded inline-block">{selectedDiscount.code}</p>
                                  </div>
                                  <div>
                                    <p className="font-medium">{locale === 'ar' ? 'النوع:' : 'Type:'}</p>
                                    <p>{getDiscountTypeLabel(selectedDiscount.type)}</p>
                                  </div>
                                  <div>
                                    <p className="font-medium">{locale === 'ar' ? 'القيمة:' : 'Value:'}</p>
                                    <p>{selectedDiscount.type === 'PERCENTAGE' ? `${selectedDiscount.value}%` : `${selectedDiscount.value} ${locale === 'ar' ? 'ر.س' : 'SAR'}`}</p>
                                  </div>
                                  <div>
                                    <p className="font-medium">{locale === 'ar' ? 'الاستخدام:' : 'Usage:'}</p>
                                    <p>{selectedDiscount.usedCount || 0} / {selectedDiscount.maxUses || '∞'}</p>
                                  </div>
                                  <div>
                                    <p className="font-medium">{locale === 'ar' ? 'صالح من:' : 'Valid From:'}</p>
                                    <p>{format(new Date(selectedDiscount.validFrom), 'PPP', { locale: locale === 'ar' ? ar : undefined })}</p>
                                  </div>
                                  <div>
                                    <p className="font-medium">{locale === 'ar' ? 'صالح حتى:' : 'Valid Until:'}</p>
                                    <p>{format(new Date(selectedDiscount.validUntil), 'PPP', { locale: locale === 'ar' ? ar : undefined })}</p>
                                  </div>
                                </div>
                                <div>
                                  <p className="font-medium">{locale === 'ar' ? 'ينطبق على:' : 'Applicable To:'}</p>
                                  <p>{getApplicableToLabel(selectedDiscount.applicableTo || [])}</p>
                                </div>
                                {selectedDiscount.description && (
                                  <div>
                                    <p className="font-medium">{locale === 'ar' ? 'الوصف:' : 'Description:'}</p>
                                    <p className="text-sm text-muted-foreground">{selectedDiscount.description}</p>
                                  </div>
                                )}
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setEditingDiscount(discount)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(discount.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
