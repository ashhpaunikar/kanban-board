import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

test.describe('Kanban Board', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000/');
  });

  test('should create a new task', async ({ page }) => {
    await page.getByPlaceholder('Enter task title...').fill('Task 1');
    await page.getByRole('button', {name: 'Add Task'}).click();
    await expect(page.getByText('Task 1')).toBeVisible();
  });

  test('should delete a task', async ({ page }) => {
    await page.getByPlaceholder('Enter task title...').fill('Delete Me');
    await page.getByRole('button', {name: 'Add Task'}).click();
    await expect(page.getByText('Delete Me')).toBeVisible();

    //Delete last task
    const deleteButton = page.locator('button').last();
    await deleteButton.click();

    await expect(page.getByText("Delete Me")).not.toBeVisible();
  });

  test('should move task forward', async ({ page }) => {
    await page.getByPlaceholder("Enter task title...").fill("Task Move");
    await page.getByRole('button', {name: "Add Task"}).click();

    const forwardButon = page.locator('[aria-label="move-forward"]').first();
    await forwardButon.click();

    await expect(page.getByTestId('board-inprogress').getByText('Task Move')).toBeVisible();
  });
});
