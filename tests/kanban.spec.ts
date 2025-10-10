// import { test, expect } from '@playwright/test';

// test('has title', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Expect a title "to contain" a substring.
//   await expect(page).toHaveTitle(/Playwright/);
// });

// test('get started link', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Click the get started link.
//   await page.getByRole('link', { name: 'Get started' }).click();

//   // Expects page to have a heading with the name of Installation.
//   await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
// });

// test.describe('Kanban Board', () => {
//   test.beforeEach(async ({ page }) => {
//     await page.goto('http://localhost:3000/');
//   });

//   test('should create a new task', async ({ page }) => {
//     await page.getByPlaceholder('Enter task title...').fill('Task 1');
//     await page.getByRole('button', {name: 'Add Task'}).click();
//     await expect(page.getByText('Task 1')).toBeVisible();
//   });

//   test('should delete a task', async ({ page }) => {
//     await page.getByPlaceholder('Enter task title...').fill('Delete Me');
//     await page.getByRole('button', {name: 'Add Task'}).click();
//     await expect(page.getByText('Delete Me')).toBeVisible();

//     //Delete last task
//     const deleteButton = page.locator('button').last();
//     await deleteButton.click();

//     await expect(page.getByText("Delete Me")).not.toBeVisible();
//   });

//   test('should move task forward', async ({ page }) => {
//     await page.getByPlaceholder("Enter task title...").fill("Task Move");
//     await page.getByRole('button', {name: "Add Task"}).click();

//     const forwardButon = page.locator('[aria-label="move-forward"]').first();
//     await forwardButon.click();

//     await expect(page.getByTestId('board-inprogress').getByText('Task Move')).toBeVisible();
//   });
// });

//-------- change 1 ------------

import { test, expect } from '@playwright/test';


