const { Given, When, Then, Before, After } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const LoginPage = require('../pages/login.page');
const InventoryPage = require('../pages/inventory.page');
const CartPage = require('../pages/cart.page');
const CheckoutPage = require('../pages/checkout.page');
const assert = require('assert');

Before(async function(){
  this.browser = await chromium.launch({ headless: false, slowMo: 50 });
  this.context = await this.browser.newContext();
  this.page = await this.context.newPage();
  this.loginPage = new LoginPage(this.page);
  this.inventoryPage = new InventoryPage(this.page);
  this.cartPage = new CartPage(this.page);
  this.checkoutPage = new CheckoutPage(this.page);
});

After(async function(){
  await this.page.close();
  await this.context.close();
  await this.browser.close();
});

Given('the user is on the saucedemo login page', async function(){
  await this.loginPage.goto();
});

When('the user logs in with username {string} and password {string}', async function(user, pass){
  await this.loginPage.login(user, pass);
});

Then('the user should see the inventory page', async function(){
  // simple check: inventory container exists
  const visible = await this.page.$('.inventory_list') !== null;
  assert.ok(visible, 'Inventory page not visible');
});

Then('the login error message should be visible', async function(){
  const msg = await this.loginPage.getErrorMessage();
  assert.ok(msg && msg.length > 0, 'Error message not visible');
});

When('the user sorts products by {string}', async function(option){
  await this.inventoryPage.sortBy(option);
});

Then('the product list should be sorted by price ascending', async function(){
  const prices = await this.inventoryPage.getPrices();
  const sorted = [...prices].sort((a,b)=>a-b);
  assert.deepStrictEqual(prices, sorted);
});

When('the user adds item {string} to the cart', async function(productName){
  await this.inventoryPage.addToCartByName(productName);
});

When('the user opens the cart', async function(){
  await this.inventoryPage.openCart();
});

When('the user proceeds to checkout with first name {string}, last name {string} and postal code {string}', async function(first,last,postal){
  await this.cartPage.proceedToCheckout();
  await this.checkoutPage.fillInfo(first,last,postal);
});

Then('the order overview should show item {string}', async function(productName){
  const items = await this.page.$$eval('.inventory_item_name', els => els.map(e => e.textContent.trim()));
  const found = items.includes(productName);
  assert.ok(found, 'Product not found in overview');
});

When('the user completes checkout', async function(){
  await this.checkoutPage.finish();
});

Then('the order completion message should be displayed', async function(){
  const text = await this.checkoutPage.getOrderCompleteText();
  assert.ok(text && text.toLowerCase().includes('thank you'), 'Order completion text not found');
});
