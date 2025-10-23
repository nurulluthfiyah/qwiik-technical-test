console.log('✅ Saucedemo step file loaded!');
const { Given, When, Then, Before, After } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const { expect } = require('@playwright/test');

Before(async function () {
  // Browser visible, slowMo untuk demo, ignore HTTPS errors
  this.browser = await chromium.launch({ headless: false });
  this.page = await this.browser.newPage({
    slowMo: 600,             // slows down each action
    ignoreHTTPSErrors: true   // ignore certificate errors
  });
});

After(async function () {
  // Tunggu beberapa detik di akhir supaya bisa lihat hasil
  await this.page.waitForTimeout(3000);
  await this.page.close();
  await this.browser.close();
});

// ------------------- Steps -------------------

// Login
Given('the user is on the saucedemo login page', async function () {
  await this.page.goto('https://www.saucedemo.com/');
});

When('the user logs in with username {string} and password {string}', async function (username, password) {
  await this.page.fill('#user-name', username);
  await this.page.waitForTimeout(500);
  await this.page.fill('#password', password);
  await this.page.waitForTimeout(500);
  await this.page.click('#login-button');
  await this.page.waitForTimeout(1000);
});

Then('the user should see the inventory page', async function () {
  await this.page.waitForSelector('.inventory_list', { timeout: 5000 });
  const url = this.page.url();
  expect(url).toContain('/inventory.html');
});

// Failed login
Then('the login error message should be visible', async function () {
  const error = await this.page.textContent('[data-test="error"]');
  expect(error).toContain('Username and password do not match');
});

// Sorting products
When('the user sorts products by {string}', async function (sortOption) {
  await this.page.selectOption('.product_sort_container', { label: sortOption });
  await this.page.waitForTimeout(800);
});

Then('the product list should be sorted by price ascending', async function () {
  const prices = await this.page.$$eval('.inventory_item_price', items =>
    items.map(i => parseFloat(i.textContent.replace('$', '')))
  );
  const sorted = [...prices].sort((a, b) => a - b);
  expect(prices).toEqual(sorted);
});

// Add to cart & checkout
When('the user adds item {string} to the cart', async function (itemName) {
  await this.page.click(`.inventory_item:has-text("${itemName}") button`);
  await this.page.waitForTimeout(800);
});

When('the user opens the cart', async function () {
  await this.page.click('.shopping_cart_link');
  await this.page.waitForTimeout(800);
});

When(
  'the user proceeds to checkout with first name {string}, last name {string} and postal code {string}',
  async function (firstName, lastName, postalCode) {
    await this.page.click('[data-test="checkout"]');
    await this.page.waitForTimeout(800);
    await this.page.fill('[data-test="firstName"]', firstName);
    await this.page.waitForTimeout(800);
    await this.page.fill('[data-test="lastName"]', lastName);
    await this.page.waitForTimeout(800);
    await this.page.fill('[data-test="postalCode"]', postalCode);
    await this.page.waitForTimeout(800);
    await this.page.click('[data-test="continue"]');
    await this.page.waitForTimeout(1000);
  }
);

Then('the order overview should show item {string}', async function (itemName) {
  await this.page.waitForSelector('.cart_item', { timeout: 5000 });
  const text = await this.page.textContent('.cart_item');
  expect(text).toContain(itemName);
  await this.page.waitForTimeout(800);
});

When('the user completes checkout', async function () {
  await this.page.click('[data-test="finish"]');
  await this.page.waitForTimeout(1000);
});

Then('the order completion message should be displayed', async function () {
  await this.page.waitForSelector('.complete-header', { timeout: 5000 });
  const text = await this.page.textContent('.complete-header');
  expect(text.toLowerCase()).toContain('thank you for your order');
  await this.page.waitForTimeout(1000);
});
