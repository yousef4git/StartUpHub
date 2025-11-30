'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Users, Plus, ArrowLeft, Trash2, Handshake, Pencil, Megaphone, Eye, EyeOff, Image, ExternalLink, Info } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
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

  // Marketing slides state
  const [marketingSlides, setMarketingSlides] = useState<any[]>([]);
  const [editingSlide, setEditingSlide] = useState<any | null>(null);
  const [slideImage, setSlideImage] = useState<File[]>([]);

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

      // Load marketing slides
      const slidesResponse = await fetch('/api/marketing-slides');
      const slidesData = slidesResponse.ok ? await slidesResponse.json() : { marketingSlides: [] };
      setMarketingSlides(slidesData.marketingSlides || []);

      if (companiesData && companiesData.length > 0) {
        setCompanies(companiesData);
      } else {
        // Sample companies for testing - مجموعة متنوعة من الشركات الناشئة السعودية
        setCompanies([
          {
            id: 'sample-company-1',
            name: 'TechFlow Solutions',
            oneLiner_ar: 'حلول تقنية مالية مبتكرة للشركات الصغيرة والمتوسطة',
            oneLiner_en: 'Innovative FinTech solutions for SMEs',
            website: 'https://www.techflow.com',
            logoUrl: '/images/companies/techflow.png',
            industry: 'FinTech',
            stage: 'Growth',
            employeeCount: 25,
            location: 'الرياض',
            foundedYear: 2022,
            founders: [
              { name: 'أحمد السعدون', title: 'المؤسس والرئيس التنفيذي', linkedin: 'https://linkedin.com/in/ahmed-alsaud' },
              { name: 'سارة القحطاني', title: 'مدير التكنولوجيا', linkedin: 'https://linkedin.com/in/sara-alqahtani' }
            ],
            achievements: [
              'جائزة أفضل شركة ناشئة تقنية 2024',
              'استثمار بقيمة 5 مليون ريال',
              'شراكة مع بنك الرياض'
            ],
            lookingFor: ['مستثمرين', 'شركاء تقنيين', 'عملاء مؤسسيين'],
            images: ['/images/companies/techflow-1.jpg', '/images/companies/techflow-2.jpg'],
          },
          {
            id: 'sample-company-2',
            name: 'GreenTech Solutions',
            oneLiner_ar: 'حلول تقنية مستدامة وطاقة متجددة للمستقبل الأخضر',
            oneLiner_en: 'Sustainable technology solutions and renewable energy for a green future',
            website: 'https://www.greentech.com',
            logoUrl: '/images/companies/greentech.png',
            industry: 'CleanTech',
            stage: 'Scale-up',
            employeeCount: 40,
            location: 'جدة',
            foundedYear: 2021,
            founders: [
              { name: 'فاطمة الزهراني', title: 'المؤسس والرئيس التنفيذي', linkedin: 'https://linkedin.com/in/fatma-alzahrani' }
            ],
            achievements: [
              'شهادة الابتكار البيئي من وزارة البيئة',
              'جائزة الاستدامة السعودية 2023',
              'تصدير للأسواق الأوروبية'
            ],
            lookingFor: ['تمويل إضافي', 'شراكات دولية', 'خبراء تقنيين'],
            images: ['/images/companies/greentech-1.jpg'],
          },
          {
            id: 'sample-company-3',
            name: 'EduTech Platform',
            oneLiner_ar: 'منصة تعليمية تفاعلية تجمع بين التعليم والتكنولوجيا',
            oneLiner_en: 'Interactive educational platform combining education and technology',
            website: 'https://www.edutech.com',
            logoUrl: '/images/companies/edutech.png',
            industry: 'EdTech',
            stage: 'Growth',
            employeeCount: 15,
            location: 'الرياض',
            foundedYear: 2023,
            founders: [
              { name: 'د. محمد الرفاعي', title: 'المؤسس والمدير الأكاديمي', linkedin: 'https://linkedin.com/in/dr-mohammed-alrefai' },
              { name: 'لينا المالكي', title: 'مدير التطوير', linkedin: 'https://linkedin.com/in/lina-almalki' }
            ],
            achievements: [
              'أكثر من 10,000 طالب مسجل',
              'شراكة مع وزارة التعليم',
              'جائزة الابتكار التعليمي 2024'
            ],
            lookingFor: ['مستثمرين تعليميين', 'محتوى تعليمي', 'توسع جغرافي'],
            images: ['/images/companies/edutech-1.jpg', '/images/companies/edutech-2.jpg'],
          },
          {
            id: 'sample-company-4',
            name: 'AgriSmart Solutions',
            oneLiner_ar: 'حلول زراعية ذكية باستخدام الذكاء الاصطناعي لتحسين الإنتاجية',
            oneLiner_en: 'Smart agricultural solutions using AI to improve productivity',
            website: 'https://www.agrisolutions.com',
            logoUrl: '/images/companies/agrisolutions.png',
            industry: 'AgTech',
            stage: 'Early',
            employeeCount: 8,
            location: 'الدمام',
            foundedYear: 2024,
            founders: [
              { name: 'خالد العتيبي', title: 'المؤسس والمهندس الزراعي', linkedin: 'https://linkedin.com/in/khalid-alotaibi' }
            ],
            achievements: [
              'حل مشكلة نقص المياه في الزراعة',
              'تجربة ناجحة في 50 مزرعة',
              'دعم من صندوق التنمية الزراعية'
            ],
            lookingFor: ['تمويل بذور', 'خبراء ذكاء اصطناعي', 'مزارع تجريبية'],
            images: ['/images/companies/agrisolutions-1.jpg'],
          },
          {
            id: 'sample-company-5',
            name: 'HealthTech Care',
            oneLiner_ar: 'تطبيق صحي متطور لإدارة الرعاية الصحية والتواصل مع الأطباء',
            oneLiner_en: 'Advanced health app for managing healthcare and doctor communication',
            website: 'https://www.healthtech.com',
            logoUrl: '/images/companies/healthtech.png',
            industry: 'HealthTech',
            stage: 'Growth',
            employeeCount: 20,
            location: 'الرياض',
            foundedYear: 2022,
            founders: [
              { name: 'د. سارة الخالدي', title: 'المؤسس والطبيب', linkedin: 'https://linkedin.com/in/dr-sara-alkhaldi' }
            ],
            achievements: [
              'أكثر من 50,000 مستخدم نشط',
              'اعتماد من الهيئة السعودية للبيانات',
              'جوائز الابتكار الصحي 2023'
            ],
            lookingFor: ['شراكات طبية', 'توسع إقليمي', 'خبراء أمن بيانات'],
            images: ['/images/companies/healthtech-1.jpg', '/images/companies/healthtech-2.jpg'],
          },
          {
            id: 'sample-company-6',
            name: 'Smart Logistics',
            oneLiner_ar: 'منصة لوجستية ذكية توفر تتبعاً فورياً وتحسيناً لسلسلة التوريد',
            oneLiner_en: 'Smart logistics platform providing real-time tracking and supply chain optimization',
            website: 'https://www.smartlogistics.com',
            logoUrl: '/images/companies/smartlogistics.png',
            industry: 'Logistics',
            stage: 'Scale-up',
            employeeCount: 35,
            location: 'جدة',
            foundedYear: 2021,
            founders: [
              { name: 'عمر السالم', title: 'المؤسس والمدير التنفيذي', linkedin: 'https://linkedin.com/in/omar-alsalam' },
              { name: 'نورا الشمري', title: 'مدير العمليات', linkedin: 'https://linkedin.com/in/nora-alshamri' }
            ],
            achievements: [
              'تغطية 80% من السوق المحلي',
              'توفير 30% في تكاليف الشحن',
              'شراكة مع أرامكو'
            ],
            lookingFor: ['استثمار سلسلة B', 'تكنولوجيا متقدمة', 'توسع دولي'],
            images: ['/images/companies/smartlogistics-1.jpg'],
          },
          {
            id: 'sample-company-7',
            name: 'Digital Minds',
            oneLiner_ar: 'وكالة تسويق رقمي متخصصة في التجارة الإلكترونية والتطبيقات',
            oneLiner_en: 'Digital marketing agency specializing in e-commerce and mobile applications',
            website: 'https://www.digitalminds.com',
            logoUrl: '/images/companies/digitalminds.png',
            industry: 'Marketing',
            stage: 'Growth',
            employeeCount: 12,
            location: 'الرياض',
            foundedYear: 2023,
            founders: [
              { name: 'محمد العلي', title: 'المؤسس والمبدع', linkedin: 'https://linkedin.com/in/mohammed-alali' }
            ],
            achievements: [
              'أكثر من 200 عميل ناجح',
              'نمو 300% في السنة الأولى',
              'جوائز التسويق الرقمي 2024'
            ],
            lookingFor: ['مواهب تسويقية', 'عملاء مؤسسيون', 'شراكات تقنية'],
            images: ['/images/companies/digitalminds-1.jpg'],
          },
          {
            id: 'sample-company-8',
            name: 'Innovation Hub',
            oneLiner_ar: 'مركز ابتكار يدعم رواد الأعمال الشباب من خلال برامج تسريع شاملة',
            oneLiner_en: 'Innovation center supporting young entrepreneurs through comprehensive acceleration programs',
            website: 'https://www.innovationhub.com',
            logoUrl: '/images/companies/innovationhub.png',
            industry: 'Accelerator',
            stage: 'Growth',
            employeeCount: 18,
            location: 'الرياض',
            foundedYear: 2022,
            founders: [
              { name: 'ريم الخالدي', title: 'المؤسس والمدير التنفيذي', linkedin: 'https://linkedin.com/in/reem-alkhaldi' }
            ],
            achievements: [
              'تسريع أكثر من 100 شركة ناشئة',
              'معدل نجاح 75% في الشركات',
              'شراكة مع جامعة الملك سعود'
            ],
            lookingFor: ['مستثمرين', 'شركاء تعليميين', 'مدربين متخصصين'],
            images: ['/images/companies/innovationhub-1.jpg', '/images/companies/innovationhub-2.jpg'],
          },
        ]);
      }

      if (partnersData && partnersData.length > 0) {
        setPartners(partnersData);
      } else {
        // Sample partners for testing - شراكات متنوعة مع الجهات المختلفة
        setPartners([
          {
            id: 'sample-partner-1',
            name: 'بنك الرياض',
            type: 'FINANCIAL',
            description_ar: 'بنك رائد في تقديم الخدمات المصرفية والتمويل للشركات الناشئة',
            description_en: 'Leading bank providing banking services and financing for startups',
            logoUrl: '/images/partners/riyadh-bank.png',
            website: 'https://www.riyadbank.com',
            contactPerson: 'أحمد الدوسري',
            contactEmail: 'ahmed@riyadbank.com',
            partnershipType: 'FINANCIAL_SUPPORT',
          },
          {
            id: 'sample-partner-2',
            name: 'جامعة الملك سعود',
            type: 'EDUCATIONAL',
            description_ar: 'جامعة رائدة توفر برامج تدريبية وأبحاث للشركات الناشئة',
            description_en: 'Leading university providing training programs and research for startups',
            logoUrl: '/images/partners/ksu.png',
            website: 'https://www.ksu.edu.sa',
            contactPerson: 'د. فاطمة الزهراني',
            contactEmail: 'fatima@ksu.edu.sa',
            partnershipType: 'EDUCATION_COLLABORATION',
          },
          {
            id: 'sample-partner-3',
            name: 'أرامكو السعودية',
            type: 'CORPORATE',
            description_ar: 'شركة الطاقة الرائدة تدعم الابتكار والتكنولوجيا في المملكة',
            description_en: 'Leading energy company supporting innovation and technology in the Kingdom',
            logoUrl: '/images/partners/aramco.png',
            website: 'https://www.aramco.com',
            contactPerson: 'سعد العتيبي',
            contactEmail: 'saad@aramco.com',
            partnershipType: 'TECHNOLOGY_PARTNERSHIP',
          },
          {
            id: 'sample-partner-4',
            name: 'هيئة تنمية الصادرات',
            type: 'GOVERNMENT',
            description_ar: 'هيئة حكومية تدعم الشركات الناشئة في التصدير والتوسع الدولي',
            description_en: 'Government agency supporting startups in exports and international expansion',
            logoUrl: '/images/partners/export-council.png',
            website: 'https://www.export.gov.sa',
            contactPerson: 'خالد المنصور',
            contactEmail: 'khalid@export.gov.sa',
            partnershipType: 'EXPORT_SUPPORT',
          },
          {
            id: 'sample-partner-5',
            name: 'مبادرة مستقبل الاستثمار',
            type: 'INVESTMENT',
            description_ar: 'منصة استثمارية عالمية تدعم الابتكار والتكنولوجيا في الشرق الأوسط',
            description_en: 'Global investment platform supporting innovation and technology in the Middle East',
            logoUrl: '/images/partners/misk.png',
            website: 'https://www.misk.org.sa',
            contactPerson: 'لينا المالكي',
            contactEmail: 'lina@misk.org.sa',
            partnershipType: 'INVESTMENT_FUNDING',
          },
          {
            id: 'sample-partner-6',
            name: 'غرفة التجارة والصناعة',
            type: 'BUSINESS',
            description_ar: 'غرفة رائدة توفر الدعم والاستشارات للشركات الناشئة والمتنامية',
            description_en: 'Leading chamber providing support and consulting for startups and growing businesses',
            logoUrl: '/images/partners/chamber.png',
            website: 'https://www.chamber.org.sa',
            contactPerson: 'عمر السالم',
            contactEmail: 'omar@chamber.org.sa',
            partnershipType: 'BUSINESS_SUPPORT',
          },
        ]);
      }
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

  // Marketing Slides handlers
  const handleSlideSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    const formData = new FormData(e.currentTarget);

    const slideData = {
      type: formData.get('type') as string,
      title_ar: formData.get('title_ar') as string,
      title_en: formData.get('title_en') as string,
      description_ar: formData.get('description_ar') as string || undefined,
      description_en: formData.get('description_en') as string || undefined,
      linkUrl: formData.get('linkUrl') as string || undefined,
      sortOrder: parseInt(formData.get('sortOrder') as string) || 0,
      isActive: formData.get('isActive') === 'on',
    };

    try {
      const response = await fetch('/api/marketing-slides', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(slideData),
      });

      if (response.ok) {
        setMessage({
          type: 'success',
          text: locale === 'ar' ? 'تم إضافة الشريحة التسويقية بنجاح! ✅' : 'Marketing slide added successfully! ✅'
        });
        (e.target as HTMLFormElement).reset();
        setSlideImage([]);
        await loadData();
      } else {
        throw new Error('Failed to create slide');
      }
    } catch (error: any) {
      console.error('Error creating slide:', error);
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

  const handleEditSlide = (slide: any) => {
    setEditingSlide(slide);
    setSlideImage([]);
    setMessage(null);
  };

  const handleUpdateSlide = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingSlide) return;

    setIsSubmitting(true);
    setMessage(null);

    const formData = new FormData(e.currentTarget);

    const updates = {
      type: formData.get('type') as string,
      title_ar: formData.get('title_ar') as string,
      title_en: formData.get('title_en') as string,
      description_ar: formData.get('description_ar') as string || undefined,
      description_en: formData.get('description_en') as string || undefined,
      linkUrl: formData.get('linkUrl') as string || undefined,
      sortOrder: parseInt(formData.get('sortOrder') as string) || 0,
      isActive: formData.get('isActive') === 'on',
    };

    try {
      const response = await fetch(`/api/marketing-slides/${editingSlide.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });

      if (response.ok) {
        setMessage({
          type: 'success',
          text: locale === 'ar' ? 'تم تحديث الشريحة التسويقية بنجاح! ✅' : 'Marketing slide updated successfully! ✅'
        });
        setEditingSlide(null);
        setSlideImage([]);
        await loadData();
      } else {
        throw new Error('Failed to update slide');
      }
    } catch (error: any) {
      console.error('Error updating slide:', error);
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

  const handleDeleteSlide = async (id: string) => {
    if (!confirm(locale === 'ar' ? 'هل تريد حذف هذه الشريحة التسويقية؟' : 'Delete this marketing slide?')) {
      return;
    }

    try {
      const response = await fetch(`/api/marketing-slides/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setMessage({
          type: 'success',
          text: locale === 'ar' ? 'تم حذف الشريحة التسويقية بنجاح!' : 'Marketing slide deleted successfully!'
        });
        await loadData();
      } else {
        throw new Error('Failed to delete slide');
      }
    } catch (error: any) {
      console.error('Error deleting slide:', error);
      setMessage({
        type: 'error',
        text: locale === 'ar' ? 'فشل حذف الشريحة التسويقية' : 'Failed to delete marketing slide'
      });
    }
  };

  const toggleSlideStatus = async (id: string, isActive: boolean) => {
    try {
      const response = await fetch(`/api/marketing-slides/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive }),
      });

      if (response.ok) {
        await loadData();
        setMessage({
          type: 'success',
          text: locale === 'ar' ? 'تم تحديث حالة الشريحة التسويقية بنجاح!' : 'Marketing slide status updated successfully!'
        });
      } else {
        throw new Error('Failed to update slide status');
      }
    } catch (error) {
      console.error('Error updating slide status:', error);
      setMessage({
        type: 'error',
        text: locale === 'ar' ? 'فشل تحديث حالة الشريحة التسويقية' : 'Failed to update marketing slide status'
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

      {/* Development Notice */}
      <Alert className="border-blue-200 bg-blue-50 dark:bg-blue-950/30 dark:border-blue-800">
        <Info className="h-4 w-4 text-blue-600" />
        <AlertDescription className="text-blue-800 dark:text-blue-200">
          {locale === 'ar'
            ? '🔄 البيانات المعروضة حالياً محلية لأغراض التطوير والاختبار. في المرحلة القادمة سيتم ربط النظام مع قاعدة بيانات Oracle ERP للحصول على البيانات الفعلية.'
            : '🔄 The displayed data is currently local for development and testing purposes. In the next phase, the system will be integrated with Oracle ERP database to fetch real-time data.'}
        </AlertDescription>
      </Alert>

      <Tabs defaultValue="companies" className="w-full">
        <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-3">
          <TabsTrigger value="companies">{locale === 'ar' ? 'الشركات' : 'Companies'}</TabsTrigger>
          <TabsTrigger value="partners">{locale === 'ar' ? 'الشركاء' : 'Partners'}</TabsTrigger>
          <TabsTrigger value="slides">{locale === 'ar' ? 'الشرائح التسويقية' : 'Marketing Slides'}</TabsTrigger>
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

        {/* Marketing Slides Tab */}
        <TabsContent value="slides" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Add/Edit Form */}
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 justify-between">
                  <span className="flex items-center gap-2">
                    {editingSlide ? <Pencil className="h-5 w-5" /> : <Megaphone className="h-5 w-5" />}
                    {editingSlide
                      ? (locale === 'ar' ? 'تعديل الشريحة التسويقية' : 'Edit Marketing Slide')
                      : (locale === 'ar' ? 'إضافة شريحة تسويقية' : 'Add Marketing Slide')
                    }
                  </span>
                  {editingSlide && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setEditingSlide(null);
                        setSlideImage([]);
                        setMessage(null);
                      }}
                    >
                      {locale === 'ar' ? 'إلغاء' : 'Cancel'}
                    </Button>
                  )}
                </CardTitle>
                <CardDescription>
                  {editingSlide
                    ? (locale === 'ar' ? 'قم بتعديل بيانات الشريحة التسويقية' : 'Edit marketing slide details')
                    : (locale === 'ar' ? 'املأ البيانات لإضافة شريحة تسويقية جديدة' : 'Fill in the details to add a new marketing slide')
                  }
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={editingSlide ? handleUpdateSlide : handleSlideSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="type">{locale === 'ar' ? 'نوع الشريحة *' : 'Slide Type *'}</Label>
                    <Select name="type" defaultValue={editingSlide?.type || "ANNOUNCEMENT"} required>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="PARTNER">{locale === 'ar' ? 'شريك' : 'Partner'}</SelectItem>
                        <SelectItem value="ACCELERATOR">{locale === 'ar' ? 'مسرع أعمال' : 'Accelerator'}</SelectItem>
                        <SelectItem value="SUCCESS_STORY">{locale === 'ar' ? 'قصة نجاح' : 'Success Story'}</SelectItem>
                        <SelectItem value="ANNOUNCEMENT">{locale === 'ar' ? 'إعلان' : 'Announcement'}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="title_ar">{locale === 'ar' ? 'العنوان (عربي) *' : 'Title (Arabic) *'}</Label>
                    <Input
                      id="title_ar"
                      name="title_ar"
                      defaultValue={editingSlide?.title_ar || ''}
                      placeholder={locale === 'ar' ? 'عنوان الشريحة بالعربية' : 'Slide title in Arabic'}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="title_en">{locale === 'ar' ? 'العنوان (إنجليزي) *' : 'Title (English) *'}</Label>
                    <Input
                      id="title_en"
                      name="title_en"
                      defaultValue={editingSlide?.title_en || ''}
                      placeholder={locale === 'ar' ? 'عنوان الشريحة بالإنجليزية' : 'Slide title in English'}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description_ar">{locale === 'ar' ? 'الوصف (عربي)' : 'Description (Arabic)'}</Label>
                    <Textarea
                      id="description_ar"
                      name="description_ar"
                      defaultValue={editingSlide?.description_ar || ''}
                      placeholder={locale === 'ar' ? 'وصف الشريحة بالعربية' : 'Slide description in Arabic'}
                      rows={3}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description_en">{locale === 'ar' ? 'الوصف (إنجليزي)' : 'Description (English)'}</Label>
                    <Textarea
                      id="description_en"
                      name="description_en"
                      defaultValue={editingSlide?.description_en || ''}
                      placeholder={locale === 'ar' ? 'وصف الشريحة بالإنجليزية' : 'Slide description in English'}
                      rows={3}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="linkUrl">{locale === 'ar' ? 'رابط الوجهة' : 'Destination Link'}</Label>
                    <Input
                      id="linkUrl"
                      name="linkUrl"
                      type="url"
                      defaultValue={editingSlide?.linkUrl || ''}
                      placeholder="https://example.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="sortOrder">{locale === 'ar' ? 'ترتيب العرض' : 'Display Order'}</Label>
                    <Input
                      id="sortOrder"
                      name="sortOrder"
                      type="number"
                      defaultValue={editingSlide?.sortOrder || 0}
                      min="0"
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="isActive"
                      name="isActive"
                      defaultChecked={editingSlide?.isActive ?? true}
                      className="rounded"
                    />
                    <Label htmlFor="isActive" className="text-sm">
                      {locale === 'ar' ? 'نشط' : 'Active'}
                    </Label>
                  </div>

                  <Button type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting
                      ? (locale === 'ar' ? 'جاري الحفظ...' : 'Saving...')
                      : (editingSlide
                          ? (locale === 'ar' ? 'تحديث الشريحة' : 'Update Slide')
                          : (locale === 'ar' ? 'إضافة الشريحة' : 'Add Slide')
                        )
                    }
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Slides List */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Megaphone className="h-5 w-5" />
                  {locale === 'ar' ? 'الشرائح التسويقية' : 'Marketing Slides'}
                </CardTitle>
                <CardDescription>
                  {locale === 'ar' ? 'قائمة الشرائح التسويقية المضافة' : 'List of added marketing slides'}
                </CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y">
                  {marketingSlides.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground">
                      <Megaphone className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>{locale === 'ar' ? 'لا توجد شرائح تسويقية مضافة بعد' : 'No marketing slides added yet'}</p>
                    </div>
                  ) : (
                    marketingSlides.map((slide) => (
                      <div key={slide.id} className="p-6 hover:bg-muted/50 transition-colors">
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <div className={`w-3 h-3 rounded-full ${
                                slide.type === 'PARTNER' ? 'bg-blue-500' :
                                slide.type === 'ACCELERATOR' ? 'bg-green-500' :
                                slide.type === 'SUCCESS_STORY' ? 'bg-purple-500' :
                                'bg-orange-500'
                              }`} />
                              <h3 className="font-semibold text-lg">
                                {locale === 'ar' ? slide.title_ar : slide.title_en}
                              </h3>
                              <Badge variant="outline" className="text-xs">
                                {slide.type === 'PARTNER' ? (locale === 'ar' ? 'شريك' : 'Partner') :
                                 slide.type === 'ACCELERATOR' ? (locale === 'ar' ? 'مسرع' : 'Accelerator') :
                                 slide.type === 'SUCCESS_STORY' ? (locale === 'ar' ? 'نجاح' : 'Success') :
                                 (locale === 'ar' ? 'إعلان' : 'Announcement')}
                              </Badge>
                              <Badge className={slide.isActive ? 'bg-green-500' : 'bg-gray-500'}>
                                {slide.isActive ? (locale === 'ar' ? 'نشط' : 'Active') : (locale === 'ar' ? 'غير نشط' : 'Inactive')}
                              </Badge>
                            </div>
                            {(locale === 'ar' ? slide.description_ar : slide.description_en) && (
                              <p className="text-sm text-muted-foreground mb-2">
                                {locale === 'ar' ? slide.description_ar : slide.description_en}
                              </p>
                            )}
                            {slide.linkUrl && (
                              <a
                                href={slide.linkUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm text-primary hover:underline inline-flex items-center gap-1"
                              >
                                <ExternalLink className="h-3 w-3" />
                                {locale === 'ar' ? 'رابط الوجهة' : 'Destination Link'}
                              </a>
                            )}
                          </div>
                          <div className="flex gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => toggleSlideStatus(slide.id, !slide.isActive)}
                              className="h-8 w-8 p-0"
                            >
                              {slide.isActive ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEditSlide(slide)}
                              className="h-8 w-8 p-0"
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteSlide(slide.id)}
                              className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {locale === 'ar' ? 'ترتيب العرض:' : 'Display Order:'} {slide.sortOrder}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

