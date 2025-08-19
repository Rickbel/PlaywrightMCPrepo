export class BasePage {
    constructor(page) {
        this.page = page;
    }

    async navigate(url) {
        await this.page.goto(url);
    }

    async waitForElement(selector) {
        await this.page.waitForSelector(selector);
    }

    async getElement(selector) {
        await this.waitForElement(selector);
        return this.page.locator(selector);
    }

    async fillInput(selector, text) {
        const element = await this.getElement(selector);
        await element.fill(text);
    }

    async click(selector) {
        const element = await this.getElement(selector);
        await element.click();
    }

    async isElementVisible(selector) {
        const element = await this.getElement(selector);
        return element.isVisible();
    }
}
