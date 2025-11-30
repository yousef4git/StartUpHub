'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Calendar, MapPin, Users, Clock, Star, MessageSquare } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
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
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [reviews, setReviews] = useState<any[]>([]);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  useEffect(() => {
    // Load event data
    fetch(`/api/public/events/${slug}`)
      .then(res => res.json())
      .then(data => {
        setEvent(data);
        // Load reviews for this event
        if (data?.id) {
          fetch(`/api/reviews?eventId=${data.id}&visibleOnly=true`)
            .then(res => res.json())
            .then(reviewData => {
              setReviews(reviewData.reviews || []);
            })
            .catch(err => console.error('Failed to load reviews:', err));
        }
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

  const handleReview = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setReviewSubmitting(true);

    try {
      const formData = new FormData(e.currentTarget);
      const data = {
        eventId: event.id,
        userName: formData.get('reviewerName'),
        userEmail: formData.get('reviewerEmail'),
        rating: reviewRating,
        comment: reviewComment || undefined,
      };

      const response = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setMessage({
          type: 'success',
          text: locale === 'ar' ? 'تم إرسال تقييمك بنجاح! سيتم مراجعته قبل النشر.' : 'Your review has been submitted successfully! It will be reviewed before publishing.'
        });
        setReviewComment('');
        setReviewRating(5);
        (e.target as HTMLFormElement).reset();
      } else {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to submit review');
      }
    } catch (error: any) {
      setMessage({
        type: 'error',
        text: error.message || (locale === 'ar' ? 'حدث خطأ في إرسال التقييم' : 'Error submitting review'),
      });
    } finally {
      setReviewSubmitting(false);
    }
  };

  const renderStars = (rating: number, interactive = false) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type={interactive ? "button" : "button"}
            disabled={!interactive}
            onClick={interactive ? () => setReviewRating(star) : undefined}
            className={`${interactive ? 'cursor-pointer hover:scale-110' : 'cursor-default'} transition-transform`}
          >
                          <Star
                            className={`h-5 w-5 ${
                              star <= rating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }`}
                            aria-hidden="true"
                          />
          </button>
        ))}
      </div>
    );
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
          <Image
            src={event.coverImg}
            alt={title}
            width={800}
            height={256}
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

      {/* Reviews Section */}
      <div className="mt-12">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-primary" />
              {locale === 'ar' ? 'تقييمات الحدث' : 'Event Reviews'}
            </CardTitle>
            <CardDescription>
              {locale === 'ar'
                ? 'شارك تجربتك وتقييمك لهذا الحدث'
                : 'Share your experience and rating for this event'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Add Review Form */}
            <div className="border rounded-lg p-6 bg-muted/30">
              <h4 className="font-semibold mb-4">
                {locale === 'ar' ? 'أضف تقييمك' : 'Add Your Review'}
              </h4>
              <form onSubmit={handleReview} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="reviewerName">
                      {locale === 'ar' ? 'الاسم' : 'Name'} *
                    </Label>
                    <Input
                      id="reviewerName"
                      name="reviewerName"
                      required
                      disabled={reviewSubmitting}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reviewerEmail">
                      {locale === 'ar' ? 'البريد الإلكتروني' : 'Email'} *
                    </Label>
                    <Input
                      id="reviewerEmail"
                      name="reviewerEmail"
                      type="email"
                      required
                      disabled={reviewSubmitting}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>{locale === 'ar' ? 'التقييم' : 'Rating'} *</Label>
                  {renderStars(reviewRating, true)}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reviewComment">
                    {locale === 'ar' ? 'التعليق (اختياري)' : 'Comment (Optional)'}
                  </Label>
                  <Textarea
                    id="reviewComment"
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder={
                      locale === 'ar'
                        ? 'شارك تجربتك وانطباعاتك عن الحدث...'
                        : 'Share your experience and impressions about the event...'
                    }
                    disabled={reviewSubmitting}
                    rows={3}
                  />
                </div>

                <Button type="submit" disabled={reviewSubmitting}>
                  {reviewSubmitting
                    ? (locale === 'ar' ? 'جارٍ الإرسال...' : 'Submitting...')
                    : (locale === 'ar' ? 'إرسال التقييم' : 'Submit Review')
                  }
                </Button>
              </form>
            </div>

            {/* Display Reviews */}
            {reviews.length > 0 && (
              <div className="space-y-4">
                <h4 className="font-semibold">
                  {locale === 'ar' ? 'تقييمات المشاركين' : 'Participant Reviews'}
                </h4>
                {reviews.map((review) => (
                  <div key={review.id} className="border rounded-lg p-4 bg-card">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-medium">{review.userName}</p>
                        <div className="flex items-center gap-2 mt-1">
                          {renderStars(review.rating)}
                          <span className="text-sm text-muted-foreground">
                            {new Date(review.createdAt).toLocaleDateString(locale === 'ar' ? 'ar-SA' : 'en-US')}
                          </span>
                        </div>
                      </div>
                    </div>
                    {review.comment && (
                      <p className="text-muted-foreground mt-2">{review.comment}</p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {reviews.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>{locale === 'ar' ? 'لا توجد تقييمات بعد' : 'No reviews yet'}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

