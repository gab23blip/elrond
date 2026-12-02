// =========================================================================
// 105+ LANGUAGES (TranslateGemma ISO codes + Web Speech API BCP-47 locales)
// =========================================================================
const LANGUAGES = [
  { code: 'af', speechCode: 'af-ZA', name: 'Afrikaans', native: 'Afrikaans' },
  { code: 'sq', speechCode: 'sq-AL', name: 'Albanian', native: 'Shqip' },
  { code: 'am', speechCode: 'am-ET', name: 'Amharic', native: 'አማርኛ' },
  { code: 'ar', speechCode: 'ar-SA', name: 'Arabic', native: 'العربية' },
  { code: 'hy', speechCode: 'hy-AM', name: 'Armenian', native: 'Հայերեն' },
  { code: 'as', speechCode: 'as-IN', name: 'Assamese', native: 'অসমীয়া' },
  { code: 'az', speechCode: 'az-AZ', name: 'Azerbaijani', native: 'Azərbaycan' },
  { code: 'eu', speechCode: 'eu-ES', name: 'Basque', native: 'Euskara' },
  { code: 'be', speechCode: 'be-BY', name: 'Belarusian', native: 'Беларуская' },
  { code: 'bn', speechCode: 'bn-BD', name: 'Bengali', native: 'বাংলা' },
  { code: 'bs', speechCode: 'bs-BA', name: 'Bosnian', native: 'Bosanski' },
  { code: 'bg', speechCode: 'bg-BG', name: 'Bulgarian', native: 'Български' },
  { code: 'my', speechCode: 'my-MM', name: 'Burmese', native: 'မြန်မာစာ' },
  { code: 'yue', speechCode: 'yue-Hant-HK', name: 'Cantonese', native: '粵語' },
  { code: 'ca', speechCode: 'ca-ES', name: 'Catalan', native: 'Català' },
  { code: 'ceb', speechCode: 'fil-PH', name: 'Cebuano', native: 'Sinugboanon' },
  { code: 'zh', speechCode: 'zh-CN', name: 'Chinese (Simplified)', native: '简体中文' },
  { code: 'zh-TW', speechCode: 'zh-TW', name: 'Chinese (Traditional)', native: '繁體中文' },
  { code: 'hr', speechCode: 'hr-HR', name: 'Croatian', native: 'Hrvatski' },
  { code: 'cs', speechCode: 'cs-CZ', name: 'Czech', native: 'Čeština' },
  { code: 'da', speechCode: 'da-DK', name: 'Danish', native: 'Dansk' },
  { code: 'nl', speechCode: 'nl-NL', name: 'Dutch', native: 'Nederlands' },
  { code: 'en', speechCode: 'en-US', name: 'English', native: 'English' },
  { code: 'en-GB', speechCode: 'en-GB', name: 'English (UK)', native: 'English (UK)' },
  { code: 'eo', speechCode: 'eo', name: 'Esperanto', native: 'Esperanto' },
  { code: 'et', speechCode: 'et-EE', name: 'Estonian', native: 'Eesti' },
  { code: 'tl', speechCode: 'fil-PH', name: 'Filipino (Tagalog)', native: 'Filipino / Tagalog' },
  { code: 'fi', speechCode: 'fi-FI', name: 'Finnish', native: 'Suomi' },
  { code: 'fr', speechCode: 'fr-FR', name: 'French', native: 'Français' },
  { code: 'gl', speechCode: 'gl-ES', name: 'Galician', native: 'Galego' },
  { code: 'ka', speechCode: 'ka-GE', name: 'Georgian', native: 'ქართული' },
  { code: 'de', speechCode: 'de-DE', name: 'German', native: 'Deutsch' },
  { code: 'el', speechCode: 'el-GR', name: 'Greek', native: 'Ελληνικά' },
  { code: 'gu', speechCode: 'gu-IN', name: 'Gujarati', native: 'ગુજરાતી' },
  { code: 'ht', speechCode: 'fr-HT', name: 'Haitian Creole', native: 'Kreyòl Ayisyen' },
  { code: 'ha', speechCode: 'ha-NG', name: 'Hausa', native: 'Hausa' },
  { code: 'haw', speechCode: 'haw-US', name: 'Hawaiian', native: 'ʻŌlelo Hawaiʻi' },
  { code: 'he', speechCode: 'he-IL', name: 'Hebrew', native: 'עברית' },
  { code: 'hil', speechCode: 'fil-PH', name: 'Hiligaynon', native: 'Ilonggo' },
  { code: 'hi', speechCode: 'hi-IN', name: 'Hindi', native: 'हिन्दी' },
  { code: 'hu', speechCode: 'hu-HU', name: 'Hungarian', native: 'Magyar' },
  { code: 'is', speechCode: 'is-IS', name: 'Icelandic', native: 'Íslenska' },
  { code: 'ig', speechCode: 'ig-NG', name: 'Igbo', native: 'Igbo' },
  { code: 'ilo', speechCode: 'fil-PH', name: 'Ilocano', native: 'Ilokano' },
  { code: 'id', speechCode: 'id-ID', name: 'Indonesian', native: 'Bahasa Indonesia' },
  { code: 'ga', speechCode: 'ga-IE', name: 'Irish', native: 'Gaeilge' },
  { code: 'it', speechCode: 'it-IT', name: 'Italian', native: 'Italiano' },
  { code: 'ja', speechCode: 'ja-JP', name: 'Japanese', native: '日本語' },
  { code: 'jv', speechCode: 'jv-ID', name: 'Javanese', native: 'Basa Jawa' },
  { code: 'kn', speechCode: 'kn-IN', name: 'Kannada', native: 'ಕನ್ನಡ' },
  { code: 'kk', speechCode: 'kk-KZ', name: 'Kazakh', native: 'Қазақша' },
  { code: 'km', speechCode: 'km-KH', name: 'Khmer', native: 'ខ្មែរ' },
  { code: 'rw', speechCode: 'rw-RW', name: 'Kinyarwanda', native: 'Ikinyarwanda' },
  { code: 'ko', speechCode: 'ko-KR', name: 'Korean', native: '한국어' },
  { code: 'ku', speechCode: 'ku-TR', name: 'Kurdish', native: 'Kurdî' },
  { code: 'ky', speechCode: 'ky-KG', name: 'Kyrgyz', native: 'Кыргызча' },
  { code: 'lo', speechCode: 'lo-LA', name: 'Lao', native: 'ລາວ' },
  { code: 'la', speechCode: 'la', name: 'Latin', native: 'Latina' },
  { code: 'lv', speechCode: 'lv-LV', name: 'Latvian', native: 'Latviešu' },
  { code: 'lt', speechCode: 'lt-LT', name: 'Lithuanian', native: 'Lietuvių' },
  { code: 'lb', speechCode: 'lb-LU', name: 'Luxembourgish', native: 'Lëtzebuergesch' },
  { code: 'mk', speechCode: 'mk-MK', name: 'Macedonian', native: 'Македонски' },
  { code: 'mg', speechCode: 'mg-MG', name: 'Malagasy', native: 'Malagasy' },
  { code: 'ms', speechCode: 'ms-MY', name: 'Malay', native: 'Bahasa Melayu' },
  { code: 'ml', speechCode: 'ml-IN', name: 'Malayalam', native: 'മലയാളം' },
  { code: 'mt', speechCode: 'mt-MT', name: 'Maltese', native: 'Malti' },
  { code: 'mi', speechCode: 'mi-NZ', name: 'Maori', native: 'Te Reo Māori' },
  { code: 'mr', speechCode: 'mr-IN', name: 'Marathi', native: 'मराठी' },
  { code: 'mn', speechCode: 'mn-MN', name: 'Mongolian', native: 'Монгол' },
  { code: 'ne', speechCode: 'ne-NP', name: 'Nepali', native: 'नेपाली' },
  { code: 'no', speechCode: 'nb-NO', name: 'Norwegian', native: 'Norsk' },
  { code: 'ny', speechCode: 'ny-MW', name: 'Nyanja (Chichewa)', native: 'Chichewa' },
  { code: 'or', speechCode: 'or-IN', name: 'Odia', native: 'ଓଡ଼ିଆ' },
  { code: 'ps', speechCode: 'ps-AF', name: 'Pashto', native: 'پښتو' },
  { code: 'fa', speechCode: 'fa-IR', name: 'Persian (Farsi)', native: 'فارسی' },
  { code: 'pl', speechCode: 'pl-PL', name: 'Polish', native: 'Polski' },
  { code: 'pt', speechCode: 'pt-BR', name: 'Portuguese (Brazil)', native: 'Português (BR)' },
  { code: 'pt-PT', speechCode: 'pt-PT', name: 'Portuguese (Portugal)', native: 'Português (PT)' },
  { code: 'pa', speechCode: 'pa-IN', name: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
  { code: 'ro', speechCode: 'ro-RO', name: 'Romanian', native: 'Română' },
  { code: 'ru', speechCode: 'ru-RU', name: 'Russian', native: 'Русский' },
  { code: 'sm', speechCode: 'sm-WS', name: 'Samoan', native: 'Gagana Samoa' },
  { code: 'gd', speechCode: 'gd-GB', name: 'Scottish Gaelic', native: 'Gàidhlig' },
  { code: 'sr', speechCode: 'sr-RS', name: 'Serbian', native: 'Српски' },
  { code: 'st', speechCode: 'st-ZA', name: 'Sesotho', native: 'Sesotho' },
  { code: 'sn', speechCode: 'sn-ZW', name: 'Shona', native: 'ChiShona' },
  { code: 'sd', speechCode: 'sd-PK', name: 'Sindhi', native: 'سنڌي' },
  { code: 'si', speechCode: 'si-LK', name: 'Sinhala', native: 'සිංහල' },
  { code: 'sk', speechCode: 'sk-SK', name: 'Slovak', native: 'Slovenčina' },
  { code: 'sl', speechCode: 'sl-SI', name: 'Slovenian', native: 'Slovenščina' },
  { code: 'so', speechCode: 'so-SO', name: 'Somali', native: 'Soomaali' },
  { code: 'es', speechCode: 'es-ES', name: 'Spanish', native: 'Español' },
  { code: 'es-MX', speechCode: 'es-MX', name: 'Spanish (Mexico)', native: 'Español (MX)' },
  { code: 'su', speechCode: 'su-ID', name: 'Sundanese', native: 'Basa Sunda' },
  { code: 'sw', speechCode: 'sw-KE', name: 'Swahili', native: 'Kiswahili' },
  { code: 'sv', speechCode: 'sv-SE', name: 'Swedish', native: 'Svenska' },
  { code: 'tg', speechCode: 'tg-TJ', name: 'Tajik', native: 'Тоҷикӣ' },
  { code: 'ta', speechCode: 'ta-IN', name: 'Tamil', native: 'தமிழ்' },
  { code: 'tt', speechCode: 'tt-RU', name: 'Tatar', native: 'Татарча' },
  { code: 'te', speechCode: 'te-IN', name: 'Telugu', native: 'తెలుగు' },
  { code: 'th', speechCode: 'th-TH', name: 'Thai', native: 'ไทย' },
  { code: 'tr', speechCode: 'tr-TR', name: 'Turkish', native: 'Türkçe' },
  { code: 'tk', speechCode: 'tk-TM', name: 'Turkmen', native: 'Türkmençe' },
  { code: 'uk', speechCode: 'uk-UA', name: 'Ukrainian', native: 'Українська' },
  { code: 'ur', speechCode: 'ur-PK', name: 'Urdu', native: 'اردو' },
  { code: 'ug', speechCode: 'ug-CN', name: 'Uyghur', native: 'ئۇيغۇرچە' },
  { code: 'uz', speechCode: 'uz-UZ', name: 'Uzbek', native: 'Oʻzbekcha' },
  { code: 'vi', speechCode: 'vi-VN', name: 'Vietnamese', native: 'Tiếng Việt' },
  { code: 'cy', speechCode: 'cy-GB', name: 'Welsh', native: 'Cymraeg' },
  { code: 'xh', speechCode: 'xh-ZA', name: 'Xhosa', native: 'isiXhosa' },
  { code: 'yi', speechCode: 'yi', name: 'Yiddish', native: 'ייִדיש' },
  { code: 'yo', speechCode: 'yo-NG', name: 'Yoruba', native: 'Yorùbá' },
  { code: 'zu', speechCode: 'zu-ZA', name: 'Zulu', native: 'isiZulu' },
];

const getLangByCode = (code) =>
  LANGUAGES.find((l) => l.code === code) || { code: 'en', speechCode: 'en-US', name: 'English', native: 'English' };

// =========================================================================
// DOM ELEMENTS
// =========================================================================
const engineSelect = document.getElementById('engineSelect');
const statusPill = document.getElementById('statusPill');
const activeEngineTag = document.getElementById('activeEngineTag');

// Conversation DOM
const langSelectA = document.getElementById('langSelectA');
const langSelectB = document.getElementById('langSelectB');
const swapLangsBtn = document.getElementById('swapLangsBtn');
const micBtnA = document.getElementById('micBtnA');
const micBtnB = document.getElementById('micBtnB');
const micLabelA = document.getElementById('micLabelA');
const micLabelB = document.getElementById('micLabelB');
const speakerPanelA = document.getElementById('speakerPanelA');
const speakerPanelB = document.getElementById('speakerPanelB');
const speakerStateA = document.getElementById('speakerStateA');
const speakerStateB = document.getElementById('speakerStateB');
const liveOriginalLabel = document.getElementById('liveOriginalLabel');
const liveOriginalText = document.getElementById('liveOriginalText');
const liveTranslatedLabel = document.getElementById('liveTranslatedLabel');
const liveTranslatedText = document.getElementById('liveTranslatedText');
const liveInterimToggle = document.getElementById('liveInterimToggle');
const autoSpeakToggle = document.getElementById('autoSpeakToggle');
const conversationError = document.getElementById('conversationError');
const conversationFeed = document.getElementById('conversationFeed');
const emptyFeedMsg = document.getElementById('emptyFeedMsg');
const clearChatBtn = document.getElementById('clearChatBtn');
const copyTranscriptBtn = document.getElementById('copyTranscriptBtn');

// Multimodal DOM
const multiSourceLang = document.getElementById('multiSourceLang');
const multiTargetLang = document.getElementById('multiTargetLang');
const form = document.getElementById('translatorForm');
const resultText = document.getElementById('resultText');
const audioInput = document.getElementById('audioInput');
const recordBtn = document.getElementById('recordBtn');
const recordBtnLabel = document.getElementById('recordBtnLabel');
const recordStatus = document.getElementById('recordStatus');
const discardRecordingBtn = document.getElementById('discardRecordingBtn');
const audioPreview = document.getElementById('audioPreview');

// =========================================================================
// POPULATE LANGUAGE DROPDOWNS
// =========================================================================
const populateSelect = (selectEl, defaultCode, includeAuto = false) => {
  selectEl.innerHTML = '';
  if (includeAuto) {
    const autoOpt = document.createElement('option');
    autoOpt.value = 'auto';
    autoOpt.textContent = 'Auto-Detect';
    selectEl.appendChild(autoOpt);
  }
  LANGUAGES.forEach((lang) => {
    const opt = document.createElement('option');
    opt.value = lang.code;
    opt.textContent = lang.name === lang.native ? lang.name : `${lang.name} (${lang.native})`;
    selectEl.appendChild(opt);
  });
  selectEl.value = defaultCode;
};

populateSelect(langSelectA, 'en');
populateSelect(langSelectB, 'tl');
populateSelect(multiSourceLang, 'auto', true);
populateSelect(multiTargetLang, 'en');

// =========================================================================
// ENGINE & SERVER STATUS CHECK
// =========================================================================
const updateEngineTag = () => {
  activeEngineTag.textContent =
    engineSelect.value === 'ollama' ? 'Ollama: translategemma:4b' : 'Gemini Cloud API';
};

const checkServerStatus = async () => {
  try {
    const res = await fetch('/api/translate?action=status');
    const data = await res.json();
    statusPill.classList.remove('online', 'warn', 'offline');

    if (engineSelect.value === 'ollama') {
      if (data.ollama_online && data.model_installed) {
        statusPill.textContent = 'Ollama Ready';
        statusPill.classList.add('online');
      } else if (data.ollama_online) {
        statusPill.textContent = 'Pull translategemma:4b';
        statusPill.classList.add('warn');
      } else {
        statusPill.textContent = 'Ollama Offline';
        statusPill.classList.add('offline');
      }
    } else {
      if (data.gemini_configured) {
        statusPill.textContent = 'Gemini Ready';
        statusPill.classList.add('online');
      } else {
        statusPill.textContent = 'Missing API Key';
        statusPill.classList.add('offline');
      }
    }
  } catch {
    statusPill.textContent = 'Server Unreachable';
    statusPill.classList.add('offline');
  }
};

engineSelect.addEventListener('change', () => {
  updateEngineTag();
  checkServerStatus();
});
updateEngineTag();
checkServerStatus();

// =========================================================================
// CORE TRANSLATION HELPER (JSON -> /api/translate)
// =========================================================================
const translateText = async (text, sourceLangObj, targetLangObj, signal = null) => {
  const response = await fetch('/api/translate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal,
    body: JSON.stringify({
      engine: engineSelect.value,
      text,
      source_lang: sourceLangObj.name,
      source_code: sourceLangObj.code,
      target_lang: targetLangObj.name,
      target_code: targetLangObj.code,
    }),
  });

  const raw = await response.text();
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    throw new Error('Server did not return JSON: ' + raw.slice(0, 160));
  }

  if (!response.ok || data.error) {
    throw new Error(data.error || 'Translation failed.');
  }

  return data.translation;
};

