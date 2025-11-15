'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, Plus, ArrowLeft, Trash2, Pencil } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { FileUpload } from '@/components/ui/file-upload';
import { eventsApi } from '@/lib/supabase';
import Link from 'next/link';

export default function AdminEventsPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [coverImage, setCoverImage] = useState<File[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [editingEvent, setEditingEvent] = useState<any | null>(null);

  useEffect(() => {
    const userStr = sessionStorage.getItem('user');
    if (!userStr) {
      router.push(`/${locale}/auth/signin`);
    } else {
      setUser(JSON.parse(userStr));
    }
    
    loadEvents();
  }, [locale, router]);

  const loadEvents = async () => {
    try {
      const data = await eventsApi.getAll();
      setEvents(data || []);
    } catch (error) {
      console.error('Error loading events:', error);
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
    <div className="flex flex-col gap-8 py-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">
            {locale === 'ar' ? 'إدارة الفعاليات' : 'Manage Events'}
          </h1>
          <p className="text-muted-foreground">
            {locale === 'ar' ? 'إضافة وتعديل الفعاليات والورش' : 'Add and edit events and workshops'}
          </p>
        </div>
        <Button asChild variant="outline">
          <Link href={`/${locale}/admin`}>
            <ArrowLeft className="h-4 w-4 me-2" />
            {locale === 'ar' ? 'العودة' : 'Back'}
          </Link>
        </Button>
      </div>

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
    </div>
  );
}

