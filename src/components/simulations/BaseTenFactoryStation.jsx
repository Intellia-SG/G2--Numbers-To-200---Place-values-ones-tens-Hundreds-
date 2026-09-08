// src/components/simulations/BaseTenFactoryStation.jsx
import React, { useState } from 'react';
import './Stations.css';
import { useAudio } from '../../hooks/useAudio.js';

const CHALLENGES = [
  { target: 147, label: '147', desc: 'Build 147 using Hundreds flats, Tens rods, and Ones cubes!' },
  { target: 105, label: '105', desc: 'Build 105! Remember: 0 in the tens place.' },
  { target: 162, label: '162', desc: 'Build 162 with 1 hundred, 6 tens, and 2 ones.' },
  { target: 190, label: '190', desc: 'Build 190 with 1 hundred and 9 tens.' },
];

export default function BaseTenFactoryStation({ onComplete, audioEnabled }) {
  const { narrate, sounds } = useAudio(audioEnabled);
  const [challIdx, setChallIdx] = useState(0);
  const [hundreds, setHundreds] = useState(0);
  const [tens, setTens]         = useState(0);
  const [ones, setOnes]         = useState(0);
  const [success, setSuccess]   = useState(false);
  const [shake, setShake]       = useState(false);
  const [regroupMsg, setRegroupMsg] = useState('');

  const challenge = CHALLENGES[challIdx];
  const currentTotal = hundreds * 100 + tens * 10 + ones;
  const isExact = currentTotal === challenge.target;
  const isOver = currentTotal > challenge.target;

  function addBlock(type) {
    if (success) return;
    sounds.click();
    if (type === 'h') setHundreds(h => Math.min(h + 1, 2));
    if (type === 't') setTens(t => Math.min(t + 1, 15));
    if (type === 'o') setOnes(o => Math.min(o + 1, 20));
  }

  function removeBlock(type) {
    if (success) return;
    sounds.click();
    if (type === 'h') setHundreds(h => Math.max(h - 1, 0));
    if (type === 't') setTens(t => Math.max(t - 1, 0));
    if (type === 'o') setOnes(o => Math.max(o - 1, 0));
  }

  function handleRegroupOnes() {
    if (ones >= 10) {
      sounds.levelUp();
      setOnes(o => o - 10);
      setTens(t => t + 1);
      setRegroupMsg('✨ Traded 10 Ones for 1 Ten!');
      setTimeout(() => setRegroupMsg(''), 2200);
    }
  }

  function handleRegroupTens() {
    if (tens >= 10) {
      sounds.levelUp();
      setTens(t => t - 10);
      setHundreds(h => h + 1);
      setRegroupMsg('✨ Traded 10 Tens for 1 Hundred!');
      setTimeout(() => setRegroupMsg(''), 2200);
    }
  }

  function handleReset() {
    sounds.click();
    setHundreds(0);
    setTens(0);
    setOnes(0);
    setSuccess(false);
    setRegroupMsg('');
  }

  function handleCheck() {
    if (isExact) {
      setSuccess(true);
      sounds.correct();
      narrate([{ text: `Fantastic! You built exact ${challenge.target} with base-ten blocks!`, style: 'celebration' }]);
    } else {
      setShake(true);
      sounds.wrong();
      narrate([{ text: isOver ? "You built more than the target! Remove some blocks." : "Not quite enough blocks! Add more to reach the target.", style: 'encouragement' }]);
      setTimeout(() => setShake(false), 600);
    }
  }

  function nextChallenge() {
    if (challIdx + 1 < CHALLENGES.length) {
      setChallIdx(idx => idx + 1);
      handleReset();
    } else {
      sounds.badge();
      onComplete();
    }
  }

  return (
    <div className={`station-wrap ${shake ? 'anim-shake' : ''}`}>
      {/* Target Goal Banner */}
      <div className="station-target-banner">
        <div className="target-badge-row">
          <span className="target-badge">🎯 Task {challIdx + 1} of {CHALLENGES.length}</span>
        </div>
        <h3 className="target-heading">
          Build Target Number: <strong className="target-num-highlight">{challenge.target}</strong>
        </h3>
        <p className="target-desc">👉 {challenge.desc}</p>
      </div>

      {/* Live Workspace Mat */}
      <div className="factory-mat glass-card">
        <div className="mat-column col-h-zone">
          <div className="mat-header">
            <span className="mat-title">Hundreds ({hundreds * 100})</span>
            <div className="mat-ctrls">
              <button className="ctrl-btn" onClick={() => removeBlock('h')} disabled={hundreds === 0}>−</button>
              <span className="mat-count">{hundreds}</span>
              <button className="ctrl-btn" onClick={() => addBlock('h')} disabled={hundreds >= 2}>+</button>
            </div>
          </div>
          <div className="mat-tray">
            {hundreds === 0 ? <span className="mat-empty">Click + to add 100-Flats</span> : (
              Array.from({ length: hundreds }).map((_, i) => (
                <div key={i} className="mat-hundred-flat anim-bounce-in">100</div>
              ))
            )}
          </div>
        </div>

        <div className="mat-column col-t-zone">
          <div className="mat-header">
            <span className="mat-title">Tens ({tens * 10})</span>
            <div className="mat-ctrls">
              <button className="ctrl-btn" onClick={() => removeBlock('t')} disabled={tens === 0}>−</button>
              <span className="mat-count">{tens}</span>
              <button className="ctrl-btn" onClick={() => addBlock('t')} disabled={tens >= 15}>+</button>
            </div>
          </div>
          <div className="mat-tray">
            {tens === 0 ? <span className="mat-empty">Click + to add 10-Rods</span> : (
              Array.from({ length: tens }).map((_, i) => (
                <div key={i} className="mat-ten-rod anim-bounce-in">10</div>
              ))
            )}
          </div>
          {tens >= 10 && (
            <button className="regroup-btn" onClick={handleRegroupTens}>
              🔄 Trade 10 Tens → 1 Hundred!
            </button>
          )}
        </div>

        <div className="mat-column col-o-zone">
          <div className="mat-header">
            <span className="mat-title">Ones ({ones})</span>
            <div className="mat-ctrls">
              <button className="ctrl-btn" onClick={() => removeBlock('o')} disabled={ones === 0}>−</button>
              <span className="mat-count">{ones}</span>
              <button className="ctrl-btn" onClick={() => addBlock('o')} disabled={ones >= 20}>+</button>
            </div>
          </div>
          <div className="mat-tray ones-grid">
            {ones === 0 ? <span className="mat-empty">Click + to add 1-Cubes</span> : (
              Array.from({ length: ones }).map((_, i) => (
                <div key={i} className="mat-one-cube anim-bounce-in">1</div>
              ))
            )}
          </div>
          {ones >= 10 && (
            <button className="regroup-btn" onClick={handleRegroupOnes}>
              🔄 Trade 10 Ones → 1 Ten!
            </button>
          )}
        </div>
      </div>

      {regroupMsg && <div className="regroup-alert anim-slide-up">{regroupMsg}</div>}

      {/* Live Total & Controls */}
      <div className="station-bottom-bar">
        <div className="live-total-pill">
          <span>Your Total:</span>
          <strong className={`total-num ${isExact ? 'total-match' : isOver ? 'total-over' : ''}`}>
            {currentTotal}
          </strong>
          <span className="target-compare">
            {isExact ? '✅ Matches Target!' : isOver ? `(Over by ${currentTotal - challenge.target})` : `(Need ${challenge.target - currentTotal} more)`}
          </span>
        </div>

        <div className="station-actions">
          <button className="btn btn-outline" onClick={handleReset} disabled={success}>
            Clear Mat
          </button>
          {!success ? (
            <button className="btn btn-primary" onClick={handleCheck}>
              Check My Blocks ✓
            </button>
          ) : (
            <button className="btn btn-green anim-celebrate" onClick={nextChallenge}>
              {challIdx + 1 < CHALLENGES.length ? 'Next Challenge →' : 'Complete Station A! ✨'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
