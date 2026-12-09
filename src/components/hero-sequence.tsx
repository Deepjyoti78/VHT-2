'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { project } from '@/content/project';

gsap.registerPlugin(ScrollTrigger);

export function HeroSequence() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const heroOpeningRef = useRef<HTMLDivElement>(null);
  const twilightLayerRef = useRef<HTMLDivElement>(null);
  const edgeScrimRef = useRef<HTMLDivElement>(null);

  const stage1LeftRef = useRef<HTMLDivElement>(null);
  const stage1RightRef = useRef<HTMLDivElement>(null);
  const stage2LeftRef = useRef<HTMLDivElement>(null);
  const stage2RightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const runway = runwayRef.current;
    if (!runway) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: runway,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.45,
        },
      });

      // Stage 1 (0 -> 0.24): Hero zooms out & fades; Pure Twilight Tower zooms deep in
      tl.fromTo(
        heroOpeningRef.current,
        { scale: 1, opacity: 1 },
        { scale: 0.78, opacity: 0, ease: 'power2.inOut', duration: 0.24 },
        0
      );

      tl.fromTo(
        twilightLayerRef.current,
        { opacity: 0, scale: 1.05, yPercent: 0 },
        { opacity: 1, scale: 1.72, yPercent: 6, ease: 'power2.out', duration: 0.26 },
        0.02
      );

      // Stage 2 (0.28 -> 0.62): Zoom closer onto MIDDLE / UPPER SHIKHARA + Reveal Left/Right Info Set 1
      tl.to(
        twilightLayerRef.current,
        { scale: 2.02, yPercent: 18, ease: 'power1.inOut', duration: 0.22 },
        0.28
      );

      tl.fromTo(
        edgeScrimRef.current,
        { opacity: 0 },
        { opacity: 1, ease: 'power2.out', duration: 0.16 },
        0.30
      );

      tl.fromTo(
        stage1LeftRef.current,
        { opacity: 0, x: -32 },
        { opacity: 1, x: 0, ease: 'power2.out', duration: 0.14 },
        0.34
      );
      tl.fromTo(
        stage1RightRef.current,
        { opacity: 0, x: 32 },
        { opacity: 1, x: 0, ease: 'power2.out', duration: 0.14 },
        0.34
      );

      // Fade out Info Set 1 cleanly before panning to bottom section
      tl.to(
        [stage1LeftRef.current, stage1RightRef.current],
        { opacity: 0, y: -16, ease: 'power2.in', duration: 0.08 },
        0.58
      );

      // Stage 3 (0.62 -> 0.92): Pan smoothly down to BOTTOM SECTION (Podium, Chhatris, Steps & Water) + Info Set 2
      tl.to(
        twilightLayerRef.current,
        { scale: 1.78, yPercent: -24, ease: 'power2.inOut', duration: 0.22 },
        0.60
      );

      tl.fromTo(
        stage2LeftRef.current,
        { opacity: 0, x: -32 },
        { opacity: 1, x: 0, ease: 'power2.out', duration: 0.14 },
        0.74
      );
      tl.fromTo(
        stage2RightRef.current,
        { opacity: 0, x: 32 },
        { opacity: 1, x: 0, ease: 'power2.out', duration: 0.14 },
        0.74
      );

      // Hold final Bottom Section + Info Set 2 cleanly until runway exit
      tl.to({}, { duration: 0.12 });
    }, runwayRef);

    return () => mm.revert();
  }, []);

  const scrollToTowerReveal = (e: React.MouseEvent) => {
    e.preventDefault();
    const runway = runwayRef.current;
    if (!runway) return;
    const scrollable = runway.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: runway.offsetTop + scrollable * 0.27,
      behavior: 'smooth',
    });
  };

  return (
    <div id="hero-sequence" ref={runwayRef} className="hero-scroll-runway">
      <div className="hero-sticky-stage">
        {/* =================================================================
            STAGE B/C/D: PURE TOWER AT TWILIGHT (NO TEXT / NO PAVILION BEHIND)
            ================================================================= */}
        <div ref={twilightLayerRef} className="twilight-reveal-layer">
          <Image
            src="/images/vrindavan-twilight-wide.webp"
            alt="Vrindavan Heritage Tower illuminated at twilight above reflective water"
            fill
            loading="eager"
            quality={92}
            sizes="100vw"
            className="twilight-reveal-img twilight-reveal-img--wide"
          />
          <Image
            src="/images/vrindavan-twilight-portrait.webp"
            alt="Vrindavan Heritage Tower illuminated at twilight above reflective water"
            fill
            loading="eager"
            quality={92}
            sizes="100vw"
            className="twilight-reveal-img twilight-reveal-img--portrait"
          />
          <div ref={edgeScrimRef} className="twilight-edge-scrim" aria-hidden="true" />
        </div>

        {/* =================================================================
            STAGE A: OPENING 3-LAYER HERO (ZOOMS OUT ON SCROLL)
            ================================================================= */}
        <section
          ref={heroOpeningRef}
          className="hero-opening-layer"
          aria-labelledby="hero-monument-title"
        >
          <div className="c2-hero-canvas">
            <Image
              src="/images/hero-pavilion-backdrop.webp"
              alt=""
              fill
              priority
              quality={92}
              sizes="100vw"
              className="c2-hero-layer c2-hero-layer--bg"
              aria-hidden="true"
            />

            <div className="c2-hero-title-layer">
              <h1 id="hero-monument-title" className="c2-hero-stacked-title">
                <span className="c2-hero-line-top">VRINDAVAN</span>
                <span className="c2-hero-line-bottom">
                  <span>HERITAGE</span>
                  <span className="c2-hero-word-gap" aria-hidden="true"> </span>
                  <span>TOWER</span>
                </span>
              </h1>
            </div>

            <Image
              src="/images/hero-tower-overlay.webp"
              alt="Illuminated Vrindavan Heritage Tower rising in front of carved sandstone temple pavilions at twilight"
              fill
              priority
              quality={92}
              sizes="100vw"
              className="c2-hero-layer c2-hero-layer--fg"
            />
          </div>

          <div className="c2-hero-ui-layer">
            <button
              type="button"
              onClick={scrollToTowerReveal}
              className="c2-hero-scroll-circle"
              aria-label="Zoom into the tower at twilight"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 4V20M12 20L6 14M12 20L18 14"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <p className="c2-hero-corner-tagline">
              <span>A MONUMENT</span>
              <span>OF LIVING</span>
              <span>HERITAGE</span>
            </p>
          </div>
        </section>

        {/* =================================================================
            STAGE C: MIDDLE SHIKHARA ZOOM — LEFT & RIGHT INFO SET 1
            ================================================================= */}
        <div className="twilight-info-layer twilight-info-layer--middle" aria-label="Tower elevation details">
          <div className="twilight-info-grid">
            <aside ref={stage1LeftRef} className="twilight-info-panel twilight-info-panel--left">
              <div className="twilight-info-kicker-row">
                <span className="mono-label twilight-kicker">01 · ARCHITECTURAL MONUMENT</span>
                <span className="devanagari-accent twilight-devanagari" lang="hi">
                  श्री वृन्दावन
                </span>
              </div>
              <h2>
                A Sacred Landmark
                <br />
                Rooted in Braj
              </h2>
              <p>
                Conceived by {project.institution}, the proposed monument unites contemporary vertical engineering with the carved sandstone grammar of Sri Madan Mohan Ji Temple and Sri Govind Ji Temple in Vrindavan.
              </p>
              <div className="twilight-metric-block">
                <span className="twilight-metric-value">700</span>
                <span className="mono-label twilight-metric-unit">FT · APPROX. PROPOSED HEIGHT</span>
              </div>
            </aside>

            <aside ref={stage1RightRef} className="twilight-info-panel twilight-info-panel--right">
              <span className="mono-label twilight-kicker">02 · VERTICAL ELEVATION</span>
              <h2>
                70 Storeys of
                <br />
                Classical Proportion
              </h2>
              <p>
                The stepped shikhara silhouette translates ancient Indian temple proportions into a landmark vertical structure dedicated to spiritual contemplation and cultural continuity.
              </p>
              <div className="twilight-metric-block">
                <span className="twilight-metric-value">70</span>
                <span className="mono-label twilight-metric-unit">PUBLISHED PROPOSED FLOORS</span>
              </div>
            </aside>
          </div>
        </div>

        {/* =================================================================
            STAGE D: BOTTOM PODIUM & WATER PAN — LEFT & RIGHT INFO SET 2
            ================================================================= */}
        <div className="twilight-info-layer twilight-info-layer--bottom" aria-label="Campus and cultural precinct details">
          <div className="twilight-info-grid">
            <aside ref={stage2LeftRef} className="twilight-info-panel twilight-info-panel--left">
              <div className="twilight-info-kicker-row">
                <span className="mono-label twilight-kicker">03 · CULTURAL &amp; MUSEUM PRECINCT</span>
                <span className="devanagari-accent twilight-devanagari" lang="hi">
                  श्रीमद्भगवद्गीता
                </span>
              </div>
              <h2>
                Museums, Arts &amp;
                <br />
                Living Worship
              </h2>
              <p>
                Planned home for the Bhagavad-gita Museum, Performing Arts Auditorium, and Institute for Values &amp; Ethics, complementing daily darshan and festivals at Vrindavan Chandrodaya Mandir.
              </p>
              <div className="twilight-info-actions">
                <Link href="/exhibitions" className="arch-text-cta is-inverse">
                  <span>EXHIBITIONS &amp; EDUCATION</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </aside>

            <aside ref={stage2RightRef} className="twilight-info-panel twilight-info-panel--right">
              <span className="mono-label twilight-kicker">04 · CAMPUS &amp; ATITHI GRIHA</span>
              <h2>
                Sacred Landscape &amp;
                <br />
                Pilgrim Sanctuary
              </h2>
              <p>
                Anchored within a proposed Biodiversity Park conserving native Braj flora, alongside phased guest accommodation including the inaugurated second phase of Braj Nidhi Guest House.
              </p>
              <div className="twilight-info-actions">
                <Link href="/architecture" className="arch-text-cta is-inverse">
                  <span>EXPLORE ARCHITECTURE</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* Mobile vertical presentation (<768px) */}
      <div className="twilight-mobile-info">
        <div className="twilight-mobile-cards">
          <div className="twilight-info-panel">
            <span className="mono-label twilight-kicker">01 · ARCHITECTURAL MONUMENT</span>
            <h2>A Sacred Landmark Rooted in Braj</h2>
            <p>
              Conceived by {project.institution}, uniting vertical engineering with the sandstone temple language of Sri Madan Mohan Ji and Sri Govind Ji temples.
            </p>
            <div className="twilight-metric-block">
              <span className="twilight-metric-value">700</span>
              <span className="mono-label twilight-metric-unit">FT · PROPOSED HEIGHT</span>
            </div>
          </div>

          <div className="twilight-info-panel">
            <span className="mono-label twilight-kicker">02 · VERTICAL ELEVATION</span>
            <h2>70 Storeys of Classical Proportion</h2>
            <p>
              The stepped shikhara silhouette translates ancient Indian temple proportions into a landmark vertical structure dedicated to spiritual contemplation and cultural continuity.
            </p>
            <div className="twilight-metric-block">
              <span className="twilight-metric-value">70</span>
              <span className="mono-label twilight-metric-unit">PUBLISHED PROPOSED FLOORS</span>
            </div>
          </div>

          <div className="twilight-info-panel">
            <span className="mono-label twilight-kicker">03 · CULTURAL &amp; MUSEUM PRECINCT</span>
            <h2>Museums, Arts &amp; Living Worship</h2>
            <p>
              Planned home for the Bhagavad-gita Museum, Performing Arts Auditorium, and Institute for Values &amp; Ethics, complementing daily darshan and festivals at Vrindavan Chandrodaya Mandir.
            </p>
            <Link href="/exhibitions" className="arch-text-cta is-inverse">
              <span>EXHIBITIONS &amp; EDUCATION</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className="twilight-info-panel">
            <span className="mono-label twilight-kicker">04 · CAMPUS &amp; ATITHI GRIHA</span>
            <h2>Sacred Landscape &amp; Pilgrim Sanctuary</h2>
            <p>
              Anchored within a proposed Biodiversity Park conserving native Braj flora, alongside phased guest accommodation including the inaugurated second phase of Braj Nidhi Guest House.
            </p>
            <Link href="/architecture" className="arch-text-cta is-inverse">
              <span>EXPLORE ARCHITECTURE</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