// =========================================================================
// TEXT-TO-SPEECH HELPER
// =========================================================================
const speakText = (text, speechCode) => {
  if (!('speechSynthesis' in window) || !text) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = speechCode;
  window.speechSynthesis.speak(utter);
};

// =========================================================================
// REAL-TIME TWO-PERSON CONVERSATION ENGINE
// =========================================================================
const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;

let recognition = null;
let activeSpeaker = null; // 'A' | 'B' | null
let isListening = false;
let interimTimer = null;
let interimController = null;
let lastInterimSent = '';
const transcriptHistory = [];

const showConvError = (msg) => {
  if (!msg) {
    conversationError.hidden = true;
    conversationError.textContent = '';
  } else {
    conversationError.hidden = false;
    conversationError.textContent = msg;
  }
};

const updateSpeakerUI = () => {
  const listeningA = isListening && activeSpeaker === 'A';
  const listeningB = isListening && activeSpeaker === 'B';

  micBtnA.classList.toggle('listening', listeningA);
  micBtnB.classList.toggle('listening', listeningB);
  speakerPanelA.classList.toggle('active-a', listeningA);
  speakerPanelB.classList.toggle('active-b', listeningB);

  micLabelA.textContent = listeningA ? 'Listening... (Tap to Stop)' : 'Tap to Speak (Person A)';
  micLabelB.textContent = listeningB ? 'Listening... (Tap to Stop)' : 'Tap to Speak (Person B)';

  speakerStateA.textContent = listeningA ? 'Live' : 'Idle';
  speakerStateB.textContent = listeningB ? 'Live' : 'Idle';
};

