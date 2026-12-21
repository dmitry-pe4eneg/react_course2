import { expect, test, type Page } from '@playwright/test';

// Smoke test — proves the Playwright setup works end-to-end against the built app.
// Replace / expand with real user-journey specs as you build the app (see TASK.md, Feature 9):
// paginate the list, open and close a detail view, search, and hit a 404.
test('app loads and shows the starting heading', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /List page/iu })).toBeVisible();
});

function characterHeading(page: Page, name: string) {
  return page.getByRole('heading', {
    level: 2,
    name: name,
  });
}
test('opens character page', async ({ page }) => {
  await page.goto('/?name=Rick');

  const targetName = 'Rick Sanchez';
  const cardHeading = characterHeading(page, targetName);
  await expect(cardHeading).toBeVisible();
  await cardHeading.first().click();
  await expect(page).toHaveURL(/\/character\/\d+/iu);
  await expect(page.getByRole('heading', { level: 1, name: /character page/iu })).toBeVisible();
  await expect(characterHeading(page, targetName)).toBeVisible();
});

test('navigates with Next in pagination', async ({ page }) => {
  await page.goto('/');

  await expect(characterHeading(page, 'Rick Sanchez')).toBeVisible();
  const nextButton = page.getByRole('button', { name: /Next/iu }).first();
  await nextButton.click();
  await expect(page).toHaveURL(/page=2/iu);
});

test('navigates page and Prev buttons in pagination', async ({ page }) => {
  await page.goto('/');
  await expect(characterHeading(page, 'Rick Sanchez')).toBeVisible();

  const page3Button = page.getByRole('button', { name: /^3$/u }).first();
  await page3Button.click();
  await expect(page).toHaveURL(/page=3/iu);

  const prevButton = page.getByRole('button', { name: /Prev/iu }).first();
  await prevButton.click();
  await expect(page).toHaveURL(/page=2/iu);
});

test('navigates to 404 page', async ({ page }) => {
  await page.goto('/wrong_url');
  await expect(
    page.getByRole('heading', { level: 1, name: `404: No bugs here, just empty space.` }),
  ).toBeVisible();
});
