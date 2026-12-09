import Image from 'next/image';
import Link from 'next/link';
import { exhibitionIndex, project } from '@/content/project';
import { ArchFriezeBoundary, BrajRiverPanorama, LotusEngraving } from './motifs';

export function ClosingMonumentStatement() {
  return (
    <section className="closing-statement" aria-labelledby="closing-monument-title">
      <ArchFriezeBoundary label="EPILOGUE · VRINDAVAN" tone="terracotta" />
      <div className="closing-statement-inner">
        <div className="closing-head" data-reveal>
          <span className="mono-label text-gerua">EXHIBITION EPILOGUE · BRAJ</span>
          <h2 id="closing-monument-title" className="closing-display">
            ROOTED IN BRAJ.
            <br />
            BUILT FOR
            <br />
            GENERATIONS.
          </h2>
          <div className="closing-actions">
            <Link href="/contact" className="arch-text-cta">
              <span>PLAN A VISIT OR ENQUIRE</span>
              <span aria-hidden="true">↗</span>
            </Link>
            <Link href="/architecture" className="arch-text-cta is-secondary">
              <span>ARCHITECTURAL DRAWINGS &amp; SPECS</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        <div className="closing-skyline" aria-hidden="true">
          <BrajRiverPanorama variant="sandstone" className="closing-skyline-img" />
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  const firstCol = exhibitionIndex.slice(0, 6);
  const secondCol = exhibitionIndex.slice(6);

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-top-grid">
          <div className="footer-identity">
            <div className="footer-logo-row">
              <Image
                src="/images/vht-logo-light.png"
                alt="Vrindavan Heritage Tower emblem"
                width={42}
                height={48}
                className="footer-emblem"
              />
              <div>
                <p className="footer-wordmark">VRINDAVAN HERITAGE TOWER</p>
                <p className="mono-label text-gerua">MONUMENT OF LIVING HERITAGE</p>
              </div>
            </div>
            <p className="footer-institution">
              An architectural and cultural initiative of {project.institution}, situated in {project.location}.
            </p>
            <div className="footer-lotus" aria-hidden="true">
              <LotusEngraving />
            </div>
          </div>

          <nav className="footer-nav-col" aria-label="Exhibition chapters 1 to 6">
            <span className="mono-label footer-col-label">INDEX 01–06</span>
            <ul>
              {firstCol.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>
                    <span className="mono-label">{item.chapter}</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-nav-col" aria-label="Exhibition chapters 7 to 12">
            <span className="mono-label footer-col-label">INDEX 07–12</span>
            <ul>
              {secondCol.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>
                    <span className="mono-label">{item.chapter}</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-contact-col">
            <span className="mono-label footer-col-label">INSTITUTIONAL CONTACT</span>
            <div className="footer-contact-links">
              <a href={`mailto:${project.email}`}>{project.email}</a>
              <a href={`tel:${project.telephoneHref}`}>{project.telephone}</a>
              <p>{project.location}</p>
            </div>

            <span className="mono-label footer-col-label footer-ext-label">OFFICIAL CHANNELS</span>
            <div className="footer-external-links">
              <a href={project.officialWebsite} target="_blank" rel="noopener noreferrer">
                Official VHT Website ↗
              </a>
              <a href={project.mandirWebsite} target="_blank" rel="noopener noreferrer">
                Vrindavan Chandrodaya Mandir ↗
              </a>
              <a href={project.mapsQueryUrl} target="_blank" rel="noopener noreferrer">
                Locate Mandir on Maps ↗
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <p className="mono-label">
            VRINDAVAN HERITAGE TOWER · INDIAN ARCHITECTURAL EDITION
          </p>
          <div className="footer-legal-links">
            <Link href="/site-information" className="mono-label">
              DISCLOSURES &amp; ATTRIBUTION
            </Link>
          </div>
        </div>

        <p className="footer-disclosure">{project.disclosure}</p>
      </div>
    </footer>
  );
}
