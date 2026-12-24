import { expect, navigateToCategory, test } from './base-test';

test('supports left-click, double-click, and right-click actions', async ({ loggedInPage: page }) => {
  await navigateToCategory(page, 'mouseActions');

  await page.getByRole('button', { name: 'Mouse Left Click' }).click();
  await expect(page.getByText('Mouse single-click was successful')).toBeVisible();

  await page.getByRole('button', { name: 'Double Click' }).dblclick();
  await expect(page.getByText('Mouse double-click was successful')).toBeVisible();

  await page.getByRole('button', { name: 'Right Click' }).click({ button: 'right' });
  await expect(page.getByText('Mouse right-click was successful')).toBeVisible();
});

test('reveals choices on hover', async ({ loggedInPage: page }) => {
  await navigateToCategory(page, 'mouseActions');
  await page.getByRole('button', { name: 'Hover Me to Choose' }).hover({ force: true });

  await expect(page.getByRole('button', { name: 'Electronics' })).toBeVisible();
});
