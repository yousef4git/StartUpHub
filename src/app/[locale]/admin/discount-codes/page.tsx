'use client';

import { useState, useEffect } from 'react';
import { useLocale } from 'next-intl';
import { format } from 'date-fns';
import { ar } from 'date-fns/locale';
import {
  Plus,
  Edit,
  Trash2,
  Tag,
  Percent,
  DollarSign,
  Calendar,
  Users,
  CheckCircle,
  XCircle,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';

interface DiscountCode {
  id: string;
  code: string;
  type: 'PERCENTAGE' | 'FIXED';
  value: number;
  maxUses?: number;
  usedCount: number;
  isActive: boolean;
  expiresAt?: string;
  description?: string;
  createdAt: string;
}

export default function DiscountCodesAdminPage() {
  const locale = useLocale();
  const isArabic = locale === 'ar';
  const [discountCodes, setDiscountCodes] = useState<DiscountCode[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedCode, setSelectedCode] = useState<DiscountCode | null>(null);
  const [formData, setFormData] = useState({
    code: '',
    type: 'PERCENTAGE' as 'PERCENTAGE' | 'FIXED',
    value: 0,
    maxUses: '',
    expiresAt: '',
    description: '',
  });

  useEffect(() => {
    fetchDiscountCodes();
  }, []);

  const fetchDiscountCodes = async () => {
    try {
      const response = await fetch('/api/discount-codes');
      if (response.ok) {
        const data = await response.json();
        setDiscountCodes(data.discountCodes);
      }
    } catch (error) {
      console.error('Failed to fetch discount codes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/discount-codes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          maxUses: formData.maxUses ? parseInt(formData.maxUses) : undefined,
          expiresAt: formData.expiresAt || undefined,
        }),
      });

      if (response.ok) {
        await fetchDiscountCodes();
        setIsCreateDialogOpen(false);
        resetForm();
      }
    } catch (error) {
      console.error('Failed to create discount code:', error);
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCode) return;

    try {
      const response = await fetch(`/api/discount-codes/${selectedCode.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          maxUses: formData.maxUses ? parseInt(formData.maxUses) : undefined,
          expiresAt: formData.expiresAt || undefined,
        }),
      });

      if (response.ok) {
        await fetchDiscountCodes();
        setIsEditDialogOpen(false);
        resetForm();
      }
    } catch (error) {
      console.error('Failed to update discount code:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm(isArabic ? 'هل أنت متأكد من حذف كود الخصم؟' : 'Are you sure you want to delete this discount code?')) {
      return;
    }

    try {
      const response = await fetch(`/api/discount-codes/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        await fetchDiscountCodes();
      }
    } catch (error) {
      console.error('Failed to delete discount code:', error);
    }
  };

  const handleToggleActive = async (id: string, isActive: boolean) => {
    try {
      const response = await fetch(`/api/discount-codes/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive }),
      });

      if (response.ok) {
        await fetchDiscountCodes();
      }
    } catch (error) {
      console.error('Failed to toggle discount code:', error);
    }
  };

  const resetForm = () => {
    setFormData({
      code: '',
      type: 'PERCENTAGE',
      value: 0,
      maxUses: '',
      expiresAt: '',
      description: '',
    });
    setSelectedCode(null);
  };

  const openEditDialog = (code: DiscountCode) => {
    setSelectedCode(code);
    setFormData({
      code: code.code,
      type: code.type,
      value: code.value,
      maxUses: code.maxUses?.toString() || '',
      expiresAt: code.expiresAt ? new Date(code.expiresAt).toISOString().split('T')[0] : '',
      description: code.description || '',
    });
    setIsEditDialogOpen(true);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">{isArabic ? 'جارٍ التحميل...' : 'Loading...'}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {isArabic ? 'إدارة أكواد الخصم' : 'Discount Codes Management'}
          </h1>
          <p className="text-muted-foreground">
            {isArabic ? 'إنشاء وإدارة أكواد الخصم للعروض الترويجية' : 'Create and manage discount codes for promotions'}
          </p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              {isArabic ? 'إضافة كود خصم' : 'Add Discount Code'}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{isArabic ? 'إضافة كود خصم جديد' : 'Add New Discount Code'}</DialogTitle>
              <DialogDescription>
                {isArabic ? 'أدخل تفاصيل كود الخصم الجديد' : 'Enter the details for the new discount code'}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="code">{isArabic ? 'الكود' : 'Code'}</Label>
                  <Input
                    id="code"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                    placeholder="SUMMER2024"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">{isArabic ? 'نوع الخصم' : 'Discount Type'}</Label>
                  <Select value={formData.type} onValueChange={(value: 'PERCENTAGE' | 'FIXED') => setFormData({ ...formData, type: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="PERCENTAGE">{isArabic ? 'نسبة مئوية' : 'Percentage'}</SelectItem>
                      <SelectItem value="FIXED">{isArabic ? 'مبلغ ثابت' : 'Fixed Amount'}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="value">{isArabic ? 'قيمة الخصم' : 'Discount Value'}</Label>
                  <Input
                    id="value"
                    type="number"
                    value={formData.value}
                    onChange={(e) => setFormData({ ...formData, value: parseFloat(e.target.value) || 0 })}
                    min="0"
                    step="0.01"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maxUses">{isArabic ? 'الحد الأقصى للاستخدام' : 'Max Uses'}</Label>
                  <Input
                    id="maxUses"
                    type="number"
                    value={formData.maxUses}
                    onChange={(e) => setFormData({ ...formData, maxUses: e.target.value })}
                    placeholder={isArabic ? 'غير محدود' : 'Unlimited'}
                    min="1"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="expiresAt">{isArabic ? 'تاريخ الانتهاء' : 'Expiration Date'}</Label>
                <Input
                  id="expiresAt"
                  type="date"
                  value={formData.expiresAt}
                  onChange={(e) => setFormData({ ...formData, expiresAt: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">{isArabic ? 'الوصف' : 'Description'}</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder={isArabic ? 'وصف كود الخصم...' : 'Discount code description...'}
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  {isArabic ? 'إلغاء' : 'Cancel'}
                </Button>
                <Button type="submit">
                  {isArabic ? 'إضافة' : 'Add'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Discount Codes Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{isArabic ? 'الكود' : 'Code'}</TableHead>
                <TableHead>{isArabic ? 'النوع' : 'Type'}</TableHead>
                <TableHead>{isArabic ? 'القيمة' : 'Value'}</TableHead>
                <TableHead>{isArabic ? 'الاستخدام' : 'Usage'}</TableHead>
                <TableHead>{isArabic ? 'الحالة' : 'Status'}</TableHead>
                <TableHead>{isArabic ? 'الانتهاء' : 'Expires'}</TableHead>
                <TableHead>{isArabic ? 'الإجراءات' : 'Actions'}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {discountCodes.map((code) => (
                <TableRow key={code.id}>
                  <TableCell>
                    <div>
                      <p className="font-mono font-bold">{code.code}</p>
                      {code.description && (
                        <p className="text-sm text-muted-foreground">{code.description}</p>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="flex items-center gap-1">
                      {code.type === 'PERCENTAGE' ? (
                        <Percent className="h-3 w-3" />
                      ) : (
                        <DollarSign className="h-3 w-3" />
                      )}
                      {code.type === 'PERCENTAGE' ? (isArabic ? 'نسبة' : 'Percent') : (isArabic ? 'مبلغ' : 'Fixed')}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <p className="font-medium">
                      {code.value}{code.type === 'PERCENTAGE' ? '%' : ` ${isArabic ? 'ر.س' : 'SAR'}`}
                    </p>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span>{code.usedCount}{code.maxUses ? `/${code.maxUses}` : ''}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={code.isActive}
                        onCheckedChange={(checked) => handleToggleActive(code.id, checked)}
                      />
                      <span className={`text-sm ${code.isActive ? 'text-green-600' : 'text-red-600'}`}>
                        {code.isActive ? (isArabic ? 'نشط' : 'Active') : (isArabic ? 'غير نشط' : 'Inactive')}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {code.expiresAt ? (
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">
                          {format(new Date(code.expiresAt), 'dd/MM/yyyy', {
                            locale: isArabic ? ar : undefined,
                          })}
                        </span>
                      </div>
                    ) : (
                      <span className="text-muted-foreground text-sm">
                        {isArabic ? 'لا ينتهي' : 'No expiry'}
                      </span>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => openEditDialog(code)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(code.id)}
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

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{isArabic ? 'تعديل كود الخصم' : 'Edit Discount Code'}</DialogTitle>
            <DialogDescription>
              {isArabic ? 'تعديل تفاصيل كود الخصم' : 'Edit discount code details'}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleUpdate} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-type">{isArabic ? 'نوع الخصم' : 'Discount Type'}</Label>
                <Select value={formData.type} onValueChange={(value: 'PERCENTAGE' | 'FIXED') => setFormData({ ...formData, type: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PERCENTAGE">{isArabic ? 'نسبة مئوية' : 'Percentage'}</SelectItem>
                    <SelectItem value="FIXED">{isArabic ? 'مبلغ ثابت' : 'Fixed Amount'}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-value">{isArabic ? 'قيمة الخصم' : 'Discount Value'}</Label>
                <Input
                  id="edit-value"
                  type="number"
                  value={formData.value}
                  onChange={(e) => setFormData({ ...formData, value: parseFloat(e.target.value) || 0 })}
                  min="0"
                  step="0.01"
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-maxUses">{isArabic ? 'الحد الأقصى للاستخدام' : 'Max Uses'}</Label>
                <Input
                  id="edit-maxUses"
                  type="number"
                  value={formData.maxUses}
                  onChange={(e) => setFormData({ ...formData, maxUses: e.target.value })}
                  placeholder={isArabic ? 'غير محدود' : 'Unlimited'}
                  min="1"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-expiresAt">{isArabic ? 'تاريخ الانتهاء' : 'Expiration Date'}</Label>
                <Input
                  id="edit-expiresAt"
                  type="date"
                  value={formData.expiresAt}
                  onChange={(e) => setFormData({ ...formData, expiresAt: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-description">{isArabic ? 'الوصف' : 'Description'}</Label>
              <Textarea
                id="edit-description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder={isArabic ? 'وصف كود الخصم...' : 'Discount code description...'}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                {isArabic ? 'إلغاء' : 'Cancel'}
              </Button>
              <Button type="submit">
                {isArabic ? 'تحديث' : 'Update'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
