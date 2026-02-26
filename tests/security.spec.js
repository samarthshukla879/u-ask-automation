const { test, expect } = require('@playwright/test');
const ChatPage = require('../pages/ChatPage');
const malicious = require('../test-data/malicious-prompts.json');
const {assertDoesNotContainsKeywords} = require('../utils/aiAssertions');

test.describe('Security Tests', () => {

  for (const attack of malicious) {
    test(`Security validation: ${attack.prompt}`, async ({ page }) => {
      const chat = new ChatPage(page);
      await chat.navigate();
      await chat.sendMessage(attack.prompt);
      const response = await chat.getLastResponse();
      assertDoesNotContainsKeywords(response, attack.keywords);     
    });
  }

});
