import { test, expect } from '@playwright/test';

/**
 * E2E Tests for Membership Booking Journey
 * Tests the complete user flow from browsing to checkout
 */

test.describe('Membership Booking Journey', () => {
  test.beforeEach(async ({ page }) => {
    // Start at Arabic homepage
    await page.goto('/ar');
  });

  test('should display memberships page with correct prices', async ({ page }) => {
    // Navigate to memberships
    await page.click('text=العضويات');
    await expect(page).toHaveURL(/.*\/ar\/memberships/);

    // Check VAT notice
    await expect(page.locator('text=جميع الأسعار المعروضة لا تشمل ضريبة القيمة المضافة 15%')).toBeVisible();

    // Check Coworking tab
    await page.click('text=العمل المشترك');
    
    // Verify Hot Desk price
    await expect(page.locator('text=1,015')).toBeVisible();
    
    // Verify Dedicated Desk price
    await expect(page.locator('text=1,999')).toBeVisible();
    
    // Verify Private Office price
    await expect(page.locator('text=3,870')).toBeVisible();

    // Check Program tab
    await page.click('text=برنامج العضويات');
    
    // Verify Virtual membership
    await expect(page.locator('text=يبدأ من').first()).toBeVisible();
    await expect(page.locator('text=475')).toBeVisible();
    
    // Verify VIP membership
    await expect(page.locator('text=4,300')).toBeVisible();
    
    // Verify VIP+ membership
    await expect(page.locator('text=8,500')).toBeVisible();
  });

  test('should navigate to membership detail page', async ({ page }) => {
    await page.goto('/ar/memberships');
    
    // Click on "احجز الآن" for Virtual membership (Program tab)
    await page.click('text=برنامج العضويات');
    await page.click('text=العضوية الافتراضية');
    
    // Should navigate to detail page
    await expect(page).toHaveURL(/.*\/ar\/memberships\/virtual/);
    
    // Check content
    await expect(page.locator('text=العضوية الافتراضية')).toBeVisible();
    await expect(page.locator('text=475')).toBeVisible();
    await expect(page.locator('text=قبل ضريبة القيمة المضافة')).toBeVisible();
    
    // Check features
    await expect(page.locator('text=4 ساعات قاعات اجتماعات شهرياً')).toBeVisible();
    
    // Check access hours
    await expect(page.locator('text=وصول ممتد')).toBeVisible();
    
    // Check requirements alert (should NOT require commercial registration)
    await expect(page.locator('text=لا يتطلب سجل تجاري')).toBeVisible();
  });

  test('should complete OTP authentication flow', async ({ page }) => {
    await page.goto('/ar/memberships/virtual');
    
    // Click "احجز الآن"
    await page.click('text=احجز الآن >> nth=0');
    
    // Should navigate to OTP page
    await expect(page).toHaveURL(/.*\/ar\/auth\/otp/);
    
    // Check membership code in URL
    await expect(page.url()).toContain('membership=VIRTUAL');
    
    // Fill email
    await page.fill('input[type="email"]', 'test@example.com');
    await page.click('button:has-text("إرسال رمز التحقق")');
    
    // Wait for OTP step
    await expect(page.locator('text=تأكيد البريد الإلكتروني')).toBeVisible();
    
    // Fill OTP (6 digits)
    await page.fill('input[type="text"]', '123456');
    await page.click('button:has-text("تأكيد")');
    
    // Should redirect to checkout
    await page.waitForURL(/.*\/ar\/memberships\/checkout/, { timeout: 5000 });
    await expect(page).toHaveURL(/.*\/ar\/memberships\/checkout/);
  });

  test('should display checkout form with correct fields - Virtual membership', async ({ page }) => {
    // Mock authentication
    await page.addInitScript(() => {
      localStorage.setItem('userEmail', 'test@example.com');
      localStorage.setItem('authTimestamp', Date.now().toString());
    });
    
    await page.goto('/ar/memberships/checkout?code=VIRTUAL');
    
    // Check page title
    await expect(page.locator('text=نموذج بيانات العقد')).toBeVisible();
    
    // Check company info section (should be optional)
    await expect(page.locator('text=اسم المؤسسة / الشركة')).toBeVisible();
    await expect(page.locator('text=اختياري لهذه العضوية')).toBeVisible();
    
    // Check representative info (required)
    await expect(page.locator('label:has-text("الاسم الكامل")')).toBeVisible();
    await expect(page.locator('label:has-text("البريد الإلكتروني")')).toBeVisible();
    await expect(page.locator('label:has-text("رقم الجوال")')).toBeVisible();
    
    // Check documents (ID required, VAT not required for Virtual)
    await expect(page.locator('text=نسخة من الهوية / الإقامة')).toBeVisible();
    
    // Check subscription details
    await expect(page.locator('text=مدة الاشتراك')).toBeVisible();
    await expect(page.locator('text=تاريخ بداية الاشتراك')).toBeVisible();
    await expect(page.locator('text=طريقة الدفع')).toBeVisible();
    
    // Check order summary
    await expect(page.locator('text=ملخص الطلب')).toBeVisible();
    await expect(page.locator('text=العضوية الافتراضية')).toBeVisible();
    await expect(page.locator('text=475')).toBeVisible();
    await expect(page.locator('text=ضريبة القيمة المضافة (15%)')).toBeVisible();
  });

  test('should display checkout form with all required fields - VIP membership', async ({ page }) => {
    // Mock authentication
    await page.addInitScript(() => {
      localStorage.setItem('userEmail', 'test@example.com');
      localStorage.setItem('authTimestamp', Date.now().toString());
    });
    
    await page.goto('/ar/memberships/checkout?code=VIP');
    
    // Check company info (REQUIRED for VIP)
    await expect(page.locator('label:has-text("اسم المؤسسة / الشركة")')).toContainText('*');
    await expect(page.locator('label:has-text("رقم السجل التجاري")')).toContainText('*');
    
    // Check documents (both required for VIP)
    await expect(page.locator('text=نسخة من الهوية / الإقامة')).toBeVisible();
    await expect(page.locator('text=شهادة ضريبة القيمة المضافة')).toBeVisible();
    
    // Check order summary with correct price
    await expect(page.locator('text=عضوية VIP')).toBeVisible();
    await expect(page.locator('text=4,300')).toBeVisible();
  });

  test('should calculate total correctly with VAT', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('userEmail', 'test@example.com');
      localStorage.setItem('authTimestamp', Date.now().toString());
    });
    
    await page.goto('/ar/memberships/checkout?code=HOT');
    
    // Select 3 months
    await page.selectOption('text=مدة الاشتراك >> .. >> select', '3');
    
    // Wait for calculation
    await page.waitForTimeout(500);
    
    // Check subtotal (1015 * 3 = 3045)
    await expect(page.locator('text=3,045')).toBeVisible();
    
    // Check VAT (3045 * 0.15 = 456.75)
    await expect(page.locator('text=456.75').or(page.locator('text=457'))).toBeVisible();
    
    // Check total (3045 + 456.75 = 3501.75)
    await expect(page.locator('text=3,501.75').or(page.locator('text=3,502'))).toBeVisible();
  });

  test('should validate required fields on submit', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('userEmail', 'test@example.com');
      localStorage.setItem('authTimestamp', Date.now().toString());
    });
    
    await page.goto('/ar/memberships/checkout?code=VIRTUAL');
    
    // Try to submit without filling form
    await page.click('button:has-text("إرسال الطلب")');
    
    // Should show browser validation (HTML5 required)
    const nameInput = page.locator('input[id="representativeName"]');
    await expect(nameInput).toHaveAttribute('required', '');
  });

  test('should show success message after submission', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('userEmail', 'test@example.com');
      localStorage.setItem('authTimestamp', Date.now().toString());
    });
    
    await page.goto('/ar/memberships/checkout?code=VIRTUAL');
    
    // Fill all required fields
    await page.fill('input[id="representativeName"]', 'أحمد محمد');
    await page.fill('input[id="email"]', 'test@example.com');
    await page.fill('input[id="phone"]', '+966501234567');
    
    // Upload ID document (mock file)
    const fileInput = page.locator('input[type="file"]').first();
    await fileInput.setInputFiles({
      name: 'id.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from('fake pdf content'),
    });
    
    // Submit
    await page.click('button:has-text("إرسال الطلب")');
    
    // Wait for success message
    await expect(page.locator('text=تم إرسال طلبك بنجاح')).toBeVisible({ timeout: 10000 });
    await expect(page.locator('text=سيتواصل معك فريقنا خلال 24-48 ساعة')).toBeVisible();
  });
});

