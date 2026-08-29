// src/components/shared/Mascot.jsx
import React from 'react';
import './Mascot.css';

const MOOD_EMOJIS = {
  happy:      '🦁',
  curious:    '🦁',
  thinking:   '🦁',
  celebrate:  '🦁',
  encouraging:'🦁',
};

export default function Mascot({ mood = 'happy', message, size = 'md' }) {
  const emoji = MOOD_EMOJIS[mood] || '🦁';

  return (
    <div className={`mascot-wrap mascot-${size}`}>
      <div className={`mascot-avatar anim-${mood === 'celebrate' ? 'celebrate' : 'bounce-in'}`}>
        <span className="mascot-emoji" role="img" aria-label={`Mascot (${mood})`}>
          {emoji}
        </span>
      </div>
      {message && (
        <div className="mascot-bubble">
          <p className="mascot-text">{message}</p>
        </div>
      )}
    </div>
  );
}
