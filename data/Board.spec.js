const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage.js');
const { BoardPage } = require('../pages/BoardPage.js');
const testCases = require('./Testcases.json');

test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto('/');
    await loginPage.loginAsAdmin();
    await expect(page).not.toHaveURL('/login', {timeout: 10_000});
});

for (const tc of testCases) {
    test(`TC${tc.id}: "${tc.task}" is in "${tc.column}" under "${tc.project}"`, async({ page }) => {
        const board = new BoardPage(page);
        await board.navigateToProject(tc.project);
        await board.assertTaskInColumn(tc.task, tc.column);
        await board.assertTaskTags(tc.task, tc.tags);
    });
}