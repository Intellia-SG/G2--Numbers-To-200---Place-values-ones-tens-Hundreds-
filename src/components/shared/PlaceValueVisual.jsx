// src/components/shared/PlaceValueVisual.jsx
import React from 'react';
import './PlaceValueVisual.css';

export default function PlaceValueVisual({ type = 'blocks', data = {}, compact = false }) {
  const hundreds = Number(data.hundreds) || 0;
  const tens     = Number(data.tens) || 0;
  const ones     = Number(data.ones) || 0;
  const total    = data.total ?? (hundreds * 100 + tens * 10 + ones);

  if (type === 'chart') {
    return (
      <div className={`pv-chart-card ${compact ? 'compact' : ''}`}>
        <div className="pv-chart-header">
          <div className="pv-col-head col-h">Hundreds (H)</div>
          <div className="pv-col-head col-t">Tens (T)</div>
          <div className="pv-col-head col-o">Ones (O)</div>
        </div>
        <div className="pv-chart-body">
          <div className="pv-digit digit-h">{hundreds}</div>
          <div className="pv-digit digit-t">{tens}</div>
          <div className="pv-digit digit-o">{ones}</div>
        </div>
        <div className="pv-chart-footer">
          <span>Value = {total}</span>
        </div>
      </div>
    );
  }

  // Default: 'blocks' manipulative visual
  return (
    <div className={`pv-blocks-card ${compact ? 'compact' : ''}`}>
      <div className="pv-blocks-columns">
        {/* Hundreds column */}
        <div className="pv-block-col">
          <div className="pv-block-label col-h">
            {hundreds} Hundred{hundreds !== 1 ? 's' : ''} ({hundreds * 100})
          </div>
          <div className="pv-block-items">
            {hundreds > 0 ? (
              Array.from({ length: hundreds }).map((_, i) => (
                <div key={i} className="hundred-flat" title="100 Flat">
                  <div className="flat-grid">
                    <span>100</span>
                  </div>
                </div>
              ))
            ) : (
              <span className="empty-hint">—</span>
            )}
          </div>
        </div>

        {/* Tens column */}
        <div className="pv-block-col">
          <div className="pv-block-label col-t">
            {tens} Ten{tens !== 1 ? 's' : ''} ({tens * 10})
          </div>
          <div className="pv-block-items rods-wrap">
            {tens > 0 ? (
              Array.from({ length: Math.min(tens, 12) }).map((_, i) => (
                <div key={i} className="ten-rod" title="10 Rod">
                  <span>10</span>
                </div>
              ))
            ) : (
              <span className="empty-hint">—</span>
            )}
          </div>
        </div>

        {/* Ones column */}
        <div className="pv-block-col">
          <div className="pv-block-label col-o">
            {ones} One{ones !== 1 ? 's' : ''} ({ones})
          </div>
          <div className="pv-block-items ones-wrap">
            {ones > 0 ? (
              Array.from({ length: Math.min(ones, 15) }).map((_, i) => (
                <div key={i} className="one-cube" title="1 Unit">
                  <span>1</span>
                </div>
              ))
            ) : (
              <span className="empty-hint">—</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
