const repo = require('../object-repo/selectors.json').inventory;

class InventoryPage {
  constructor(page){ this.page = page; }
  async sortBy(optionText){
    await this.page.selectOption(repo.sortSelect, { label: optionText });
    await this.page.waitForTimeout(500);
  }
  async getPrices(){
    const prices = await this.page.$$eval(repo.productPrices, els => els.map(e => e.textContent.trim().replace('$','')).map(Number));
    return prices;
  }
  async addToCartByName(productName){
    const xpath = repo.addToCartButton.replace('{PRODUCT_NAME}', productName);
    await this.page.locator(`xpath=${xpath}`).click();
  }
  async openCart(){ await this.page.click('.shopping_cart_link'); }
}
module.exports = InventoryPage;
