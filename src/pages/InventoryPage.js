import { BasePage } from './BasePage.js';

export class InventoryPage extends BasePage {
    constructor(page) {
        super(page);
        
        // Locators
        this.cartIcon = '.shopping_cart_link';
    }

    async isCartIconVisible() {
        return await this.isElementVisible(this.cartIcon);
    }
}
