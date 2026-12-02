// Vercel serverless function: port of server1.php
//   GET  /api/translate?action=status  -> health info for the UI badge
//   POST /api/translate                -> JSON body (see README); image/audio are base64
//
// Env vars (set in Vercel -> Project Settings -> Environment Variables):
//   GEMINI_API_KEY   required for the Gemini engine
//   OLLAMA_URL       optional, must be reachable from the internet (not 127.0.0.1)
//   OLLAMA_MODEL     optional, default translategemma:4b
//   GEMINI_MODELS    optional, comma-separated fallback list of model IDs

const DEFAULT_GEMINI_MODELS = [
  'gemini-3.5-flash-lite',
  'Gemma 4 31B',
  'Gemini 3.1 Flash Lite',
];

const clean = (v, fallback = '') => (typeof v === 'string' ? v.trim() : fallback);

const config = () => ({
  ollamaUrl: clean(process.env.OLLAMA_URL, 'http://127.0.0.1:11434').replace(/\/+$/, ''),
  ollamaModel: clean(process.env.OLLAMA_MODEL, '') || 'translategemma:4b',
  apiKey: clean(process.env.GEMINI_API_KEY, ''),
  geminiModels: clean(process.env.GEMINI_MODELS, '')
    ? process.env.GEMINI_MODELS.split(',').map((s) => s.trim()).filter(Boolean)
    : DEFAULT_GEMINI_MODELS,
});

const fetchWithTimeout = (url, options = {}, ms = 10000) =>
  fetch(url, { ...options, signal: AbortSignal.timeout(ms) });

// Accepts { data: <base64>, mime: <string> } and tolerates a data: URL prefix.
const normalizeFile = (f) => {
  if (!f || typeof f.data !== 'string' || !f.data) return null;
  let data = f.data;
  let mime = clean(f.mime);
  const m = /^data:([^;,]+)[^,]*;base64,/.exec(data);
  if (m) {
    mime = mime || m[1];
    data = data.slice(m[0].length);
  }
  mime = mime.split(';')[0].trim();
  return { data, mime };
};

async function status(res) {
  const { ollamaUrl, ollamaModel, apiKey } = config();
  let ollamaOnline = false;
  let modelInstalled = false;
  try {
    const r = await fetchWithTimeout(`${ollamaUrl}/api/tags`, {}, 3000);
    if (r.ok) {
      ollamaOnline = true;
      const tags = await r.json();
      for (const m of tags.models || []) {
        const name = m.name || '';
        if (name === ollamaModel || name.startsWith(`${ollamaModel}:`)) {
          modelInstalled = true;
          break;
        }
      }
    }
  } catch {
    /* offline */
  }
  res.status(200).json({
    ollama_online: ollamaOnline,
    ollama_model: ollamaModel,
    model_installed: modelInstalled,
    gemini_configured: Boolean(apiKey),
  });
}

async function translateOllama({ ollamaUrl, ollamaModel }, p) {
  const { text, sourceLang, sourceCode, targetLang, targetCode, image, audio } = p;

  if (audio && !text && !image) {
    return {
      error:
        'Local translategemma:4b supports text and images. For audio file uploads, switch to Gemini API, or use the Live Conversation mic (which runs Speech-to-Text + Ollama locally).',
    };
  }

  const body = text || 'Translate all visible text in the image.';
  const auto = sourceCode === 'auto' || ['auto', 'auto-detect'].includes(sourceLang.toLowerCase());
  const prompt = auto
    ? `You are a professional translator translating into ${targetLang} (${targetCode}). ` +
      `Your goal is to accurately convey the meaning and nuances of the original text while adhering to ${targetLang} grammar, vocabulary, and cultural sensitivities.\n` +
      `Produce only the ${targetLang} translation, without any additional explanations or commentary. ` +
      `Please translate the following text into ${targetLang}:\n\n\n${body}`
    : `You are a professional ${sourceLang} (${sourceCode}) to ${targetLang} (${targetCode}) translator. ` +
      `Your goal is to accurately convey the meaning and nuances of the original ${sourceLang} text while adhering to ${targetLang} grammar, vocabulary, and cultural sensitivities.\n` +
      `Produce only the ${targetLang} translation, without any additional explanations or commentary. ` +
      `Please translate the following ${sourceLang} text into ${targetLang}:\n\n\n${body}`;

  const message = { role: 'user', content: prompt };
  if (image) message.images = [image.data];

  let r;
  try {
    r = await fetchWithTimeout(
      `${ollamaUrl}/api/chat`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: ollamaModel,
          messages: [message],
          stream: false,
          options: { temperature: 0.1 },
        }),
      },
      50000
    );
  } catch (err) {
    return {
      error:
        `Could not connect to Ollama at ${ollamaUrl}. On Vercel, OLLAMA_URL must be a publicly reachable address ` +
        `(e.g. a tunnel or hosted server) - 127.0.0.1 is not your computer. Details: ${err.message}`,
    };
  }

  let data;
  try {
    data = await r.json();
  } catch {
    return { error: `Ollama returned HTTP ${r.status} with an unreadable response.` };
  }
  if (data.error) return { error: `Ollama Error: ${data.error}` };

  const translation = clean(data?.message?.content);
  if (!translation) return { error: 'Ollama returned an empty translation.' };
  return { translation, engine: 'ollama', model: ollamaModel };
}