const addConversationBubble = (speaker, originalText, sourceLang, targetLang) => {
  if (emptyFeedMsg) emptyFeedMsg.hidden = true;

  const bubble = document.createElement('div');
  bubble.className = `chat-bubble ${speaker === 'A' ? 'from-a' : 'from-b'}`;

  const meta = document.createElement('div');
  meta.className = 'bubble-meta';

  const label = document.createElement('span');
  label.textContent = `Person ${speaker} • ${sourceLang.name} → ${targetLang.name}`;

  const replayBtn = document.createElement('button');
  replayBtn.type = 'button';
  replayBtn.className = 'speak-replay-btn';
  replayBtn.textContent = '🔊 Speak';
  replayBtn.disabled = true;

  meta.append(label, replayBtn);

  const origP = document.createElement('p');
  origP.className = 'bubble-original';
  origP.textContent = originalText;

  const transP = document.createElement('p');
  transP.className = 'bubble-translated';
  transP.textContent = 'Translating...';

  bubble.append(meta, origP, transP);
  conversationFeed.appendChild(bubble);
  conversationFeed.scrollTop = conversationFeed.scrollHeight;

  const entry = { speaker, source: sourceLang.name, target: targetLang.name, original: originalText, translated: '' };
  transcriptHistory.push(entry);

  return {
    setTranslation(translatedText) {
      transP.textContent = translatedText;
      entry.translated = translatedText;
      replayBtn.disabled = false;
      replayBtn.onclick = () => speakText(translatedText, targetLang.speechCode);
      conversationFeed.scrollTop = conversationFeed.scrollHeight;
    },
    setError(errMsg) {
      transP.textContent = errMsg;
      transP.classList.add('error');
    },
  };
};

