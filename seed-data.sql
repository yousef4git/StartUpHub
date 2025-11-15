-- Seed Coworking Membership Plans
INSERT INTO membership_plans (id, kind, code, name_ar, name_en, "priceSar", "vatIncluded", features_ar, features_en, "sortOrder", "createdAt", "updatedAt") VALUES
('cm001', 'COWORKING', 'hot-desk', 'مكتب مشترك', 'Hot Desk', 1015.00, false, 
 ARRAY['الوصول خلال ساعات العمل الرسمية', 'إنترنت عالي السرعة', 'مطبخ مشترك', 'صالة استقبال'], 
 ARRAY['Access during business hours', 'High-speed internet', 'Shared kitchen', 'Reception area'], 
 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
 
('cm002', 'COWORKING', 'dedicated-desk', 'مكتب مخصص', 'Dedicated Desk', 1999.00, false,
 ARRAY['مكتب مخصص دائم', 'الوصول خلال ساعات العمل', 'خزانة قفل شخصية', 'إنترنت عالي السرعة', 'مطبخ مشترك'],
 ARRAY['Permanent dedicated desk', 'Access during business hours', 'Personal locker', 'High-speed internet', 'Shared kitchen'],
 2, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
 
('cm003', 'COWORKING', 'private-office', 'مكتب خاص', 'Private Office', 3870.00, false,
 ARRAY['مكتب خاص مغلق', 'الوصول 24/7', 'خزانة شخصية', 'إنترنت عالي السرعة', 'مطبخ مشترك', 'خدمات استقبال'],
 ARRAY['Private enclosed office', '24/7 access', 'Personal storage', 'High-speed internet', 'Shared kitchen', 'Reception services'],
 3, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Seed Program Memberships
INSERT INTO membership_plans (id, kind, code, name_ar, name_en, "priceSar", "vatIncluded", features_ar, features_en, "sortOrder", "createdAt", "updatedAt") VALUES
('pm001', 'PROGRAM', 'virtual', 'العضوية الافتراضية', 'Virtual Membership', NULL, false,
 ARRAY['ساعات شهرية لقاعات الاجتماعات', 'الوصول خلال ساعات العمل', 'عنوان عمل افتراضي', 'استقبال البريد'],
 ARRAY['Monthly meeting room hours', 'Access during business hours', 'Virtual business address', 'Mail reception'],
 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
 
('pm002', 'PROGRAM', 'pioneers', 'عضوية الرواد', 'Pioneers Membership', NULL, false,
 ARRAY['ساعات شهرية لمنطقة العصف الذهني', 'ساعات إضافية لقاعات الاجتماعات', 'الوصول خلال ساعات العمل', 'دعم الأعمال', 'فعاليات مجتمعية'],
 ARRAY['Monthly brainstorming area hours', 'Extra meeting room hours', 'Access during business hours', 'Business support', 'Community events'],
 2, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
 
('pm003', 'PROGRAM', 'pioneers-plus', 'عضوية الرواد+', 'Pioneers+ Membership', NULL, false,
 ARRAY['الوصول 24/7', 'ساعات إضافية للمرافق', 'دعم مخصص للأعمال', 'أولوية حضور الفعاليات', 'خصومات على الخدمات'],
 ARRAY['24/7 access', 'Extra facility hours', 'Dedicated business support', 'Priority event access', 'Service discounts'],
 3, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
 
('pm004', 'PROGRAM', 'vip', 'عضوية VIP', 'VIP Membership', NULL, false,
 ARRAY['مكتب خاص مفروش لشخص واحد', 'دعوات للفعاليات الحصرية', 'ترويج عبر وسائل التواصل الاجتماعي', 'ساعات إضافية لقاعات الاجتماعات', 'الوصول خلال ساعات العمل'],
 ARRAY['Private furnished office for 1', 'Exclusive event invitations', 'Social media promotion', 'Extra meeting room hours', 'Access during business hours'],
 4, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
 
('pm005', 'PROGRAM', 'vip-plus', 'عضوية +VIP', 'VIP+ Membership', NULL, false,
 ARRAY['مكتب خاص لـ 2-4 أشخاص', 'الوصول 24/7', 'دعوات حصرية للفعاليات', 'ترويج مميز عبر وسائل التواصل', 'ساعات إضافية مكثفة', 'خدمات كونسيرج'],
 ARRAY['Private office for 2-4 people', '24/7 access', 'Exclusive event invitations', 'Premium social promotion', 'Extensive extra hours', 'Concierge services'],
 5, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Seed Offices
INSERT INTO offices (id, name, "sizeSqm", photos, status, "monthlyPriceSar", floor, amenities, "createdAt", "updatedAt") VALUES
('of001', 'Office A-101', 25, ARRAY[]::TEXT[], 'AVAILABLE', 3870.00, 1, ARRAY['Window', 'Air Conditioning', 'Network Port'], CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('of002', 'Office A-102', 30, ARRAY[]::TEXT[], 'RENTED', 4200.00, 1, ARRAY['Window', 'Air Conditioning', 'Network Port', 'Private Entrance'], CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('of003', 'Office B-201', 40, ARRAY[]::TEXT[], 'AVAILABLE', 5500.00, 2, ARRAY['Large Window', 'Air Conditioning', 'Network Port', 'Kitchenette'], CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('of004', 'Office B-202', 20, ARRAY[]::TEXT[], 'MAINTENANCE', 3200.00, 2, ARRAY['Air Conditioning', 'Network Port'], CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Seed Meeting Rooms  
INSERT INTO rooms (id, name, capacity, "hourlyPriceSar", amenities, "isPublic", "createdAt", "updatedAt") VALUES
('rm001', 'Conference Room Alpha', 10, 150.00, ARRAY['Projector', 'Whiteboard', 'Video Conference', 'Air Conditioning'], true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('rm002', 'Meeting Room Beta', 6, 100.00, ARRAY['TV Screen', 'Whiteboard', 'Air Conditioning'], true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('rm003', 'Huddle Room', 4, 75.00, ARRAY['TV Screen', 'Whiteboard'], true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Seed Events
INSERT INTO events (id, title_ar, title_en, slug, "startAt", "endAt", location, capacity, description_ar, description_en, "isPublished", "createdAt", "updatedAt") VALUES
('ev001', 'ورشة عمل ريادة الأعمال', 'Entrepreneurship Workshop', 'entrepreneurship-workshop-2025', 
 '2025-12-15 17:00:00+03', '2025-12-15 20:00:00+03', 'Conference Room Alpha', 50,
 'انضم إلينا في ورشة عمل شاملة حول ريادة الأعمال وبناء الشركات الناشئة',
 'Join us for a comprehensive workshop on entrepreneurship and startup building',
 true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
 
('ev002', 'لقاء شبكات ريادية', 'Startup Networking Meetup', 'networking-meetup-jan-2026',
 '2026-01-20 18:00:00+03', '2026-01-20 21:00:00+03', 'Main Hall', 100,
 'فرصة للتواصل مع رواد الأعمال والمستثمرين في الرياض',
 'Network with entrepreneurs and investors in Riyadh',
 true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Seed Companies
INSERT INTO companies (id, name, oneLiner_ar, oneLiner_en, website, "createdAt", "updatedAt") VALUES
('co001', 'TechStart Arabia', 'حلول تقنية مبتكرة للشركات الناشئة', 'Innovative tech solutions for startups', 'https://techstart.example.com', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('co002', 'Green Ventures', 'استثمار في المشاريع المستدامة', 'Investing in sustainable projects', 'https://greenventures.example.com', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Seed Partners
INSERT INTO partners (id, name, website, description_ar, description_en, "createdAt", "updatedAt") VALUES
('pa001', 'وادي مكة للتقنية', 'https://www.wadimakkah.sa', 'شريك استراتيجي في دعم الابتكار', 'Strategic partner in innovation support', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('pa002', 'Monshaat', 'https://www.monshaat.gov.sa', 'الهيئة العامة للمنشآت الصغيرة والمتوسطة', 'General Authority for Small and Medium Enterprises', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

