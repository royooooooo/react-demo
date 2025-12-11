import { test, expect } from '@playwright/test';

test('homepage loads correctly', async ({ page }) => {
  await page.goto('/');
  
  // Check if the main heading is visible
  await expect(page.getByRole('heading', { name: /欢迎使用 React Demo/i })).toBeVisible();
  
  // Check if the count display is visible
  await expect(page.getByText(/当前计数/i)).toBeVisible();
});

test('navigation works', async ({ page }) => {
  await page.goto('/');
  
  // Click on the about link
  await page.getByRole('link', { name: /关于页面/i }).click();
  
  // Check if we're on the about page
  await expect(page).toHaveURL(/.*about/);
  await expect(page.getByRole('heading', { name: /关于/i })).toBeVisible();
});

