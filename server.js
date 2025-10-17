require('dotenv').config();
const express = require('express');
const multer = require('multer');
const FormData = require('form-data');
const fetch = require('node-fetch');
const cors = require('cors');

const upload = multer();
const app = express();
const PORT = process.env.PORT || 4000;
const REMOVE_BG_KEY = process.env.REMOVE_BG_API_KEY;

app.use(cors()); // allow all origins for development

if (!REMOVE_BG_KEY) {
  console.warn('WARNING: REMOVE_BG_API_KEY not set. Set it in .env before starting the server.');
}

app.post('/api/clean', upload.single('image_file'), async (req, res) => {
  try {
    if (!REMOVE_BG_KEY) return res.status(500).send('Server missing REMOVE_BG_API_KEY');
    if (!req.file) return res.status(400).send('No file uploaded');

    const form = new FormData();
    form.append('image_file', req.file.buffer, { filename: 'upload.jpg' });
    form.append('size', 'auto');
    form.append('format', 'png');

    const r = await fetch('https://api.remove.bg/v1.0/removebg', {
      method: 'POST',
      headers: {
        'X-Api-Key': REMOVE_BG_KEY
      },
      body: form
    });

    if (!r.ok) {
      const txt = await r.text();
      return res.status(r.status).send(txt);
    }

    const buffer = await r.buffer();
    res.set('Content-Type', 'image/png');
    res.send(buffer);
  } catch (err) {
    console.error(err);
    res.status(500).send('Proxy error');
  }
});

app.get('/', (req, res) => {
  res.send('KidArt proxy running');
});

app.listen(PORT, () => console.log(`Proxy listening on http://localhost:${PORT}`));
