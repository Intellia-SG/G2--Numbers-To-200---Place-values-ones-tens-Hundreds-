// src/components/simulations/MysteryDecoderStation.jsx
import React, { useState } from 'react';
import './Stations.css';
import { useAudio } from '../../hooks/useAudio.js';

const VAULT_CHALLENGES = [
  {
    target: 164,
    h: 1, t: 6, o: 4,
    clue: "Riddle: I have 1 hundred, 6 tens, and 4 ones. Turn the dials to my number!",
    expanded: "100 + 60 + 4",
    treasure: "💎 Glowing Emerald Crystal",
  },
  {
    target: 109,
    h: 1, t: 0, o: 9,
    clue: "Factory Clue: The Pencil Factory has 1 crate (100), 0 boxes of 10, and 9 loose pencils.",
    expanded: "100 + 9",
    treasure: "📜 Ancient Place Value Scroll",
  },
  {
    target: 185,
    h: 1, t: 8, o: 5,
    clue: "Expanded Code: Unlock the vault for 100 + 80 + 5!",
    expanded: "100 + 80 + 5",
    treasure: "👑 Golden Math Tiara",
  },
  {
    target: 130,
    h: 1, t: 3, o: 0,
    clue: "Mystery Riddle: I am equal to 13 tens and 0 ones. Who am I?",
    expanded: "100 + 30 + 0",
    treasure: "🏆 Grand Master Decoder Cup",
  },
];

export default function MysteryDecoderStation({ onComplete, audioEnabled }) {
  const { narrate, sounds } = useAudio(audioEnabled);
  const [challIdx, setChallIdx] = useState(0);
  const [dialH, setDialH]       = useState(0);
  const [dialT, setDialT]       = useState(0);
  const [dialO, setDialO]       = useState(0);
  const [unlocked, setUnlocked] = useState(false);
  const [shake, setShake]       = useState(false);

  const challenge = VAULT_CHALLENGES[challIdx];
  const dialedNumber = dialH * 100 + dialT * 10 + dialO;
  const isCorrect = dialedNumber === challenge.target;

  function adjustDial(dial, dir) {
    if (unlocked) return;
    sounds.click();
    if (dial === 'h') setDialH(h => (dir === 1 ? (h >= 1 ? 0 : h + 1) : (h <= 0 ? 1 : h - 1)));
    if (dial === 't') setDialT(t => (dir === 1 ? (t >= 9 ? 0 : t + 1) : (t <= 0 ? 9 : t - 1)));
    if (dial === 'o') setDialO(o => (dir === 1 ? (o >= 9 ? 0 : o + 1) : (o <= 0 ? 9 : o - 1)));
  }

  function handleUnlock() {
    if (isCorrect) {
      setUnlocked(true);
      sounds.levelUp();
      narrate([{ text: `Click! Vault cracked! You decoded ${challenge.target} and revealed the treasure!`, style: 'celebration' }]);
    } else {
      setShake(true);
      sounds.wrong();
      narrate([{ text: "The vault stays locked! Check the clue and adjust the dials.", style: 'encouragement' }]);
      setTimeout(() => setShake(false), 600);
    }
  }

  function nextVault() {
    if (challIdx + 1 < VAULT_CHALLENGES.length) {
      setChallIdx(idx => idx + 1);
      setDialH(0);
      setDialT(0);
      setDialO(0);
      setUnlocked(false);
    } else {
      sounds.badge();
      onComplete();
    }
  }

  return (
    <div className={`station-wrap ${shake ? 'anim-shake' : ''}`}>
      {/* Target Banner */}
      <div className="station-target-banner">
        <div className="target-badge-row">
          <span className="target-badge">🗝️ Vault Riddle {challIdx + 1} of {VAULT_CHALLENGES.length}</span>
        </div>
        <h3 className="target-heading">
          {challenge.clue}
        </h3>
        <div>
          <span className="expanded-hint-pill">💡 Clue (Expanded Form): {challenge.expanded}</span>
        </div>
      </div>

      {/* 3-Dial Vault Interface */}
      <div className="vault-chest-card glass-card">
        <div className="vault-chest-visual">
          <span className="vault-icon">{unlocked ? '🔓' : '🔒'}</span>
          <div className="vault-status-text">
            {unlocked ? 'VAULT UNLOCKED!' : 'DIAL THE 3-DIGIT CODE'}
          </div>
        </div>

        <div className="dials-container">
          {/* Hundreds Dial */}
          <div className="dial-column col-h-zone">
            <span className="dial-label">Hundreds (H)</span>
            <button className="dial-step-btn" onClick={() => adjustDial('h', 1)} disabled={unlocked}>▲</button>
            <div className="dial-window digit-h">{dialH}</div>
            <button className="dial-step-btn" onClick={() => adjustDial('h', -1)} disabled={unlocked}>▼</button>
            <span className="dial-subval">{dialH * 100}</span>
          </div>

          <span className="dial-plus">+</span>

          {/* Tens Dial */}
          <div className="dial-column col-t-zone">
            <span className="dial-label">Tens (T)</span>
            <button className="dial-step-btn" onClick={() => adjustDial('t', 1)} disabled={unlocked}>▲</button>
            <div className="dial-window digit-t">{dialT}</div>
            <button className="dial-step-btn" onClick={() => adjustDial('t', -1)} disabled={unlocked}>▼</button>
            <span className="dial-subval">{dialT * 10}</span>
          </div>

          <span className="dial-plus">+</span>

          {/* Ones Dial */}
          <div className="dial-column col-o-zone">
            <span className="dial-label">Ones (O)</span>
            <button className="dial-step-btn" onClick={() => adjustDial('o', 1)} disabled={unlocked}>▲</button>
            <div className="dial-window digit-o">{dialO}</div>
            <button className="dial-step-btn" onClick={() => adjustDial('o', -1)} disabled={unlocked}>▼</button>
            <span className="dial-subval">{dialO}</span>
          </div>
        </div>

        {/* Treasure Reveal */}
        {unlocked && (
          <div className="treasure-reveal anim-bounce-in">
            <span className="treasure-icon">✨ 🎁 ✨</span>
            <span className="treasure-title">Found: {challenge.treasure}!</span>
          </div>
        )}
      </div>

      {/* Footer controls */}
      <div className="station-bottom-bar">
        <div className="live-total-pill">
          <span>Dialed Code:</span>
          <strong className="total-num">{dialedNumber}</strong>
        </div>

        <div className="station-actions">
          {!unlocked ? (
            <button className="btn btn-primary" onClick={handleUnlock}>
              Unlock Vault 🗝️
            </button>
          ) : (
            <button className="btn btn-green anim-celebrate" onClick={nextVault}>
              {challIdx + 1 < VAULT_CHALLENGES.length ? 'Next Mystery Vault →' : 'Complete Station B! ✨'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