test.describe('Kanban Board', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000/');
  });

 // Test 1. Create a new task
  test('should create a new task', async ({ page }) => {
    await page.getByPlaceholder('Enter task title...').fill('New Task');
    await page.getByRole('button', {name: 'Add Task'}).click();
    await expect(page.getByText('New Task')).toBeVisible();
  });

  // Test 2. Show selected task
  test('should show selected task name in input', async ({page}) =>{
    const task = page.getByText('task 2');
    await task.click();
    await expect(page.getByPlaceholder("Enter task title...")).toHaveValue('task 2');
  });

  // Test 3. Delete an existing task
  test('should delete a selected task', async ({ page }) => {
    // await page.getByPlaceholder('Enter task title...').fill('Delete Me');
    // await page.getByRole('button', {name: 'Add Task'}).click();
    // await expect(page.getByText('Delete Me')).toBeVisible();

    // //Delete last task
    // const deleteButton = page.locator('button').last();
    // await deleteButton.click();

    // await expect(page.getByText("Delete Me")).not.toBeVisible();
    const task = page.getByText('task 0');
    await task.click();
    await page.getByRole('button', {name: /Delete/i}).click();
    await expect(task).not.toBeVisible();
  });

  // Test 4. Move a task forward
  test('should move task forward', async ({ page }) => {
    // await page.getByPlaceholder("Enter task title...").fill("Task Move");
    // await page.getByRole('button', {name: "Add Task"}).click();

    // const forwardButon = page.locator('[aria-label="move-forward"]').first();
    // await forwardButon.click();

    const task = page.getByText('task 1');
    await task.click();
    await page.getByRole('button', {name: /Move-forward/i }).click();

    await expect(page.getByTestId('board-inprogress').getByText('task 1')).toBeVisible();
  });

  //Test 5. Move a task back
  test('should move a task back', async ({page}) =>{
    const task = page.getByText('task 4');
    await task.click();
    await page.getByRole('button', {name: /Move-back/i }).click();

    await expect(page.getByTestId('board-todo').getByText('task 4')).toBeVisible();
  });

  // Test 6. move a task across multiple stages
  test('should move a task from To Do -> In Progress -> Testing -> Done', async({page}) =>{
    const taskName = "Full Journey";
    await page.getByPlaceholder('Enter task title...').fill(taskName);
    await page.getByRole('button', {name: "Add Task"}).click();
    const task = page.getByText("Full Journey");
    console.log('starting loop with', task );

    for(let i = 0; i < 3; i++){
      console.log('moving forward with ',i);
      await page.getByText(taskName).click();
      await page.getByRole('button', {name: /move-forward/i}).click();
    }
    await expect(page.getByTestId('board-done').getByText(taskName)).toBeVisible();
  });

  // Test 7. Typing in input deselects previous task and creates new task
  test('should allow adding a new task after moving a task', async({page}) =>{
    const firstTask = page.getByText('task 2');
    await firstTask.click();
    await page.getByRole('button', {name: /Move-forward/i}).click();
    const newTaskName = "Another task";
    await page.getByPlaceholder("Enter task title...").click();
    await page.getByPlaceholder('Enter task title...').fill(newTaskName);
    await page.getByRole('button', {name: 'Add Task'}).click();
    await expect(page.getByText(newTaskName)).toBeVisible();
  });

  // Test 8. Move Back from To-Do should show alert
  test('should show alert when moving back from To-Do', async ({ page }) => {
    // ----------- For displaying alert message-----------
    // page.on('dialog', async dialog => {
    //   expect(dialog.message()).toBe('Cannot move back from To Do');
    //   await dialog.dismiss();
    // });

    // const task = page.getByText('task 0'); // first task in To Do
    // await task.click();
    // await page.getByRole('button', { name: /Move-back/i }).click();

    // ----------- For verifying  back button disable -----------
    const task = page.getByText('task 0');
    await task.click();

    const moveBackBtn = page.getByRole('button', {name: /Move-back/i});
    await expect(moveBackBtn).toBeDisabled();
  });

  // Test 9. Move Forward from Done should show alert
  test('should show alert when moving forward from Done', async ({ page }) => {
    // ----------- For displaying alert message-----------
    // page.on('dialog', async dialog => {
    //   expect(dialog.message()).toBe('Cannot move forward from Done');
    //   await dialog.dismiss();
    // });

    // const task = page.getByText('task 9'); // last task in Done
    // await task.click();
    // await page.getByRole('button', { name: /Move-forward/i }).click();
     // ----------- For verifying  forward button disable -----------
    const task = page.getByText('task 9'); // last task in Done
    await task.click();
    const forwardBtn =  page.getByRole('button', { name: /Move-forward/i });
    await expect(forwardBtn).toBeDisabled();
  });

  // Test 10. Clicking the input should clear selected task name and show placeholder
  test('should clear input and show placeholder when clicking input after selecting a task', async ({ page }) => {
    // Select a task first
    const task = page.getByText('task 1');
    await task.click();

    // Verify input shows the selected task name
    const input = page.getByPlaceholder('Enter task title...');
    await expect(input).toHaveValue('task 1');

    // Click input to trigger onInputClick
    await input.click();

    // Input should now be cleared (empty)
    await expect(input).toHaveValue('');

    // The placeholder should still be visible
    await expect(page.getByPlaceholder('Enter task title...')).toBeVisible();
  });

  // Test 11. Should toggle between dark and light mode manually
  test('should toogle between dark and light mode and persist setting', async ({page}) => {

    const app = page.locator('.app');
    await page.waitForTimeout(500); // give CSS time to apply
    const themeAttr = await page.evaluate(() => document.body.getAttribute('data-theme'));
    console.log('Current Theme:', themeAttr);

    await page.goto('http://localhost:3000/');

    const themeToggle = page.getByRole('button', {name: /Toggle-theme/i});
    await expect(themeToggle).toBeVisible();

    const initialLabel = await themeToggle.textContent();

    const initialBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    console.log(initialBg,'------ 1');
    
    await themeToggle.click();
    await page.waitForTimeout(500);

    const newBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    console.log(initialBg,'------ 1 ', newBg,'------ 2 ');
    expect(newBg).not.toBe(initialBg);
    
    await page.reload();

    await page.waitForTimeout(500);

    const persistBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    console.log(initialBg,'------1 ', newBg, '------- 2',persistBg);
    expect(persistBg).toBe(newBg);
  });

});

