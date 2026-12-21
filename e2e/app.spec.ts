import { expect, Page, test } from '@playwright/test';

function characterHeading(page: Page, name: string) {
  return page.getByRole('heading', {
    level: 2,
    name: name,
  });
}
test('search Morty Smith with Alive status and Male gender', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });

  const nameInput = page.getByLabel(/name/iu);
  await nameInput.fill('Morty');

  const statusSelect = page.getByLabel(/status/iu);
  await statusSelect.selectOption({ label: 'Alive' });

  const genderSelect = page.getByLabel(/gender/iu);
  await genderSelect.selectOption({ label: 'Male' });

  await expect(page.getByText(/Morty Smith/iu).first()).toBeVisible({ timeout: 10_000 });
});
test('opens character page', async ({ page }) => {
  await page.goto('/?name=Rick', { waitUntil: 'networkidle' });

  const targetName = 'Rick Sanchez';
  const cardHeading = characterHeading(page, targetName);
  await expect(cardHeading).toBeVisible();
  const cardLink = page
    .locator('a.characterCardLink')
    .filter({ has: page.getByRole('heading', { level: 2, name: /Rick Sanchez/u }) })
    .first();
  await cardLink.click();
  await expect(page).toHaveURL(/\/character\/\d+/iu);
  await expect(page.getByRole('heading', { level: 1, name: /Character page/iu })).toBeVisible();
  await expect(characterHeading(page, targetName)).toBeVisible();
});

test('navigates  page buttons in pagination', async ({ page }) => {
  await page.goto('/?page=1', { waitUntil: 'networkidle' });
  await expect(page).toHaveURL(/page=1/iu);

  const page3Button = page.getByRole('link', { name: /^3$/u }).first();
  await expect(page3Button).toBeEnabled();
  await page3Button.click();
  await expect(page).toHaveURL(/page=3/iu);
});

test('navigates Prev in pagination', async ({ page }) => {
  await page.goto('/?page=3', { waitUntil: 'networkidle' });
  await expect(page).toHaveURL(/page=3/iu);

  const prevButton = page.getByRole('link', { name: /Prev/iu }).first();
  await expect(prevButton).toBeEnabled();
  await prevButton.click();
  await expect(page).toHaveURL(/page=2/iu);
});

test('navigates Next in pagination', async ({ page }) => {
  await page.goto('/?page=1', { waitUntil: 'networkidle' });
  await expect(page).toHaveURL(/page=1/iu);

  const nextButton = page.getByRole('link', { name: /Next/iu }).first();
  await expect(nextButton).toBeEnabled();
  await nextButton.click();
  await expect(page).toHaveURL(/page=2/iu);
});

test('navigates to 404 page', async ({ page }) => {
  await page.goto('/wrong/url', { waitUntil: 'networkidle' });
  await expect(
    page.getByRole('heading', { level: 1, name: `404: No bugs here, just empty space.` }),
  ).toBeVisible();
});
