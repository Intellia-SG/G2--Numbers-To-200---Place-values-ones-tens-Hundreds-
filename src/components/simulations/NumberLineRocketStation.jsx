// src/components/simulations/NumberLineRocketStation.jsx
import React, { useState } from 'react';
import './Stations.css';
import { useAudio } from '../../hooks/useAudio.js';

const ROCKET_CHALLENGES = [
  {
    target: 164,
    min: 100, max: 200,
    prompt: "Slide the rocket to 164 on the Number Line!",
    hint: "164 is between 160 and 170 (closer to 160).",
  },
  {
    target: 110,
    min: 100, max: 200,
    prompt: "Slide the rocket to 110 (1 hundred and 1 ten)!",
    hint: "110 is exactly halfway between 100 and 120.",
  },
  {
    target: 145,
    min: 100, max: 200,
    prompt: "Slide the rocket to 145 (100 + 40 + 5)!",
    hint: "145 is the exact midpoint between 140 and 150.",
  },
  {
    target: 190,
    min: 100, max: 200,
    prompt: "Slide the rocket to 190 (19 tens)!",
    hint: "190 is 10 units before 200.",
  },
];

export default function NumberLineRocketStation({ onComplete, audioEnabled }) {
  const { narrate, sounds } = useAudio(audioEnabled);
  const [challIdx, setChallIdx] = useState(0);
  const [sliderVal, setSliderVal] = useState(100);
  const [launched, setLaunched] = useState(false);
  const [shake, setShake]       = useState(false);

  const challenge = ROCKET_CHALLENGES[challIdx];
  const isExact = sliderVal === challenge.target;
  const diff = Math.abs(sliderVal - challenge.target);

  // Position percentage along line (100 to 200)
  const posPercent = ((sliderVal - 100) / (200 - 100)) * 100;
  const targetPercent = ((challenge.target - 100) / (200 - 100)) * 100;

  function handleSliderChange(e) {
    if (launched) return;
    sounds.click();
    setSliderVal(Number(e.target.value));
  }

  function step(val) {
    if (launched) return;
    sounds.click();
    setSliderVal(s => Math.min(200, Math.max(100, s + val)));
  }

  function handleLaunch() {
    if (isExact) {
      setLaunched(true);
      sounds.levelUp();
      narrate([{ text: `3... 2... 1... Blast off! Rocket launched to ${challenge.target} with 100% precision!`, style: 'celebration' }]);
    } else {
      setShake(true);
      sounds.wrong();
      narrate([{ text: `Off target by ${diff}! Adjust the position closer to ${challenge.target}.`, style: 'encouragement' }]);
      setTimeout(() => setShake(false), 600);
    }
  }

  function nextLaunch() {
    if (challIdx + 1 < ROCKET_CHALLENGES.length) {
      setChallIdx(idx => idx + 1);
      setSliderVal(100);
      setLaunched(false);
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
          <span className="target-badge">🚀 Rocket Mission {challIdx + 1} of {ROCKET_CHALLENGES.length}</span>
        </div>
        <h3 className="target-heading">
          {challenge.prompt}
        </h3>
        <p className="target-desc">
          🎯 Target: <strong className="target-num-highlight">{challenge.target}</strong> &nbsp;·&nbsp; 💡 Hint: {challenge.hint}
        </p>
      </div>

      {/* Number Line Space Launchpad */}
      <div className="rocket-launchpad-card glass-card">
        {/* Sky / Space View */}
        <div className="cosmic-launch-sky">
          <div
            className={`rocket-vehicle ${launched ? 'rocket-blasting' : ''}`}
            style={{ left: `calc(${posPercent}% - 24px)` }}
          >
            <div className="rocket-readout">{sliderVal}</div>
            <div className="rocket-body-sprite">🚀</div>
            {launched && <div className="rocket-exhaust-flame">🔥💨</div>}
          </div>

          {/* Target Flag marker on the line */}
          <div className="target-flag-marker" style={{ left: `calc(${targetPercent}% - 14px)` }}>
            <span className="flag-icon">🏁</span>
            <span className="flag-label">{challenge.target}</span>
          </div>
        </div>

        {/* Number Line Track */}
        <div className="number-line-track-wrap">
          <div className="line-horizontal-bar" />
          <div className="line-major-ticks">
            {[100, 120, 140, 160, 180, 200].map((tick) => (
              <div key={tick} className="major-tick-item" style={{ left: `${((tick - 100) / 100) * 100}%` }}>
                <div className="tick-notch" />
                <span className="tick-number">{tick}</span>
              </div>
            ))}
          </div>

          {/* Interactive Range Slider */}
          <input
            type="range"
            className="rocket-range-input"
            min={100}
            max={200}
            step={1}
            value={sliderVal}
            onChange={handleSliderChange}
            disabled={launched}
            aria-label="Rocket number line slider"
          />
        </div>

        {/* Fine Nudge Controls */}
        <div className="slider-nudge-controls">
          <button className="nudge-btn" onClick={() => step(-10)} disabled={launched || sliderVal <= 100}>−10</button>
          <button className="nudge-btn" onClick={() => step(-1)} disabled={launched || sliderVal <= 100}>−1</button>
          <span className="current-pos-pill">Current Position: <strong>{sliderVal}</strong></span>
          <button className="nudge-btn" onClick={() => step(1)} disabled={launched || sliderVal >= 200}>+1</button>
          <button className="nudge-btn" onClick={() => step(10)} disabled={launched || sliderVal >= 200}>+10</button>
        </div>
      </div>

      {/* Footer controls */}
      <div className="station-bottom-bar">
        <div className="live-total-pill">
          <span>Alignment:</span>
          <strong className={`total-num ${isExact ? 'total-match' : ''}`}>
            {isExact ? 'Locked On Target (100%)' : `${diff} units away`}
          </strong>
        </div>

        <div className="station-actions">
          {!launched ? (
            <button className="btn btn-primary" onClick={handleLaunch}>
              🚀 Launch Rocket!
            </button>
          ) : (
            <button className="btn btn-green anim-celebrate" onClick={nextLaunch}>
              {challIdx + 1 < ROCKET_CHALLENGES.length ? 'Next Flight Mission →' : 'Complete Station D! ✨'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
