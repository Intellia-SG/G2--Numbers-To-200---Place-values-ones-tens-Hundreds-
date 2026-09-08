// src/utils/audio.js
// Custom ElevenLabs-Only Audio Narration Engine for Grade 2 Place Value
// Compliant with audio_generation_pipeline (5).md

import audioMap from './audioMap.js';

// ── Voice Profile & Speech Style Settings ──────────────────────────────────
const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2'; // Alice — Clear, Engaging Educator
const MODEL_ID = 'eleven_multilingual_v2';

const VOICE_SETTINGS = {
  celebration:   { stability: 0.16, similarity_boost: 0.48, style: 0.70, use_speaker_boost: true },
  encouragement: { stability: 0.20, similarity_boost: 0.54, style: 0.58, use_speaker_boost: true },
  question:      { stability: 0.24, similarity_boost: 0.58, style: 0.42, use_speaker_boost: true },
  emphasis:      { stability: 0.22, similarity_boost: 0.56, style: 0.36, use_speaker_boost: true },
  thinking:      { stability: 0.26, similarity_boost: 0.60, style: 0.28, use_speaker_boost: true },
  statement:     { stability: 0.22, similarity_boost: 0.56, style: 0.44, use_speaker_boost: true },
  instruction:   { stability: 0.22, similarity_boost: 0.56, style: 0.44, use_speaker_boost: true },
};

// ── In-memory cache for dynamic ElevenLabs audio blobs ─────────────────────
const elevenLabsCache = new Map();

// ── Playback state ────────────────────────────────────────────────────────
let currentQueue = null;
let currentAudio = null;
let isPlaying    = false;

// ── Semantic Segment Helpers ───────────────────────────────────────────────
export const say        = (text) => ({ text, style: 'statement'     });
export const ask        = (text) => ({ text, style: 'question'      });
export const cheer      = (text) => ({ text, style: 'celebration'   });
export const emphasize  = (text) => ({ text, style: 'emphasis'      });
export const think      = (text) => ({ text, style: 'thinking'      });
export const celebrate  = (text) => ({ text, style: 'celebration'   });
export const encourage  = (text) => ({ text, style: 'encouragement' });
export const instruct   = (text) => ({ text, style: 'instruction'   });

// ── getAudioUrl ───────────────────────────────────────────────────────────
// 1. Static pre-generated map check
// 2. Dynamic in-memory cache check
// 3. Dynamic ElevenLabs API request if VITE_ELEVENLABS_API_KEY is present
// 4. Silent skip (NO browser SpeechSynthesis fallback)
export async function getAudioUrl(text, style = 'statement') {
  if (!text) return null;

  // 1. Check pre-generated audio map
  if (audioMap && audioMap[text]) {
    return audioMap[text];
  }

  // 2. Check dynamic in-memory cache
  const cacheKey = `${text}__${style}`;
  if (elevenLabsCache.has(cacheKey)) {
    return elevenLabsCache.get(cacheKey);
  }

  // 3. Dynamic request to ElevenLabs API if key is present
  const apiKey = import.meta.env?.VITE_ELEVENLABS_API_KEY;
  if (!apiKey || apiKey === 'your_api_key_here') {
    return null;
  }

  try {
    const settings = VOICE_SETTINGS[style] || VOICE_SETTINGS.statement;
    const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
      method: 'POST',
      headers: {
        'Accept': 'audio/mpeg',
        'Content-Type': 'application/json',
        'xi-api-key': apiKey,
      },
      body: JSON.stringify({
        text,
        model_id: MODEL_ID,
        voice_settings: {
          stability: settings.stability,
          similarity_boost: settings.similarity_boost,
          style: settings.style,
          use_speaker_boost: settings.use_speaker_boost,
        },
      }),
    });

    if (!response.ok) {
      const errText = await response.text().catch(() => response.statusText);
      console.warn(`[audio] ElevenLabs API error (${response.status}): ${errText}`);
      return null;
    }

    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);
    elevenLabsCache.set(cacheKey, objectUrl);
    return objectUrl;
  } catch (err) {
    console.warn('[audio] Dynamic audio generation failed:', err.message);
    return null;
  }
}

// ── preloadNarration ──────────────────────────────────────────────────────
// Preemptively warms the cache for upcoming segments
export async function preloadNarration(segments) {
  if (!segments || !segments.length) return;
  for (const seg of segments) {
    if (seg && seg.text) {
      getAudioUrl(seg.text, seg.style).catch(() => {});
    }
  }
}

// ── playSegment ───────────────────────────────────────────────────────────
function playSegment(url, queueId) {
  return new Promise((resolve) => {
    if (currentQueue !== queueId) { resolve(); return; }
    const audio  = new Audio(url);
    currentAudio = audio;
    audio.addEventListener('ended', () => { currentAudio = null; resolve(); });
    audio.addEventListener('error', () => { currentAudio = null; resolve(); });
    audio.play().catch(() => { currentAudio = null; resolve(); });
  });
}

// ── speak ─────────────────────────────────────────────────────────────────
// Plays a single line with optional interrupt
export async function speak(text, style = 'statement', interrupt = true) {
  if (!text) return;
  if (interrupt) stopNarration();

  const url = await getAudioUrl(text, style);
  if (!url) return;

  const queueId = Symbol('single');
  currentQueue  = queueId;
  isPlaying     = true;

  try {
    await playSegment(url, queueId);
  } finally {
    if (currentQueue === queueId) {
      isPlaying    = false;
      currentQueue = null;
    }
  }
}

// ── narrate ───────────────────────────────────────────────────────────────
// Sequentially plays an array of segments with eager preloading of upcoming audio
export async function narrate(segments, interrupt = true) {
  if (!segments || segments.length === 0) return;
  if (interrupt) stopNarration();
  if (isPlaying) return;

  const queueId = Symbol('queue');
  currentQueue  = queueId;
  isPlaying     = true;

  try {
    for (let i = 0; i < segments.length; i++) {
      if (currentQueue !== queueId) break;
      const { text, style } = segments[i];
      const url = await getAudioUrl(text, style);

      // Eagerly preload upcoming segment i+1 while segment i plays
      if (i < segments.length - 1) {
        const nextSeg = segments[i + 1];
        getAudioUrl(nextSeg.text, nextSeg.style).catch(() => {});
      }

      if (url && currentQueue === queueId) {
        await playSegment(url, queueId);
        // Small organic pause between sentences
        if (i < segments.length - 1 && currentQueue === queueId) {
          await new Promise(r => setTimeout(r, 160));
        }
      }
    }
  } catch (err) {
    console.warn('[audio] Narration error:', err);
  } finally {
    if (currentQueue === queueId) {
      isPlaying    = false;
      currentQueue = null;
    }
  }
}

// ── stopNarration ─────────────────────────────────────────────────────────
export function stopNarration() {
  currentQueue = null;
  isPlaying    = false;
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
}

// ── isNarrating ───────────────────────────────────────────────────────────
export function isNarrating() {
  return isPlaying;
}

