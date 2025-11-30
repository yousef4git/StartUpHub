'use client';

import { useState, useEffect } from 'react';
import { useLocale } from 'next-intl';
import { format } from 'date-fns';
import { ar } from 'date-fns/locale';
import {
  Star,
  Eye,
  EyeOff,
  Trash2,
  MessageSquare,
  CheckCircle,
  XCircle,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

interface Review {
  id: string;
  userName: string;
  userEmail: string;
  rating: number;
  comment?: string;
  isVisible: boolean;
  createdAt: string;
  event: {
    title_ar: string;
    title_en: string;
  };
}

export default function ReviewsAdminPage() {
  const locale = useLocale();
  const isArabic = locale === 'ar';
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const response = await fetch('/api/reviews');
      if (response.ok) {
        const data = await response.json();
        setReviews(data.reviews);
      }
    } catch (error) {
      console.error('Failed to fetch reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleReviewVisibility = async (reviewId: string, isVisible: boolean) => {
    try {
      const response = await fetch(`/api/reviews/${reviewId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isVisible }),
      });

      if (response.ok) {
        await fetchReviews();
      }
    } catch (error) {
      console.error('Failed to update review:', error);
    }
  };

  const deleteReview = async (reviewId: string) => {
    if (!confirm(isArabic ? 'هل أنت متأكد من حذف هذا التقييم؟' : 'Are you sure you want to delete this review?')) {
      return;
    }

    try {
      const response = await fetch(`/api/reviews/${reviewId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        await fetchReviews();
      }
    } catch (error) {
      console.error('Failed to delete review:', error);
    }
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-4 w-4 ${
              star <= rating
                ? 'fill-yellow-400 text-yellow-400'
                : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  const visibleReviews = reviews.filter(review => review.isVisible);
  const hiddenReviews = reviews.filter(review => !review.isVisible);
  const averageRating = visibleReviews.length > 0
    ? (visibleReviews.reduce((sum, review) => sum + review.rating, 0) / visibleReviews.length).toFixed(1)
    : '0.0';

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
            {isArabic ? 'إدارة التقييمات' : 'Reviews Management'}
          </h1>
          <p className="text-muted-foreground">
            {isArabic ? 'مراجعة وإدارة تقييمات العملاء' : 'Review and manage customer reviews'}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Badge variant="secondary" className="text-lg px-4 py-2">
            ⭐ {averageRating} ({visibleReviews.length})
          </Badge>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {isArabic ? 'إجمالي التقييمات' : 'Total Reviews'}
                </p>
                <p className="text-2xl font-bold">{reviews.length}</p>
              </div>
              <MessageSquare className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {isArabic ? 'التقييمات المعروضة' : 'Visible Reviews'}
                </p>
                <p className="text-2xl font-bold">{visibleReviews.length}</p>
              </div>
              <Eye className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {isArabic ? 'التقييمات المخفية' : 'Hidden Reviews'}
                </p>
                <p className="text-2xl font-bold">{hiddenReviews.length}</p>
              </div>
              <EyeOff className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Reviews Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{isArabic ? 'المستخدم' : 'User'}</TableHead>
                <TableHead>{isArabic ? 'الحدث' : 'Event'}</TableHead>
                <TableHead>{isArabic ? 'التقييم' : 'Rating'}</TableHead>
                <TableHead>{isArabic ? 'التعليق' : 'Comment'}</TableHead>
                <TableHead>{isArabic ? 'الحالة' : 'Status'}</TableHead>
                <TableHead>{isArabic ? 'التاريخ' : 'Date'}</TableHead>
                <TableHead>{isArabic ? 'الإجراءات' : 'Actions'}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reviews.map((review) => (
                <TableRow key={review.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{review.userName}</p>
                      <p className="text-sm text-muted-foreground">{review.userEmail}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <p className="font-medium">
                      {isArabic ? review.event.title_ar : review.event.title_en}
                    </p>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {renderStars(review.rating)}
                      <span className="text-sm font-medium">{review.rating}/5</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <p className="max-w-xs truncate">
                      {review.comment || (isArabic ? 'بدون تعليق' : 'No comment')}
                    </p>
                  </TableCell>
                  <TableCell>
                    <Badge className={review.isVisible ? 'bg-success/10 text-success border-success/20' : 'bg-muted text-muted-foreground border-border'}>
                      {review.isVisible ? (isArabic ? 'معروض' : 'Visible') : (isArabic ? 'مخفي' : 'Hidden')}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {format(new Date(review.createdAt), 'dd/MM/yyyy', {
                      locale: isArabic ? ar : undefined,
                    })}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedReview(review)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>
                              {isArabic ? 'تفاصيل التقييم' : 'Review Details'}
                            </DialogTitle>
                            <DialogDescription>
                              {isArabic ? 'من' : 'From'} {selectedReview?.userName}
                            </DialogDescription>
                          </DialogHeader>
                          {selectedReview && (
                            <div className="space-y-4">
                              <div>
                                <p className="font-medium">
                                  {isArabic ? 'الحدث:' : 'Event:'} {isArabic ? selectedReview.event.title_ar : selectedReview.event.title_en}
                                </p>
                                <div className="flex items-center gap-2 mt-2">
                                  {renderStars(selectedReview.rating)}
                                  <span className="text-sm font-medium">{selectedReview.rating}/5</span>
                                </div>
                              </div>
                              {selectedReview.comment && (
                                <div>
                                  <p className="font-medium mb-2">
                                    {isArabic ? 'التعليق:' : 'Comment:'}
                                  </p>
                                  <p className="text-muted-foreground bg-muted p-3 rounded">
                                    {selectedReview.comment}
                                  </p>
                                </div>
                              )}
                              <div className="flex gap-2 pt-4">
                                <Button
                                  onClick={() => toggleReviewVisibility(selectedReview.id, !selectedReview.isVisible)}
                                  variant={selectedReview.isVisible ? "destructive" : "default"}
                                >
                                  {selectedReview.isVisible ? (
                                    <>
                                      <EyeOff className="h-4 w-4 mr-2" />
                                      {isArabic ? 'إخفاء' : 'Hide'}
                                    </>
                                  ) : (
                                    <>
                                      <Eye className="h-4 w-4 mr-2" />
                                      {isArabic ? 'عرض' : 'Show'}
                                    </>
                                  )}
                                </Button>
                                <Button
                                  onClick={() => deleteReview(selectedReview.id)}
                                  variant="outline"
                                >
                                  <Trash2 className="h-4 w-4 mr-2" />
                                  {isArabic ? 'حذف' : 'Delete'}
                                </Button>
                              </div>
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleReviewVisibility(review.id, !review.isVisible)}
                      >
                        {review.isVisible ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </Button>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteReview(review.id)}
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
  );
}
