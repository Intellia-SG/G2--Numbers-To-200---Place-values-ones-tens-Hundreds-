// src/components/phases/WonderPhase.jsx
import React, { useEffect } from 'react';
import './WonderPhase.css';
import Mascot from '../shared/Mascot.jsx';
import { useAudio } from '../../hooks/useAudio.js';
import { wonderNarration } from '../../utils/narration.js';

const PARTICLES = ['100', '10', '1', '🟨', '🟪', '🟦', '⭐', '🏆', '🎯', '✨'];

export default function WonderPhase({ state, dispatch }) {
  const { narrate, stopAll } = useAudio(state?.audioEnabled ?? true);

  useEffect(() => {
    const segs = wonderNarration();
    narrate(segs);
    return () => stopAll();
  }, [narrate, stopAll]);

  function handleInvestigate() {
    stopAll();
    dispatch({ type: 'COMPLETE_PHASE', payload: 'wonder' });
    dispatch({ type: 'SET_PHASE', payload: 'story' });
  }

  return (
    <div className="wonder-wrap">
      {/* Floating particles */}
      <div className="wonder-particles" aria-hidden="true">
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="wonder-particle"
            style={{
              left: `${5 + (i * 9.5) % 90}%`,
              top: `${5 + (i * 7.5) % 80}%`,
              animationDelay: `${i * 0.6}s`,
              fontSize: `${1.1 + (i % 3) * 0.4}rem`,
            }}
          >
            {p}
          </span>
        ))}
      </div>

      <div className="wonder-content anim-slide-up">
        {/* Main hook card */}
        <div className="wonder-card glass-card">
          <div className="wonder-stadium-icon" aria-hidden="true">❓</div>
          <h1 className="wonder-title headline">The Big Place Value Mystery!</h1>

          <div className="wonder-number-display">
            <span className="number-display wonder-num">100 + 30 + 5 ➔ ???</span>
          </div>

          <div className="wonder-question-card">
            <p className="body-text wonder-q" style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--gold)' }}>
              I have 1 hundred, 3 tens and 5 ones. What number am I?
            </p>
            <p className="body-text wonder-q" style={{ marginTop: '8px' }}>
              When we count past ninety-nine, we reach one hundred. <span className="wonder-highlight">One hundred is a very special number. It is made of 10 tens!</span>
            </p>
          </div>

          {/* Block preview teaser */}
          <div className="wonder-blocks-teaser">
            <div className="teaser-item">
              <span className="teaser-block hundred-teaser">100</span>
              <span className="teaser-lbl">1 Hundred</span>
            </div>
            <span className="teaser-plus">+</span>
            <div className="teaser-item">
              <div className="teaser-rods">
                <span className="ten-teaser">10</span>
                <span className="ten-teaser">10</span>
                <span className="ten-teaser">10</span>
              </div>
              <span className="teaser-lbl">3 Tens</span>
            </div>
            <span className="teaser-plus">+</span>
            <div className="teaser-item">
              <div className="teaser-cubes">
                <span className="cube-teaser">1</span>
                <span className="cube-teaser">1</span>
                <span className="cube-teaser">1</span>
                <span className="cube-teaser">1</span>
                <span className="cube-teaser">1</span>
              </div>
              <span className="teaser-lbl">5 Ones</span>
            </div>
          </div>

          {/* Mascot */}
          <div className="wonder-mascot-row">
            <Mascot mood="curious" message="Let's think about this together." size="sm" />
          </div>

          <button className="btn btn-primary btn-lg wonder-cta" onClick={handleInvestigate}>
            Start Investigation 🔍
          </button>
        </div>
      </div>
    </div>
  );
}
