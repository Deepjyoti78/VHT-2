'use client';

import Image from 'next/image';
import { useState } from 'react';
import { architecturalDrawings } from '@/content/archive';
import { scaleSpecifications } from '@/content/project';
import { CornerMandapaOrnament } from './motifs';

export function DrawingFolio() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = architecturalDrawings[activeIdx] ?? architecturalDrawings[0];

  return (
    <div className="folio-wrapper">
      <div className="folio-stage-grid">
        {/* Left: Active Drafting Plate */}
        <div className="folio-plate-panel">
          <CornerMandapaOrnament className="folio-corner folio-corner--tl" />
          <CornerMandapaOrnament className="folio-corner folio-corner--br" />

          <div className="folio-plate-header">
            <span className="mono-label text-gerua">{active.code} · DESIGN EVOLUTION FOLIO</span>
            <span className="mono-label text-muted">ILLUSTRATIVE STUDY · NOT AN AS-BUILT PLAN</span>
          </div>

          <div className="folio-plate-canvas">
            <Image
              key={active.id}
              src={active.file}
              alt={`${active.title} — ${active.note}`}
              width={900}
              height={760}
              className="folio-active-drawing"
            />
          </div>

          <div className="folio-plate-footer">
            <div>
              <span className="mono-label text-gerua">{active.subtitle}</span>
              <h3 className="folio-plate-title">{active.title}</h3>
            </div>
            <p className="folio-plate-note">{active.note}</p>
          </div>
        </div>

        {/* Right: Scale Specifications + 8-Study Selector Strip */}
        <div className="folio-side-panel">
          <div className="folio-scale-box">
            <div className="folio-scale-head">
              <span className="mono-label text-gerua">PUBLISHED ARCHITECTURAL PROPORTIONS</span>
              <span className="devanagari-accent text-kumkum" lang="hi">
                शिखर एवं प्रमाण
              </span>
            </div>

            <div className="folio-scale-rows">
              {scaleSpecifications.map((spec) => (
                <div key={spec.code} className="folio-scale-row">
                  <div className="folio-scale-num">
                    <span>{spec.value}</span>
                    <span className="mono-label text-gerua">{spec.unit}</span>
                  </div>
                  <div>
                    <p className="folio-scale-label">{spec.label}</p>
                    <p className="folio-scale-note">{spec.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="folio-selector-block">
            <span className="mono-label text-muted" style={{ display: 'block', marginBottom: '0.85rem' }}>
              SELECT ARCHITECTURAL DRAWING ({architecturalDrawings.length} STUDIES)
            </span>
            <div className="folio-thumb-grid" role="tablist" aria-label="Architectural concept drawings">
              {architecturalDrawings.map((item, idx) => {
                const selected = idx === activeIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={`folio-thumb-btn ${selected ? 'is-selected' : ''}`}
                    onClick={() => setActiveIdx(idx)}
                  >
                    <div className="folio-thumb-img-wrap">
                      <Image
                        src={item.file}
                        alt={item.title}
                        width={160}
                        height={130}
                        className="folio-thumb-img"
                      />
                    </div>
                    <span className="mono-label">{item.code}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
