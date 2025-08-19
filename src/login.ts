import { chromium } from 'playwright';

const loginToSauceDemo = async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  try {
    // Navigate to the login page
    console.error('Navigating to saucedemo.com...');
    await page.goto('https://www.saucedemo.com/');
    
    // Login
    console.error('Logging in...');
    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');
    
    // Verify cart icon
    console.error('Verifying cart icon...');
    const cartIcon = await page.waitForSelector('.shopping_cart_link');
    const isVisible = await cartIcon.isVisible();
    
    console.error(`Cart icon is ${isVisible ? 'visible' : 'not visible'}`);
  } catch (error) {
    console.error('Error:', error);
  } finally {
    // Close browser
    await browser.close();
  }
};

loginToSauceDemo();