const scheduleInterimTranslation = (interimText, sourceLang, targetLang) => {
  if (!liveInterimToggle.checked) return;
  const cleaned = interimText.trim();
  if (!cleaned || cleaned === lastInterimSent) return;

  clearTimeout(interimTimer);
  interimTimer = setTimeout(async () => {
    if (interimController) interimController.abort();
    interimController = new AbortController();
    lastInterimSent = cleaned;

    liveTranslatedText.classList.remove('muted-placeholder');
    try {
      const translated = await translateText(cleaned, sourceLang, targetLang, interimController.signal);
      // Only update if still listening
      if (isListening) {
        liveTranslatedText.textContent = translated;
      }
    } catch (err) {
      if (err.name !== 'AbortError') {
        showConvError(err.message);
      }
    }
  }, 600);
};

const stopConversationListening = () => {
  isListening = false;
  activeSpeaker = null;
  clearTimeout(interimTimer);
  if (interimController) {
    interimController.abort();
    interimController = null;
  }
  if (recognition) {
    try {
      recognition.onend = null;
      recognition.stop();
    } catch {}
    recognition = null;
  }
  updateSpeakerUI();
};

const startConversationListening = (speaker) => {
  if (!SpeechRecognitionAPI) {
    showConvError('Real-time Speech-to-Text requires Chrome, Edge, or another browser supporting the Web Speech API.');
    return;
  }

  // Clicking the already-active mic stops listening
  if (isListening && activeSpeaker === speaker) {
    stopConversationListening();
    return;
  }

  // Stop any previous speaker cleanly before switching
  if (isListening) {
    stopConversationListening();
  }

  showConvError('');
  activeSpeaker = speaker;
  isListening = true;
  lastInterimSent = '';

  const sourceLang = getLangByCode(speaker === 'A' ? langSelectA.value : langSelectB.value);
  const targetLang = getLangByCode(speaker === 'A' ? langSelectB.value : langSelectA.value);

  liveOriginalLabel.textContent = `Listening to Person ${speaker} (${sourceLang.name})`;
  liveTranslatedLabel.textContent = `Live Translation (${targetLang.name})`;
  liveOriginalText.textContent = 'Speak now...';
  liveOriginalText.classList.add('muted-placeholder');
  liveTranslatedText.textContent = 'Translating in real time...';
  liveTranslatedText.classList.add('muted-placeholder');

  updateSpeakerUI();

  const launchRecognition = () => {
    if (!isListening || activeSpeaker !== speaker) return;

    recognition = new SpeechRecognitionAPI();
    recognition.lang = sourceLang.speechCode;
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      let interimChunk = '';
      let finalChunk = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalChunk += transcript + ' ';
        } else {
          interimChunk += transcript;
        }
      }

      // 1. Live streaming interim speech + debounced translation (no Stop needed!)
      if (interimChunk.trim()) {
        liveOriginalText.classList.remove('muted-placeholder');
        liveOriginalText.textContent = interimChunk.trim();
        scheduleInterimTranslation(interimChunk, sourceLang, targetLang);
      }

      // 2. Finalized phrase/sentence: commit bubble & translate immediately while mic stays open
      const finalized = finalChunk.trim();
      if (finalized) {
        clearTimeout(interimTimer);
        if (interimController) interimController.abort();
        lastInterimSent = '';

        liveOriginalText.classList.remove('muted-placeholder');
        liveOriginalText.textContent = finalized;

        const bubbleCtrl = addConversationBubble(speaker, finalized, sourceLang, targetLang);

        translateText(finalized, sourceLang, targetLang)
          .then((translated) => {
            bubbleCtrl.setTranslation(translated);
            liveTranslatedText.classList.remove('muted-placeholder');
            liveTranslatedText.textContent = translated;
            if (autoSpeakToggle.checked) {
              speakText(translated, targetLang.speechCode);
            }
          })
          .catch((err) => {
            bubbleCtrl.setError(err.message);
            showConvError(err.message);
          });
      }
    };

    recognition.onerror = (event) => {
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        showConvError('Microphone permission was denied. Please allow mic access in your browser.');
        stopConversationListening();
      } else if (event.error !== 'no-speech' && event.error !== 'aborted') {
        showConvError(`Speech recognition error: ${event.error}`);
      }
    };

    // Keep listening continuously if the browser auto-pauses after silence
    recognition.onend = () => {
      if (isListening && activeSpeaker === speaker) {
        setTimeout(launchRecognition, 150);
      }
    };

    try {
      recognition.start();
    } catch (err) {
      showConvError('Could not start speech recognition: ' + err.message);
      stopConversationListening();
    }
  };

  launchRecognition();
};

