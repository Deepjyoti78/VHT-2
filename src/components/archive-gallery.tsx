'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { archivePlates } from '@/content/archive';
import { Dialog } from './dialog';

const categories = [
  'All',
  'Architectural Drawings',
  'Tower Renders',
  'Heritage & Culture',
  'Campus & Stay',
] as const;

export function ArchiveGallery({ preview = false }: { preview?: boolean }) {
  const [filter, setFilter] = useState<(typeof categories)[number]>('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const plates = preview
    ? [
        archivePlates[0], // Line Elevation Drawing
        archivePlates[1], // Daylight Render
        archivePlates[2], // Nagara Sketch
        archivePlates[4], // Govind Ji Engraving
        archivePlates[9], // Braj Water
        archivePlates[10], // Culture Dance
      ]
    : archivePlates.filter((p) => filter === 'All' || p.category === filter);

  const current = plates[activeIndex] ?? plates[0];

  function step(delta: number) {
    setActiveIndex((prev) => (prev + delta + plates.length) % plates.length);
  }

  return (
    <div className={`archive-gallery ${preview ? 'is-preview' : 'is-full'}`}>
      {!preview && (
        <div className="archive-filters" role="group" aria-label="Filter archive by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`archive-filter-btn ${filter === cat ? 'is-active' : ''}`}
              aria-pressed={filter === cat}
              onClick={() => {
                setFilter(cat);
                setActiveIndex(0);
              }}
            >
              <span className="mono-label">{cat.toUpperCase()}</span>
            </button>
          ))}
        </div>
      )}

      <p className="sr-only" aria-live="polite">
        {plates.length} archive plates shown
      </p>

      <div className="archive-grid">
        {plates.map((plate, idx) => (
          <figure
            key={plate.id}
            className={`archive-plate archive-plate--${plate.aspect} ${plate.isDrawing ? 'is-drawing-plate' : ''} plate-slot-${(idx % 6) + 1}`}
          >
            <button
              type="button"
              className="archive-plate-trigger"
              onClick={() => {
                setActiveIndex(idx);
                dialogRef.current?.showModal();
              }}
              aria-label={`Inspect ${plate.plate}: ${plate.title} fullscreen`}
            >
              <div className="archive-plate-media">
                <Image
                  src={plate.src}
                  alt={`${plate.title} — ${plate.note}`}
                  fill
                  sizes="(max-width: 768px) 95vw, (max-width: 1200px) 50vw, 42vw"
                  className={`${plate.isDrawing ? 'object-contain p-5' : 'object-cover'} archive-plate-img`}
                />
                <span className="archive-inspect-tag mono-label">
                  INSPECT PLATE <span aria-hidden="true">↗</span>
                </span>
              </div>
            </button>

            <figcaption className="archive-plate-meta">
              <div className="archive-plate-top">
                <span className="mono-label text-gerua">{plate.plate}</span>
                <span className="mono-label archive-medium">{plate.medium}</span>
              </div>
              <h3 className="archive-plate-title">{plate.title}</h3>
              <p className="archive-plate-note">{plate.note}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      <Dialog
        id={preview ? 'home-archive-lightbox' : 'archive-lightbox'}
        title="Archive Plate Inspector"
        dialogRef={dialogRef}
        className="archive-lightbox-dialog"
        onArrow={step}
      >
        <div className="lightbox-shell">
          <div className="lightbox-stage">
            <Image
              src={current.src}
              alt={current.title}
              fill
              sizes="92vw"
              className="object-contain p-4"
            />
          </div>

          <div className="lightbox-footer">
            <div className="lightbox-info" aria-live="polite">
              <div className="lightbox-meta-row">
                <span className="mono-label text-gerua">{current.plate}</span>
                <span className="mono-label">{current.medium}</span>
                <span className="mono-label">{activeIndex + 1} / {plates.length}</span>
              </div>
              <h2>{current.title}</h2>
              <p>{current.note}</p>
            </div>

            <div className="lightbox-controls">
              <button type="button" onClick={() => step(-1)} aria-label="Previous archive plate">
                <span className="mono-label">← PREV</span>
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next archive plate">
                <span className="mono-label">NEXT →</span>
              </button>
            </div>
          </div>
        </div>
      </Dialog>
    </div>
  );
}
