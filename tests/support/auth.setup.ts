/// <reference types="node" />

import { mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { expect, login, test } from './base-test';

const authFile = resolve(process.cwd(), 'playwright', '.auth', 'user.json');

test('authenticate once and save storage state', async ({ page }) => {
  await login(page);
  await expect.poll(() => page.evaluate(() => Boolean(localStorage.getItem('authToken')))).toBe(true);
  await mkdir(dirname(authFile), { recursive: true });
  await page.context().storageState({ path: authFile });
});
