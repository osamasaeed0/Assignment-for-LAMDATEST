import { test, expect } from '@playwright/test';

test('Scenario 1 - Simple Form Demo', async ({ page }) => {
  await page.goto('https://www.lambdatest.com/selenium-playground');
  await page.click('text=Simple Form Demo');
  await expect(page).toHaveURL(/.*simple-form-demo/);

  const message = 'Welcome to LambdaTest';
  
  // Use direct input selector instead of textbox role
  const messageInput = page.locator('input[placeholder="Please enter your Message"]');
  await messageInput.scrollIntoViewIfNeeded();
  await messageInput.fill(message);
  
  // Click the button to display the message
  await page.click('button', { hasText: 'Get Checked Value' });
  
  // Wait a moment for the text to appear and verify
  await page.waitForTimeout(500);
  const displayed = await page.locator('body').textContent();
  expect(displayed).toContain(message);
});