micBtnA.addEventListener('click', () => startConversationListening('A'));
micBtnB.addEventListener('click', () => startConversationListening('B'));

// Restart recognition with new language if changed mid-conversation
langSelectA.addEventListener('change', () => {
  if (isListening) startConversationListening(activeSpeaker);
});
langSelectB.addEventListener('change', () => {
  if (isListening) startConversationListening(activeSpeaker);
});

swapLangsBtn.addEventListener('click', () => {
  const temp = langSelectA.value;
  langSelectA.value = langSelectB.value;
  langSelectB.value = temp;
  if (isListening) startConversationListening(activeSpeaker);
});

clearChatBtn.addEventListener('click', () => {
  transcriptHistory.length = 0;
  conversationFeed.innerHTML = '';
  conversationFeed.appendChild(emptyFeedMsg);
  emptyFeedMsg.hidden = false;
  showConvError('');
});

copyTranscriptBtn.addEventListener('click', async () => {
  if (transcriptHistory.length === 0) return;
  const formatted = transcriptHistory
    .map((e) => `[Person ${e.speaker} | ${e.source} → ${e.target}]\n${e.original}\n→ ${e.translated}`)
    .join('\n\n');
  try {
    await navigator.clipboard.writeText(formatted);
    copyTranscriptBtn.textContent = 'Copied!';
    setTimeout(() => (copyTranscriptBtn.textContent = 'Copy'), 1500);
  } catch {
    showConvError('Could not copy transcript to clipboard.');
  }
});

