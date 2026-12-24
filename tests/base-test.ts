/// <reference types="node" />

import { test as base, expect, type Page } from '@playwright/test';

const baseUrl = (process.env.SCRIPTEDQA_BASE_URL ?? 'https://www.scriptedqa.com').replace(/\/$/, '');
const username = process.env.SCRIPTEDQA_USERNAME ?? 'admin';
const password = process.env.SCRIPTEDQA_PASSWORD ?? 'Pass@9211';

export async function navigateToCategory(page: Page, category: string): Promise<void> {
  await page.goto(`${baseUrl}/${category}`, { waitUntil: 'domcontentloaded' });
}

export async function login(page: Page): Promise<void> {
  await page.goto(baseUrl, { waitUntil: 'domcontentloaded' });
  await page.getByPlaceholder('Username').fill(username);
  await page.getByPlaceholder('Password').fill(password);
  await page.getByRole('button', { name: 'Sign In' }).click();
  await expect(page).toHaveURL(`${baseUrl}/home`);
}

export const test = base.extend<{ loggedInPage: Page }>({
  loggedInPage: async ({ page }, use) => {
    await login(page);
    await use(page);
  },
});

export { expect };
