import { expect, Page, test } from '@playwright/test';
import {
  MOCK_CHARACTER_62,
  MOCK_PAGE1,
  MOCK_PAGE2_SHORT,
  MOCK_PAGE3_SHORT,
  MOCK_SEARCH,
} from './mocks/rickAndMorty';

test('search Canklanker Thom with Dead status and Male gender', async ({ page }) => {
  await page.route('**/api/character/?page=1', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(MOCK_PAGE1),
    });
  });

  await page.route(
    '**/api/character/?page=1&name=Canklanker+Thom&status=Dead&gender=Male',
    async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(MOCK_SEARCH),
      });
    },
  );

  await page.goto('./?page=1', { waitUntil: 'networkidle' });

  const nameInput = page.getByLabel(/name/iu);
  await nameInput.fill('Canklanker Thom');

  const statusSelect = page.getByLabel(/status/iu);
  await statusSelect.selectOption({ label: 'Dead' });

  const genderSelect = page.getByLabel(/gender/iu);
  await genderSelect.selectOption({ label: 'Male' });

  await page.getByRole('button', { name: /Apply filters/iu }).click();

  await expect(page.getByText(/Canklanker Thom/iu).first()).toBeVisible({ timeout: 10_000 });
});

function characterHeading(page: Page, name: string) {
  return page.getByRole('heading', {
    level: 2,
    name: name,
  });
}

test('opens character page', async ({ page }) => {
  await page.route('**/api/character/?name=Canklanker+Thom', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(MOCK_SEARCH),
    });
  });

  await page.route('**/api/character/62', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(MOCK_CHARACTER_62),
    });
  });

  await page.goto('/?name=Canklanker%20Thom', { waitUntil: 'networkidle' });

  const targetName = 'Canklanker Thom';
  const cardHeading = characterHeading(page, targetName);
  await expect(cardHeading).toBeVisible();
  const cardLink = page
    .locator('a.characterCardLink')
    .filter({ has: page.getByRole('heading', { level: 2, name: /Canklanker Thom/u }) })
    .first();
  await cardLink.click();
  await expect(page).toHaveURL(/\/character\/\d+/iu);
  await expect(page.getByRole('heading', { level: 1, name: /Character page/iu })).toBeVisible();
  await expect(characterHeading(page, targetName)).toBeVisible();
});

test('navigates  page buttons in pagination', async ({ page }) => {
  await page.route('**/api/character/?page=1', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(MOCK_PAGE1),
    });
  });
  await page.route('**/api/character/?page=2', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(MOCK_PAGE2_SHORT),
    });
  });
  await page.route('**/api/character/?page=3', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(MOCK_PAGE3_SHORT),
    });
  });

  await page.goto('/?page=1', { waitUntil: 'networkidle' });
  await expect(page).toHaveURL(/page=1/iu);

  const page3Button = page.getByRole('link', { name: /^3$/u }).first();
  await expect(page3Button).toBeEnabled();
  await page3Button.click();
  await expect(page).toHaveURL(/page=3/iu);

  const prevButton = page.getByRole('link', { name: /Prev/iu }).first();
  await expect(prevButton).toBeEnabled();
  await prevButton.click();
  await expect(page).toHaveURL(/page=2/iu);

  const nextButton = page.getByRole('link', { name: /Next/iu }).first();
  await expect(nextButton).toBeEnabled();
  await nextButton.click();
  await expect(page).toHaveURL(/page=3/iu);
});
