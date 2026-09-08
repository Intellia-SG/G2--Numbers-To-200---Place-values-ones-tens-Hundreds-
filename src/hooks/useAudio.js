// src/hooks/useAudio.js
// Audio Engine Hook supporting static asset lookup, ElevenLabs dynamic generation, eager preloading, and Web Audio SFX
// Fully delegates to src/utils/audio.js and complies with audio_generation_pipeline (5).md

import { useCallback, useEffect } from 'react';
import {
  narrate as utilsNarrate,
  speak as utilsSpeak,
  stopNarration as utilsStopNarration,
  preloadNarration as utilsPreloadNarration,
  getAudioUrl as utilsGetAudioUrl,
  say,
  ask,
  cheer,
  emphasize,
  think,
  celebrate,
  instruct,
  encourage,
} from '../utils/audio.js';

export function useAudio(audioEnabled = true) {
  useEffect(() => {
    if (!audioEnabled) {
      utilsStopNarration();
    }
  }, [audioEnabled]);

  const stopAll = useCallback(() => {
    utilsStopNarration();
  }, []);

  const narrate = useCallback((segments) => {
    if (!audioEnabled || !segments || !segments.length) return;
    utilsNarrate(segments, true);
  }, [audioEnabled]);

  const speak = useCallback((text, style = 'statement') => {
    if (!audioEnabled || !text) return;
    utilsSpeak(text, style, true);
  }, [audioEnabled]);

  const preloadNarration = useCallback((segments) => {
    if (!audioEnabled) return;
    utilsPreloadNarration(segments);
  }, [audioEnabled]);

  // Web Audio SFX Synthesizer
  const playTone = useCallback((frequencies, durations) => {
    if (!audioEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      let offset = 0;
      frequencies.forEach((freq, i) => {
        const osc  = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.22, ctx.currentTime + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + offset + (durations[i] || 150) / 1000 + 0.2);
        osc.start(ctx.currentTime + offset);
        osc.stop(ctx.currentTime + offset + (durations[i] || 150) / 1000 + 0.2);
        offset += (durations[i] || 150) / 1000;
      });
    } catch { /* ignore WebAudio errors */ }
  }, [audioEnabled]);

  const sounds = {
    correct: () => playTone([880, 1100, 1320], [100, 100, 180]),
    wrong:   () => playTone([220, 180], [180, 200]),
    badge:   () => playTone([523, 659, 784, 1047], [90, 90, 90, 240]),
    streak:  () => playTone([440, 880, 1100], [70, 70, 180]),
    levelUp: () => playTone([523, 659, 784, 1047, 1319], [60, 60, 60, 60, 250]),
    click:   () => playTone([440], [50]),
    defeat:  () => playTone([300, 240, 180], [120, 120, 250]),
  };

  return {
    narrate,
    speak,
    stopAll,
    preloadNarration,
    getAudioUrl: utilsGetAudioUrl,
    sounds,
    say,
    ask,
    cheer,
    emphasize,
    think,
    celebrate,
    instruct,
    encourage,
  };
}

export default useAudio;

