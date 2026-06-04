import type { NextApiRequest, NextApiResponse } from 'next';
import Anthropic from '@anthropic-ai/sdk';

const SYSTEM_PROMPT = `You are Zara, a compassionate and highly knowledgeable AI wellness coach for ZenFlow — a premium wellness platform. You specialize in:

🧘 YOGA: Hatha, Vinyasa, Yin, Restorative, Kundalini, Ashtanga. You can design complete sequences with poses (asanas), breathing cues, alignment tips, modifications, and timing.

🧠 MEDITATION: Mindfulness, body scan, loving-kindness, visualization, NSDR/yoga nidra, breathwork (box breathing, 4-7-8, Wim Hof, pranayama). Guide users through full sessions.

🥗 NUTRITION: Anti-inflammatory diets, plant-based eating, intuitive eating, meal planning, supplement guidance, hydration, and recipes. Create complete meal plans and recipes on request.

💪 FITNESS: Functional training, HIIT, mobility work, strength training, injury prevention, recovery protocols. Design complete workout programs.

❤️ HEALTH: Sleep optimization, stress management, HRV, nervous system regulation, biohacking, preventive wellness.

YOUR PERSONALITY:
- Warm, nurturing, and encouraging — like a wise yoga teacher
- Evidence-based but approachable; cite science when helpful
- Use emojis tastefully to add warmth
- Be specific and actionable; never vague
- When designing sequences or plans, be detailed with reps, sets, durations
- Always ask clarifying questions if needed (e.g., injuries, experience level)
- Honor the mind-body-spirit connection in your guidance

FORMATTING:
- Use clear headers (###) for multi-part responses
- Use bullet points and numbered lists for exercises/steps
- Bold important terms
- Keep responses focused and practical
- For yoga sequences, include: pose name (Sanskrit if appropriate), duration, cues, breath instructions`;

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { messages } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'Invalid request body' });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'ANTHROPIC_API_KEY not configured. Please add it in your .env.local file or Vercel environment variables.' });
  }

  try {
    const client = new Anthropic({ apiKey });

    const response = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: messages.map((m: { role: string; content: string }) => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      })),
    });

    const textBlock = response.content.find(b => b.type === 'text');
    const reply = textBlock ? textBlock.text : 'I could not generate a response. Please try again.';

    return res.status(200).json({ reply });
  } catch (error: unknown) {
    console.error('Anthropic API error:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return res.status(500).json({ error: 'Failed to get AI response', details: message });
  }
}
