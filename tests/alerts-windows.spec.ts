import { expect, navigateToCategory, test } from './base-test';

test('opens a new browser tab', async ({ loggedInPage: page }) => {
  await navigateToCategory(page, 'alertsAndWindows');

  const popupPromise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'Open New Tab' }).click();
  const popup = await popupPromise;

  await expect(popup).not.toHaveURL('about:blank');
  await popup.close();
});
