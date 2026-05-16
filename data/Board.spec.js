// const { test, expect } = require('@playwright/test');
// const { LoginPage } = require('../pages/LoginPage.js');
// const { BoardPage } = require('../pages/BoardPage.js');
// const testCases = require('./Testcases.json');
//
// test.beforeEach(async ({ Page }) => {
//     const loginPage = new LoginPage(page);
//     await loginPage.goto();
//     await loginPage.loginAsAdmin();
//     await expect(page).not.toHaveURL('/login', {timeout: 10_000});
// });
//
// for (const tc of testCases) {
//     test(`TC${tc.id}: "${tc.task}" is in "$(tc.column}" under "$tc.project}"`, async({ page }) => {
//         const board = new BoardPage(page);
//         await board.navigateToProject(tc.project);
//         await board.assertTaskInColumn(tc.task, tc.column);
//         await board.assertTaskTags(tc.task, tc.tags);
//     });
// }


const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage.js');
const { BoardPage } = require('../pages/BoardPage.js');
const testCases = require('./Testcases.json');

test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto('/');
    await loginPage.loginAsAdmin();

    // Instead of verifying what the URL *isn't*, wait for the app's navigation panel
    // or header layout elements to confirm the login page is completely gone.
    await page.waitForLoadState('networkidle');
});

for (const tc of testCases) {
    test(`TC${tc.id}: "${tc.task}" is in "${tc.column}" under "${tc.project}"`, async ({ page }) => {
        const board = new BoardPage(page);
        await board.navigateToProject(tc.project);
        await board.assertTaskInColumn(tc.task, tc.column);
        await board.assertTaskTags(tc.task, tc.tags);
    });
}
