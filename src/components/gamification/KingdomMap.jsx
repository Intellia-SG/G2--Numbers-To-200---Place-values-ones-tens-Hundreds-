// src/components/gamification/KingdomMap.jsx
import React from 'react';
import './KingdomMap.css';
import { DISTRICTS } from '../../data/questionBank.js';
import { calcStars } from '../../utils/scoring.js';

export default function KingdomMap({ districtScores, districtCorrect, currentDistrict, onSelectDistrict }) {
  return (
    <div className="kingdom-map-grid" role="region" aria-label="10 Place Value Worlds Map">
      {DISTRICTS.map((d, i) => {
        const score = districtScores?.[i];
        const correct = districtCorrect?.[i] || 0;
        const isUnlocked = i <= currentDistrict;
        const isCompleted = score !== null && score !== undefined;
        const stars = isCompleted ? calcStars(score) : 0;
        const isCurrent = i === currentDistrict && !isCompleted;

        return (
          <div
            key={d.id}
            className={`kingdom-node ${isUnlocked ? 'unlocked' : 'locked'} ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current-pulse' : ''}`}
            onClick={() => isUnlocked && onSelectDistrict(i)}
            role="button"
            tabIndex={isUnlocked ? 0 : -1}
            aria-label={`World ${i + 1}: ${d.name}`}
          >
            <div className="node-badge-top">W{i + 1}</div>
            <div className="node-icon">{isCompleted ? '✅' : d.icon}</div>
            <div className="node-name">{d.name}</div>
            <div className="node-boss-tag">
              <span>{d.boss.emoji}</span> <span>{d.boss.name}</span>
            </div>
            {isCompleted ? (
              <div className="node-stars">
                {'⭐'.repeat(Math.max(stars, 1))}
                <span className="node-score-sub">{correct}/10</span>
              </div>
            ) : isUnlocked ? (
              <div className="node-ready-tag">Ready! 🚀</div>
            ) : (
              <div className="node-locked-tag">🔒 Locked</div>
            )}
          </div>
        );
      })}
    </div>
  );
}
