import { PrismaClient, MembershipKind, OfficeStatus } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Seed Coworking Membership Plans (with prices, pre-VAT)
  const coworkingPlans = [
    {
      kind: MembershipKind.COWORKING,
      code: 'hot-desk',
      name_ar: 'مكتب مشترك',
      name_en: 'Hot Desk',
      priceSar: 1015,
      vatIncluded: false,
      features_ar: [
        'الوصول خلال ساعات العمل الرسمية',
        'إنترنت عالي السرعة',
        'مطبخ مشترك',
        'صالة استقبال',
      ],
      features_en: [
        'Access during business hours',
        'High-speed internet',
        'Shared kitchen',
        'Reception area',
      ],
      sortOrder: 1,
    },
    {
      kind: MembershipKind.COWORKING,
      code: 'dedicated-desk',
      name_ar: 'مكتب مخصص',
      name_en: 'Dedicated Desk',
      priceSar: 1999,
      vatIncluded: false,
      features_ar: [
        'مكتب مخصص دائم',
        'الوصول خلال ساعات العمل',
        'خزانة قفل شخصية',
        'إنترنت عالي السرعة',
        'مطبخ مشترك',
      ],
      features_en: [
        'Permanent dedicated desk',
        'Access during business hours',
        'Personal locker',
        'High-speed internet',
        'Shared kitchen',
      ],
      sortOrder: 2,
    },
    {
      kind: MembershipKind.COWORKING,
      code: 'private-office',
      name_ar: 'مكتب خاص',
      name_en: 'Private Office',
      priceSar: 3870,
      vatIncluded: false,
      features_ar: [
        'مكتب خاص مغلق',
        'الوصول 24/7',
        'خزانة شخصية',
        'إنترنت عالي السرعة',
        'مطبخ مشترك',
        'خدمات استقبال',
      ],
      features_en: [
        'Private enclosed office',
        '24/7 access',
        'Personal storage',
        'High-speed internet',
        'Shared kitchen',
        'Reception services',
      ],
      sortOrder: 3,
    },
  ];

  for (const plan of coworkingPlans) {
    await prisma.membershipPlan.upsert({
      where: { code: plan.code },
      update: plan,
      create: plan,
    });
  }
  console.log('✅ Coworking plans seeded');

  // Seed Program Membership Plans (prices TBD, contact for pricing)
  const programPlans = [
    {
      kind: MembershipKind.PROGRAM,
      code: 'virtual',
      name_ar: 'العضوية الافتراضية',
      name_en: 'Virtual Membership',
      priceSar: null,
      vatIncluded: false,
      features_ar: [
        'ساعات شهرية لقاعات الاجتماعات',
        'الوصول خلال ساعات العمل',
        'عنوان عمل افتراضي',
        'استقبال البريد',
      ],
      features_en: [
        'Monthly meeting room hours',
        'Access during business hours',
        'Virtual business address',
        'Mail reception',
      ],
      sortOrder: 1,
    },
    {
      kind: MembershipKind.PROGRAM,
      code: 'pioneers',
      name_ar: 'عضوية الرواد',
      name_en: 'Pioneers Membership',
      priceSar: null,
      vatIncluded: false,
      features_ar: [
        'ساعات شهرية لمنطقة العصف الذهني',
        'ساعات إضافية لقاعات الاجتماعات',
        'الوصول خلال ساعات العمل',
        'دعم الأعمال',
        'فعاليات مجتمعية',
      ],
      features_en: [
        'Monthly brainstorming area hours',
        'Extra meeting room hours',
        'Access during business hours',
        'Business support',
        'Community events',
      ],
      sortOrder: 2,
    },
    {
      kind: MembershipKind.PROGRAM,
      code: 'pioneers-plus',
      name_ar: 'عضوية الرواد+',
      name_en: 'Pioneers+ Membership',
      priceSar: null,
      vatIncluded: false,
      features_ar: [
        'الوصول 24/7',
        'ساعات إضافية للمرافق',
        'دعم مخصص للأعمال',
        'أولوية حضور الفعاليات',
        'خصومات على الخدمات',
      ],
      features_en: [
        '24/7 access',
        'Extra facility hours',
        'Dedicated business support',
        'Priority event access',
        'Service discounts',
      ],
      sortOrder: 3,
    },
    {
      kind: MembershipKind.PROGRAM,
      code: 'vip',
      name_ar: 'عضوية VIP',
      name_en: 'VIP Membership',
      priceSar: null,
      vatIncluded: false,
      features_ar: [
        'مكتب خاص مفروش لشخص واحد',
        'دعوات للفعاليات الحصرية',
        'ترويج عبر وسائل التواصل الاجتماعي',
        'ساعات إضافية لقاعات الاجتماعات',
        'الوصول خلال ساعات العمل',
      ],
      features_en: [
        'Private furnished office for 1',
        'Exclusive event invitations',
        'Social media promotion',
        'Extra meeting room hours',
        'Access during business hours',
      ],
      sortOrder: 4,
    },
    {
      kind: MembershipKind.PROGRAM,
      code: 'vip-plus',
      name_ar: 'عضوية +VIP',
      name_en: 'VIP+ Membership',
      priceSar: null,
      vatIncluded: false,
      features_ar: [
        'مكتب خاص لـ 2-4 أشخاص',
        'الوصول 24/7',
        'دعوات حصرية للفعاليات',
        'ترويج مميز عبر وسائل التواصل',
        'ساعات إضافية مكثفة',
        'خدمات كونسيرج',
      ],
      features_en: [
        'Private office for 2-4 people',
        '24/7 access',
        'Exclusive event invitations',
        'Premium social promotion',
        'Extensive extra hours',
        'Concierge services',
      ],
      sortOrder: 5,
    },
  ];

  for (const plan of programPlans) {
    await prisma.membershipPlan.upsert({
      where: { code: plan.code },
      update: plan,
      create: plan,
    });
  }
  console.log('✅ Program membership plans seeded');

  // Seed sample offices
  const offices = [
    {
      name: 'Office A-101',
      sizeSqm: 25,
      status: OfficeStatus.AVAILABLE,
      monthlyPriceSar: 3870,
      floor: 1,
      amenities: ['Window', 'Air Conditioning', 'Network Port'],
      photos: [],
    },
    {
      name: 'Office A-102',
      sizeSqm: 30,
      status: OfficeStatus.RENTED,
      monthlyPriceSar: 4200,
      floor: 1,
      amenities: ['Window', 'Air Conditioning', 'Network Port', 'Private Entrance'],
      photos: [],
    },
    {
      name: 'Office B-201',
      sizeSqm: 40,
      status: OfficeStatus.AVAILABLE,
      monthlyPriceSar: 5500,
      floor: 2,
      amenities: ['Large Window', 'Air Conditioning', 'Network Port', 'Kitchenette'],
      photos: [],
    },
    {
      name: 'Office B-202',
      sizeSqm: 20,
      status: OfficeStatus.MAINTENANCE,
      monthlyPriceSar: 3200,
      floor: 2,
      amenities: ['Air Conditioning', 'Network Port'],
      photos: [],
    },
  ];

  for (const office of offices) {
    await prisma.office.create({ data: office });
  }
  console.log('✅ Sample offices seeded');

  // Seed meeting rooms
  const rooms = [
    {
      name: 'Conference Room Alpha',
      capacity: 10,
      hourlyPriceSar: 150,
      amenities: ['Projector', 'Whiteboard', 'Video Conference', 'Air Conditioning'],
      isPublic: true,
    },
    {
      name: 'Meeting Room Beta',
      capacity: 6,
      hourlyPriceSar: 100,
      amenities: ['TV Screen', 'Whiteboard', 'Air Conditioning'],
      isPublic: true,
    },
    {
      name: 'Huddle Room',
      capacity: 4,
      hourlyPriceSar: 75,
      amenities: ['TV Screen', 'Whiteboard'],
      isPublic: true,
    },
  ];

  for (const room of rooms) {
    await prisma.room.create({ data: room });
  }
  console.log('✅ Meeting rooms seeded');

  // Seed sample events
  const events = [
    {
      title_ar: 'ورشة عمل ريادة الأعمال',
      title_en: 'Entrepreneurship Workshop',
      slug: 'entrepreneurship-workshop-2025',
      startAt: new Date('2025-12-15T17:00:00+03:00'),
      endAt: new Date('2025-12-15T20:00:00+03:00'),
      location: 'Conference Room Alpha',
      capacity: 50,
      description_ar: 'انضم إلينا في ورشة عمل شاملة حول ريادة الأعمال وبناء الشركات الناشئة',
      description_en: 'Join us for a comprehensive workshop on entrepreneurship and startup building',
      isPublished: true,
    },
    {
      title_ar: 'لقاء شبكات ريادية',
      title_en: 'Startup Networking Meetup',
      slug: 'networking-meetup-jan-2026',
      startAt: new Date('2026-01-20T18:00:00+03:00'),
      endAt: new Date('2026-01-20T21:00:00+03:00'),
      location: 'Main Hall',
      capacity: 100,
      description_ar: 'فرصة للتواصل مع رواد الأعمال والمستثمرين في الرياض',
      description_en: 'Network with entrepreneurs and investors in Riyadh',
      isPublished: true,
    },
  ];

  for (const event of events) {
    await prisma.event.create({ data: event });
  }
  console.log('✅ Sample events seeded');

  // Seed sample companies
  const companies = [
    {
      name: 'TechStart Arabia',
      oneLiner_ar: 'حلول تقنية مبتكرة للشركات الناشئة',
      oneLiner_en: 'Innovative tech solutions for startups',
      website: 'https://techstart.example.com',
    },
    {
      name: 'Green Ventures',
      oneLiner_ar: 'استثمار في المشاريع المستدامة',
      oneLiner_en: 'Investing in sustainable projects',
      website: 'https://greenventures.example.com',
    },
  ];

  for (const company of companies) {
    await prisma.company.create({ data: company });
  }
  console.log('✅ Sample companies seeded');

  // Seed sample partners
  const partners = [
    {
      name: 'وادي مكة للتقنية',
      website: 'https://www.wadimakkah.sa',
      description_ar: 'شريك استراتيجي في دعم الابتكار',
      description_en: 'Strategic partner in innovation support',
    },
    {
      name: 'Monsha\'at',
      website: 'https://www.monshaat.gov.sa',
      description_ar: 'الهيئة العامة للمنشآت الصغيرة والمتوسطة',
      description_en: 'General Authority for Small and Medium Enterprises',
    },
  ];

  for (const partner of partners) {
    await prisma.partner.create({ data: partner });
  }
  console.log('✅ Sample partners seeded');

  console.log('✨ Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

