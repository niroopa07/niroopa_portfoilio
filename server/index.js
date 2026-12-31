import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { generatePortfolioReply } from './rag.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'Niroopa AI Portfolio Assistant' });
});

app.post('/api/chat', async (req, res) => {
  try {
    const { message, history } = req.body || {};
    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'A valid message string is required.' });
    }
    const result = await generatePortfolioReply({ message: message.trim(), history });
    return res.json(result);
  } catch (err) {
    console.error('Server chat error:', err);
    return res.status(500).json({
      reply:
        'Something went wrong while processing your question. Please try again or use the navigation links.',
      actions: [],
    });
  }
});

app.listen(PORT, () => {
  console.log(`Niroopa AI server listening on http://localhost:${PORT}`);
});
