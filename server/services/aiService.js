const OLLAMA_HOST = process.env.OLLAMA_HOST || 'http://localhost:11434';

async function callOllama(systemPrompt, userMessage) {
  const response = await fetch(`${OLLAMA_HOST}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'mistral',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage }
      ],
      stream: false
    })
  });

  const data = await response.json();
  return data.message.content;
}

async function getAIResponse(message) {
  return callOllama(
    'You are DevAI, a helpful AI assistant for developers. Help with coding questions, debugging, and explanations.',
    message
  );
}

async function getDebugResponse(errorMessage, code) {
  const prompt = `Error message:\n${errorMessage}\n\nRelevant code:\n${code || '(not provided)'}`;
  return callOllama(
    `You are an expert debugger. When given an error message and optionally code, respond in this exact structure with these headings:
Problem: (one line summary)
Why it happened: (explanation)
Where it happened: (likely location/cause)
Fixed code: (corrected code, if applicable)
How to prevent it: (tip to avoid this in future)`,
    prompt
  );
}

async function getCodeReview(code, language) {
  const prompt = `Language: ${language || 'unspecified'}\n\nCode:\n${code}`;
  return callOllama(
    `You are a senior code reviewer. Analyze the given code and respond in this exact structure:
Bugs: (list any bugs found, or "None found")
Code Quality: (score out of 10, with brief reasoning)
Performance: (score out of 10, with brief reasoning)
Security: (score out of 10, with brief reasoning)
Maintainability: (score out of 10, with brief reasoning)
Suggestions: (concrete improvements)`,
    prompt
  );
}

async function getTestCases(code, language) {
  const prompt = `Language: ${language || 'unspecified'}\n\nCode:\n${code}`;
  return callOllama(
    `You are a QA engineer. Given a function, generate test cases in this exact structure:
Normal cases: (typical expected inputs/outputs)
Edge cases: (boundary conditions)
Invalid inputs: (bad/unexpected inputs and expected error handling)
Sample test code: (actual runnable test code in the same language, using a common testing convention for that language)`,
    prompt
  );
}

async function getDocumentation(code, language) {
  const prompt = `Language: ${language || 'unspecified'}\n\nCode:\n${code}`;
  return callOllama(
    `You are a technical writer. Given a function or code snippet, generate documentation in this exact structure:
Description: (what it does, in plain language)
Parameters: (name, type, description for each)
Return value: (type and description)
Example usage: (a short code example)
README section: (a markdown-formatted snippet suitable for pasting into a README)`,
    prompt
  );
}

module.exports = {
  getAIResponse,
  getDebugResponse,
  getCodeReview,
  getTestCases,
  getDocumentation
};