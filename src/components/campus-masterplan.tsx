'use client';

import Image from 'next/image';
import { useState } from 'react';
import { campusProgrammes, campusViews } from '@/content/project';

// Light-first order: Daylight Masterplan, Plaza Approach, Night Illumination
const orderedViews = [campusViews[1], campusViews[2], campusViews[0]];

export function CampusMasterplan({ compact = false }: { compact?: boolean }) {
  const [activeViewId, setActiveViewId] = useState(orderedViews[0].id);
  const [activeProgrammeIdx, setActiveProgrammeIdx] = useState(0);

  const activeView = orderedViews.find((v) => v.id === activeViewId) ?? orderedViews[0];
  const activeProgramme = campusProgrammes[activeProgrammeIdx] ?? campusProgrammes[0];

  return (
    <div className={`masterplan-shell ${compact ? 'is-compact' : ''}`}>
      <div className="masterplan-toolbar" role="tablist" aria-label="Campus visualisation perspectives">
        {orderedViews.map((view) => {
          const selected = view.id === activeView.id;
          return (
            <button
              key={view.id}
              type="button"
              role="tab"
              aria-selected={selected}
              className={`masterplan-tab ${selected ? 'is-selected' : ''}`}
              onClick={() => setActiveViewId(view.id)}
            >
              <span className="mono-label">{view.code}</span>
              <span className="masterplan-tab-title">{view.label}</span>
            </button>
          );
        })}
      </div>

      <div className="masterplan-stage">
        <div className="masterplan-plinth-frame">
          <div className="masterplan-frame">
            <Image
              key={activeView.image}
              src={`/images/${activeView.image}.webp`}
              alt={activeView.alt}
              fill
              sizes="(max-width: 900px) 100vw, 85vw"
              className="object-cover masterplan-image"
            />
            <div className="masterplan-badge mono-label">{activeView.status}</div>
          </div>
        </div>
        <div className="masterplan-caption-bar">
          <span className="mono-label text-gerua">{activeView.code}</span>
          <p>{activeView.caption}</p>
        </div>
      </div>

      <div className="masterplan-programmes">
        <div className="masterplan-programme-list" role="tablist" aria-label="Campus architectural zones">
          {campusProgrammes.map((item, idx) => {
            const selected = idx === activeProgrammeIdx;
            return (
              <button
                key={item.index}
                type="button"
                role="tab"
                aria-selected={selected}
                className={`programme-row ${selected ? 'is-selected' : ''}`}
                onClick={() => setActiveProgrammeIdx(idx)}
              >
                <span className="mono-label programme-index">{item.index}</span>
                <span className="programme-title-group">
                  <span className="programme-title">{item.title}</span>
                  <span className="devanagari-inline" lang="hi">{item.devanagari}</span>
                </span>
                <span className="mono-label programme-status">{item.status}</span>
              </button>
            );
          })}
        </div>

        <div className="masterplan-programme-detail" role="tabpanel">
          <div className="programme-detail-head">
            <span className="mono-label text-gerua">
              PRECINCT {activeProgramme.index} · {activeProgramme.status}
            </span>
            <span className="devanagari-tag" lang="hi">{activeProgramme.devanagari}</span>
          </div>
          <h3>{activeProgramme.title}</h3>
          <p>{activeProgramme.summary}</p>
          <div className="programme-plan-inset">
            <Image
              src="/images/drawings/study-a111.webp"
              alt="Radial precinct sketch study from the official architectural collection"
              width={220}
              height={160}
              className="programme-plan-img"
            />
            <p className="programme-disclaimer mono-label">
              SPATIAL LAYOUT SUBJECT TO PHASED DEVELOPMENT · RADIAL SKETCH STUDY SHOWN FOR ILLUSTRATION ONLY.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
