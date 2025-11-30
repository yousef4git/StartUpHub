'use client';

import { useState, useEffect } from 'react';
import { useLocale } from 'next-intl';
import { format } from 'date-fns';
import { ar } from 'date-fns/locale';
import {
  CheckCircle,
  XCircle,
  Clock,
  Eye,
  Edit,
  Download,
  Search,
  Filter,
  Calendar,
  User,
  Building,
  CreditCard,
  FileText,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface Booking {
  id: string;
  bookingType: 'MEMBERSHIP' | 'OFFICE' | 'ROOM';
  companyName: string;
  companyProfile: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  discountCode?: string;
  discountAmount: number;
  finalPrice: number;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'COMPLETED' | 'CANCELLED';
  bankTransferReceipt?: string;
  createdAt: string;
  membershipPlan?: {
    name_ar: string;
    name_en: string;
  };
  office?: {
    name: string;
  };
  room?: {
    name: string;
  };
}

const statusConfig = {
  PENDING: { color: 'bg-yellow-500', icon: Clock, label: { ar: 'في الانتظار', en: 'Pending' } },
  APPROVED: { color: 'bg-green-500', icon: CheckCircle, label: { ar: 'مُعتمد', en: 'Approved' } },
  REJECTED: { color: 'bg-red-500', icon: XCircle, label: { ar: 'مرفوض', en: 'Rejected' } },
  COMPLETED: { color: 'bg-blue-500', icon: CheckCircle, label: { ar: 'مكتمل', en: 'Completed' } },
  CANCELLED: { color: 'bg-gray-500', icon: XCircle, label: { ar: 'ملغي', en: 'Cancelled' } },
};

export default function BookingsAdminPage() {
  const locale = useLocale();
  const isArabic = locale === 'ar';
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchBookings();
  }, [statusFilter, typeFilter]);

  const fetchBookings = async () => {
    try {
      const params = new URLSearchParams();
      if (statusFilter !== 'all') params.set('status', statusFilter);
      if (typeFilter !== 'all') params.set('type', typeFilter);

      const response = await fetch(`/api/bookings?${params}`);
      if (response.ok) {
        const data = await response.json();
        setBookings(data.bookings);
      }
    } catch (error) {
      console.error('Failed to fetch bookings:', error);
    } finally {
      setLoading(false);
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
        await fetchBookings();
      }
    } catch (error) {
      console.error('Failed to update booking:', error);
    }
  };

  const filteredBookings = bookings.filter(booking =>
    booking.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    booking.contactName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    booking.contactEmail.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getBookingTypeLabel = (type: string) => {
    const labels = {
      MEMBERSHIP: { ar: 'عضوية', en: 'Membership' },
      OFFICE: { ar: 'مكتب', en: 'Office' },
      ROOM: { ar: 'غرفة', en: 'Room' },
    };
    return labels[type as keyof typeof labels][locale as 'ar' | 'en'];
  };

  const getItemName = (booking: Booking) => {
    if (booking.bookingType === 'MEMBERSHIP' && booking.membershipPlan) {
      return isArabic ? booking.membershipPlan.name_ar : booking.membershipPlan.name_en;
    }
    if (booking.bookingType === 'OFFICE' && booking.office) {
      return booking.office.name;
    }
    if (booking.bookingType === 'ROOM' && booking.room) {
      return booking.room.name;
    }
    return isArabic ? 'غير محدد' : 'Not specified';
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
            {isArabic ? 'إدارة الحجوزات' : 'Bookings Management'}
          </h1>
          <p className="text-muted-foreground">
            {isArabic ? 'مراجعة وإدارة طلبات الحجز' : 'Review and manage booking requests'}
          </p>
        </div>
        <Badge variant="secondary" className="text-lg px-4 py-2">
          {filteredBookings.length} {isArabic ? 'حجز' : 'booking'}{filteredBookings.length !== 1 ? (isArabic ? '' : 's') : ''}
        </Badge>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder={isArabic ? 'البحث في الحجوزات...' : 'Search bookings...'}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder={isArabic ? 'حالة الحجز' : 'Booking Status'} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{isArabic ? 'جميع الحالات' : 'All Statuses'}</SelectItem>
                <SelectItem value="PENDING">{isArabic ? 'في الانتظار' : 'Pending'}</SelectItem>
                <SelectItem value="APPROVED">{isArabic ? 'مُعتمد' : 'Approved'}</SelectItem>
                <SelectItem value="REJECTED">{isArabic ? 'مرفوض' : 'Rejected'}</SelectItem>
                <SelectItem value="COMPLETED">{isArabic ? 'مكتمل' : 'Completed'}</SelectItem>
                <SelectItem value="CANCELLED">{isArabic ? 'ملغي' : 'Cancelled'}</SelectItem>
              </SelectContent>
            </Select>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder={isArabic ? 'نوع الحجز' : 'Booking Type'} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{isArabic ? 'جميع الأنواع' : 'All Types'}</SelectItem>
                <SelectItem value="MEMBERSHIP">{isArabic ? 'عضوية' : 'Membership'}</SelectItem>
                <SelectItem value="OFFICE">{isArabic ? 'مكتب' : 'Office'}</SelectItem>
                <SelectItem value="ROOM">{isArabic ? 'غرفة' : 'Room'}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Bookings Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{isArabic ? 'الشركة' : 'Company'}</TableHead>
                <TableHead>{isArabic ? 'النوع' : 'Type'}</TableHead>
                <TableHead>{isArabic ? 'المبلغ' : 'Amount'}</TableHead>
                <TableHead>{isArabic ? 'الحالة' : 'Status'}</TableHead>
                <TableHead>{isArabic ? 'التاريخ' : 'Date'}</TableHead>
                <TableHead>{isArabic ? 'الإجراءات' : 'Actions'}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBookings.map((booking) => {
                const statusInfo = statusConfig[booking.status];
                const StatusIcon = statusInfo.icon;

                return (
                  <TableRow key={booking.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{booking.companyName}</p>
                        <p className="text-sm text-muted-foreground">{booking.contactName}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{getBookingTypeLabel(booking.bookingType)}</p>
                        <p className="text-sm text-muted-foreground">{getItemName(booking)}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <p className="font-medium">{booking.finalPrice.toLocaleString()} {isArabic ? 'ر.س' : 'SAR'}</p>
                      {booking.discountAmount > 0 && (
                        <p className="text-sm text-green-600">
                          {isArabic ? 'خصم:' : 'Discount:'} {booking.discountAmount.toLocaleString()} {isArabic ? 'ر.س' : 'SAR'}
                        </p>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge className={`${statusInfo.color} text-white`}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {statusInfo.label[locale as 'ar' | 'en']}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {format(new Date(booking.createdAt), 'dd/MM/yyyy', {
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
                              onClick={() => setSelectedBooking(booking)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle>
                                {isArabic ? 'تفاصيل الحجز' : 'Booking Details'}
                              </DialogTitle>
                              <DialogDescription>
                                {booking.companyName} - {getBookingTypeLabel(booking.bookingType)}
                              </DialogDescription>
                            </DialogHeader>
                            {selectedBooking && (
                              <div className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                  <div className="space-y-4">
                                    <div>
                                      <h4 className="font-semibold mb-2">{isArabic ? 'معلومات الشركة' : 'Company Info'}</h4>
                                      <p><strong>{isArabic ? 'الاسم:' : 'Name:'}</strong> {selectedBooking.companyName}</p>
                                      <p><strong>{isArabic ? 'البروفايل:' : 'Profile:'}</strong> {selectedBooking.companyProfile}</p>
                                    </div>
                                    <div>
                                      <h4 className="font-semibold mb-2">{isArabic ? 'معلومات التواصل' : 'Contact Info'}</h4>
                                      <p><strong>{isArabic ? 'الاسم:' : 'Name:'}</strong> {selectedBooking.contactName}</p>
                                      <p><strong>{isArabic ? 'البريد:' : 'Email:'}</strong> {selectedBooking.contactEmail}</p>
                                      <p><strong>{isArabic ? 'الهاتف:' : 'Phone:'}</strong> {selectedBooking.contactPhone}</p>
                                    </div>
                                  </div>
                                  <div className="space-y-4">
                                    <div>
                                      <h4 className="font-semibold mb-2">{isArabic ? 'تفاصيل الحجز' : 'Booking Details'}</h4>
                                      <p><strong>{isArabic ? 'النوع:' : 'Type:'}</strong> {getBookingTypeLabel(selectedBooking.bookingType)}</p>
                                      <p><strong>{isArabic ? 'العنصر:' : 'Item:'}</strong> {getItemName(selectedBooking)}</p>
                                      <p><strong>{isArabic ? 'المبلغ:' : 'Amount:'}</strong> {selectedBooking.finalPrice.toLocaleString()} {isArabic ? 'ر.س' : 'SAR'}</p>
                                      {selectedBooking.discountCode && (
                                        <p><strong>{isArabic ? 'كود الخصم:' : 'Discount Code:'}</strong> {selectedBooking.discountCode}</p>
                                      )}
                                    </div>
                                  </div>
                                </div>
                                <div className="flex gap-2 pt-4">
                                  {selectedBooking.status === 'PENDING' && (
                                    <>
                                      <Button
                                        onClick={() => updateBookingStatus(selectedBooking.id, 'APPROVED')}
                                        className="bg-green-600 hover:bg-green-700"
                                      >
                                        <CheckCircle className="h-4 w-4 mr-2" />
                                        {isArabic ? 'اعتماد' : 'Approve'}
                                      </Button>
                                      <Button
                                        onClick={() => updateBookingStatus(selectedBooking.id, 'REJECTED')}
                                        variant="destructive"
                                      >
                                        <XCircle className="h-4 w-4 mr-2" />
                                        {isArabic ? 'رفض' : 'Reject'}
                                      </Button>
                                    </>
                                  )}
                                  <Button variant="outline">
                                    <Download className="h-4 w-4 mr-2" />
                                    {isArabic ? 'تحميل المستندات' : 'Download Documents'}
                                  </Button>
                                </div>
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>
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
  );
}
