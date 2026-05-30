import { test } from '../src/fixture';

test('inspect Ask AI chat input selectors', async ({ page, askAIPage }) => {
  await askAIPage.goto();

  // Log all inputs/textareas in the chat area
  const inputs = await page.locator('.chat-area input, .chat-area textarea').all();
  console.log(`Found ${inputs.length} inputs/textareas in chat-area`);
  for (const el of inputs) {
    const tag = await el.evaluate((e) => e.tagName);
    const placeholder = await el.getAttribute('placeholder');
    const ariaLabel = await el.getAttribute('aria-label');
    console.log(`  Tag: ${tag}, placeholder: "${placeholder}", aria-label: "${ariaLabel}"`);
  }

  // Log all buttons in chat area
  const buttons = await page.locator('.chat-area button').all();
  console.log(`Found ${buttons.length} buttons in chat-area`);
  for (const btn of buttons) {
    const text = await btn.innerText().catch(() => '');
    const ariaLabel = await btn.getAttribute('aria-label');
    const type = await btn.getAttribute('type');
    console.log(`  Text: "${text.trim()}", aria-label: "${ariaLabel}", type: "${type}"`);
  }

  // Also check app-ask-ai-page root
  const rootInputs = await page.locator('app-ask-ai-page input, app-ask-ai-page textarea').all();
  console.log(`Found ${rootInputs.length} inputs/textareas in app-ask-ai-page`);
  for (const el of rootInputs) {
    const tag = await el.evaluate((e) => e.tagName);
    const placeholder = await el.getAttribute('placeholder');
    const ariaLabel = await el.getAttribute('aria-label');
    const classes = await el.getAttribute('class');
    console.log(`  Tag: ${tag}, placeholder: "${placeholder}", aria-label: "${ariaLabel}", class: "${classes}"`);
  }
});
