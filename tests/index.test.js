// @ts-check
import { test, expect } from '@playwright/test';

const site4 = 'https://www.euronews.com/'

test('Наличие текста', async ({ page }) => {
  await page.goto(site4);

  const latestNews = page.getByRole('heading', { name: 'Latest news' }).first()

  await expect(latestNews).toBeVisible()
});

test('Форма поиска/переход на другую страницу', async ({ page }) => {
  await page.goto(site4);

  await page.getByPlaceholder('Search').first().fill('time')
  await page.keyboard.press('Enter')

  await expect(page.getByText('results time')).toBeVisible()
});

test('Переход на другую страницу', async ({ page }) => {
  await page.goto(site4);
  await page.getByRole('button', {name: /Agree and close/i}).click();

  const latestNewsLink = page.getByRole('link', { name: 'Latest' }).first()
  await latestNewsLink.click()
  await page.getByText('Share', { exact: true }).click();

  await expect(page.getByText('Copy/paste the script below')).toBeVisible();
});