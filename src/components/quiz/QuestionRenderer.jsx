// src/components/quiz/QuestionRenderer.jsx
import React, { useMemo } from 'react';
import './QuestionRenderer.css';
import PlaceValueVisual from '../shared/PlaceValueVisual.jsx';
import { shuffleArray } from '../../utils/shuffle.js';

export default function QuestionRenderer({
  question,
  onAnswer,
  hintsShown,
  showHint,
  onHint,
  isLocked,
  onPrev,
  onNext,
  canPrev,
}) {
  const { category, questionText, options, visual, visualData, hint1, hint2 } = question || {};
  const categoryTag = category || 'PLACE VALUE';

  const shuffledOptions = useMemo(() => {
    if (!Array.isArray(options)) return [];
    return shuffleArray(options);
  }, [question?.id, questionText, options]);

  if (!question) return null;

  return (
    <div className="qr-wrap glass-card anim-slide-up">
      {/* Category badge */}
      <div className="qr-category-badge">
        <span className="cat-icon">🔢</span> {categoryTag}
      </div>

      {/* Question text */}
      <p className="qr-question">{questionText}</p>

      {/* Visual aid */}
      {visual && visualData && (
        <div className="qr-visual">
          <PlaceValueVisual type={visual} data={visualData} compact={true} />
        </div>
      )}

      {/* Options grid */}
      <div className="options-grid">
        {shuffledOptions.map((opt, i) => (
          <button
            key={`${question.id ?? questionText}-${opt}-${i}`}
            className="option-btn"
            onClick={() => !isLocked && onAnswer(opt)}
            disabled={isLocked}
            aria-label={`Option: ${opt}`}
          >
            <span>{opt}</span>
          </button>
        ))}
      </div>

      {/* Hint display */}
      {showHint === 1 && hint1 && (
        <div className="qr-hint anim-slide-up">
          <span className="hint-icon">💡</span>
          <span>{hint1}</span>
        </div>
      )}
      {showHint === 2 && hint2 && (
        <div className="qr-hint anim-slide-up">
          <span className="hint-icon">🔑</span>
          <span>{hint2}</span>
        </div>
      )}

      {/* Bottom action row: Hint button + Prev / Next */}
      <div className="qr-actions-row">
        {hintsShown < 2 && onHint ? (
          <button className="btn btn-outline btn-sm hint-btn" onClick={onHint} aria-label="Show hint">
            💡 Hint {hintsShown + 1}
          </button>
        ) : <div />}

        <div className="qr-nav-btns">
          {onPrev && (
            <button
              className="btn btn-outline btn-sm qr-nav-btn"
              onClick={onPrev}
              disabled={!canPrev}
              aria-label="Previous question"
            >
              ← Prev
            </button>
          )}
          {onNext && (
            <button
              className="btn btn-primary btn-sm qr-nav-btn"
              onClick={onNext}
              aria-label="Next question"
            >
              Skip / Next →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
