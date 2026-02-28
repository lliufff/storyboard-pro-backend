import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const API_KEY = 'sk-api-bZz7aZnDs7Kky6o5W7r6L9Tvx_6IR-DCTfd9LRnNPaR8JNHxDZYSLn4PxH5nlQXY11fl4jZFyz1d8ojBk1tkGfECd7eHllwirbE3xCsAU_jrMNbg7lDeJkg';
const API_BASE = 'https://api.minimax.chat/v1';

// Text generation endpoint
app.post('/api/text', async (req, res) => {
  try {
    const { model, messages, temperature } = req.body;

    const response = await fetch(`${API_BASE}/text/chatcompletion_v2`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: model || 'abab6.5s-chat',
        messages,
        temperature: temperature || 0.7
      })
    });

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Image generation endpoint
app.post('/api/image', async (req, res) => {
  try {
    const { prompt, model, aspect_ratio } = req.body;

    const response = await fetch(`${API_BASE}/text_to_image`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        prompt,
        model: model || 'abab-image-01',
        aspect_ratio: aspect_ratio || '16:9'
      })
    });

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
