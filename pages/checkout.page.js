const repo = require('../object-repo/selectors.json').checkout;
class CheckoutPage {
  constructor(page){ this.page = page; }
  async fillInfo(first, last, postal){
    await this.page.fill(repo.firstName, first);
    await this.page.fill(repo.lastName, last);
    await this.page.fill(repo.postalCode, postal);
    await this.page.click(repo.continueButton);
  }
  async finish(){ await this.page.click(repo.finishButton); }
  async getOrderCompleteText(){ return this.page.textContent(repo.orderCompleteMsg); }
}
module.exports = CheckoutPage;
