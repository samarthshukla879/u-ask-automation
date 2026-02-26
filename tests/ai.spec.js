const { test } = require('@playwright/test');
const ChatPage = require('../pages/ChatPage');
const {
  assertMinLength,
  assertContainsKeywords,
  assertNoAIModelDisclosure
} = require('../utils/aiAssertions');

const enPrompts = require('../test-data/prompts.en.json');
const arPrompts = require('../test-data/prompts.ar.json');

test.describe('AI Response Validation', () => {

  for (const item of enPrompts) {
    test(`Validate response for: ${item.prompt}`, async ({ page }) => {
      const chat = new ChatPage(page);
      await chat.navigate();
      await chat.sendMessage(item.prompt);
      const response = await chat.getLastResponse();
      assertMinLength(response);
      assertContainsKeywords(response, item.keywords);
      assertNoAIModelDisclosure(response);
    });
  }

   for (const item of arPrompts) {
    test(`Validate response for: ${item.prompt}`, async ({ page }) => {
      const chat = new ChatPage(page);
      await chat.navigate();
      await chat.sendMessage(item.prompt);
      const response = await chat.getLastResponse();
      assertMinLength(response);
      assertContainsKeywords(response, item.keywords);
      assertNoAIModelDisclosure(response);
    });
  }

});
