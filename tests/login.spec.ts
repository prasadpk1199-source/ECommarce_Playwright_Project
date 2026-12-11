import { test } from '@playwright/test';

test('tasktest' , async ({ page })=>{
   await page.goto('https://www.saucedemo.com/');
   const username = (await page.locator('#login_credentials').innerText()).match(/\w+_user/)?.[0] ?? '';
const password = (await page.locator('.login_password').innerText()).match(/secret_\w+/)?.[0] ?? '';

await page.getByPlaceholder('Username').fill(username);
await page.getByPlaceholder('Password').fill(password);
await page.getByRole('button', { name: 'Login' }).click();
})