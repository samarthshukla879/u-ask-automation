const { expect } = require('@playwright/test');

class ChatPage {
  constructor(page) {
    this.page = page;
    this.modal = page.locator('div[role="dialog"][aria-modal="true"]');
    this.acceptButton = page.getByRole('button', { name: 'Accept and continue' });
    this.input = page.locator('#conversation');
    this.sendBtn = page.locator('button[aria-label="Send Message"]');
    this.messages = page.locator('markdown');
    this.loading = page.locator('img.loader-chat');
    this.languageToggle = page.locator('//a[@aria-label="Arabic"]');
    this.sweeperContainer = page.locator('//swiper-container[@aria-label="Sample Questions"]');
  }

  async navigate() {
    await this.page.goto('/');
    await this.handleDisclaimer();
  }

async handleDisclaimer() {
  this.acceptButton.click(); 
}

async sendMessage(text) {
    await expect(this.sweeperContainer).toBeVisible();
    await expect(this.input).toBeEnabled();
    await this.input.type(text,{delay: 30});
    await expect(this.sendBtn).toBeEnabled();
    await this.sendBtn.click();
}

  async getLastResponse() {
    await this.page.waitForTimeout(10000); // waits 10 seconds
    await expect(this.loading).toBeHidden();
    const lastMessage = this.messages.last();
    await expect(lastMessage).toBeVisible();
    return await lastMessage.innerText();
  }

  async switchLanguage() {
    await this.languageToggle.click();
  }
}

module.exports = ChatPage;

