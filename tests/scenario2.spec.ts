import { test, expect } from '@playwright/test';

test('Scenario 2 - Drag & Drop Slider', async ({ page }) => {
  await page.goto('https://www.lambdatest.com/selenium-playground');
  await page.click('text=Drag & Drop Sliders');

  // Find the first range slider
  const slider = page.locator('input[type="range"]').first();
  
  // Set the slider value to 95 using JavaScript
  await slider.evaluate((el: HTMLInputElement) => {
    el.value = '95';
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  });

  // Verify the slider's value
  const value = await slider.inputValue();
  expect(value).toBe('95');
});
