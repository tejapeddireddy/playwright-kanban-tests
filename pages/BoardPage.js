const { expect } = require('@playwright/test');
const { SELECTORS } = require('../constants/selectors.js');
const { CONFIG } = require('../constants/config.js');

class BoardPage {
    constructor(page) {
        this.page = page;
    }

    async navigateToProject(projectName) {
        const projectBtn = this.page.locator(SELECTORS.board.projectLink(projectName)).first();
        await expect(projectBtn).toBeVisible({ timeout: CONFIG.timeout });
        await projectBtn.click();
        // Give the UI a brief moment to toggle view layers
        await this.page.waitForLoadState('domcontentloaded');
    }

    async assertTaskInColumn(taskName, columnName) {
        // Find the column heading element directly
        const header = this.page.locator(SELECTORS.board.columnHeader(columnName)).first();
        await expect(header).toBeVisible({ timeout: CONFIG.timeout });

        // Travel up to the closest shared wrapper container to isolate our task scan inside this column
        const columnContainer = this.page.locator('div')
            .filter({ has: header })
            .locator('..') // Parent element context boundary
            .first();

        // Locate the target task card element inside this column container
        const taskCard = columnContainer.locator(`text="${taskName}"`).first();
        await expect(taskCard).toBeVisible({ timeout: CONFIG.timeout });
    }

    async assertTaskTags(taskName, tags) {
        // Locate the structural card node matching our exact task title
        const cardContainer = this.page.locator('div')
            .filter({ has: this.page.locator(`h3:has-text("${taskName}")`) })
            .first();

        await expect(cardContainer).toBeVisible({ timeout: CONFIG.timeout });

        // Loop and confirm every tag is placed inside this card wrapper
        for (const tag of tags) {
            const tagElement = cardContainer.locator(`text="${tag}"`).first();
            await expect(tagElement).toBeVisible({ timeout: CONFIG.timeout });
        }
    }
}

module.exports = { BoardPage };