// =========================================================================
// MULTIMODAL TRANSLATOR (TEXT, IMAGE, AUDIO RECORDING)
// =========================================================================
let mediaRecorder = null;
let activeStream = null;
let audioChunks = [];
let recordedAudioBlob = null;
let recordedAudioExt = 'webm';
let previewUrl = null;
let timerInterval = null;
let recordingSeconds = 0;

const setResult = (message, isError = false) => {
  resultText.textContent = message;
  resultText.classList.toggle('error', isError);
};

const formatTime = (seconds) => {
  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');
  return `${mins}:${secs}`;
};

const getSupportedAudioType = () => {
  const candidates = [
    { mime: 'audio/webm;codecs=opus', ext: 'webm' },
    { mime: 'audio/webm', ext: 'webm' },
    { mime: 'audio/ogg;codecs=opus', ext: 'ogg' },
    { mime: 'audio/mp4', ext: 'm4a' },
  ];
  return candidates.find((c) => MediaRecorder.isTypeSupported(c.mime)) || { mime: '', ext: 'webm' };
};

const stopTimer = () => {
  clearInterval(timerInterval);
  timerInterval = null;
};

const stopStream = () => {
  if (activeStream) {
    activeStream.getTracks().forEach((track) => track.stop());
    activeStream = null;
  }
};

