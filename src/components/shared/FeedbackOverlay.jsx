// src/components/shared/FeedbackOverlay.jsx
import React from 'react';
import './FeedbackOverlay.css';

export default function FeedbackOverlay({ isCorrect, explanation, onContinue }) {
  return (
    <div
      className="feedback-overlay"
      role="dialog"
      aria-label={isCorrect ? 'Correct answer' : 'Incorrect answer'}
      onClick={onContinue}
    >
      <div
        className={`feedback-card ${isCorrect ? 'fb-correct' : 'fb-incorrect'} anim-bounce-in`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="fb-icon">{isCorrect ? '🎉' : '💡'}</div>
        <h2 className="fb-title">
          {isCorrect ? 'Awesome! Correct!' : 'Let\'s Learn Together!'}
        </h2>
        {explanation && <p className="fb-explanation">{explanation}</p>}
        <button
          className={isCorrect ? 'btn btn-green fb-btn' : 'btn btn-primary fb-btn'}
          onClick={onContinue}
        >
          {isCorrect ? 'Next Question →' : 'Got it! Continue →'}
        </button>
      </div>
    </div>
  );
}
