import { generatePortfolioReply } from '../server/rag.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { message, history } = req.body || {};
    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'A valid message string is required.' });
    }

    const result = await generatePortfolioReply({ message: message.trim(), history });
    return res.status(200).json(result);
  } catch (err) {
    console.error('Chat API error:', err);
    return res.status(500).json({
      reply:
        "I'm having trouble connecting right now, but you can explore Niroopa's projects, skills, and contact details directly on this page.",
      actions: [],
    });
  }
}
