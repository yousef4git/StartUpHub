'use client';

import { useState, useEffect } from 'react';
import { useLocale } from 'next-intl';
import {
  Plus,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  Image,
  Link,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';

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
  createdAt: string;
}

const typeConfig = {
  PARTNER: { label: { ar: 'شريك', en: 'Partner' }, color: 'bg-blue-500' },
  ACCELERATOR: { label: { ar: 'مسرع أعمال', en: 'Accelerator' }, color: 'bg-green-500' },
  SUCCESS_STORY: { label: { ar: 'قصة نجاح', en: 'Success Story' }, color: 'bg-purple-500' },
  ANNOUNCEMENT: { label: { ar: 'إعلان', en: 'Announcement' }, color: 'bg-orange-500' },
};

export default function MarketingSlidesAdminPage() {
  const locale = useLocale();
  const isArabic = locale === 'ar';
  const [marketingSlides, setMarketingSlides] = useState<MarketingSlide[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedSlide, setSelectedSlide] = useState<MarketingSlide | null>(null);
  const [formData, setFormData] = useState({
    type: 'PARTNER' as 'PARTNER' | 'ACCELERATOR' | 'SUCCESS_STORY' | 'ANNOUNCEMENT',
    title_ar: '',
    title_en: '',
    description_ar: '',
    description_en: '',
    imageUrl: '',
    linkUrl: '',
    sortOrder: 0,
    isActive: true,
  });

  useEffect(() => {
    fetchMarketingSlides();
  }, []);

  const fetchMarketingSlides = async () => {
    try {
      const response = await fetch('/api/marketing-slides');
      if (response.ok) {
        const data = await response.json();
        setMarketingSlides(data.marketingSlides);
      }
    } catch (error) {
      console.error('Failed to fetch marketing slides:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/marketing-slides', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        await fetchMarketingSlides();
        setIsCreateDialogOpen(false);
        resetForm();
      }
    } catch (error) {
      console.error('Failed to create marketing slide:', error);
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlide) return;

    try {
      const response = await fetch(`/api/marketing-slides/${selectedSlide.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        await fetchMarketingSlides();
        setIsEditDialogOpen(false);
        resetForm();
      }
    } catch (error) {
      console.error('Failed to update marketing slide:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm(isArabic ? 'هل أنت متأكد من حذف هذا العنصر؟' : 'Are you sure you want to delete this item?')) {
      return;
    }

    try {
      const response = await fetch(`/api/marketing-slides/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        await fetchMarketingSlides();
      }
    } catch (error) {
      console.error('Failed to delete marketing slide:', error);
    }
  };

  const handleToggleActive = async (id: string, isActive: boolean) => {
    try {
      const response = await fetch(`/api/marketing-slides/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive }),
      });

      if (response.ok) {
        await fetchMarketingSlides();
      }
    } catch (error) {
      console.error('Failed to toggle marketing slide:', error);
    }
  };

  const resetForm = () => {
    setFormData({
      type: 'PARTNER',
      title_ar: '',
      title_en: '',
      description_ar: '',
      description_en: '',
      imageUrl: '',
      linkUrl: '',
      sortOrder: 0,
      isActive: true,
    });
    setSelectedSlide(null);
  };

  const openEditDialog = (slide: MarketingSlide) => {
    setSelectedSlide(slide);
    setFormData({
      type: slide.type,
      title_ar: slide.title_ar,
      title_en: slide.title_en,
      description_ar: slide.description_ar || '',
      description_en: slide.description_en || '',
      imageUrl: slide.imageUrl || '',
      linkUrl: slide.linkUrl || '',
      sortOrder: slide.sortOrder,
      isActive: slide.isActive,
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
            {isArabic ? 'إدارة المساحة التسويقية' : 'Marketing Slides Management'}
          </h1>
          <p className="text-muted-foreground">
            {isArabic ? 'إدارة الشرائح التسويقية المعروضة في الموقع' : 'Manage marketing slides displayed on the website'}
          </p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              {isArabic ? 'إضافة شريحة' : 'Add Slide'}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{isArabic ? 'إضافة شريحة تسويقية جديدة' : 'Add New Marketing Slide'}</DialogTitle>
              <DialogDescription>
                {isArabic ? 'أدخل تفاصيل الشريحة التسويقية الجديدة' : 'Enter the details for the new marketing slide'}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="type">{isArabic ? 'نوع الشريحة' : 'Slide Type'}</Label>
                <Select value={formData.type} onValueChange={(value: any) => setFormData({ ...formData, type: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PARTNER">{isArabic ? 'شريك' : 'Partner'}</SelectItem>
                    <SelectItem value="ACCELERATOR">{isArabic ? 'مسرع أعمال' : 'Accelerator'}</SelectItem>
                    <SelectItem value="SUCCESS_STORY">{isArabic ? 'قصة نجاح' : 'Success Story'}</SelectItem>
                    <SelectItem value="ANNOUNCEMENT">{isArabic ? 'إعلان' : 'Announcement'}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title_ar">{isArabic ? 'العنوان (عربي)' : 'Title (Arabic)'} *</Label>
                  <Input
                    id="title_ar"
                    value={formData.title_ar}
                    onChange={(e) => setFormData({ ...formData, title_ar: e.target.value })}
                    placeholder="عنوان الشريحة بالعربية"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="title_en">{isArabic ? 'العنوان (إنجليزي)' : 'Title (English)'} *</Label>
                  <Input
                    id="title_en"
                    value={formData.title_en}
                    onChange={(e) => setFormData({ ...formData, title_en: e.target.value })}
                    placeholder="Slide title in English"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="description_ar">{isArabic ? 'الوصف (عربي)' : 'Description (Arabic)'}</Label>
                  <Textarea
                    id="description_ar"
                    value={formData.description_ar}
                    onChange={(e) => setFormData({ ...formData, description_ar: e.target.value })}
                    placeholder="وصف الشريحة بالعربية"
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description_en">{isArabic ? 'الوصف (إنجليزي)' : 'Description (English)'}</Label>
                  <Textarea
                    id="description_en"
                    value={formData.description_en}
                    onChange={(e) => setFormData({ ...formData, description_en: e.target.value })}
                    placeholder="Slide description in English"
                    rows={3}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="imageUrl">{isArabic ? 'رابط الصورة' : 'Image URL'}</Label>
                  <Input
                    id="imageUrl"
                    value={formData.imageUrl}
                    onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="linkUrl">{isArabic ? 'رابط الوجهة' : 'Link URL'}</Label>
                  <Input
                    id="linkUrl"
                    value={formData.linkUrl}
                    onChange={(e) => setFormData({ ...formData, linkUrl: e.target.value })}
                    placeholder="https://example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="sortOrder">{isArabic ? 'ترتيب العرض' : 'Display Order'}</Label>
                  <Input
                    id="sortOrder"
                    type="number"
                    value={formData.sortOrder}
                    onChange={(e) => setFormData({ ...formData, sortOrder: parseInt(e.target.value) || 0 })}
                    min="0"
                  />
                </div>
                <div className="flex items-center space-x-2 pt-8">
                  <Switch
                    id="isActive"
                    checked={formData.isActive}
                    onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
                  />
                  <Label htmlFor="isActive">{isArabic ? 'نشط' : 'Active'}</Label>
                </div>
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

      {/* Marketing Slides Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {marketingSlides.map((slide) => {
          const typeInfo = typeConfig[slide.type];

          return (
            <Card key={slide.id} className={`relative overflow-hidden ${!slide.isActive ? 'opacity-60' : ''}`}>
              {slide.imageUrl && (
                <div className="h-32 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                  <Image className="h-24 w-24 object-contain" src={slide.imageUrl} alt={slide.title_ar} />
                </div>
              )}
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <Badge className={`${typeInfo.color} text-white`}>
                    {typeInfo.label[locale as 'ar' | 'en']}
                  </Badge>
                  <div className="flex items-center gap-1">
                    <Switch
                      checked={slide.isActive}
                      onCheckedChange={(checked) => handleToggleActive(slide.id, checked)}
                      size="sm"
                    />
                  </div>
                </div>
                <CardTitle className="text-lg">
                  {isArabic ? slide.title_ar : slide.title_en}
                </CardTitle>
                {(slide.description_ar || slide.description_en) && (
                  <CardDescription className="line-clamp-2">
                    {isArabic ? slide.description_ar : slide.description_en}
                  </CardDescription>
                )}
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    {slide.linkUrl && <Link className="h-4 w-4" />}
                    <span>#{slide.sortOrder}</span>
                  </div>
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => openEditDialog(slide)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(slide.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {marketingSlides.length === 0 && (
        <Card>
          <CardContent className="pt-12 pb-12 text-center">
            <div className="mx-auto mb-6 h-24 w-24 rounded-full bg-muted flex items-center justify-center">
              <Image className="h-12 w-12 text-muted-foreground" alt="" />
            </div>
            <h3 className="text-lg font-semibold mb-2">
              {isArabic ? 'لا توجد شرائح تسويقية' : 'No Marketing Slides'}
            </h3>
            <p className="text-muted-foreground mb-4">
              {isArabic ? 'ابدأ بإضافة شرائح تسويقية لتعرضها على الموقع' : 'Start by adding marketing slides to display on your website'}
            </p>
            <Button onClick={() => setIsCreateDialogOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              {isArabic ? 'إضافة الشريحة الأولى' : 'Add First Slide'}
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{isArabic ? 'تعديل الشريحة التسويقية' : 'Edit Marketing Slide'}</DialogTitle>
            <DialogDescription>
              {isArabic ? 'تعديل تفاصيل الشريحة التسويقية' : 'Edit marketing slide details'}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleUpdate} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="edit-type">{isArabic ? 'نوع الشريحة' : 'Slide Type'}</Label>
              <Select value={formData.type} onValueChange={(value: any) => setFormData({ ...formData, type: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="PARTNER">{isArabic ? 'شريك' : 'Partner'}</SelectItem>
                  <SelectItem value="ACCELERATOR">{isArabic ? 'مسرع أعمال' : 'Accelerator'}</SelectItem>
                  <SelectItem value="SUCCESS_STORY">{isArabic ? 'قصة نجاح' : 'Success Story'}</SelectItem>
                  <SelectItem value="ANNOUNCEMENT">{isArabic ? 'إعلان' : 'Announcement'}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-title_ar">{isArabic ? 'العنوان (عربي)' : 'Title (Arabic)'} *</Label>
                <Input
                  id="edit-title_ar"
                  value={formData.title_ar}
                  onChange={(e) => setFormData({ ...formData, title_ar: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-title_en">{isArabic ? 'العنوان (إنجليزي)' : 'Title (English)'} *</Label>
                <Input
                  id="edit-title_en"
                  value={formData.title_en}
                  onChange={(e) => setFormData({ ...formData, title_en: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-description_ar">{isArabic ? 'الوصف (عربي)' : 'Description (Arabic)'}</Label>
                <Textarea
                  id="edit-description_ar"
                  value={formData.description_ar}
                  onChange={(e) => setFormData({ ...formData, description_ar: e.target.value })}
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-description_en">{isArabic ? 'الوصف (إنجليزي)' : 'Description (English)'}</Label>
                <Textarea
                  id="edit-description_en"
                  value={formData.description_en}
                  onChange={(e) => setFormData({ ...formData, description_en: e.target.value })}
                  rows={3}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-imageUrl">{isArabic ? 'رابط الصورة' : 'Image URL'}</Label>
                <Input
                  id="edit-imageUrl"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-linkUrl">{isArabic ? 'رابط الوجهة' : 'Link URL'}</Label>
                <Input
                  id="edit-linkUrl"
                  value={formData.linkUrl}
                  onChange={(e) => setFormData({ ...formData, linkUrl: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-sortOrder">{isArabic ? 'ترتيب العرض' : 'Display Order'}</Label>
                <Input
                  id="edit-sortOrder"
                  type="number"
                  value={formData.sortOrder}
                  onChange={(e) => setFormData({ ...formData, sortOrder: parseInt(e.target.value) || 0 })}
                  min="0"
                />
              </div>
              <div className="flex items-center space-x-2 pt-8">
                <Switch
                  id="edit-isActive"
                  checked={formData.isActive}
                  onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
                />
                <Label htmlFor="edit-isActive">{isArabic ? 'نشط' : 'Active'}</Label>
              </div>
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
