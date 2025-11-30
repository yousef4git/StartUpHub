'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, Plus, ArrowLeft, Trash2, Pencil, Users, Mic, Zap, History, BarChart3, Eye, CheckCircle, XCircle, Info } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FileUpload } from '@/components/ui/file-upload';
import { eventsApi } from '@/lib/supabase';
import Link from 'next/link';
import { format } from 'date-fns';
import { ar } from 'date-fns/locale';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function AdminEventsPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [coverImage, setCoverImage] = useState<File[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [editingEvent, setEditingEvent] = useState<any | null>(null);

  // New states for past events and RSVPs
  const [pastEvents, setPastEvents] = useState<any[]>([]);
  const [eventRsvps, setEventRsvps] = useState<any[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<any | null>(null);

  useEffect(() => {
    const userStr = sessionStorage.getItem('user');
    if (!userStr) {
      router.push(`/${locale}/auth/signin`);
    } else {
      setUser(JSON.parse(userStr));
    }
    
    loadEvents();
    loadPastEvents();
    loadEventRsvps();
  }, [locale, router]);

  const loadEvents = async () => {
    try {
      const data = await eventsApi.getAll();
      setEvents(data || []);
    } catch (error) {
      console.error('Error loading events:', error);
    }
  };

  const loadPastEvents = async () => {
    try {
      const response = await fetch('/api/events?status=past');
      if (response.ok) {
        const data = await response.json();
        setPastEvents(data.events || []);
      } else {
        // Fallback: filter events from current state
        const now = new Date();
        const pastEventsData = events.filter(event => new Date(event.endDate || event.date) < now);
        setPastEvents(pastEventsData);
        // Add comprehensive sample past events for testing - مجموعة متنوعة من الفعاليات المنتهية
        if (pastEventsData.length === 0) {
          setPastEvents([
            {
              id: 'past-event-1',
              title: 'ورشة عمل: بناء نموذج أعمال ناجح في الشرق الأوسط',
              title_en: 'Workshop: Building a Successful Business Model in the Middle East',
              date: '2024-11-01T10:00:00Z',
              endDate: '2024-11-01T16:00:00Z',
              capacity: 50,
              registeredCount: 47,
              type: 'WORKSHOP',
              status: 'COMPLETED',
              location: 'قاعة المؤتمرات الكبرى - الطابق الخامس',
              attendees: [
                { name: 'أحمد السعدون', email: 'ahmed@techflow.com', phone: '+966501234567' },
                { name: 'فاطمة الزهراني', email: 'fatima@innovationhub.com', phone: '+966507654321' },
                { name: 'محمد العلي', email: 'mohammed@digitalminds.com', phone: '+966509876543' },
                { name: 'سارة القحطاني', email: 'sara@greentech.com', phone: '+966511234567' },
                { name: 'عبدالله الربيع', email: 'abdullah@edutech.com', phone: '+966514321876' },
                { name: 'لينا المالكي', email: 'lina@smartlogistics.com', phone: '+966517654321' },
                { name: 'د. محمد الرفاعي', email: 'dr.mohammed@healthtech.com', phone: '+966519876543' },
              ]
            },
            {
              id: 'past-event-2',
              title: 'مؤتمر الابتكار التقني 2024: مستقبل التكنولوجيا في الرياض',
              title_en: 'Tech Innovation Conference 2024: Future of Technology in Riyadh',
              date: '2024-10-15T09:00:00Z',
              endDate: '2024-10-15T18:00:00Z',
              capacity: 150,
              registeredCount: 142,
              type: 'CONFERENCE',
              status: 'COMPLETED',
              location: 'قاعة المؤتمرات الرئيسية - الطابق الأرضي',
              attendees: [
                { name: 'نورا الشمري', email: 'nora@techcorp.com', phone: '+966521234567' },
                { name: 'سعد العتيبي', email: 'saad@innovationsa.com', phone: '+966527654321' },
                { name: 'لينا الدوسري', email: 'lina@startupriyadh.com', phone: '+966529876543' },
                { name: 'خالد العتيبي', email: 'khalid@agrisolutions.com', phone: '+966521234567' },
                { name: 'ريم الخالدي', email: 'reem@fintechsa.com', phone: '+966531234567' },
              ]
            },
            {
              id: 'past-event-3',
              title: 'لقاء التواصل للرياديين: بناء شبكة علاقات قوية',
              title_en: 'Entrepreneurs Networking Meetup: Building Strong Connections',
              date: '2024-09-20T18:00:00Z',
              endDate: '2024-09-20T21:00:00Z',
              capacity: 40,
              registeredCount: 38,
              type: 'NETWORKING',
              status: 'COMPLETED',
              location: 'منطقة التواصل - الطابق الثاني',
              attendees: [
                { name: 'ريم الخالدي', email: 'reem@marketingpro.com', phone: '+966531234567' },
                { name: 'خالد المنصور', email: 'khalid@consultingsa.com', phone: '+966537654321' },
                { name: 'سارة الخالدي', email: 'sara@greentech.com', phone: '+966511234567' },
                { name: 'عمر السالم', email: 'omar@edutech.com', phone: '+966514321876' },
              ]
            },
            {
              id: 'past-event-4',
              title: 'ورشة عمل: تطوير التطبيقات المتنقلة باستخدام React Native',
              title_en: 'Workshop: Mobile App Development with React Native',
              date: '2024-08-10T09:00:00Z',
              endDate: '2024-08-10T17:00:00Z',
              capacity: 25,
              registeredCount: 23,
              type: 'WORKSHOP',
              status: 'COMPLETED',
              location: 'غرفة التدريب التقني - الطابق الثالث',
              attendees: [
                { name: 'أحمد السعدون', email: 'ahmed@techflow.com', phone: '+966501234567' },
                { name: 'محمد العلي', email: 'mohammed@digitalminds.com', phone: '+966509876543' },
                { name: 'لينا المالكي', email: 'lina@smartlogistics.com', phone: '+966517654321' },
              ]
            },
            {
              id: 'past-event-5',
              title: 'مؤتمر الاستثمار والتمويل: جذب المستثمرين لمشاريعك',
              title_en: 'Investment & Funding Conference: Attracting Investors to Your Projects',
              date: '2024-07-25T08:30:00Z',
              endDate: '2024-07-25T16:30:00Z',
              capacity: 80,
              registeredCount: 76,
              type: 'CONFERENCE',
              status: 'COMPLETED',
              location: 'قاعة الاجتماعات الكبرى - الطابق الرابع',
              attendees: [
                { name: 'فاطمة الزهراني', email: 'fatima@innovationhub.com', phone: '+966507654321' },
                { name: 'د. محمد الرفاعي', email: 'dr.mohammed@healthtech.com', phone: '+966519876543' },
                { name: 'سارة القحطاني', email: 'sara@greentech.com', phone: '+966511234567' },
                { name: 'عمر السالم', email: 'omar@edutech.com', phone: '+966514321876' },
                { name: 'خالد العتيبي', email: 'khalid@agrisolutions.com', phone: '+966521234567' },
              ]
            },
            {
              id: 'past-event-6',
              title: 'لقاء التواصل الشهري: تبادل الخبرات بين رواد الأعمال',
              title_en: 'Monthly Networking Meetup: Experience Sharing Among Entrepreneurs',
              date: '2024-06-15T17:00:00Z',
              endDate: '2024-06-15T20:00:00Z',
              capacity: 35,
              registeredCount: 32,
              type: 'NETWORKING',
              status: 'COMPLETED',
              location: 'منطقة الاسترخاء - الطابق الأرضي',
              attendees: [
                { name: 'نورا الشمري', email: 'nora@techcorp.com', phone: '+966521234567' },
                { name: 'سعد العتيبي', email: 'saad@innovationsa.com', phone: '+966527654321' },
                { name: 'ريم الخالدي', email: 'reem@marketingpro.com', phone: '+966531234567' },
                { name: 'خالد المنصور', email: 'khalid@consultingsa.com', phone: '+966537654321' },
              ]
            },
            {
              id: 'past-event-7',
              title: 'ورشة عمل: أساسيات التسويق الرقمي للشركات الناشئة',
              title_en: 'Workshop: Digital Marketing Basics for Startups',
              date: '2024-05-08T10:00:00Z',
              endDate: '2024-05-08T15:00:00Z',
              capacity: 30,
              registeredCount: 28,
              type: 'WORKSHOP',
              status: 'COMPLETED',
              location: 'قاعة التدريب - الطابق الثاني',
              attendees: [
                { name: 'محمد العلي', email: 'mohammed@digitalminds.com', phone: '+966509876543' },
                { name: 'سارة القحطاني', email: 'sara@greentech.com', phone: '+966511234567' },
                { name: 'عبدالله الربيع', email: 'abdullah@edutech.com', phone: '+966514321876' },
              ]
            },
            {
              id: 'past-event-8',
              title: 'مؤتمر التكنولوجيا المالية: المستقبل الرقمي للخدمات المصرفية',
              title_en: 'FinTech Conference: The Digital Future of Banking Services',
              date: '2024-04-12T09:00:00Z',
              endDate: '2024-04-12T17:00:00Z',
              capacity: 120,
              registeredCount: 115,
              type: 'CONFERENCE',
              status: 'COMPLETED',
              location: 'المسرح الرئيسي - الطابق الأرضي',
              attendees: [
                { name: 'أحمد السعدون', email: 'ahmed@techflow.com', phone: '+966501234567' },
                { name: 'فاطمة الزهراني', email: 'fatima@innovationhub.com', phone: '+966507654321' },
                { name: 'لينا الدوسري', email: 'lina@startupriyadh.com', phone: '+966529876543' },
                { name: 'د. محمد الرفاعي', email: 'dr.mohammed@healthtech.com', phone: '+966519876543' },
                { name: 'عمر السالم', email: 'omar@edutech.com', phone: '+966514321876' },
              ]
            },
          ]);
        }
      }
    } catch (error) {
      console.error('Error loading past events:', error);
    }
  };

  const loadEventRsvps = async () => {
    try {
      const response = await fetch('/api/rsvp');
      if (response.ok) {
        const data = await response.json();
        setEventRsvps(data.rsvps || []);
      }
    } catch (error) {
      console.error('Error loading RSVPs:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    const formData = new FormData(e.currentTarget);
    
    const newEvent = {
      title_ar: formData.get('title_ar') as string,
      title_en: formData.get('title_en') as string,
      description_ar: formData.get('description_ar') as string,
      description_en: formData.get('description_en') as string,
      location: formData.get('location') as string,
      startAt: new Date(formData.get('startAt') as string).toISOString(),
      endAt: new Date(formData.get('endAt') as string).toISOString(),
      capacity: formData.get('capacity') ? Number(formData.get('capacity')) : undefined,
      slug: (formData.get('title_en') as string).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      isPublished: true,
      coverImg: undefined, // TODO: Handle image upload
    };

    try {
      await eventsApi.create(newEvent);
      
      setMessage({
        type: 'success',
        text: locale === 'ar' ? 'تم إضافة الفعالية بنجاح! ✅' : 'Event added successfully! ✅'
      });
      
      (e.target as HTMLFormElement).reset();
      setCoverImage([]);
      await loadEvents();
    } catch (error: any) {
      console.error('Error creating event:', error);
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

  const handleEdit = (event: any) => {
    setEditingEvent(event);
    setCoverImage([]);
    setMessage(null);
  };

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingEvent) return;
    
    setIsSubmitting(true);
    setMessage(null);

    const formData = new FormData(e.currentTarget);
    
    const updates = {
      title_ar: formData.get('title_ar') as string,
      title_en: formData.get('title_en') as string,
      description_ar: formData.get('description_ar') as string,
      description_en: formData.get('description_en') as string,
      location: formData.get('location') as string,
      startAt: new Date(formData.get('startAt') as string).toISOString(),
      endAt: new Date(formData.get('endAt') as string).toISOString(),
      capacity: formData.get('capacity') ? Number(formData.get('capacity')) : undefined,
      slug: (formData.get('title_en') as string).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      // TODO: Handle cover image update
    };

    try {
      await eventsApi.update(editingEvent.id, updates);
      
      setMessage({
        type: 'success',
        text: locale === 'ar' ? 'تم تحديث الفعالية بنجاح! ✅' : 'Event updated successfully! ✅'
      });
      
      setEditingEvent(null);
      setCoverImage([]);
      await loadEvents();
    } catch (error: any) {
      console.error('Error updating event:', error);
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
    if (!confirm(locale === 'ar' ? 'هل تريد حذف هذه الفعالية؟' : 'Delete this event?')) {
      return;
    }

    try {
      await eventsApi.delete(id);
      setMessage({
        type: 'success',
        text: locale === 'ar' ? 'تم حذف الفعالية بنجاح!' : 'Event deleted successfully!'
      });
      await loadEvents();
    } catch (error: any) {
      console.error('Error deleting event:', error);
      setMessage({
        type: 'error',
        text: locale === 'ar' ? 'فشل حذف الفعالية' : 'Failed to delete event'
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">
            {locale === 'ar' ? 'إدارة الفعاليات' : 'Events Management'}
          </h1>
          <p className="text-muted-foreground">
            {locale === 'ar' ? 'إدارة الفعاليات والحجوزات والإحصائيات' : 'Manage events, bookings, and statistics'}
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

      {message && (
        <div className={`p-4 rounded-md text-sm ${
          message.type === 'success'
            ? 'bg-green-50 text-green-800 dark:bg-green-900/30 dark:text-green-400'
            : 'bg-red-50 text-red-800 dark:bg-red-900/30 dark:text-red-400'
        }`}>
          {message.text}
        </div>
      )}

      <Tabs defaultValue="manage" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="manage" className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            {locale === 'ar' ? 'إدارة الفعاليات' : 'Manage Events'}
          </TabsTrigger>
          <TabsTrigger value="past" className="flex items-center gap-2">
            <History className="h-4 w-4" />
            {locale === 'ar' ? 'الفعاليات السابقة' : 'Past Events'}
          </TabsTrigger>
          <TabsTrigger value="stats" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            {locale === 'ar' ? 'الإحصائيات' : 'Statistics'}
          </TabsTrigger>
        </TabsList>

        {/* Manage Events Tab */}
        <TabsContent value="manage" className="mt-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 justify-between">
            <span className="flex items-center gap-2">
              {editingEvent ? <Calendar className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
              {editingEvent 
                ? (locale === 'ar' ? 'تعديل الفعالية' : 'Edit Event')
                : (locale === 'ar' ? 'إضافة فعالية جديدة' : 'Add New Event')
              }
            </span>
            {editingEvent && (
              <Button 
                type="button" 
                variant="ghost" 
                size="sm"
                onClick={() => {
                  setEditingEvent(null);
                  setCoverImage([]);
                  setMessage(null);
                }}
              >
                {locale === 'ar' ? 'إلغاء' : 'Cancel'}
              </Button>
            )}
          </CardTitle>
          <CardDescription>
            {editingEvent 
              ? (locale === 'ar' ? 'قم بتعديل بيانات الفعالية' : 'Edit event details')
              : (locale === 'ar' ? 'املأ النموذج لإضافة فعالية جديدة' : 'Fill out the form to add a new event')
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={editingEvent ? handleUpdate : handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title_ar">{locale === 'ar' ? 'العنوان (عربي)' : 'Title (Arabic)'} *</Label>
                <Input 
                  id="title_ar" 
                  name="title_ar" 
                  defaultValue={editingEvent?.title_ar || ''}
                  placeholder="ورشة ريادة الأعمال" 
                  required 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="title_en">{locale === 'ar' ? 'العنوان (إنجليزي)' : 'Title (English)'} *</Label>
                <Input 
                  id="title_en" 
                  name="title_en" 
                  defaultValue={editingEvent?.title_en || ''}
                  placeholder="Entrepreneurship Workshop" 
                  required 
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description_ar">{locale === 'ar' ? 'الوصف (عربي)' : 'Description (Arabic)'} *</Label>
              <Textarea 
                id="description_ar" 
                name="description_ar"
                defaultValue={editingEvent?.description_ar || ''}
                placeholder="وصف تفصيلي للفعالية بالعربي..."
                rows={4}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description_en">{locale === 'ar' ? 'الوصف (إنجليزي)' : 'Description (English)'} *</Label>
              <Textarea 
                id="description_en" 
                name="description_en"
                defaultValue={editingEvent?.description_en || ''}
                placeholder="Detailed description of the event in English..."
                rows={4}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startAt">{locale === 'ar' ? 'تاريخ ووقت البداية' : 'Start Date & Time'} *</Label>
                <Input 
                  id="startAt" 
                  name="startAt" 
                  type="datetime-local" 
                  defaultValue={editingEvent?.startAt ? new Date(editingEvent.startAt).toISOString().slice(0, 16) : ''}
                  required 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="endAt">{locale === 'ar' ? 'تاريخ ووقت النهاية' : 'End Date & Time'} *</Label>
                <Input 
                  id="endAt" 
                  name="endAt" 
                  type="datetime-local" 
                  defaultValue={editingEvent?.endAt ? new Date(editingEvent.endAt).toISOString().slice(0, 16) : ''}
                  required 
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="location">{locale === 'ar' ? 'الموقع' : 'Location'} *</Label>
                <Input 
                  id="location" 
                  name="location" 
                  defaultValue={editingEvent?.location || ''}
                  placeholder="قاعة الفعاليات - الطابق الثاني" 
                  required 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="capacity">{locale === 'ar' ? 'السعة القصوى' : 'Max Capacity'}</Label>
                <Input 
                  id="capacity" 
                  name="capacity" 
                  type="number" 
                  defaultValue={editingEvent?.capacity || ''}
                  placeholder="50" 
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="eventType">{locale === 'ar' ? 'نوع الفعالية' : 'Event Type'} *</Label>
              <Select name="eventType" defaultValue={editingEvent?.eventType || 'OTHER'}>
                <SelectTrigger>
                  <SelectValue placeholder={locale === 'ar' ? 'اختر نوع الفعالية' : 'Select event type'} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="SPEAKER">
                    <div className="flex items-center gap-2">
                      <Mic className="h-4 w-4" />
                      {locale === 'ar' ? 'متحدثين' : 'Speaker'}
                    </div>
                  </SelectItem>
                  <SelectItem value="WORKSHOP">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      {locale === 'ar' ? 'ورشة عمل' : 'Workshop'}
                    </div>
                  </SelectItem>
                  <SelectItem value="NETWORKING">
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4" />
                      {locale === 'ar' ? 'تواصل' : 'Networking'}
                    </div>
                  </SelectItem>
                  <SelectItem value="CONFERENCE">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      {locale === 'ar' ? 'مؤتمر' : 'Conference'}
                    </div>
                  </SelectItem>
                  <SelectItem value="OTHER">
                    <div className="flex items-center gap-2">
                      <Plus className="h-4 w-4" />
                      {locale === 'ar' ? 'أخرى' : 'Other'}
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>{locale === 'ar' ? 'صورة الغلاف' : 'Cover Image'}</Label>
              <FileUpload
                label={locale === 'ar' ? 'اختر صورة الغلاف' : 'Choose Cover Image'}
                accept="image/*"
                multiple={false}
                maxFiles={1}
                onChange={(files) => setCoverImage(files)}
                preview={true}
              />
              <p className="text-xs text-muted-foreground">
                {locale === 'ar' ? 'صورة واحدة للفعالية (يفضل 1200x630 بكسل)' : 'One cover image (recommended 1200x630px)'}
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
                editingEvent 
                  ? (locale === 'ar' ? 'جاري التحديث...' : 'Updating...')
                  : (locale === 'ar' ? 'جاري الإضافة...' : 'Adding...')
              ) : (
                editingEvent
                  ? (locale === 'ar' ? 'تحديث الفعالية' : 'Update Event')
                  : (locale === 'ar' ? 'إضافة فعالية' : 'Add Event')
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Existing Events List */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            {locale === 'ar' ? 'الفعاليات الحالية' : 'Current Events'}
          </CardTitle>
          <CardDescription>
            {locale === 'ar' ? 'قائمة الفعاليات المضافة' : 'List of added events'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {events.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>{locale === 'ar' ? 'لا توجد فعاليات مضافة بعد' : 'No events added yet'}</p>
            </div>
          ) : (
            <div className="space-y-4 max-h-[600px] overflow-y-auto">
              {events.map((event) => {
                const title = locale === 'ar' ? event.title_ar : event.title_en;
                const startDate = new Date(event.startAt);
                
                return (
                  <div key={event.id} className="p-4 border rounded-lg hover:border-primary transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-bold text-lg">{title}</h3>
                        <p className="text-sm text-muted-foreground">
                          {startDate.toLocaleDateString(locale === 'ar' ? 'ar-SA' : 'en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          event.isPublished 
                            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                            : 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400'
                        }`}>
                          {event.isPublished ? (locale === 'ar' ? 'منشور' : 'Published') : (locale === 'ar' ? 'مسودة' : 'Draft')}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400`}>
                          {event.eventType === 'SPEAKER' && <Mic className="h-3 w-3 inline mr-1" />}
                          {event.eventType === 'WORKSHOP' && <Users className="h-3 w-3 inline mr-1" />}
                          {event.eventType === 'NETWORKING' && <Zap className="h-3 w-3 inline mr-1" />}
                          {event.eventType === 'CONFERENCE' && <Calendar className="h-3 w-3 inline mr-1" />}
                          {event.eventType === 'OTHER' && <Plus className="h-3 w-3 inline mr-1" />}
                          {event.eventType === 'SPEAKER' ? (locale === 'ar' ? 'متحدثين' : 'Speaker') :
                           event.eventType === 'WORKSHOP' ? (locale === 'ar' ? 'ورشة عمل' : 'Workshop') :
                           event.eventType === 'NETWORKING' ? (locale === 'ar' ? 'تواصل' : 'Networking') :
                           event.eventType === 'CONFERENCE' ? (locale === 'ar' ? 'مؤتمر' : 'Conference') :
                           (locale === 'ar' ? 'أخرى' : 'Other')}
                        </span>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-primary hover:text-primary hover:bg-primary/10"
                            onClick={() => handleEdit(event)}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                            onClick={() => handleDelete(event.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <p><strong>{locale === 'ar' ? 'الموقع:' : 'Location:'}</strong> {event.location}</p>
                      {event.capacity && (
                        <p><strong>{locale === 'ar' ? 'السعة:' : 'Capacity:'}</strong> {event.capacity}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
        </TabsContent>

        {/* Past Events Tab */}
        <TabsContent value="past" className="mt-6">
          <div className="space-y-6">
            <Card>
              <CardContent className="pt-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-semibold">{locale === 'ar' ? 'الفعاليات السابقة' : 'Past Events'}</h3>
                    <p className="text-sm text-muted-foreground">
                      {locale === 'ar' ? 'مراجعة الفعاليات المنتهية وإحصائيات الحضور' : 'Review completed events and attendance statistics'}
                    </p>
                  </div>
                  <Badge variant="secondary" className="text-lg px-4 py-2">
                    {pastEvents.length} {locale === 'ar' ? 'فعالية' : 'event'}{pastEvents.length !== 1 ? (locale === 'ar' ? '' : 's') : ''}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 gap-6">
              {pastEvents.map((event) => {
                const title = locale === 'ar' ? event.title : event.title_en || event.title;
                const startDate = new Date(event.date);
                const endDate = new Date(event.endDate || event.date);
                const attendanceRate = event.capacity ? Math.round((event.registeredCount / event.capacity) * 100) : 0;

                return (
                  <Card key={event.id} className="overflow-hidden">
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-xl font-bold">{title}</h3>
                            <Badge variant="outline" className="flex items-center gap-1">
                              {event.type === 'WORKSHOP' && <Users className="h-3 w-3" />}
                              {event.type === 'CONFERENCE' && <Calendar className="h-3 w-3" />}
                              {event.type === 'NETWORKING' && <Zap className="h-3 w-3" />}
                              {event.type === 'SPEAKER' && <Mic className="h-3 w-3" />}
                              {event.type === 'WORKSHOP' ? (locale === 'ar' ? 'ورشة عمل' : 'Workshop') :
                               event.type === 'CONFERENCE' ? (locale === 'ar' ? 'مؤتمر' : 'Conference') :
                               event.type === 'NETWORKING' ? (locale === 'ar' ? 'تواصل' : 'Networking') :
                               event.type === 'SPEAKER' ? (locale === 'ar' ? 'متحدثين' : 'Speaker') :
                               (locale === 'ar' ? 'أخرى' : 'Other')}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">
                            {format(startDate, 'PPP', {
                              locale: locale === 'ar' ? ar : undefined,
                            })}
                            {endDate && endDate.getTime() !== startDate.getTime() && (
                              ` - ${format(endDate, 'PPP', {
                                locale: locale === 'ar' ? ar : undefined,
                              })}`
                            )}
                          </p>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                              <div className="text-2xl font-bold text-blue-600">{event.registeredCount}</div>
                              <div className="text-muted-foreground">{locale === 'ar' ? 'حضور' : 'Attendees'}</div>
                            </div>
                            <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                              <div className="text-2xl font-bold text-green-600">{event.capacity}</div>
                              <div className="text-muted-foreground">{locale === 'ar' ? 'السعة' : 'Capacity'}</div>
                            </div>
                            <div className="text-center p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                              <div className="text-2xl font-bold text-orange-600">{attendanceRate}%</div>
                              <div className="text-muted-foreground">{locale === 'ar' ? 'معدل الحضور' : 'Attendance'}</div>
                            </div>
                            <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                              <div className="text-2xl font-bold text-purple-600">{event.location}</div>
                              <div className="text-muted-foreground">{locale === 'ar' ? 'المكان' : 'Location'}</div>
                            </div>
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedEvent(event)}
                          className="ml-4"
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          {locale === 'ar' ? 'عرض التفاصيل' : 'View Details'}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Event Details Dialog */}
            {selectedEvent && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                <div className="bg-white dark:bg-gray-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <h2 className="text-2xl font-bold">
                        {locale === 'ar' ? selectedEvent.title : selectedEvent.title_en || selectedEvent.title}
                      </h2>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedEvent(null)}
                      >
                        ✕
                      </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h3 className="font-semibold mb-3">{locale === 'ar' ? 'معلومات الفعالية' : 'Event Information'}</h3>
                        <div className="space-y-2 text-sm">
                          <p><span className="font-medium">{locale === 'ar' ? 'التاريخ:' : 'Date:'}</span> {format(new Date(selectedEvent.date), 'PPP', { locale: locale === 'ar' ? ar : undefined })}</p>
                          <p><span className="font-medium">{locale === 'ar' ? 'السعة:' : 'Capacity:'}</span> {selectedEvent.capacity}</p>
                          <p><span className="font-medium">{locale === 'ar' ? 'المكان:' : 'Location:'}</span> {selectedEvent.location}</p>
                          <p><span className="font-medium">{locale === 'ar' ? 'النوع:' : 'Type:'}</span>
                            {selectedEvent.type === 'WORKSHOP' ? (locale === 'ar' ? 'ورشة عمل' : 'Workshop') :
                             selectedEvent.type === 'CONFERENCE' ? (locale === 'ar' ? 'مؤتمر' : 'Conference') :
                             selectedEvent.type === 'NETWORKING' ? (locale === 'ar' ? 'تواصل' : 'Networking') :
                             selectedEvent.type === 'SPEAKER' ? (locale === 'ar' ? 'متحدثين' : 'Speaker') :
                             (locale === 'ar' ? 'أخرى' : 'Other')}
                          </p>
                        </div>
                      </div>
                      <div>
                        <h3 className="font-semibold mb-3">{locale === 'ar' ? 'إحصائيات الحضور' : 'Attendance Statistics'}</h3>
                        <div className="space-y-2 text-sm">
                          <p><span className="font-medium">{locale === 'ar' ? 'إجمالي المسجلين:' : 'Total Registered:'}</span> {selectedEvent.registeredCount}</p>
                          <p><span className="font-medium">{locale === 'ar' ? 'معدل الحضور:' : 'Attendance Rate:'}</span> {selectedEvent.capacity ? Math.round((selectedEvent.registeredCount / selectedEvent.capacity) * 100) : 0}%</p>
                          <p><span className="font-medium">{locale === 'ar' ? 'الحالة:' : 'Status:'}</span> {selectedEvent.status === 'COMPLETED' ? (locale === 'ar' ? 'مكتملة' : 'Completed') : (locale === 'ar' ? 'غير محدد' : 'Unknown')}</p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-3">{locale === 'ar' ? 'قائمة الحضور' : 'Attendance List'}</h3>
                      <div className="border rounded-lg overflow-hidden">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>{locale === 'ar' ? 'الاسم' : 'Name'}</TableHead>
                              <TableHead>{locale === 'ar' ? 'البريد الإلكتروني' : 'Email'}</TableHead>
                              <TableHead>{locale === 'ar' ? 'الهاتف' : 'Phone'}</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {selectedEvent.attendees?.map((attendee: any, index: number) => (
                              <TableRow key={index}>
                                <TableCell>{attendee.name}</TableCell>
                                <TableCell>{attendee.email}</TableCell>
                                <TableCell>{attendee.phone}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </TabsContent>

        {/* Statistics Tab */}
        <TabsContent value="stats" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {locale === 'ar' ? 'إجمالي الفعاليات' : 'Total Events'}
                </CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{events.length + pastEvents.length}</div>
                <p className="text-xs text-muted-foreground">
                  {locale === 'ar' ? `${events.length} نشطة، ${pastEvents.length} منتهية` : `${events.length} active, ${pastEvents.length} completed`}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {locale === 'ar' ? 'إجمالي الحجوزات' : 'Total RSVPs'}
                </CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {eventRsvps.length + pastEvents.reduce((acc, event) => acc + (event.registeredCount || 0), 0)}
                </div>
                <p className="text-xs text-muted-foreground">
                  {locale === 'ar' ? 'عبر جميع الفعاليات' : 'Across all events'}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {locale === 'ar' ? 'متوسط الحضور' : 'Average Attendance'}
                </CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {pastEvents.length > 0
                    ? Math.round(pastEvents.reduce((acc, event) => acc + (event.registeredCount || 0), 0) / pastEvents.length)
                    : 0
                  }
                </div>
                <p className="text-xs text-muted-foreground">
                  {locale === 'ar' ? 'للفعاليات المنتهية' : 'For completed events'}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {locale === 'ar' ? 'أنواع الفعاليات' : 'Event Types'}
                </CardTitle>
                <Zap className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {['WORKSHOP', 'CONFERENCE', 'NETWORKING', 'SPEAKER'].map(type => {
                    const count = [...events, ...pastEvents].filter(e => e.type === type).length;
                    return count > 0 ? (
                      <div key={type} className="flex justify-between text-sm">
                        <span>
                          {type === 'WORKSHOP' ? (locale === 'ar' ? 'ورش عمل' : 'Workshops') :
                           type === 'CONFERENCE' ? (locale === 'ar' ? 'مؤتمرات' : 'Conferences') :
                           type === 'NETWORKING' ? (locale === 'ar' ? 'تواصل' : 'Networking') :
                           type === 'SPEAKER' ? (locale === 'ar' ? 'متحدثين' : 'Speakers') :
                           type}
                        </span>
                        <span className="font-medium">{count}</span>
                      </div>
                    ) : null;
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {locale === 'ar' ? 'معدل النجاح' : 'Success Rate'}
                </CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {pastEvents.length > 0
                    ? Math.round(pastEvents.reduce((acc, event) => {
                        const rate = event.capacity ? (event.registeredCount / event.capacity) * 100 : 0;
                        return acc + rate;
                      }, 0) / pastEvents.length)
                    : 0
                  }%
                </div>
                <p className="text-xs text-muted-foreground">
                  {locale === 'ar' ? 'متوسط معدل الحضور' : 'Average attendance rate'}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {locale === 'ar' ? 'الفعاليات الشهر المقبل' : 'Next Month Events'}
                </CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {events.filter(event => {
                    const eventDate = new Date(event.startAt || event.date);
                    const nextMonth = new Date();
                    nextMonth.setMonth(nextMonth.getMonth() + 1);
                    return eventDate <= nextMonth && eventDate >= new Date();
                  }).length}
                </div>
                <p className="text-xs text-muted-foreground">
                  {locale === 'ar' ? 'مجدولة قريباً' : 'Scheduled soon'}
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