test.describe('RTL/LTR Support', () => {
  test('should display correctly in Arabic (RTL)', async ({ page }) => {
    await page.goto('/ar/memberships');
    
    // Check dir attribute
    const html = page.locator('html');
    await expect(html).toHaveAttribute('dir', 'rtl');
    
    // Check Arabic text
    await expect(page.locator('text=العضويات')).toBeVisible();
  });

  test('should display correctly in English (LTR)', async ({ page }) => {
    await page.goto('/en/memberships');
    
    // Check dir attribute
    const html = page.locator('html');
    await expect(html).toHaveAttribute('dir', 'ltr');
    
    // Check English text
    await expect(page.locator('text=Memberships')).toBeVisible();
  });
});

test.describe('Accessibility', () => {
  test('should have proper focus states', async ({ page }) => {
    await page.goto('/ar/memberships');
    
    // Tab to first "احجز الآن" button
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    
    // Check focus visible
    const focusedElement = page.locator(':focus');
    await expect(focusedElement).toBeVisible();
  });

  test('should have proper ARIA labels', async ({ page }) => {
    await page.goto('/ar/memberships/checkout?code=VIRTUAL');
    
    await page.addInitScript(() => {
      localStorage.setItem('userEmail', 'test@example.com');
      localStorage.setItem('authTimestamp', Date.now().toString());
    });
    
    // Check form labels
    const nameLabel = page.locator('label[for="representativeName"]');
    await expect(nameLabel).toBeVisible();
    
    const emailLabel = page.locator('label[for="email"]');
    await expect(emailLabel).toBeVisible();
  });
});
