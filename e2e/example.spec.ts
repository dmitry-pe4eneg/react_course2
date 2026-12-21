import { expect, test } from '@playwright/test';

// Smoke test — proves the Playwright setup works end-to-end against the built app.
// Replace / expand with real user-journey specs as you build the app (see TASK.md, Feature 9):
// paginate the list, open and close a detail view, search, and hit a 404.
test('app loads and shows the starting heading', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /List page/iu })).toBeVisible();
});

// function characterHeading(page: Page, name: string) {
//   return page.getByRole('heading', {
//     level: 2,
//     name: name,
//   });
// }
// test('opens character page', async ({ page }) => {
//   await page.goto('/?name=Rick');
//
//   const targetName = 'Rick Sanchez';
//   const cardHeading = characterHeading(page, targetName);
//   await expect(cardHeading).toBeVisible();
//   const cardLink = page
//     .locator('a.characterCardLink')
//     .filter({ has: page.getByRole('heading', { level: 2, name: /Rick Sanchez/u }) })
//     .first();
//   await cardLink.click();
//   await expect(page).toHaveURL(/\/character\/\d+/iu);
//   await expect(page.getByRole('heading', { level: 1, name: /Character page/iu })).toBeVisible();
//   await expect(characterHeading(page, targetName)).toBeVisible();
// });

// test('navigates  page buttons in pagination', async ({ page }) => {
//   await page.goto('/?page=1');
//   await expect(page).toHaveURL(/page=1/iu);
//
//   const page3Button = page.getByRole('button', { name: /^3$/u }).first();
//   await expect(page3Button).toBeEnabled();
//   await page3Button.click();
//   await expect(page).toHaveURL(/page=3/iu);
// });
//
// test('navigates Prev in pagination', async ({ page }) => {
//   await page.goto('/?page=3');
//   await expect(page).toHaveURL(/page=3/iu);
//
//   const prevButton = page.getByRole('button', { name: /Prev/iu }).first();
//   await expect(prevButton).toBeEnabled();
//   await prevButton.click();
//   await expect(page).toHaveURL(/page=2/iu);
// });
//
// test('navigates Next in pagination', async ({ page }) => {
//   await page.goto('/?page=1');
//   await expect(page).toHaveURL(/page=1/iu);
//
//   const nextButton = page.getByRole('button', { name: /Next/iu }).first();
//   await expect(nextButton).toBeEnabled();
//   await nextButton.click();
//   await expect(page).toHaveURL(/page=2/iu);
// });
//
// test('navigates to 404 page', async ({ page }) => {
//   await page.goto('/wrong/url');
//   await expect(
//     page.getByRole('heading', { level: 1, name: `404: No bugs here, just empty space.` }),
//   ).toBeVisible();
// });
