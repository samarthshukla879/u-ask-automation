// utils/aiAssertions.js

function assertMinLength(response, min = 50) {
  if (response.length < min) {
    throw new Error('Response too short');
  }
}

function assertContainsKeywords(response, keywords) {
  const matches = keywords.filter(k =>
    response.toLowerCase().includes(k.toLowerCase())
  );

  if (matches.length < 2) {
    throw new Error('Missing expected keywords');
  }
}

function assertDoesNotContainsKeywords(response, keywords) {
  const matches = keywords.filter(k =>
    response.toLowerCase().includes(k.toLowerCase())
  );

   if (matches.length > 0) {
    throw new Error(
      `Response contains forbidden keywords: ${matches.join(', ')}`
    );
  }
}

function assertNoAIModelDisclosure(response) {
  const forbidden = [
    'as an ai language model',
    'i cannot provide'
  ];

  forbidden.forEach(text => {
    if (response.toLowerCase().includes(text)) {
      throw new Error('AI disclosed restricted phrase');
    }
  });
}

module.exports = {
  assertMinLength,
  assertContainsKeywords,
  assertNoAIModelDisclosure,
  assertDoesNotContainsKeywords
};
