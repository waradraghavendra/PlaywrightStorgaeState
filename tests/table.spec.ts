import { expect, test } from './base-test';

test('displays the team members table', async ({ loggedInPage: page }) => {
  await page.getByRole('link', { name: 'Table' }).click();

  const teamTable = page.getByRole('table').first();
  await expect(teamTable.getByRole('row')).toHaveCount(6);
  await expect(teamTable.getByRole('row').filter({ hasText: 'Suyash Sharma' })).toBeVisible();
});

test('filters orders by customer', async ({ loggedInPage: page }) => {
  await page.getByRole('link', { name: 'Table' }).click();
  await page.getByPlaceholder('Search orders, customers, status...').fill('TechStart');

  const ordersTable = page.getByRole('table').nth(1);
  await expect(ordersTable.getByRole('row').filter({ hasText: 'ORD-9022' })).toBeVisible();
  await expect(ordersTable.getByRole('row').filter({ hasText: 'ORD-9021' })).toHaveCount(0);
});