const clearRecording = () => {
  if (mediaRecorder && mediaRecorder.state === 'recording') {
    mediaRecorder.stop();
  }
  stopTimer();
  stopStream();

  recordedAudioBlob = null;
  audioChunks = [];
  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
    previewUrl = null;
  }

  audioPreview.removeAttribute('src');
  audioPreview.hidden = true;
  discardRecordingBtn.hidden = true;
  recordBtn.classList.remove('recording');
  recordBtnLabel.textContent = 'Record Audio';
  recordStatus.textContent = '';
};

const startRecording = async () => {
  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
    setResult('Audio recording is not supported in this browser (or requires HTTPS/localhost).', true);
    return;
  }

  clearRecording();
  audioInput.value = '';

  try {
    activeStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const { mime, ext } = getSupportedAudioType();
    recordedAudioExt = ext;
    audioChunks = [];

    mediaRecorder = mime ? new MediaRecorder(activeStream, { mimeType: mime }) : new MediaRecorder(activeStream);

    mediaRecorder.addEventListener('dataavailable', (event) => {
      if (event.data && event.data.size > 0) {
        audioChunks.push(event.data);
      }
    });

    mediaRecorder.addEventListener('stop', () => {
      stopTimer();
      stopStream();
      recordBtn.classList.remove('recording');
      recordBtnLabel.textContent = 'Record Audio';

      if (audioChunks.length === 0) return;

      const cleanMime = (mediaRecorder.mimeType || mime || 'audio/webm').split(';')[0];
      recordedAudioBlob = new Blob(audioChunks, { type: cleanMime });
      previewUrl = URL.createObjectURL(recordedAudioBlob);

      audioPreview.src = previewUrl;
      audioPreview.hidden = false;
      discardRecordingBtn.hidden = false;
      recordStatus.textContent = `Recorded (${formatTime(recordingSeconds)})`;
    });

    mediaRecorder.start();
    recordingSeconds = 0;
    recordBtn.classList.add('recording');
    recordBtnLabel.textContent = 'Stop Recording';
    recordStatus.textContent = 'Recording 00:00';

    timerInterval = setInterval(() => {
      recordingSeconds += 1;
      recordStatus.textContent = `Recording ${formatTime(recordingSeconds)}`;
    }, 1000);
  } catch (err) {
    stopStream();
    setResult('Microphone access was denied or unavailable: ' + err.message, true);
  }
};

