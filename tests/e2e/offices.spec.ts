import { test, expect } from '@playwright/test';

test.describe('Offices Page', () => {
  test('should display office counters', async ({ page }) => {
    await page.goto('/ar/offices');
    
    // Should show three counter cards
    const counterCards = page.locator('[class*="Card"]').first().locator('..').locator('[class*="Card"]');
    
    // Check for counter labels
    await expect(page.locator('text=متاح')).toBeVisible();
    await expect(page.locator('text=مؤجر')).toBeVisible();
    await expect(page.locator('text=الإجمالي')).toBeVisible();
  });

  test('should show last updated timestamp', async ({ page }) => {
    await page.goto('/ar/offices');
    
    // Should display last updated text
    await expect(page.locator('text=/آخر تحديث:/')).toBeVisible();
  });

  test('should display only available offices', async ({ page }) => {
    await page.goto('/en/offices');
    
    // All office cards should have "Available" badge
    const availableBadges = page.locator('text="Available"');
    const count = await availableBadges.count();
    
    // Should have at least one available office (from seed data)
    expect(count).toBeGreaterThan(0);
    
    // Should NOT show any "Rented" or "Maintenance" badges
    await expect(page.locator('text="Rented"')).toHaveCount(0);
    await expect(page.locator('text="Maintenance"')).toHaveCount(0);
  });

  test('should show office details', async ({ page }) => {
    await page.goto('/en/offices');
    
    // Check for office cards
    const officeCard = page.locator('[class*="CardTitle"]').first();
    await expect(officeCard).toBeVisible();
    
    // Should show size in sqm
    await expect(page.locator('text=/\\d+\\s+sqm/')).toBeVisible();
    
    // Should show monthly price
    await expect(page.locator('text=/SAR/')).toBeVisible();
    
    // Should show floor
    await expect(page.locator('text=/Floor/')).toBeVisible();
  });

  test('should show amenities', async ({ page }) => {
    await page.goto('/ar/offices');
    
    // Should display amenities as badges
    await expect(page.locator('text=المرافق')).toBeVisible();
  });

  test('should have contact buttons', async ({ page }) => {
    await page.goto('/ar/offices');
    
    // Each office should have a contact button
    const contactButtons = page.locator('button:has-text("تواصل معنا")');
    const count = await contactButtons.count();
    expect(count).toBeGreaterThan(0);
  });
});

