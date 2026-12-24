import { expect, test } from './base-test';

test('selects an item from the cascading dropdowns', async ({ loggedInPage: page }) => {
  await page.getByRole('link', { name: 'Dropdown' }).click();

  const category = page.getByRole('combobox').nth(0);
  const item = page.getByRole('combobox').nth(1);

  await category.selectOption('Fruits');
  await expect(item).toBeEnabled();
  await item.selectOption({ index: 1 });

  await expect(page.getByText('Category: Fruits')).toBeVisible();
  await expect(page.getByText('Item: None')).not.toBeVisible();
});
