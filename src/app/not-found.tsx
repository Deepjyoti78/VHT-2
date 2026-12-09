import Link from 'next/link';
import { ArchitecturalGridRails, LotusEngraving } from '@/components/motifs';

export default function NotFound() {
  return (
    <section
      className="internal-opening surface-canvas"
      style={{ minHeight: '78svh', display: 'flex', alignItems: 'center' }}
    >
      <ArchitecturalGridRails tone="light" />
      <div
        className="arch-container"
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: '720px',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
        }}
      >
        <span className="mono-label text-gerua">ARCHIVE 404 · ROUTE NOT FOUND</span>
        <h1 className="internal-opening-title">
          Chapter Not Found
          <br />
          in This Exhibition.
        </h1>
        <p className="internal-opening-lead">
          The requested page could not be located. Return to the main architectural monument overview or open the exhibition index.
        </p>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', marginTop: '0.75rem' }}>
          <Link href="/" className="arch-text-cta">
            <span>RETURN TO HOMEPAGE</span>
            <span aria-hidden="true">↗</span>
          </Link>
          <div style={{ width: '64px', color: 'var(--gerua)', opacity: 0.75 }} aria-hidden="true">
            <LotusEngraving />
          </div>
        </div>
      </div>
    </section>
  );
}
