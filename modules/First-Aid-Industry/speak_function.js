/* Hybrid Voice-Over Engine for First Aid Guidelines
 * Priority 1: Pre-generated studio audio (Bhashini Dhruva TTS) from audio/manifest.json
 * Priority 2: Browser Web Speech API (speechSynthesis) reading live translated DOM text
 * Supports Play, Pause, Resume, Stop, Speed control, and line-by-line highlighting.
 */
(function () {
  'use strict';

  const LANG_META = {
    en:  { name: 'English',   bcp47: 'en-IN', alt: ['en-GB', 'en-US'] },
    hi:  { name: 'हिन्दी (Hindi)',     bcp47: 'hi-IN', alt: ['hi'] },
    bn:  { name: 'বাংলা (Bengali)',   bcp47: 'bn-IN', alt: ['bn-BD', 'bn'] },
    as:  { name: 'অসমীয়া (Assamese)', bcp47: 'as-IN', alt: ['as', 'bn-IN'] },
    te:  { name: 'తెలుగు (Telugu)',   bcp47: 'te-IN', alt: ['te'] },
    mr:  { name: 'मराठी (Marathi)',   bcp47: 'mr-IN', alt: ['mr', 'hi-IN'] },
    ta:  { name: 'தமிழ் (Tamil)',     bcp47: 'ta-IN', alt: ['ta-LK', 'ta'] },
    ur:  { name: 'اردو (Urdu)',       bcp47: 'ur-IN', alt: ['ur-PK', 'ur'] },
    gu:  { name: 'ગુજરાતી (Gujarati)', bcp47: 'gu-IN', alt: ['gu'] },
    kn:  { name: 'ಕನ್ನಡ (Kannada)',   bcp47: 'kn-IN', alt: ['kn'] },
    ml:  { name: 'മലയാളം (Malayalam)', bcp47: 'ml-IN', alt: ['ml'] },
    or:  { name: 'ଓଡ଼ିଆ (Odia)',      bcp47: 'or-IN', alt: ['od-IN', 'or'] },
    pa:  { name: 'ਪੰਜਾਬੀ (Punjabi)',  bcp47: 'pa-IN', alt: ['pa-Guru-IN', 'pa'] },
    ne:  { name: 'नेपाली (Nepali)',   bcp47: 'ne-NP', alt: ['ne-IN', 'ne', 'hi-IN'] },
    sa:  { name: 'संस्कृतम् (Sanskrit)', bcp47: 'sa-IN', alt: ['hi-IN'] },
    kok: { name: 'कोंकणी (Konkani)',  bcp47: 'kok-IN', alt: ['mr-IN', 'hi-IN'] },
    mai: { name: 'मैथिली (Maithili)', bcp47: 'mai-IN', alt: ['hi-IN'] },
    brx: { name: 'बड़ो (Bodo)',       bcp47: 'brx-IN', alt: ['hi-IN'] },
    doi: { name: 'डोगरी (Dogri)',     bcp47: 'doi-IN', alt: ['hi-IN'] },
    ks:  { name: 'कॉशुर / کٲشُر (Kashmiri)', bcp47: 'ks-IN', alt: ['ur-IN', 'hi-IN'] },
    sd:  { name: 'سنڌي (Sindhi)',     bcp47: 'sd-IN', alt: ['ur-IN', 'hi-IN'] },
    mni: { name: 'ꯃꯩꯇꯩꯂꯣꯟ (Manipuri)', bcp47: 'mni-IN', alt: ['bn-IN'] },
    sat: { name: 'ᱥᱟᱱᱛᱟᱲᱤ (Santali)', bcp47: 'sat-IN', alt: ['hi-IN', 'bn-IN'] }
  };

  const BUNDLED_STUDIO_LANGS = new Set(['en', 'hi', 'bn', 'gu', 'mr', 'ta', 'te', 'kn', 'ml', 'ur']);

  const state = {
    manifest: { languages: {}, sources: {}, files: {} },
    manifestLoaded: false,
    manifestFromFetch: false,
    manifestPromise: null,
    voices: [],
    rate: 0.9,
    mode: 'idle',        // 'idle' | 'playing' | 'paused'
    engine: null,        // 'audio' | 'tts' | null
    currentCardId: null,
    currentAudio: null,
    queue: [],
    queueIndex: 0,
    runToken: 0,
    highlightedEl: null,
    overrideLang: 'auto'
  };

  // Load voices (async on Chromium)
  function refreshVoices() {
    if ('speechSynthesis' in window) {
      state.voices = window.speechSynthesis.getVoices() || [];
    }
  }
  refreshVoices();
  if ('speechSynthesis' in window && typeof window.speechSynthesis.addEventListener === 'function') {
    window.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
  }

  // Load optional pre-generated audio manifest (deduplicated)
  function loadManifest() {
    if (state.manifestLoaded) return Promise.resolve(state.manifest);
    if (state.manifestPromise) return state.manifestPromise;

    state.manifestPromise = fetch('audio/manifest.json', { cache: 'no-cache' })
      .then((res) => {
        if (!res.ok) throw new Error('Manifest HTTP ' + res.status);
        return res.json();
      })
      .then((json) => {
        state.manifest = {
          languages: json && typeof json.languages === 'object' ? json.languages : {},
          sources: json && typeof json.sources === 'object' ? json.sources : {},
          files: json && typeof json.files === 'object' ? json.files : {}
        };
        state.manifestFromFetch = true;
        state.manifestLoaded = true;
        return state.manifest;
      })
      .catch(() => {
        // Fallback when opened via file:// or when manifest fetch fails
        state.manifestFromFetch = false;
        state.manifestLoaded = true;
        return state.manifest;
      });

    return state.manifestPromise;
  }
  loadManifest();

  function getStudioAudioPath(langCode, cardId) {
    const id = String(cardId);
    const langFiles = state.manifest.files && state.manifest.files[langCode];
    if (langFiles && langFiles[id]) return langFiles[id];
    const numId = Number(id);
    if (!state.manifestFromFetch && BUNDLED_STUDIO_LANGS.has(langCode) && Number.isInteger(numId) && numId >= 1 && numId <= 38) {
      return `audio/${langCode}/${numId}.mp3`;
    }
    return null;
  }

  // Strip emojis / pictographs / excess symbols so TTS reads clean natural text
  function cleanTextForSpeech(text) {
    if (!text) return '';
    return String(text)
      .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, ' ')
      .replace(/[✓✕→←•|]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Detect active language code from Bhashini state, <html lang>, and actual DOM script
  function detectCardLanguage(card) {
    if (state.overrideLang && state.overrideLang !== 'auto') {
      return state.overrideLang;
    }

    const candidates = [];

    // 1. Bhashini plugin dropdown / localStorage hints
    try {
      const selectEl = document.querySelector('.bhashini-plugin-container select, #bhashini-translation select, select[name*="lang" i]');
      if (selectEl && selectEl.value) {
        candidates.push(selectEl.value);
      }
      const lsKeys = ['bhashini_lang', 'selectedLanguage', 'preferredLanguage', 'lang', 'bhashiniLanguage'];
      for (const k of lsKeys) {
        const v = window.localStorage.getItem(k);
        if (v && v.length <= 12) candidates.push(v);
      }
      for (let i = 0; i < window.localStorage.length; i++) {
        const key = window.localStorage.key(i);
        if (key && /bhashini.*lang|translation.*lang/i.test(key)) {
          const val = window.localStorage.getItem(key);
          if (val && val.length <= 16) candidates.push(val);
        }
      }
    } catch (_) {
      // Ignore storage access restrictions
    }

    // 2. <html lang="...">
    if (document.documentElement.lang) {
      candidates.push(document.documentElement.lang);
    }

    // Normalize candidate codes (e.g. "bn-IN" -> "bn", "odia" -> "or")
    const aliasMap = {
      english: 'en', hindi: 'hi', bengali: 'bn', bangla: 'bn', assamese: 'as',
      telugu: 'te', marathi: 'mr', tamil: 'ta', urdu: 'ur', gujarati: 'gu',
      kannada: 'kn', malayalam: 'ml', odia: 'or', oriya: 'or', od: 'or',
      punjabi: 'pa', nepali: 'ne', sanskrit: 'sa', konkani: 'kok',
      maithili: 'mai', bodo: 'brx', dogri: 'doi', kashmiri: 'ks',
      sindhi: 'sd', manipuri: 'mni', santali: 'sat'
    };

    let hintedLang = null;
    for (const raw of candidates) {
      const norm = String(raw).trim().toLowerCase().replace('_', '-');
      const short = norm.split('-')[0];
      if (LANG_META[short]) {
        hintedLang = short;
        break;
      }
      if (aliasMap[short]) {
        hintedLang = aliasMap[short];
        break;
      }
    }

    // 3. Unicode script detection directly on visible card text (most reliable with Bhashini DOM swaps)
    const sample = cleanTextForSpeech(card ? card.innerText : '').slice(0, 600);
    const scriptCounts = [
      ['bn', (sample.match(/[\u0980-\u09FF]/g) || []).length],
      ['hi', (sample.match(/[\u0900-\u097F]/g) || []).length],
      ['pa', (sample.match(/[\u0A00-\u0A7F]/g) || []).length],
      ['gu', (sample.match(/[\u0A80-\u0AFF]/g) || []).length],
      ['or', (sample.match(/[\u0B00-\u0B7F]/g) || []).length],
      ['ta', (sample.match(/[\u0B80-\u0BFF]/g) || []).length],
      ['te', (sample.match(/[\u0C00-\u0C7F]/g) || []).length],
      ['kn', (sample.match(/[\u0C80-\u0CFF]/g) || []).length],
      ['ml', (sample.match(/[\u0D00-\u0D7F]/g) || []).length],
      ['ur', (sample.match(/[\u0600-\u06FF]/g) || []).length],
      ['sat', (sample.match(/[\u1C50-\u1C7F]/g) || []).length],
      ['mni', (sample.match(/[\uABC0-\uABFF]/g) || []).length],
      ['en', (sample.match(/[A-Za-z]/g) || []).length]
    ];

    scriptCounts.sort((a, b) => b[1] - a[1]);
    const [topScript, topCount] = scriptCounts[0];

    if (topCount < 3) return hintedLang || 'en';

    // Disambiguate languages sharing the same script using Bhashini hint
    const devanagariGroup = new Set(['hi', 'mr', 'ne', 'sa', 'kok', 'mai', 'brx', 'doi']);
    const bengaliGroup = new Set(['bn', 'as']);
    const arabicGroup = new Set(['ur', 'ks', 'sd']);

    if (topScript === 'hi' && hintedLang && devanagariGroup.has(hintedLang)) return hintedLang;
    if (topScript === 'bn' && hintedLang && bengaliGroup.has(hintedLang)) return hintedLang;
    if (topScript === 'ur' && hintedLang && arabicGroup.has(hintedLang)) return hintedLang;

    // Assamese-specific letters (ৰ U+09F0, ৱ U+09F1) distinguish Assamese from Bengali
    if (topScript === 'bn' && /[\u09F0\u09F1]/.test(sample)) return 'as';

    return topScript;
  }

  // Pick best installed SpeechSynthesisVoice for a language code
  function findBestVoice(langCode) {
    refreshVoices();
    const meta = LANG_META[langCode] || LANG_META.en;
    const desired = [meta.bcp47, langCode, ...(meta.alt || [])].map((s) => s.toLowerCase());

    // Exact match first
    for (const tag of desired) {
      const match = state.voices.find((v) => v.lang && v.lang.toLowerCase().replace('_', '-') === tag);
      if (match) return { voice: match, exact: tag === meta.bcp47.toLowerCase() || tag === langCode };
    }
    // Prefix match (e.g. "hi-IN" matches "hi")
    for (const tag of desired) {
      const prefix = tag.split('-')[0];
      const match = state.voices.find((v) => v.lang && v.lang.toLowerCase().split(/[-_]/)[0] === prefix);
      if (match) return { voice: match, exact: prefix === langCode };
    }
    return { voice: null, exact: false };
  }

  // Extract ordered DOM segments for line-by-line highlighting & speech
  function extractCardSegments(card) {
    const segments = [];
    const titleEl = card.querySelector('h2');
    if (titleEl) {
      const txt = cleanTextForSpeech(titleEl.textContent);
      if (txt) segments.push({ text: txt, el: titleEl, type: 'title' });
    }

    const doSection = card.querySelector('.do-section');
    if (doSection) {
      const doHeading = doSection.querySelector('h3');
      if (doHeading) {
        const txt = cleanTextForSpeech(doHeading.textContent);
        if (txt) segments.push({ text: txt, el: doHeading, type: 'do' });
      }
      doSection.querySelectorAll('li').forEach((li) => {
        const txt = cleanTextForSpeech(li.textContent);
        if (txt) segments.push({ text: txt, el: li, type: 'do' });
      });
    }

    const dontSection = card.querySelector('.dont-section');
    if (dontSection) {
      const dontHeading = dontSection.querySelector('h3');
      if (dontHeading) {
        const txt = cleanTextForSpeech(dontHeading.textContent);
        if (txt) segments.push({ text: txt, el: dontHeading, type: 'dont' });
      }
      dontSection.querySelectorAll('li').forEach((li) => {
        const txt = cleanTextForSpeech(li.textContent);
        if (txt) segments.push({ text: txt, el: li, type: 'dont' });
      });
    }

    // Statutory card support (id === 38)
    const statutory = card.querySelector('.statutory-mandatory');
    if (statutory) {
      const txt = cleanTextForSpeech(statutory.textContent);
      if (txt) segments.push({ text: txt, el: statutory, type: 'title' });
    }

    return segments;
  }

  function clearHighlights(scope) {
    if (state.highlightedEl) {
      state.highlightedEl.classList.remove('line-highlight-do', 'line-highlight-dont', 'line-highlight-title');
      state.highlightedEl = null;
    }
    const root = scope || document;
    root.querySelectorAll('.card-speaking').forEach((c) => c.classList.remove('card-speaking'));
    root.querySelectorAll('.line-highlight-do, .line-highlight-dont, .line-highlight-title').forEach((el) => {
      el.classList.remove('line-highlight-do', 'line-highlight-dont', 'line-highlight-title');
    });
  }

  function highlightSegment(seg) {
    if (state.highlightedEl) {
      state.highlightedEl.classList.remove('line-highlight-do', 'line-highlight-dont', 'line-highlight-title');
      state.highlightedEl = null;
    }
    if (!seg || !seg.el) return;
    const cls = seg.type === 'dont' ? 'line-highlight-dont'
      : seg.type === 'do' ? 'line-highlight-do'
      : 'line-highlight-title';
    seg.el.classList.add(cls);
    state.highlightedEl = seg.el;
    try {
      seg.el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } catch (_) {
      // Ignore if unsupported
    }
  }

  function getControls(card) {
    if (!card) return {};
    return {
      playBtn: card.querySelector('.voice-play-btn'),
      stopBtn: card.querySelector('.voice-stop-btn'),
      statusEl: card.querySelector('.voice-status')
    };
  }

  function setStatus(card, message, variant) {
    const { statusEl } = getControls(card);
    if (!statusEl) return;
    statusEl.textContent = message || '';
    statusEl.className = 'voice-status' + (variant ? ' voice-status-' + variant : '');
  }

  function updateButtons(card) {
    const { playBtn, stopBtn } = getControls(card);
    if (!playBtn) return;

    if (state.mode === 'playing') {
      playBtn.innerHTML = '⏸️ Pause';
      playBtn.classList.add('speaking');
      playBtn.classList.remove('paused');
      if (stopBtn) stopBtn.classList.remove('hidden');
    } else if (state.mode === 'paused') {
      playBtn.innerHTML = '▶️ Resume';
      playBtn.classList.remove('speaking');
      playBtn.classList.add('paused');
      if (stopBtn) stopBtn.classList.remove('hidden');
    } else {
      playBtn.innerHTML = '🔊 Listen';
      playBtn.classList.remove('speaking', 'paused');
      if (stopBtn) stopBtn.classList.add('hidden');
    }
  }

  function stopVoiceOver() {
    state.runToken += 1;
    if (state.currentAudio) {
      try {
        state.currentAudio.pause();
        state.currentAudio.currentTime = 0;
      } catch (_) {}
      state.currentAudio = null;
    }
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
    const activeCard = document.querySelector('#cardsContainer .card');
    clearHighlights(document);
    state.mode = 'idle';
    state.engine = null;
    state.queue = [];
    state.queueIndex = 0;
    state.currentCardId = null;
    if (activeCard) {
      updateButtons(activeCard);
    }
  }

  // Fallback playback: Browser Web Speech API segment queue
  function startTTSFallback(card, cardId, langCode, token) {
    if (!('speechSynthesis' in window)) {
      setStatus(card, 'Voice playback is not supported in this browser.', 'warn');
      state.mode = 'idle';
      updateButtons(card);
      return;
    }

    const segments = extractCardSegments(card);
    if (!segments.length) {
      setStatus(card, 'Nothing to read on this card.', 'warn');
      state.mode = 'idle';
      updateButtons(card);
      return;
    }

    const meta = LANG_META[langCode] || LANG_META.en;
    const { voice, exact } = findBestVoice(langCode);

    state.engine = 'tts';
    state.mode = 'playing';
    state.currentCardId = cardId;
    state.queue = segments;
    state.queueIndex = 0;

    card.classList.add('card-speaking');
    updateButtons(card);

    if (voice && exact) {
      setStatus(card, `Device voice: ${meta.name}`, 'ok');
    } else if (voice) {
      setStatus(card, `Using closest voice (${voice.lang}) for ${meta.name}`, 'warn');
    } else {
      setStatus(card, `No local voice for ${meta.name}. Install language pack or add pre-generated audio.`, 'warn');
    }

    function speakNext() {
      if (token !== state.runToken || state.mode !== 'playing') return;
      if (state.queueIndex >= state.queue.length) {
        stopVoiceOver();
        setStatus(card, 'Finished reading.', 'ok');
        return;
      }

      const seg = state.queue[state.queueIndex];
      highlightSegment(seg);

      const utterance = new SpeechSynthesisUtterance(seg.text);
      utterance.lang = voice ? voice.lang : meta.bcp47;
      if (voice) utterance.voice = voice;
      utterance.rate = state.rate;

      utterance.onend = () => {
        if (token !== state.runToken || state.mode !== 'playing') return;
        state.queueIndex += 1;
        setTimeout(speakNext, 180);
      };

      utterance.onerror = (ev) => {
        if (token !== state.runToken) return;
        if (ev && (ev.error === 'interrupted' || ev.error === 'canceled')) return;
        stopVoiceOver();
        setStatus(card, `Could not speak ${meta.name} on this device.`, 'warn');
      };

      try {
        window.speechSynthesis.speak(utterance);
      } catch (_) {
        stopVoiceOver();
        setStatus(card, 'Speech synthesis failed to start.', 'warn');
      }
    }

    try {
      window.speechSynthesis.cancel();
    } catch (_) {}
    speakNext();
  }

  // Primary playback: Pre-generated Bhashini TTS audio file from audio/manifest.json
  function tryPlayPreRecordedAudio(card, cardId, langCode, token) {
    const relPath = getStudioAudioPath(langCode, cardId);
    if (!relPath) {
      return false;
    }

    const meta = LANG_META[langCode] || LANG_META.en;
    const audio = new Audio(relPath);
    audio.playbackRate = state.rate;
    audio.preload = 'auto';

    state.currentAudio = audio;
    state.engine = 'audio';
    state.mode = 'playing';
    state.currentCardId = cardId;

    let fellBack = false;
    function fallbackToTTS(statusMsg) {
      if (fellBack || token !== state.runToken) return;
      fellBack = true;
      state.currentAudio = null;
      startTTSFallback(card, cardId, langCode, token);
      if (statusMsg) {
        setStatus(card, statusMsg, 'warn');
      }
    }

    card.classList.add('card-speaking');
    updateButtons(card);
    setStatus(card, `Loading studio audio (${meta.name})…`, 'info');

    audio.addEventListener('playing', () => {
      if (token !== state.runToken) return;
      const srcLabel = (state.manifest.sources && state.manifest.sources[langCode]) || 'Studio audio';
      setStatus(card, `${srcLabel}: ${meta.name}`, 'studio');
    });

    audio.addEventListener('ended', () => {
      if (token !== state.runToken) return;
      stopVoiceOver();
      setStatus(card, 'Finished playing.', 'ok');
    });

    audio.addEventListener('error', () => {
      // Seamless fallback to Web Speech API if file is missing/offline
      fallbackToTTS(`Studio audio unavailable — using device voice (${meta.name})`);
    });

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        fallbackToTTS(`Studio audio unavailable — using device voice (${meta.name})`);
      });
    }

    return true;
  }

  function toggleVoiceOver(cardId) {
    const card = document.querySelector('#cardsContainer .card');
    if (!card) return;

    // Pause / Resume if already active on this card
    if (state.currentCardId === cardId && state.mode === 'playing') {
      state.mode = 'paused';
      if (state.engine === 'audio' && state.currentAudio) {
        state.currentAudio.pause();
      } else if (state.engine === 'tts' && 'speechSynthesis' in window) {
        window.speechSynthesis.pause();
      }
      updateButtons(card);
      setStatus(card, 'Paused.', 'info');
      return;
    }

    if (state.currentCardId === cardId && state.mode === 'paused') {
      state.mode = 'playing';
      if (state.engine === 'audio' && state.currentAudio) {
        state.currentAudio.playbackRate = state.rate;
        state.currentAudio.play().catch(() => {});
      } else if (state.engine === 'tts' && 'speechSynthesis' in window) {
        window.speechSynthesis.resume();
      }
      updateButtons(card);
      return;
    }

    // Start fresh playback
    stopVoiceOver();
    const token = ++state.runToken;

    loadManifest().then(() => {
      if (token !== state.runToken) return;
      const langCode = detectCardLanguage(card);
      const startedStudio = tryPlayPreRecordedAudio(card, cardId, langCode, token);
      if (!startedStudio) {
        startTTSFallback(card, cardId, langCode, token);
      }
    });
  }

  function setVoiceRate(value) {
    const rate = parseFloat(value);
    if (!Number.isFinite(rate) || rate < 0.5 || rate > 2) return;
    state.rate = rate;
    if (state.currentAudio) {
      state.currentAudio.playbackRate = rate;
    }
    // Note: SpeechSynthesisUtterance rate applies cleanly to the next segment automatically
  }

  function setVoiceLanguageOverride(langCode) {
    state.overrideLang = langCode || 'auto';
    const card = document.querySelector('#cardsContainer .card');
    if (card) {
      const detected = detectCardLanguage(card);
      const meta = LANG_META[detected] || LANG_META.en;
      const cid = card.dataset.cardId || String(state.currentCardId || '');
      const hasStudio = Boolean(cid && getStudioAudioPath(detected, cid));
      setStatus(
        card,
        hasStudio ? `Ready: Studio audio (${meta.name})` : `Ready: Device voice (${meta.name})`,
        hasStudio ? 'studio' : 'info'
      );
    }
  }

  // Build HTML markup for the voice-over control bar inside each card
  function buildVoiceBarHTML(cardId) {
    const options = Object.entries(LANG_META)
      .map(([code, info]) => `<option value="${code}"${state.overrideLang === code ? ' selected' : ''}>${info.name}</option>`)
      .join('');

    return `
      <div class="voice-controls" role="region" aria-label="Voice over controls">
        <div class="voice-controls-row">
          <button type="button" class="voice-play-btn" onclick="window.toggleVoiceOver(${cardId})">
            🔊 Listen
          </button>
          <button type="button" class="voice-stop-btn hidden" onclick="window.stopVoiceOver()">
            ⏹️ Stop
          </button>
          <label class="voice-select-wrap" title="Playback speed">
            <span>Speed</span>
            <select class="voice-rate-select" onchange="window.setVoiceRate(this.value)">
              <option value="0.75"${state.rate === 0.75 ? ' selected' : ''}>0.75× Slow</option>
              <option value="0.9"${state.rate === 0.9 ? ' selected' : ''}>0.9× Clear</option>
              <option value="1"${state.rate === 1 ? ' selected' : ''}>1× Normal</option>
              <option value="1.25"${state.rate === 1.25 ? ' selected' : ''}>1.25× Fast</option>
            </select>
          </label>
          <label class="voice-select-wrap" title="Voice language">
            <span>Voice</span>
            <select class="voice-lang-select" onchange="window.setVoiceLanguageOverride(this.value)">
              <option value="auto"${state.overrideLang === 'auto' ? ' selected' : ''}>Auto-detect</option>
              ${options}
            </select>
          </label>
        </div>
        <div class="voice-status" aria-live="polite">Tap Listen to hear this guide read aloud.</div>
      </div>
    `;
  }

  // Update initial ready status when a card opens
  function onCardRendered(card, cardId) {
    if (!card) return;
    card.dataset.cardId = String(cardId);
    loadManifest().then(() => {
      const detected = detectCardLanguage(card);
      const meta = LANG_META[detected] || LANG_META.en;
      const hasStudio = Boolean(getStudioAudioPath(detected, cardId));
      if (state.mode === 'idle') {
        setStatus(
          card,
          hasStudio
            ? `Studio audio ready (${meta.name})`
            : `Tap Listen to hear in ${meta.name} (device voice)`,
          hasStudio ? 'studio' : 'info'
        );
      }
    });
  }

  // Clean up on page exit
  window.addEventListener('beforeunload', stopVoiceOver);

  // Public API
  window.toggleVoiceOver = toggleVoiceOver;
  window.stopVoiceOver = stopVoiceOver;
  window.setVoiceRate = setVoiceRate;
  window.setVoiceLanguageOverride = setVoiceLanguageOverride;
  window.buildVoiceBarHTML = buildVoiceBarHTML;
  window.onFirstAidCardRendered = onCardRendered;
})();