recordBtn.addEventListener('click', () => {
  if (mediaRecorder && mediaRecorder.state === 'recording') {
    mediaRecorder.stop();
  } else {
    startRecording();
  }
});

discardRecordingBtn.addEventListener('click', clearRecording);

audioInput.addEventListener('change', () => {
  if (audioInput.files.length > 0) {
    clearRecording();
  }
});

form.addEventListener('reset', () => {
  clearRecording();
  setResult('Your translated output will appear here.');
  // The form's native reset restores field values after this event fires,
  // so set the target language on the next tick.
  setTimeout(() => {
    multiTargetLang.value = 'en';
  }, 0);
});

// Reads a Blob/File into { data: <base64>, mime } for the JSON API.
const blobToPayload = (blob) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected file.'));
    reader.onload = () => {
      const dataUrl = String(reader.result);
      resolve({ data: dataUrl.slice(dataUrl.indexOf(',') + 1), mime: blob.type || '' });
    };
    reader.readAsDataURL(blob);
  });

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (mediaRecorder && mediaRecorder.state === 'recording') {
    setResult('Please stop recording before translating.', true);
    return;
  }

  const formData = new FormData(form);
  const text = (formData.get('text') || '').toString().trim();
  const imageFile = formData.get('image');
  const audioFile = formData.get('audio');

  // Pick the audio source: an uploaded file wins, otherwise the in-browser recording.
  let audioBlob = null;
  if (audioFile?.name) audioBlob = audioFile;
  else if (recordedAudioBlob) audioBlob = recordedAudioBlob;
  const imageBlob = imageFile?.name ? imageFile : null;

  if (!text && !imageBlob && !audioBlob) {
    setResult('Please provide text, an image, an audio file, or a voice recording.', true);
    return;
  }

  // Vercel functions reject request bodies over 4.5 MB; base64 adds ~33%.
  const MAX_FILE_BYTES = 3 * 1024 * 1024;
  if ((imageBlob?.size || 0) + (audioBlob?.size || 0) > MAX_FILE_BYTES) {
    setResult('Files are too large for the server (limit about 3 MB combined). Try a smaller image or shorter audio.', true);
    return;
  }

  const srcCode = multiSourceLang.value;
  const tgtObj = getLangByCode(multiTargetLang.value);
  const srcObj = srcCode === 'auto' ? { code: 'auto', name: 'Auto' } : getLangByCode(srcCode);

  setResult('Translating...');

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 90000);

  try {
    const payload = {
      engine: engineSelect.value,
      text,
      source_code: srcObj.code,
      source_lang: srcObj.name,
      target_code: tgtObj.code,
      target_lang: tgtObj.name,
    };
    if (imageBlob) payload.image = await blobToPayload(imageBlob);
    if (audioBlob) payload.audio = await blobToPayload(audioBlob);

    const response = await fetch('/api/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const raw = await response.text();
    let data;
    try {
      data = JSON.parse(raw);
    } catch {
      throw new Error('Server did not return JSON: ' + raw.slice(0, 200));
    }

    if (!response.ok || data.error) {
      throw new Error(data.error || 'Translation failed.');
    }

    setResult(data.translation || 'No translation returned.');
  } catch (error) {
    setResult(
      error.name === 'AbortError'
        ? 'Timed out waiting for the server.'
        : error.message || 'Network Error: Failed to fetch',
      true
    );
  } finally {
    clearTimeout(timer);
  }
});