import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
  test('should display Arabic homepage by default', async ({ page }) => {
    await page.goto('/ar');
    
    // Check for Arabic content
    await expect(page.locator('h1')).toContainText('مجمع الشركات الناشئة');
    
    // Check RTL direction
    const html = page.locator('html');
    await expect(html).toHaveAttribute('dir', 'rtl');
    await expect(html).toHaveAttribute('lang', 'ar');
  });

  test('should display English homepage', async ({ page }) => {
    await page.goto('/en');
    
    // Check for English content
    await expect(page.locator('h1')).toContainText('StartUp Hub Riyadh');
    
    // Check LTR direction
    const html = page.locator('html');
    await expect(html).toHaveAttribute('dir', 'ltr');
    await expect(html).toHaveAttribute('lang', 'en');
  });

  test('should switch languages', async ({ page }) => {
    await page.goto('/ar');
    
    // Click language switcher
    await page.click('button:has-text("EN")');
    
    // Should redirect to English
    await expect(page).toHaveURL('/en');
    await expect(page.locator('h1')).toContainText('StartUp Hub Riyadh');
  });

  test('should display stats section', async ({ page }) => {
    await page.goto('/ar');
    
    // Check for stats cards
    const statsSection = page.locator('section').nth(1);
    await expect(statsSection).toBeVisible();
    
    // Should have 4 stat cards
    const cards = statsSection.locator('[class*="Card"]');
    await expect(cards).toHaveCount(4);
  });

  test('should navigate to memberships', async ({ page }) => {
    await page.goto('/ar');
    
    // Click memberships CTA
    await page.click('a:has-text("استكشف العضويات")');
    
    // Should navigate to memberships page
    await expect(page).toHaveURL('/ar/memberships');
  });

  test('should show external link warning for tour booking', async ({ page }) => {
    await page.goto('/ar');
    
    // Click book tour button
    await page.click('button:has-text("احجز جولة")');
    
    // Should show external link warning dialog
    const dialog = page.locator('[role="dialog"]');
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('تحذير: رابط خارجي');
  });
});