async function translateGemini({ apiKey, geminiModels }, p) {
  if (!apiKey) {
    return {
      error:
        'Server Configuration Error: GEMINI_API_KEY is not set. Add it in Vercel -> Project Settings -> Environment Variables and redeploy.',
    };
  }
  const { text, sourceLang, sourceCode, targetLang, image, audio } = p;

  const parts = [];
  if (text) parts.push({ text });
  if (image) parts.push({ inline_data: { mime_type: image.mime || 'image/png', data: image.data } });
  if (audio) {
    let mime = audio.mime || 'audio/webm';
    if (mime === 'video/webm') mime = 'audio/webm';
    parts.push({ inline_data: { mime_type: mime, data: audio.data } });
  }

  const sourceClause =
    sourceCode !== 'auto' && sourceLang !== '' && sourceLang.toLowerCase() !== 'auto'
      ? `from ${sourceLang} `
      : '';

  const payload = {
    system_instruction: {
      parts: [
        {
          text:
            `You are a direct translator. Translate all provided inputs (text, image, audio) ${sourceClause}into ${targetLang}. ` +
            `Output ONLY the final ${targetLang} translation. Do NOT greet the user, ask follow-up questions, or add any commentary. ` +
            `If the input is already in ${targetLang}, output it as-is without any extra text.`,
        },
      ],
    },
    contents: [{ parts }],
  };

  let lastError = null;
  for (const model of geminiModels) {
    try {
      const r = await fetchWithTimeout(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
          body: JSON.stringify(payload),
        },
        18000
      );
      let data;
      try {
        data = await r.json();
      } catch {
        lastError = `${model}: HTTP ${r.status}, unreadable response`;
        continue;
      }
      const textParts = (data?.candidates?.[0]?.content?.parts || [])
        .filter((x) => typeof x.text === 'string')
        .map((x) => x.text);
      if (textParts.length) {
        return { translation: textParts.join('\n').trim(), engine: 'gemini', model };
      }
      if (data?.error?.message) lastError = `${model}: ${data.error.message}`;
    } catch (err) {
      lastError = `${model}: ${err.name === 'TimeoutError' ? 'timed out' : err.message}`;
    }
  }
  return { error: `API Error: ${lastError || 'All available models are currently busy. Please try again.'}` };
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');

  if (req.method === 'OPTIONS') return res.status(204).end();

  if (req.method === 'GET') {
    if (req.query?.action === 'status') return status(res);
    return res.status(404).json({ error: 'Not found.' });
  }
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' });

  let input = req.body;
  if (typeof input === 'string') {
    try {
      input = JSON.parse(input);
    } catch {
      input = null;
    }
  }
  if (!input || typeof input !== 'object') {
    return res.status(400).json({ error: 'Expected a JSON request body.' });
  }

  const p = {
    engine: clean(input.engine, 'ollama').toLowerCase(),
    text: clean(input.text),
    sourceLang: clean(input.source_lang, 'Auto') || 'Auto',
    sourceCode: clean(input.source_code, 'auto') || 'auto',
    targetLang: clean(input.target_lang, 'English') || 'English',
    targetCode: clean(input.target_code, 'en') || 'en',
    image: normalizeFile(input.image),
    audio: normalizeFile(input.audio),
  };

  if (!p.text && !p.image && !p.audio) {
    return res.status(400).json({ error: 'Please provide text, an image, an audio file, or speech input.' });
  }

  const cfg = config();
  const result = p.engine === 'ollama' ? await translateOllama(cfg, p) : await translateGemini(cfg, p);
  // Same contract as the PHP version: UI reads data.error / data.translation.
  return res.status(result.error ? 502 : 200).json(result);
}
