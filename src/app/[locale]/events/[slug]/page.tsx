'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Calendar, MapPin, Users, Clock } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

export default function EventDetailPage({ 
  params 
}: { 
  params: { locale: string; slug: string } 
}) {
  const { locale, slug } = params;
  const t = useTranslations('events');
  const tCommon = useTranslations('common');
  
  const [event, setEvent] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    fetch(`/api/public/events/${slug}`)
      .then(res => res.json())
      .then(data => {
        setEvent(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [slug]);

  const handleRSVP = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    const formData = new FormData(e.currentTarget);
    const data = {
      eventId: event.id,
      name: formData.get('name'),
      email: formData.get('email'),
      company: formData.get('company'),
      count: parseInt(formData.get('count') as string),
      locale,
    };

    try {
      const response = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setMessage({ type: 'success', text: t('rsvp.success') });
        (e.target as HTMLFormElement).reset();
      } else {
        const error = await response.json();
        setMessage({ type: 'error', text: error.error || t('rsvp.error') });
      }
    } catch (error) {
      setMessage({ type: 'error', text: t('rsvp.error') });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-muted-foreground">{tCommon('loading')}</p>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-muted-foreground">
          {locale === 'ar' ? 'الفعالية غير موجودة' : 'Event not found'}
        </p>
      </div>
    );
  }

  const title = locale === 'ar' ? event.title_ar : event.title_en;
  const description = locale === 'ar' ? event.description_ar : event.description_en;
  const eventDate = new Date(event.startAt);
  const eventEnd = new Date(event.endAt);

  return (
    <div className="flex flex-col gap-8 py-8">
      {/* Event Header */}
      <div className="max-w-4xl mx-auto w-full">
        <h1 className="text-4xl font-bold tracking-tight mb-4">{title}</h1>
        
        <div className="flex flex-wrap gap-4 text-muted-foreground mb-6">
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            <span>{eventDate.toLocaleDateString(locale)}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            <span>
              {eventDate.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' })} - 
              {eventEnd.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            <span>{event.location}</span>
          </div>
          {event.capacity && (
            <Badge variant="secondary">
              <Users className="h-4 w-4 me-1" />
              {event.capacity} {locale === 'ar' ? 'مقعد' : 'seats'}
            </Badge>
          )}
        </div>

        {event.coverImg && (
          <img
            src={event.coverImg}
            alt={title}
            className="w-full h-64 object-cover rounded-2xl mb-6"
          />
        )}

        <div className="prose dark:prose-invert max-w-none">
          <p className="text-lg leading-relaxed">{description}</p>
        </div>
      </div>

      <Separator className="my-4" />

      {/* RSVP Form */}
      <div className="max-w-2xl mx-auto w-full">
        <Card>
          <CardHeader>
            <CardTitle>{t('rsvp.title')}</CardTitle>
            <CardDescription>
              {locale === 'ar'
                ? 'سجل حضورك وسنرسل لك تفاصيل الفعالية'
                : 'Register your attendance and we\'ll send you event details'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleRSVP} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">{t('rsvp.name')}</Label>
                <Input id="name" name="name" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">{t('rsvp.email')}</Label>
                <Input id="email" name="email" type="email" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="company">{t('rsvp.company')}</Label>
                <Input id="company" name="company" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="count">{t('rsvp.attendees')}</Label>
                <Input
                  id="count"
                  name="count"
                  type="number"
                  min="1"
                  max="10"
                  defaultValue="1"
                  required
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

              <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting ? tCommon('loading') : t('rsvp.submit')}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

