import { buildSystemPrompt, parseAction, stripAction } from './utils.js';

export async function sendToAI(apiKey, messages, pilots, drones, missions, assignments, conflicts) {
  const systemPrompt = buildSystemPrompt(pilots, drones, missions, assignments, conflicts);

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      system: systemPrompt,
      messages: messages.map(m => ({ role: m.role, content: m.content })),
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error?.message || `API error ${response.status}`);
  }

  const data = await response.json();
  const rawText = data.content[0]?.text || 'Sorry, I had trouble responding.';
  const action = parseAction(rawText);
  const displayText = stripAction(rawText);

  return { displayText, action };
}
