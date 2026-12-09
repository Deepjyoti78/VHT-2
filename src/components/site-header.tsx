'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { exhibitionIndex, primaryNavLinks, project } from '@/content/project';
import { Dialog } from './dialog';
import { LotusEngraving, TowerElevationPlate } from './motifs';

function TempleArchMark() {
  return (
    <svg
      width="32"
      height="36"
      viewBox="0 0 36 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="brand-arch-svg"
    >
      <path d="M18 3V7" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M18 7C14 11 11 17 11 26V37H25V26C25 17 22 11 18 7Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M11 20C7 22 5 26 5 31V37H11"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M25 20C29 22 31 26 31 31V37H25"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M15 37V29C15 26.5 16.5 25 18 23.5C19.5 25 21 26.5 21 29V37"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path d="M2 37H34" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const menuDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (!isHome) {
        setScrolledPastHero(window.scrollY > 24);
        return;
      }
      const runway = document.getElementById('hero-sequence');
      if (runway) {
        const rect = runway.getBoundingClientRect();
        setScrolledPastHero(rect.bottom <= 72);
      } else {
        setScrolledPastHero(window.scrollY > window.innerHeight * 0.78);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome, pathname]);

  useEffect(() => {
    if (menuDialogRef.current?.open) {
      menuDialogRef.current.close();
    }
  }, [pathname]);

  const headerMode = isHome && !scrolledPastHero ? 'is-hero' : 'is-solid';

  return (
    <>
      <header className={`site-header ${headerMode}`}>
        <div className="site-header-inner">
          <Link href="/" className="brand-lockup" aria-label="Vrindavan Heritage Tower — Home">
            <span className="brand-emblem" aria-hidden="true">
              <TempleArchMark />
            </span>
            <span className="brand-text">
              <span className="brand-title">VRINDAVAN</span>
              <span className="brand-title">HERITAGE TOWER</span>
            </span>
          </Link>

          <nav className="primary-nav" aria-label="Primary navigation">
            <ul className="primary-nav-list">
              {primaryNavLinks.map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`primary-nav-link mono-label ${active ? 'is-active' : ''}`}
                      aria-current={active ? 'page' : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <button
              type="button"
              className="menu-trigger"
              onClick={() => menuDialogRef.current?.showModal()}
              aria-haspopup="dialog"
              aria-controls="exhibition-index-menu"
              aria-label="Open full exhibition index menu"
            >
              <span className="mono-label menu-trigger-text">MENU</span>
              <span className="menu-trigger-lines" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </nav>
        </div>
        <div className="site-header-rule" aria-hidden="true" />
      </header>

      <Dialog
        id="exhibition-index-menu"
        title="Architectural Exhibition Index"
        dialogRef={menuDialogRef}
        className="exhibition-menu-dialog"
      >
        <div className="exhibition-menu-shell">
          <div className="exhibition-menu-rails" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>

          <div className="exhibition-menu-top">
            <div className="exhibition-menu-id">
              <span className="mono-label text-gerua">EXHIBITION INDEX · CONCEPT 02</span>
              <p className="menu-concept-name">MONUMENT OF LIVING HERITAGE</p>
            </div>
          </div>

          <div className="exhibition-menu-grid">
            <nav className="exhibition-menu-nav" aria-label="Complete exhibition index">
              <ol className="exhibition-chapter-list">
                {exhibitionIndex.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <li key={item.href} className="exhibition-chapter-item">
                      <Link
                        href={item.href}
                        onClick={() => menuDialogRef.current?.close()}
                        className={`exhibition-chapter-link ${active ? 'is-active' : ''}`}
                        aria-current={active ? 'page' : undefined}
                      >
                        <span className="chapter-num mono-label">{item.chapter}</span>
                        <span className="chapter-main">
                          <span className="chapter-title">{item.label}</span>
                          <span className="chapter-sub">{item.subtitle}</span>
                        </span>
                        <span className="chapter-arrow" aria-hidden="true">↗</span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </nav>

            <aside className="exhibition-menu-aside">
              <div className="menu-elevation-frame">
                <span className="mono-label menu-plate-tag text-gerua">FIG. 01 · ELEVATION STUDY</span>
                <TowerElevationPlate
                  variant="terracotta"
                  className="menu-elevation-img"
                  alt="Architectural elevation study of Vrindavan Heritage Tower"
                />
                <span className="menu-elevation-caption mono-label">
                  ILLUSTRATIVE STUDY · PROPOSED 700 FT MONUMENT
                </span>
              </div>

              <div className="menu-aside-footer">
                <div className="menu-lotus-accent" aria-hidden="true">
                  <LotusEngraving />
                </div>
                <div className="menu-contact-block">
                  <span className="mono-label text-gerua">INSTITUTIONAL DESK</span>
                  <p>{project.institution}</p>
                  <p>{project.location}</p>
                  <a href={`mailto:${project.email}`}>{project.email}</a>
                  <a href={`tel:${project.telephoneHref}`}>{project.telephone}</a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </Dialog>
    </>
  );
}
