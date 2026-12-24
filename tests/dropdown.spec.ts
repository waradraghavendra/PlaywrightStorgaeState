import { expect, navigateToCategory, test } from './support/base-test';

test('selects an item from the cascading dropdowns and selecting values', async ({ page }) => {
  await navigateToCategory(page, 'dropDown');

  const category = page.getByRole('combobox').nth(0);
  const item = page.getByRole('combobox').nth(1);

  await category.selectOption('Fruits');
  await expect(item).toBeEnabled();
  await item.selectOption({ index: 1 });

  await expect(page.getByText('Category: Fruits')).toBeVisible();
  await expect(page.getByText('Item: None')).not.toBeVisible();
});
