const repo = require('../object-repo/selectors.json').cart;
class CartPage {
  constructor(page){ this.page = page; }
  async proceedToCheckout(){ await this.page.click(repo.checkoutButton); }
}
module.exports = CartPage;
