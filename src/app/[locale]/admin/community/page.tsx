'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Users, Plus, ArrowLeft, Trash2, Handshake, Pencil } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileUpload } from '@/components/ui/file-upload';
import { companiesApi, partnersApi } from '@/lib/supabase';
import Link from 'next/link';

export default function AdminCommunityPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [companyLogo, setCompanyLogo] = useState<File[]>([]);
  const [partnerLogo, setPartnerLogo] = useState<File[]>([]);
  const [companies, setCompanies] = useState<any[]>([]);
  const [partners, setPartners] = useState<any[]>([]);
  const [editingCompany, setEditingCompany] = useState<any | null>(null);
  const [editingPartner, setEditingPartner] = useState<any | null>(null);

  useEffect(() => {
    const userStr = sessionStorage.getItem('user');
    if (!userStr) {
      router.push(`/${locale}/auth/signin`);
    } else {
      setUser(JSON.parse(userStr));
    }
    
    loadData();
  }, [locale, router]);

  const loadData = async () => {
    try {
      const [companiesData, partnersData] = await Promise.all([
        companiesApi.getAll(),
        partnersApi.getAll(),
      ]);
      setCompanies(companiesData || []);
      setPartners(partnersData || []);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const handleCompanySubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    const formData = new FormData(e.currentTarget);
    
    const newCompany = {
      name: formData.get('name') as string,
      oneLiner_ar: formData.get('oneLiner_ar') as string,
      oneLiner_en: formData.get('oneLiner_en') as string,
      website: formData.get('website') as string || undefined,
      logoUrl: undefined, // TODO: Handle logo upload
    };

    try {
      await companiesApi.create(newCompany);
      
      setMessage({
        type: 'success',
        text: locale === 'ar' ? 'تم إضافة الشركة بنجاح! ✅' : 'Company added successfully! ✅'
      });
      
      (e.target as HTMLFormElement).reset();
      setCompanyLogo([]);
      await loadData();
    } catch (error: any) {
      console.error('Error creating company:', error);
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

  const handlePartnerSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    const formData = new FormData(e.currentTarget);
    
    const newPartner = {
      name: formData.get('name') as string,
      description_ar: formData.get('description_ar') as string || undefined,
      description_en: formData.get('description_en') as string || undefined,
      website: formData.get('website') as string || undefined,
      logoUrl: undefined, // TODO: Handle logo upload
    };

    try {
      await partnersApi.create(newPartner);
      
      setMessage({
        type: 'success',
        text: locale === 'ar' ? 'تم إضافة الشريك بنجاح! ✅' : 'Partner added successfully! ✅'
      });
      
      (e.target as HTMLFormElement).reset();
      setPartnerLogo([]);
      await loadData();
    } catch (error: any) {
      console.error('Error creating partner:', error);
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

  const handleEditCompany = (company: any) => {
    setEditingCompany(company);
    setCompanyLogo([]);
    setMessage(null);
  };

  const handleUpdateCompany = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingCompany) return;
    
    setIsSubmitting(true);
    setMessage(null);

    const formData = new FormData(e.currentTarget);
    
    const updates = {
      name: formData.get('name') as string,
      oneLiner_ar: formData.get('oneLiner_ar') as string,
      oneLiner_en: formData.get('oneLiner_en') as string,
      website: formData.get('website') as string || undefined,
      // TODO: Handle logo update
    };

    try {
      await companiesApi.update(editingCompany.id, updates);
      
      setMessage({
        type: 'success',
        text: locale === 'ar' ? 'تم تحديث الشركة بنجاح! ✅' : 'Company updated successfully! ✅'
      });
      
      setEditingCompany(null);
      setCompanyLogo([]);
      await loadData();
    } catch (error: any) {
      console.error('Error updating company:', error);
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

  const handleDeleteCompany = async (id: string) => {
    if (!confirm(locale === 'ar' ? 'هل تريد حذف هذه الشركة؟' : 'Delete this company?')) {
      return;
    }

    try {
      await companiesApi.delete(id);
      setMessage({
        type: 'success',
        text: locale === 'ar' ? 'تم حذف الشركة بنجاح!' : 'Company deleted successfully!'
      });
      await loadData();
    } catch (error: any) {
      console.error('Error deleting company:', error);
      setMessage({
        type: 'error',
        text: locale === 'ar' ? 'فشل حذف الشركة' : 'Failed to delete company'
      });
    }
  };

  const handleEditPartner = (partner: any) => {
    setEditingPartner(partner);
    setPartnerLogo([]);
    setMessage(null);
  };

  const handleUpdatePartner = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingPartner) return;
    
    setIsSubmitting(true);
    setMessage(null);

    const formData = new FormData(e.currentTarget);
    
    const updates = {
      name: formData.get('name') as string,
      description_ar: formData.get('description_ar') as string || undefined,
      description_en: formData.get('description_en') as string || undefined,
      website: formData.get('website') as string || undefined,
      // TODO: Handle logo update
    };

    try {
      await partnersApi.update(editingPartner.id, updates);
      
      setMessage({
        type: 'success',
        text: locale === 'ar' ? 'تم تحديث الشريك بنجاح! ✅' : 'Partner updated successfully! ✅'
      });
      
      setEditingPartner(null);
      setPartnerLogo([]);
      await loadData();
    } catch (error: any) {
      console.error('Error updating partner:', error);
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

  const handleDeletePartner = async (id: string) => {
    if (!confirm(locale === 'ar' ? 'هل تريد حذف هذا الشريك؟' : 'Delete this partner?')) {
      return;
    }

    try {
      await partnersApi.delete(id);
      setMessage({
        type: 'success',
        text: locale === 'ar' ? 'تم حذف الشريك بنجاح!' : 'Partner deleted successfully!'
      });
      await loadData();
    } catch (error: any) {
      console.error('Error deleting partner:', error);
      setMessage({
        type: 'error',
        text: locale === 'ar' ? 'فشل حذف الشريك' : 'Failed to delete partner'
      });
    }
  };

  if (!user) {
    return <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
      <p className="text-muted-foreground">{locale === 'ar' ? 'جاري التحميل...' : 'Loading...'}</p>
    </div>;
  }

  return (
    <div className="flex flex-col gap-8 py-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">
            {locale === 'ar' ? 'إدارة المجتمع' : 'Manage Community'}
          </h1>
          <p className="text-muted-foreground">
            {locale === 'ar' ? 'إدارة الشركات الأعضاء والشركاء' : 'Manage member companies and partners'}
          </p>
        </div>
        <Button asChild variant="outline">
          <Link href={`/${locale}/admin`}>
            <ArrowLeft className="h-4 w-4 me-2" />
            {locale === 'ar' ? 'العودة' : 'Back'}
          </Link>
        </Button>
      </div>

      <Tabs defaultValue="companies" className="w-full">
        <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
          <TabsTrigger value="companies">{locale === 'ar' ? 'الشركات' : 'Companies'}</TabsTrigger>
          <TabsTrigger value="partners">{locale === 'ar' ? 'الشركاء' : 'Partners'}</TabsTrigger>
        </TabsList>

        <TabsContent value="companies" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 justify-between">
                <span className="flex items-center gap-2">
                  {editingCompany ? <Pencil className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                  {editingCompany
                    ? (locale === 'ar' ? 'تعديل الشركة' : 'Edit Company')
                    : (locale === 'ar' ? 'إضافة شركة عضو' : 'Add Member Company')
                  }
                </span>
                {editingCompany && (
                  <Button 
                    type="button" 
                    variant="ghost" 
                    size="sm"
                    onClick={() => {
                      setEditingCompany(null);
                      setCompanyLogo([]);
                      setMessage(null);
                    }}
                  >
                    {locale === 'ar' ? 'إلغاء' : 'Cancel'}
                  </Button>
                )}
              </CardTitle>
              <CardDescription>
                {editingCompany 
                  ? (locale === 'ar' ? 'قم بتعديل بيانات الشركة' : 'Edit company details')
                  : (locale === 'ar' ? 'إضافة شركة جديدة إلى مجتمع StartUpHubRuh' : 'Add a new company to the StartUpHubRuh community')
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={editingCompany ? handleUpdateCompany : handleCompanySubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="company_name">{locale === 'ar' ? 'اسم الشركة' : 'Company Name'} *</Label>
                  <Input 
                    id="company_name" 
                    name="name" 
                    defaultValue={editingCompany?.name || ''}
                    placeholder="Tech Startup Co." 
                    required 
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="oneLiner_ar">{locale === 'ar' ? 'نبذة مختصرة (عربي)' : 'Tagline (Arabic)'} *</Label>
                    <Input 
                      id="oneLiner_ar" 
                      name="oneLiner_ar" 
                      defaultValue={editingCompany?.oneLiner_ar || ''}
                      placeholder="حلول تقنية مبتكرة" 
                      required 
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="oneLiner_en">{locale === 'ar' ? 'نبذة مختصرة (إنجليزي)' : 'Tagline (English)'} *</Label>
                    <Input 
                      id="oneLiner_en" 
                      name="oneLiner_en" 
                      defaultValue={editingCompany?.oneLiner_en || ''}
                      placeholder="Innovative tech solutions" 
                      required 
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company_website">{locale === 'ar' ? 'الموقع الإلكتروني' : 'Website'}</Label>
                  <Input 
                    id="company_website" 
                    name="website" 
                    type="url" 
                    defaultValue={editingCompany?.website || ''}
                    placeholder="https://example.com" 
                  />
                </div>

                <div className="space-y-2">
                  <Label>{locale === 'ar' ? 'شعار الشركة' : 'Company Logo'}</Label>
                  <FileUpload
                    label={locale === 'ar' ? 'اختر شعار الشركة' : 'Choose Company Logo'}
                    accept="image/*"
                    multiple={false}
                    maxFiles={1}
                    onChange={(files) => setCompanyLogo(files)}
                    preview={true}
                  />
                  <p className="text-xs text-muted-foreground">
                    {locale === 'ar' ? 'يفضل صورة مربعة بخلفية شفافة (PNG)' : 'Square image with transparent background (PNG) recommended'}
                  </p>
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
                    editingCompany 
                      ? (locale === 'ar' ? 'جاري التحديث...' : 'Updating...')
                      : (locale === 'ar' ? 'جاري الإضافة...' : 'Adding...')
                  ) : (
                    editingCompany
                      ? (locale === 'ar' ? 'تحديث الشركة' : 'Update Company')
                      : (locale === 'ar' ? 'إضافة شركة' : 'Add Company')
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Existing Companies List */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>
                {locale === 'ar' ? 'الشركات الحالية' : 'Current Companies'}
              </CardTitle>
              <CardDescription>
                {locale === 'ar' ? 'قائمة الشركات الأعضاء' : 'List of member companies'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {companies.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <p>{locale === 'ar' ? 'لا توجد شركات مضافة بعد' : 'No companies added yet'}</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {companies.map((company) => {
                    const oneLiner = locale === 'ar' ? company.oneLiner_ar : company.oneLiner_en;
                    
                    return (
                      <div key={company.id} className="p-4 border rounded-lg hover:border-primary transition-colors">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-bold text-lg">{company.name}</h3>
                          <div className="flex gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-primary hover:text-primary hover:bg-primary/10"
                              onClick={() => handleEditCompany(company)}
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                              onClick={() => handleDeleteCompany(company.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground">{oneLiner}</p>
                        {company.website && (
                          <a 
                            href={company.website} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-xs text-primary hover:underline mt-2 inline-block"
                          >
                            {company.website}
                          </a>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="partners" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 justify-between">
                <span className="flex items-center gap-2">
                  {editingPartner ? <Pencil className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                  {editingPartner
                    ? (locale === 'ar' ? 'تعديل الشريك' : 'Edit Partner')
                    : (locale === 'ar' ? 'إضافة شريك استراتيجي' : 'Add Strategic Partner')
                  }
                </span>
                {editingPartner && (
                  <Button 
                    type="button" 
                    variant="ghost" 
                    size="sm"
                    onClick={() => {
                      setEditingPartner(null);
                      setPartnerLogo([]);
                      setMessage(null);
                    }}
                  >
                    {locale === 'ar' ? 'إلغاء' : 'Cancel'}
                  </Button>
                )}
              </CardTitle>
              <CardDescription>
                {editingPartner 
                  ? (locale === 'ar' ? 'قم بتعديل بيانات الشريك' : 'Edit partner details')
                  : (locale === 'ar' ? 'إضافة شريك استراتيجي جديد' : 'Add a new strategic partner')
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={editingPartner ? handleUpdatePartner : handlePartnerSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="partner_name">{locale === 'ar' ? 'اسم الشريك' : 'Partner Name'} *</Label>
                  <Input 
                    id="partner_name" 
                    name="name" 
                    defaultValue={editingPartner?.name || ''}
                    placeholder="Innovation Hub" 
                    required 
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="description_ar">{locale === 'ar' ? 'الوصف (عربي)' : 'Description (Arabic)'}</Label>
                    <Textarea 
                      id="description_ar" 
                      name="description_ar" 
                      defaultValue={editingPartner?.description_ar || ''}
                      placeholder="وصف الشريك بالعربي..." 
                      rows={3} 
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description_en">{locale === 'ar' ? 'الوصف (إنجليزي)' : 'Description (English)'}</Label>
                    <Textarea 
                      id="description_en" 
                      name="description_en" 
                      defaultValue={editingPartner?.description_en || ''}
                      placeholder="Partner description in English..." 
                      rows={3} 
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="partner_website">{locale === 'ar' ? 'الموقع الإلكتروني' : 'Website'}</Label>
                  <Input 
                    id="partner_website" 
                    name="website" 
                    type="url" 
                    defaultValue={editingPartner?.website || ''}
                    placeholder="https://partner.com" 
                  />
                </div>

                <div className="space-y-2">
                  <Label>{locale === 'ar' ? 'شعار الشريك' : 'Partner Logo'}</Label>
                  <FileUpload
                    label={locale === 'ar' ? 'اختر شعار الشريك' : 'Choose Partner Logo'}
                    accept="image/*"
                    multiple={false}
                    maxFiles={1}
                    onChange={(files) => setPartnerLogo(files)}
                    preview={true}
                  />
                  <p className="text-xs text-muted-foreground">
                    {locale === 'ar' ? 'يفضل صورة عرضية بخلفية شفافة (PNG)' : 'Wide image with transparent background (PNG) recommended'}
                  </p>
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
                    editingPartner 
                      ? (locale === 'ar' ? 'جاري التحديث...' : 'Updating...')
                      : (locale === 'ar' ? 'جاري الإضافة...' : 'Adding...')
                  ) : (
                    editingPartner
                      ? (locale === 'ar' ? 'تحديث الشريك' : 'Update Partner')
                      : (locale === 'ar' ? 'إضافة شريك' : 'Add Partner')
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Existing Partners List */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Handshake className="h-5 w-5" />
                {locale === 'ar' ? 'الشركاء الحاليون' : 'Current Partners'}
              </CardTitle>
              <CardDescription>
                {locale === 'ar' ? 'قائمة الشركاء الاستراتيجيين' : 'List of strategic partners'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {partners.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Handshake className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>{locale === 'ar' ? 'لا يوجد شركاء مضافون بعد' : 'No partners added yet'}</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {partners.map((partner) => {
                    const description = locale === 'ar' ? partner.description_ar : partner.description_en;
                    
                    return (
                      <div key={partner.id} className="p-4 border rounded-lg hover:border-primary transition-colors">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-bold text-lg">{partner.name}</h3>
                          <div className="flex gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-primary hover:text-primary hover:bg-primary/10"
                              onClick={() => handleEditPartner(partner)}
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                              onClick={() => handleDeletePartner(partner.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        {description && <p className="text-sm text-muted-foreground mb-2">{description}</p>}
                        {partner.website && (
                          <a 
                            href={partner.website} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-xs text-primary hover:underline inline-block"
                          >
                            {partner.website}
                          </a>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

