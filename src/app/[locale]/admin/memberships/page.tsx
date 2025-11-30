'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FileCheck, Plus, ArrowLeft, Trash2, Pencil, Users, Clock, CheckCircle, Filter, Search, Download, Eye, XCircle, Info } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { membershipPlansApi } from '@/lib/supabase';
import Link from 'next/link';
import { format } from 'date-fns';
import { ar } from 'date-fns/locale';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function AdminMembershipsPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [plans, setPlans] = useState<any[]>([]);
  const [editingPlan, setEditingPlan] = useState<any | null>(null);

  // New states for customers and bookings
  const [bookings, setBookings] = useState<any[]>([]);
  const [approvedMembers, setApprovedMembers] = useState<any[]>([]);
  const [selectedBooking, setSelectedBooking] = useState<any | null>(null);
  const [bookingFilter, setBookingFilter] = useState<string>('all');
  const [memberFilter, setMemberFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');

  useEffect(() => {
    const userStr = sessionStorage.getItem('user');
    if (!userStr) {
      router.push(`/${locale}/auth/signin`);
    } else {
      setUser(JSON.parse(userStr));
    }
    
    loadPlans();
    loadBookings();
    loadApprovedMembers();
  }, [locale, router]);

  const loadPlans = async () => {
    try {
      const data = await membershipPlansApi.getAll();

      if (data && data.length > 0) {
        setPlans(data);
      } else {
        // Sample membership plans for testing - خطط عضوية متنوعة وشاملة
        setPlans([
          {
            id: 'sample-plan-1',
            kind: 'COWORKING',
            code: 'BASIC_COWORKING',
            name_ar: 'عضوية كووركينج أساسية',
            name_en: 'Basic Coworking Membership',
            priceSar: 1500,
            vatIncluded: false,
            features_ar: [
              'مكتب مشترك 24/7',
              'إنترنت عالي السرعة',
              'قهوة وشاي مجاني',
              'منطقة راحة',
              'طابعة وماسح ضوئي'
            ],
            features_en: [
              'Shared office 24/7',
              'High-speed internet',
              'Free coffee and tea',
              'Relaxation area',
              'Printer and scanner'
            ],
            sortOrder: 1,
          },
          {
            id: 'sample-plan-2',
            kind: 'COWORKING',
            code: 'PREMIUM_COWORKING',
            name_ar: 'عضوية كووركينج بريميوم',
            name_en: 'Premium Coworking Membership',
            priceSar: 2800,
            vatIncluded: false,
            features_ar: [
              'مكتب مخصص مع قفل',
              'غرفة اجتماعات مجانية (4 ساعات شهرياً)',
              'إنترنت غيغابت',
              'مطبخ مجهز بالكامل',
              'منطقة عمل خارجية',
              'دعم فني 24/7',
              'خدمات البريد والطباعة'
            ],
            features_en: [
              'Dedicated office with lock',
              'Free meeting room (4 hours monthly)',
              'Gigabit internet',
              'Fully equipped kitchen',
              'Outdoor workspace',
              '24/7 technical support',
              'Mail and printing services'
            ],
            sortOrder: 2,
          },
          {
            id: 'sample-plan-3',
            kind: 'PROGRAM',
            code: 'ACCELERATOR_BASIC',
            name_ar: 'برنامج تسريع أساسي',
            name_en: 'Basic Accelerator Program',
            priceSar: 5000,
            vatIncluded: false,
            features_ar: [
              'مساحة عمل مخصصة',
              'استشارات شهرية مع خبراء',
              'ورش عمل تقنية',
              'دعم في التسويق',
              'شبكة علاقات تجارية',
              'تقييم شهري للتقدم'
            ],
            features_en: [
              'Dedicated workspace',
              'Monthly consultations with experts',
              'Technical workshops',
              'Marketing support',
              'Business networking',
              'Monthly progress evaluation'
            ],
            sortOrder: 3,
          },
          {
            id: 'sample-plan-4',
            kind: 'PROGRAM',
            code: 'ACCELERATOR_FULL',
            name_ar: 'برنامج تسريع كامل',
            name_en: 'Full Accelerator Program',
            priceSar: 15000,
            vatIncluded: false,
            features_ar: [
              'مكتب كامل مع مرافق',
              'استشارات أسبوعية مخصصة',
              'تدريب فني متقدم',
              'دعم تسويقي شامل',
              'وصول لمستثمرين',
              'تمويل أولي محتمل',
              'دعم قانوني ومحاسبي',
              'منح دراسية للموظفين'
            ],
            features_en: [
              'Full office with facilities',
              'Weekly dedicated consultations',
              'Advanced technical training',
              'Comprehensive marketing support',
              'Investor access',
              'Potential seed funding',
              'Legal and accounting support',
              'Employee scholarship grants'
            ],
            sortOrder: 4,
          },
          {
            id: 'sample-plan-5',
            kind: 'COWORKING',
            code: 'ENTERPRISE_OFFICE',
            name_ar: 'مكتب مؤسسي',
            name_en: 'Enterprise Office',
            priceSar: 5000,
            vatIncluded: false,
            features_ar: [
              'مبنى مكتبي كامل',
              'غرف اجتماعات متعددة',
              'منطقة استقبال فاخرة',
              'مطبخ تنفيذي',
              'مواقف سيارات مخصصة',
              'أمن 24/7',
              'خدمات تنظيف يومية',
              'دعم إداري كامل'
            ],
            features_en: [
              'Full office building',
              'Multiple meeting rooms',
              'Luxury reception area',
              'Executive kitchen',
              'Dedicated parking',
              '24/7 security',
              'Daily cleaning services',
              'Full administrative support'
            ],
            sortOrder: 5,
          },
        ]);
      }
    } catch (error) {
      console.error('Error loading membership plans:', error);
    }
  };

  const loadBookings = async () => {
    try {
      const response = await fetch('/api/bookings?type=MEMBERSHIP');
      if (response.ok) {
        const data = await response.json();
        if (data.bookings && data.bookings.length > 0) {
          setBookings(data.bookings);
        } else {
          // Sample pending bookings for testing - حجوزات عضوية معلقة متنوعة
          setBookings([
            {
              id: 'sample-booking-1',
              bookingType: 'MEMBERSHIP',
              companyName: 'StartupTech Solutions',
              companyProfile: 'شركة ناشئة متخصصة في تطوير تطبيقات الهواتف الذكية',
              contactName: 'محمد العتيبي',
              contactEmail: 'mohammed@startuptech.com',
              contactPhone: '+966501234567',
              membershipPlan: { name_ar: 'عضوية كووركينج بريميوم', name_en: 'Premium Coworking Membership' },
              discountCode: null,
              discountAmount: 0,
              finalPrice: 2800,
              status: 'PENDING',
              bankTransferReceipt: null,
              notes: 'نحتاج مكتباً في الطابق الثاني إن أمكن',
              createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // قبل يومين
            },
            {
              id: 'sample-booking-2',
              bookingType: 'MEMBERSHIP',
              companyName: 'GreenFuture Ltd',
              companyProfile: 'شركة متخصصة في حلول الطاقة المتجددة والاستدامة البيئية',
              contactName: 'فاطمة السعدون',
              contactEmail: 'fatima@greenfuture.com',
              contactPhone: '+966507654321',
              membershipPlan: { name_ar: 'برنامج تسريع أساسي', name_en: 'Basic Accelerator Program' },
              discountCode: 'WELCOME10',
              discountAmount: 500,
              finalPrice: 4500,
              status: 'PENDING',
              bankTransferReceipt: null,
              notes: 'مهتمون بالبرامج البيئية والاستشارات المتعلقة بالطاقة المتجددة',
              createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // قبل يوم واحد
            },
            {
              id: 'sample-booking-3',
              bookingType: 'MEMBERSHIP',
              companyName: 'EduLearn Platform',
              companyProfile: 'منصة تعليمية تفاعلية تركز على تعلم البرمجة للطلاب',
              contactName: 'أحمد الزهراني',
              contactEmail: 'ahmed@edulearn.com',
              contactPhone: '+966509876543',
              membershipPlan: { name_ar: 'عضوية كووركينج أساسية', name_en: 'Basic Coworking Membership' },
              discountCode: null,
              discountAmount: 0,
              finalPrice: 1500,
              status: 'PENDING',
              bankTransferReceipt: null,
              notes: 'نحتاج مساحة هادئة للعمل على المحتوى التعليمي',
              createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // قبل 3 أيام
            },
            {
              id: 'sample-booking-4',
              bookingType: 'MEMBERSHIP',
              companyName: 'HealthTech Innovations',
              companyProfile: 'تطوير حلول صحية تقنية للرعاية الصحية عن بعد',
              contactName: 'سارة القحطاني',
              contactEmail: 'sara@healthtech.com',
              contactPhone: '+966511234567',
              membershipPlan: { name_ar: 'برنامج تسريع كامل', name_en: 'Full Accelerator Program' },
              discountCode: 'SAVE50',
              discountAmount: 50,
              finalPrice: 14950,
              status: 'PENDING',
              bankTransferReceipt: null,
              notes: 'نحتاج استشارات في الجوانب الطبية والتنظيمية للمنتجات الصحية',
              createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // قبل 5 أيام
            },
            {
              id: 'sample-booking-5',
              bookingType: 'MEMBERSHIP',
              companyName: 'AgriTech Solutions',
              companyProfile: 'تقنيات زراعية ذكية لتحسين الإنتاج الزراعي والاستدامة',
              contactName: 'خالد الربيعان',
              contactEmail: 'khalid@agritech.com',
              contactPhone: '+966514321876',
              membershipPlan: { name_ar: 'مكتب مؤسسي', name_en: 'Enterprise Office' },
              discountCode: null,
              discountAmount: 0,
              finalPrice: 5000,
              status: 'PENDING',
              bankTransferReceipt: null,
              notes: 'نحتاج مكاناً واسعاً لفريق البحث والتطوير الزراعي',
              createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(), // قبل 4 أيام
            },
            {
              id: 'sample-booking-6',
              bookingType: 'MEMBERSHIP',
              companyName: 'FinSecure Systems',
              companyProfile: 'حلول أمن المعلومات المالية وحماية البيانات',
              contactName: 'لينا المالكي',
              contactEmail: 'lina@finsecure.com',
              contactPhone: '+966517654321',
              membershipPlan: { name_ar: 'عضوية كووركينج بريميوم', name_en: 'Premium Coworking Membership' },
              discountCode: 'EVENT20',
              discountAmount: 560,
              finalPrice: 2240,
              status: 'PENDING',
              bankTransferReceipt: null,
              notes: 'نحتاج خصوصية عالية للعمل على مشاريع الأمان المالي',
              createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(), // قبل 6 أيام
            },
          ]);
        }
      }
    } catch (error) {
      console.error('Error loading bookings:', error);
    }
  };

  const loadApprovedMembers = async () => {
    try {
      // For now, we'll use approved bookings as members
      // In a real scenario, this would be a separate model
      const response = await fetch('/api/bookings?type=MEMBERSHIP&status=APPROVED');
      if (response.ok) {
        const data = await response.json();
        setApprovedMembers(data.bookings || []);
        // Add comprehensive sample members for testing - مجموعة متنوعة من الشركات الناشئة
        if (data.bookings.length === 0) {
          setApprovedMembers([
            {
              id: 'sample-1',
              companyName: 'TechFlow Solutions',
              companyProfile: 'شركة ناشئة متخصصة في حلول التكنولوجيا المالية والمدفوعات الرقمية للشركات الصغيرة',
              contactName: 'أحمد السعدون',
              contactEmail: 'ahmed@techflow.com',
              contactPhone: '+966501234567',
              membershipPlan: { name_ar: 'عضوية كووركينج بريميوم', name_en: 'Premium Coworking Membership' },
              status: 'APPROVED',
              createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 يوم مضت
            },
            {
              id: 'sample-2',
              companyName: 'Innovation Hub',
              companyProfile: 'مركز ابتكار يدعم رواد الأعمال الشباب من خلال برامج تسريع واستشارات تقنية',
              contactName: 'فاطمة الزهراني',
              contactEmail: 'fatima@innovationhub.com',
              contactPhone: '+966507654321',
              membershipPlan: { name_ar: 'عضوية برنامج تسريع كامل', name_en: 'Full Accelerator Program' },
              status: 'APPROVED',
              createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(), // 60 يوم مضت
            },
            {
              id: 'sample-3',
              companyName: 'Digital Minds',
              companyProfile: 'شركة متخصصة في التسويق الرقمي والتطبيقات المتنقلة للشركات التجارية',
              contactName: 'محمد العلي',
              contactEmail: 'mohammed@digitalminds.com',
              contactPhone: '+966509876543',
              membershipPlan: { name_ar: 'عضوية كووركينج أساسية', name_en: 'Basic Coworking Membership' },
              status: 'APPROVED',
              createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(), // 15 يوم مضت
            },
            {
              id: 'sample-4',
              companyName: 'GreenTech Solutions',
              companyProfile: 'شركة متخصصة في الحلول التقنية المستدامة وتطوير الطاقة المتجددة',
              contactName: 'سارة الخالدي',
              contactEmail: 'sara@greentech.com',
              contactPhone: '+966511234567',
              membershipPlan: { name_ar: 'عضوية كووركينج بريميوم', name_en: 'Premium Coworking Membership' },
              status: 'APPROVED',
              createdAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(), // 45 يوم مضت
            },
            {
              id: 'sample-5',
              companyName: 'EduTech Platform',
              companyProfile: 'منصة تعليمية تقنية توفر دورات تدريبية تفاعلية في مجالات التكنولوجيا والأعمال',
              contactName: 'عمر السالم',
              contactEmail: 'omar@edutech.com',
              contactPhone: '+966514321876',
              membershipPlan: { name_ar: 'عضوية برنامج تسريع كامل', name_en: 'Full Accelerator Program' },
              status: 'APPROVED',
              createdAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(), // 90 يوم مضت
            },
            {
              id: 'sample-6',
              companyName: 'Smart Logistics',
              companyProfile: 'شركة متخصصة في حلول اللوجستيات الذكية والتتبع في الوقت الفعلي',
              contactName: 'لينا المالكي',
              contactEmail: 'lina@smartlogistics.com',
              contactPhone: '+966517654321',
              membershipPlan: { name_ar: 'عضوية كووركينج أساسية', name_en: 'Basic Coworking Membership' },
              status: 'APPROVED',
              createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // أسبوع مضى
            },
            {
              id: 'sample-7',
              companyName: 'HealthTech Care',
              companyProfile: 'تطبيق صحي يساعد المرضى على متابعة حالتهم الصحية والتواصل مع الأطباء',
              contactName: 'د. محمد الرفاعي',
              contactEmail: 'dr.mohammed@healthtech.com',
              contactPhone: '+966519876543',
              membershipPlan: { name_ar: 'عضوية برنامج تسريع كامل', name_en: 'Full Accelerator Program' },
              status: 'APPROVED',
              createdAt: new Date(Date.now() - 120 * 24 * 60 * 60 * 1000).toISOString(), // 120 يوم مضت
            },
            {
              id: 'sample-8',
              companyName: 'AgriSmart Solutions',
              companyProfile: 'حلول زراعية ذكية تستخدم الذكاء الاصطناعي لتحسين إنتاجية المزارع',
              contactName: 'خالد العتيبي',
              contactEmail: 'khalid@agrisolutions.com',
              contactPhone: '+966521234567',
              membershipPlan: { name_ar: 'عضوية كووركينج بريميوم', name_en: 'Premium Coworking Membership' },
              status: 'APPROVED',
              createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(), // 20 يوم مضت
            },
          ]);
        }
      }
    } catch (error) {
      console.error('Error loading approved members:', error);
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

  const updateBookingStatus = async (bookingId: string, status: string) => {
    try {
      const response = await fetch(`/api/bookings/${bookingId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });

      if (response.ok) {
        await loadBookings();
        await loadApprovedMembers();
        setMessage({
          type: 'success',
          text: locale === 'ar' ? 'تم تحديث حالة الحجز بنجاح!' : 'Booking status updated successfully!'
        });
      } else {
        throw new Error('Failed to update booking');
      }
    } catch (error) {
      console.error('Error updating booking:', error);
      setMessage({
        type: 'error',
        text: locale === 'ar' ? 'فشل تحديث حالة الحجز' : 'Failed to update booking status'
      });
    }
  };

  const filteredBookings = bookings.filter(booking => {
    const matchesStatus = bookingFilter === 'all' || booking.status === bookingFilter;
    const matchesSearch = !searchTerm ||
      booking.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.contactName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.contactEmail.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const filteredMembers = approvedMembers.filter(member => {
    const matchesFilter = memberFilter === 'all' ||
      (memberFilter === 'recent' && new Date(member.createdAt) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)) ||
      (memberFilter === 'active' && member.status === 'APPROVED');
    const matchesSearch = !searchTerm ||
      member.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.contactName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.contactEmail.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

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
          <h1 className="text-4xl font-bold tracking-tight mb-2">{locale === 'ar' ? 'إدارة العضويات' : 'Membership Management'}</h1>
          <p className="text-muted-foreground">
            {locale === 'ar' ? 'إدارة خطط العضوية والعملاء والحجوزات' : 'Manage membership plans, customers, and bookings'}
          </p>
        </div>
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

      {message && (
        <div className={`p-4 rounded-md text-sm ${
          message.type === 'success'
            ? 'bg-green-50 text-green-800 dark:bg-green-900/30 dark:text-green-400'
            : 'bg-red-50 text-red-800 dark:bg-red-900/30 dark:text-red-400'
        }`}>
          {message.text}
        </div>
      )}

      <Tabs defaultValue="plans" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="plans" className="flex items-center gap-2">
            <FileCheck className="h-4 w-4" />
            {locale === 'ar' ? 'خطط العضوية' : 'Membership Plans'}
          </TabsTrigger>
          <TabsTrigger value="members" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            {locale === 'ar' ? 'العملاء المشتركين' : 'Active Members'}
          </TabsTrigger>
          <TabsTrigger value="bookings" className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            {locale === 'ar' ? 'الحجوزات المعلقة' : 'Pending Bookings'}
          </TabsTrigger>
        </TabsList>

        {/* Membership Plans Tab */}
        <TabsContent value="plans" className="mt-6">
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
        </TabsContent>

        {/* Active Members Tab */}
        <TabsContent value="members" className="mt-6">
          <div className="space-y-6">
            {/* Filters */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder={locale === 'ar' ? 'البحث في الأعضاء...' : 'Search members...'}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <Select value={memberFilter} onValueChange={setMemberFilter}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder={locale === 'ar' ? 'فلترة' : 'Filter'} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{locale === 'ar' ? 'الجميع' : 'All'}</SelectItem>
                      <SelectItem value="recent">{locale === 'ar' ? 'الأعضاء الجدد' : 'Recent'}</SelectItem>
                      <SelectItem value="active">{locale === 'ar' ? 'النشطين' : 'Active'}</SelectItem>
                    </SelectContent>
                  </Select>
                  <Badge variant="secondary" className="text-lg px-4 py-2">
                    {filteredMembers.length} {locale === 'ar' ? 'عضو' : 'member'}{filteredMembers.length !== 1 ? (locale === 'ar' ? '' : 's') : ''}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Members Table */}
            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>{locale === 'ar' ? 'الشركة' : 'Company'}</TableHead>
                      <TableHead>{locale === 'ar' ? 'الاسم' : 'Name'}</TableHead>
                      <TableHead>{locale === 'ar' ? 'البريد الإلكتروني' : 'Email'}</TableHead>
                      <TableHead>{locale === 'ar' ? 'العضوية' : 'Membership'}</TableHead>
                      <TableHead>{locale === 'ar' ? 'تاريخ الانضمام' : 'Join Date'}</TableHead>
                      <TableHead>{locale === 'ar' ? 'الإجراءات' : 'Actions'}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredMembers.map((member) => (
                      <TableRow key={member.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{member.companyName}</p>
                            <p className="text-sm text-muted-foreground">{member.companyProfile}</p>
                          </div>
                        </TableCell>
                        <TableCell>{member.contactName}</TableCell>
                        <TableCell>{member.contactEmail}</TableCell>
                        <TableCell>
                          {member.membershipPlan ? (
                            locale === 'ar' ? member.membershipPlan.name_ar : member.membershipPlan.name_en
                          ) : (locale === 'ar' ? 'غير محدد' : 'Not specified')}
                        </TableCell>
                        <TableCell>
                          {format(new Date(member.createdAt), 'dd/MM/yyyy', {
                            locale: locale === 'ar' ? ar : undefined,
                          })}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent>
                                <DialogHeader>
                                  <DialogTitle>{locale === 'ar' ? 'تفاصيل العضو' : 'Member Details'}</DialogTitle>
                                </DialogHeader>
                                <div className="space-y-4">
                                  <div className="grid grid-cols-2 gap-4">
                                    <div>
                                      <p className="font-medium">{locale === 'ar' ? 'الشركة:' : 'Company:'}</p>
                                      <p>{member.companyName}</p>
                                    </div>
                                    <div>
                                      <p className="font-medium">{locale === 'ar' ? 'الاسم:' : 'Name:'}</p>
                                      <p>{member.contactName}</p>
                                    </div>
                                    <div>
                                      <p className="font-medium">{locale === 'ar' ? 'البريد:' : 'Email:'}</p>
                                      <p>{member.contactEmail}</p>
                                    </div>
                                    <div>
                                      <p className="font-medium">{locale === 'ar' ? 'الهاتف:' : 'Phone:'}</p>
                                      <p>{member.contactPhone}</p>
                                    </div>
                                  </div>
                                  <div>
                                    <p className="font-medium">{locale === 'ar' ? 'البروفايل:' : 'Profile:'}</p>
                                    <p className="text-sm text-muted-foreground">{member.companyProfile}</p>
                                  </div>
                                </div>
                              </DialogContent>
                            </Dialog>
                            <Button variant="ghost" size="sm">
                              <Download className="h-4 w-4" />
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
        </TabsContent>

        {/* Pending Bookings Tab */}
        <TabsContent value="bookings" className="mt-6">
          <div className="space-y-6">
            {/* Filters */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder={locale === 'ar' ? 'البحث في الحجوزات...' : 'Search bookings...'}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <Select value={bookingFilter} onValueChange={setBookingFilter}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder={locale === 'ar' ? 'حالة الحجز' : 'Booking Status'} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{locale === 'ar' ? 'جميع الحالات' : 'All Statuses'}</SelectItem>
                      <SelectItem value="PENDING">{locale === 'ar' ? 'معلق' : 'Pending'}</SelectItem>
                      <SelectItem value="APPROVED">{locale === 'ar' ? 'مُعتمد' : 'Approved'}</SelectItem>
                      <SelectItem value="REJECTED">{locale === 'ar' ? 'مرفوض' : 'Rejected'}</SelectItem>
                    </SelectContent>
                  </Select>
                  <Badge variant="secondary" className="text-lg px-4 py-2">
                    {filteredBookings.length} {locale === 'ar' ? 'حجز' : 'booking'}{filteredBookings.length !== 1 ? (locale === 'ar' ? '' : 's') : ''}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Bookings Table */}
            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>{locale === 'ar' ? 'الشركة' : 'Company'}</TableHead>
                      <TableHead>{locale === 'ar' ? 'الاسم' : 'Name'}</TableHead>
                      <TableHead>{locale === 'ar' ? 'العضوية' : 'Membership'}</TableHead>
                      <TableHead>{locale === 'ar' ? 'المبلغ' : 'Amount'}</TableHead>
                      <TableHead>{locale === 'ar' ? 'الحالة' : 'Status'}</TableHead>
                      <TableHead>{locale === 'ar' ? 'التاريخ' : 'Date'}</TableHead>
                      <TableHead>{locale === 'ar' ? 'الإجراءات' : 'Actions'}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredBookings.map((booking) => {
                      const statusConfig = {
                        PENDING: { color: 'bg-yellow-500', icon: Clock, label: { ar: 'معلق', en: 'Pending' } },
                        APPROVED: { color: 'bg-green-500', icon: CheckCircle, label: { ar: 'مُعتمد', en: 'Approved' } },
                        REJECTED: { color: 'bg-red-500', icon: XCircle, label: { ar: 'مرفوض', en: 'Rejected' } },
                      };
                      const statusInfo = statusConfig[booking.status as keyof typeof statusConfig];
                      const StatusIcon = statusInfo.icon;

                      return (
                        <TableRow key={booking.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{booking.companyName}</p>
                              <p className="text-sm text-muted-foreground">{booking.companyProfile}</p>
                            </div>
                          </TableCell>
                          <TableCell>{booking.contactName}</TableCell>
                          <TableCell>
                            {booking.membershipPlan ? (
                              locale === 'ar' ? booking.membershipPlan.name_ar : booking.membershipPlan.name_en
                            ) : (locale === 'ar' ? 'غير محدد' : 'Not specified')}
                          </TableCell>
                          <TableCell className="font-medium">
                            {booking.finalPrice.toLocaleString()} {locale === 'ar' ? 'ر.س' : 'SAR'}
                          </TableCell>
                          <TableCell>
                            <Badge className={`${statusInfo.color} text-white`}>
                              <StatusIcon className="h-3 w-3 mr-1" />
                              {statusInfo.label[locale as 'ar' | 'en']}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {format(new Date(booking.createdAt), 'dd/MM/yyyy', {
                              locale: locale === 'ar' ? ar : undefined,
                            })}
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button variant="ghost" size="sm" onClick={() => setSelectedBooking(booking)}>
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="max-w-4xl">
                                  <DialogHeader>
                                    <DialogTitle>{locale === 'ar' ? 'تفاصيل الحجز' : 'Booking Details'}</DialogTitle>
                                  </DialogHeader>
                                  {selectedBooking && (
                                    <div className="space-y-4">
                                      <div className="grid grid-cols-2 gap-4">
                                        <div>
                                          <p className="font-medium">{locale === 'ar' ? 'الشركة:' : 'Company:'}</p>
                                          <p>{selectedBooking.companyName}</p>
                                          <p className="text-sm text-muted-foreground">{selectedBooking.companyProfile}</p>
                                        </div>
                                        <div>
                                          <p className="font-medium">{locale === 'ar' ? 'الاسم:' : 'Name:'}</p>
                                          <p>{selectedBooking.contactName}</p>
                                          <p>{selectedBooking.contactEmail}</p>
                                          <p>{selectedBooking.contactPhone}</p>
                                        </div>
                                      </div>
                                      <div className="grid grid-cols-2 gap-4">
                                        <div>
                                          <p className="font-medium">{locale === 'ar' ? 'العضوية:' : 'Membership:'}</p>
                                          <p>{selectedBooking.membershipPlan ? (locale === 'ar' ? selectedBooking.membershipPlan.name_ar : selectedBooking.membershipPlan.name_en) : 'غير محدد'}</p>
                                        </div>
                                        <div>
                                          <p className="font-medium">{locale === 'ar' ? 'المبلغ:' : 'Amount:'}</p>
                                          <p>{selectedBooking.finalPrice.toLocaleString()} {locale === 'ar' ? 'ر.س' : 'SAR'}</p>
                                          {selectedBooking.discountCode && (
                                            <p className="text-sm text-green-600">
                                              {locale === 'ar' ? 'خصم:' : 'Discount:'} {selectedBooking.discountCode}
                                            </p>
                                          )}
                                        </div>
                                      </div>
                                      {selectedBooking.bankTransferReceipt && (
                                        <div>
                                          <p className="font-medium">{locale === 'ar' ? 'إيصال التحويل:' : 'Transfer Receipt:'}</p>
                                          <Button variant="outline" size="sm" className="mt-2">
                                            <Download className="h-4 w-4 mr-2" />
                                            {locale === 'ar' ? 'تحميل' : 'Download'}
                                          </Button>
                                        </div>
                                      )}
                                      <div className="flex gap-2 pt-4">
                                        {selectedBooking.status === 'PENDING' && (
                                          <>
                                            <Button
                                              onClick={() => updateBookingStatus(selectedBooking.id, 'APPROVED')}
                                              className="bg-green-600 hover:bg-green-700"
                                            >
                                              <CheckCircle className="h-4 w-4 mr-2" />
                                              {locale === 'ar' ? 'اعتماد' : 'Approve'}
                                            </Button>
                                            <Button
                                              onClick={() => updateBookingStatus(selectedBooking.id, 'REJECTED')}
                                              variant="destructive"
                                            >
                                              <XCircle className="h-4 w-4 mr-2" />
                                              {locale === 'ar' ? 'رفض' : 'Reject'}
                                            </Button>
                                          </>
                                        )}
                                      </div>
                                    </div>
                                  )}
                                </DialogContent>
                              </Dialog>
                              {booking.bankTransferReceipt && (
                                <Button variant="ghost" size="sm">
                                  <Download className="h-4 w-4" />
                                </Button>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
