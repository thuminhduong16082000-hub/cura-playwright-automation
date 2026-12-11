export class HistoryPage {
  constructor(page) {
    this.page = page;
    this.menuToggle = page.locator('#menu-toggle');
    this.historyLink = page.getByRole('link', { name: 'History' });
    this.logoutLink = page.getByRole('link', { name: 'Logout' });
    this.historyPanels = page.locator('.panel-info');
  }

  async openHistory() {
    await this.menuToggle.click();
    await this.historyLink.click();
  }

  async logout() {
    await this.menuToggle.click();
    await this.logoutLink.click();
  }
}