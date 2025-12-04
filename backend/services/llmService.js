// backend/services/llmService.js
// Currently not used. This is a stub to avoid errors if imported somewhere.

async function callLLM({ provider, prompt }) {
  // Just return a dummy response (not used by our current chat route)
  return (
    "This is a placeholder LLM response. " +
    "The current project version uses FAQs and documents directly " +
    "without calling any external AI API."
  );
}

module.exports = { callLLM };
