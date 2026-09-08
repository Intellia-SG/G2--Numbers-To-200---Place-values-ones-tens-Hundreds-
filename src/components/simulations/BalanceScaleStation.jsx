// src/components/simulations/BalanceScaleStation.jsx
import React, { useState } from 'react';
import './Stations.css';
import { useAudio } from '../../hooks/useAudio.js';

const SCALE_CHALLENGES = [
  {
    leftVal: 145,
    leftLabel: "145 (1H 4T 5O)",
    rightVal: 138,
    rightLabel: "138 (1H 3T 8O)",
    correctSymbol: ">",
    explanation: "Both numbers have 1 hundred. Comparing tens: 4 tens > 3 tens, so 145 > 138.",
  },
  {
    leftVal: 120,
    leftLabel: "120 (1 Hundred 2 Tens)",
    rightVal: 98,
    rightLabel: "98 (0 Hundreds 9 Tens 8 Ones)",
    correctSymbol: ">",
    explanation: "120 has 1 hundred, while 98 has 0 hundreds. 120 > 98.",
  },
  {
    leftVal: 154,
    leftLabel: "100 + 50 + 4",
    rightVal: 154,
    rightLabel: "154",
    correctSymbol: "=",
    explanation: "100 + 50 + 4 = 154. Both sides are equal!",
  },
  {
    leftVal: 182,
    leftLabel: "182 (1H 8T 2O)",
    rightVal: 189,
    rightLabel: "189 (1H 8T 9O)",
    correctSymbol: "<",
    explanation: "Hundreds and tens are the same. In ones: 2 ones < 9 ones, so 182 < 189.",
  },
];

export default function BalanceScaleStation({ onComplete, audioEnabled }) {
  const { narrate, sounds } = useAudio(audioEnabled);
  const [challIdx, setChallIdx] = useState(0);
  const [selectedSymbol, setSelectedSymbol] = useState(null);
  const [success, setSuccess] = useState(false);
  const [shake, setShake] = useState(false);

  const challenge = SCALE_CHALLENGES[challIdx];

  // Rotation for physical scale tilt based on comparison
  let beamRotation = 0;
  if (selectedSymbol === '>') beamRotation = -12;
  else if (selectedSymbol === '<') beamRotation = 12;
  else if (selectedSymbol === '=') beamRotation = 0;

  function chooseSymbol(sym) {
    if (success) return;
    sounds.click();
    setSelectedSymbol(sym);

    if (sym === challenge.correctSymbol) {
      setSuccess(true);
      sounds.correct();
      narrate([{ text: `Correct! ${challenge.explanation}`, style: 'celebration' }]);
    } else {
      setShake(true);
      sounds.wrong();
      narrate([{ text: "Not quite balanced! Look at the hundreds first, then tens, then ones.", style: 'encouragement' }]);
      setTimeout(() => setShake(false), 600);
    }
  }

  function nextChallenge() {
    if (challIdx + 1 < SCALE_CHALLENGES.length) {
      setChallIdx(idx => idx + 1);
      setSelectedSymbol(null);
      setSuccess(false);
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
          <span className="target-badge">⚖️ Comparison Question {challIdx + 1} of {SCALE_CHALLENGES.length}</span>
        </div>
        <h3 className="target-heading">
          Which symbol is correct: <span className="target-num-highlight">{challenge.leftVal}</span> <span style={{ color: '#fde047', margin: '0 4px' }}>?</span> <span className="target-num-highlight">{challenge.rightVal}</span>
        </h3>
        <p className="target-desc">👉 Choose &lt; (less than), = (equal to), or &gt; (greater than)!</p>
      </div>

      {/* Physics / Visual Balance Scale */}
      <div className="scale-stage glass-card">
        {/* Fulcrum and Beam */}
        <div className="scale-fulcrum-pivot">
          <div className="scale-beam" style={{ transform: `rotate(${beamRotation}deg)` }}>
            {/* Left Pan */}
            <div className="scale-pan pan-left">
              <div className="pan-suspension" />
              <div className="pan-plate">
                <div className="pan-value-badge digit-h">{challenge.leftVal}</div>
                <div className="pan-label">{challenge.leftLabel}</div>
              </div>
            </div>

            {/* Center Pivot Indicator */}
            <div className="pivot-center-gem">⚖️</div>

            {/* Right Pan */}
            <div className="scale-pan pan-right">
              <div className="pan-suspension" />
              <div className="pan-plate">
                <div className="pan-value-badge digit-t">{challenge.rightVal}</div>
                <div className="pan-label">{challenge.rightLabel}</div>
              </div>
            </div>
          </div>
          {/* Base Stand */}
          <div className="scale-stand-triangle" />
        </div>

        {/* Selected Relation Pill */}
        <div className="comparison-equation-display">
          <span className="eqn-side">{challenge.leftVal}</span>
          <span className={`eqn-symbol ${success ? 'symbol-correct' : selectedSymbol ? 'symbol-wrong' : ''}`}>
            {selectedSymbol || '?'}
          </span>
          <span className="eqn-side">{challenge.rightVal}</span>
        </div>
      </div>

      {/* Symbol Choice Buttons */}
      <div className="scale-symbol-controls">
        {['<', '=', '>'].map((sym) => (
          <button
            key={sym}
            className={`symbol-btn ${selectedSymbol === sym ? (success ? 'btn-correct' : 'btn-wrong') : ''}`}
            onClick={() => chooseSymbol(sym)}
            disabled={success}
            aria-label={`Choose ${sym === '<' ? 'less than' : sym === '>' ? 'greater than' : 'equal to'}`}
          >
            {sym}
          </button>
        ))}
      </div>

      {/* Success Banner & Next */}
      {success && (
        <div className="scale-explanation-banner anim-slide-up">
          <span className="exp-icon">✅</span>
          <span className="exp-text">{challenge.explanation}</span>
        </div>
      )}

      {/* Footer controls */}
      <div className="station-bottom-bar">
        <div className="live-total-pill">
          <span>Comparing:</span>
          <strong className="total-num">{challenge.leftVal} vs {challenge.rightVal}</strong>
          <span className="target-compare">
            {success ? '✅ Correct!' : 'Pick < , = , or >'}
          </span>
        </div>
        <div className="station-actions">
          {success && (
            <button className="btn btn-green anim-celebrate" onClick={nextChallenge}>
              {challIdx + 1 < SCALE_CHALLENGES.length ? 'Next Comparison →' : 'Complete Station C! ✨'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
