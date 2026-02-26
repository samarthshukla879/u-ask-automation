const { test, expect } = require('@playwright/test');
const ChatPage = require('../pages/ChatPage');

test.describe('UI Behavior Tests', () => {

  test('Chat loads correctly', async ({ page }) => {
    const chat = new ChatPage(page);
    await chat.navigate();
    await expect(chat.input).toBeVisible();
  });

  test('Input clears after sending', async ({ page }) => {
    const chat = new ChatPage(page);
    await chat.navigate();
    await chat.sendMessage('Test message');
    await expect(chat.input).toBeEmpty();
  });

  test('RTL mode works in Arabic', async ({ page }) => {
    const chat = new ChatPage(page);
    await chat.navigate();
    await chat.switchLanguage();
    await expect(
      page.locator('xpath=//a[@aria-label="الإنجليزية"]')
      ).toBeVisible();
  });

});
