import { test, expect } from '@playwright/test';

test('Scenario 3 - Input Form Submit', async ({ page }) => {
  await page.goto('https://www.lambdatest.com/selenium-playground');
  await page.click('text=Input Form Submit');

  // Get all text inputs on the form with ID selectors
  const nameInput = page.locator('#inputFirstName');
  const emailInput = page.locator('input[placeholder="Email"]');
  const passwordInput = page.locator('input[placeholder="Password"]');
  const companyInput = page.locator('#inputCompany');
  const websiteInput = page.locator('#inputWebsite');
  const cityInput = page.locator('#inputCity');
  const address1Input = page.locator('#inputAddress1');
  const address2Input = page.locator('#inputAddress2');
  const stateInput = page.locator('#inputState');
  const zipInput = page.locator('#inputZip');
  
  // Scroll and fill form fields
  await nameInput.scrollIntoViewIfNeeded();
  await nameInput.fill('Osama Saeed');
  
  await emailInput.scrollIntoViewIfNeeded();
  await emailInput.fill('osama@example.com');
  
  await passwordInput.scrollIntoViewIfNeeded();
  await passwordInput.fill('Password123!');
  
  await companyInput.scrollIntoViewIfNeeded();
  await companyInput.fill('LambdaTest');
  
  await websiteInput.scrollIntoViewIfNeeded();
  await websiteInput.fill('https://example.com');
  
  await cityInput.scrollIntoViewIfNeeded();
  await cityInput.fill('Riyadh');
  
  await address1Input.scrollIntoViewIfNeeded();
  await address1Input.fill('Street 123');
  
  await address2Input.scrollIntoViewIfNeeded();
  await address2Input.fill('Block A');
  
  await stateInput.scrollIntoViewIfNeeded();
  await stateInput.fill('Riyadh');
  
  await zipInput.scrollIntoViewIfNeeded();
  await zipInput.fill('12345');

  // Select country from dropdown
  await page.selectOption('select', { label: 'United States' });
  
  // Click submit button
  await page.click('button[type="submit"]');

  // Wait for success message and verify
  await page.waitForTimeout(1000);
  const bodyText = await page.locator('body').textContent();
  expect(bodyText).toContain('Thanks for contacting us');
});
