import { chromium } from 'playwright';
import { LoginPage } from '../pages/LoginPage.js';
import { InventoryPage } from '../pages/InventoryPage.js';

const loginTest = async () => {
    // Launch browser
    const browser = await chromium.launch({ 
        headless: false,
        slowMo: 100 // Add small delays between actions for better visualization
    });
    const page = await browser.newPage();

    try {
        // Initialize pages
        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);

        // Execute test steps
        console.log('Navigating to saucedemo.com...');
        await loginPage.navigate();

        console.log('Logging in...');
        await loginPage.login('standard_user', 'secret_sauce');

        console.log('Verifying cart icon...');
        const isCartVisible = await inventoryPage.isCartIconVisible();
        console.log(`Cart icon is ${isCartVisible ? 'visible' : 'not visible'}`);

        // Wait a moment to see the result
        await new Promise(resolve => setTimeout(resolve, 2000));

    } catch (error) {
        console.error('Test failed:', error);
    } finally {
        await browser.close();
    }
};

// Run the test
loginTest();
