import Image from 'next/image';
import Link from 'next/link';
import { project, verifiedMilestones } from '@/content/project';
import { ArchiveGallery } from './archive-gallery';
import { CampusMasterplan } from './campus-masterplan';
import { DrawingFolio } from './drawing-folio';
import { HeroSequence } from './hero-sequence';
import {
  ArchFriezeBoundary,
  ArchitecturalGridRails,
  BrajRiverPanorama,
  LotusEngraving,
} from './motifs';
import { ClosingMonumentStatement } from './site-footer';

export function Homepage() {
  return (
    <>
      <HeroSequence />

      <ArchFriezeBoundary label="02 · ARCHITECTURAL DRAFTING FOLIO" tone="sandstone" />

      {/* =====================================================================
          02 / THE DRAFTING FOLIO — ARCHITECTURAL DRAWINGS & SCALE
          ===================================================================== */}
      <section
        id="drafting-folio"
        className="arch-section surface-sandstone"
        aria-labelledby="chapter-02-title"
      >
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container">
          <header className="chapter-header" data-reveal>
            <div className="chapter-meta-col">
              <span className="mono-label text-gerua">02 / ARCHITECTURAL FOLIO</span>
              <span className="mono-label text-muted">17+ UPLOADED DESIGN STUDIES</span>
            </div>
            <div className="chapter-title-col">
              <h2 id="chapter-02-title" className="chapter-heading">
                FROM LINE STUDY TO
                <br />
                MONUMENTAL SILHOUETTE.
              </h2>
              <p className="chapter-lead">
                Explore the evolving architectural drawings and elevation studies from the official design collection alongside the published proposed height and floor specifications.
              </p>
            </div>
          </header>

          <DrawingFolio />
        </div>
      </section>

      {/* =====================================================================
          03 / SACRED LINEAGE & MONUMENTAL FORM — CUSPED ARCH COLLAGE
          ===================================================================== */}
      <section className="arch-section surface-canvas" aria-labelledby="chapter-03-title">
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container">
          <div className="lineage-collage-grid">
            {/* Left: Tall Cusped Mehrab Arch Frame */}
            <div className="lineage-arch-col" data-reveal>
              <div className="arch-frame arch-frame--mehrab">
                <Image
                  src="/images/tower-day.webp"
                  alt="Daytime architectural visualisation of the proposed Vrindavan Heritage Tower framed inside a cusped arch"
                  fill
                  sizes="(max-width: 960px) 100vw, 44vw"
                  className="object-cover"
                />
              </div>
              <div className="plate-caption-strip">
                <span className="mono-label text-gerua">PLATE 03A · DAYLIGHT RENDER</span>
                <span className="text-muted">Proposed shikhara &amp; water court</span>
              </div>
            </div>

            {/* Right: Institutional Copy + Overlapping Temple Engravings */}
            <div className="lineage-copy-col" data-reveal>
              <span className="mono-label text-gerua">03 / SACRED LINEAGE &amp; FORM</span>
              <h2 id="chapter-03-title" className="chapter-heading">
                ROOTED IN VRINDAVAN’S
                <br />
                SANDSTONE TEMPLES.
              </h2>
              <p className="lineage-lead">
                An initiative of {project.institution}, the proposed tower translates the carved sandstone articulation of Sri Madan Mohan Ji Temple and Sri Govind Ji Temple into a contemporary landmark.
              </p>
              <p className="text-muted">
                Daily worship and festivals continue at Vrindavan Chandrodaya Mandir while the monumental tower complex advances in phases.
              </p>

              <div className="lineage-engraving-pair">
                <div className="lineage-engraving-card">
                  <Image
                    src="/images/illustrations/govindji-sandstone.webp"
                    alt="Line study of Sri Govind Ji Temple facade"
                    width={240}
                    height={310}
                    className="lineage-engraving-img"
                  />
                  <span className="mono-label text-kumkum">SRI GOVIND JI PRECEDENT</span>
                </div>
                <div className="lineage-engraving-card">
                  <Image
                    src="/images/illustrations/madanmohan-sandstone.webp"
                    alt="Line study of Sri Madan Mohan Ji Temple shikhara"
                    width={240}
                    height={340}
                    className="lineage-engraving-img"
                  />
                  <span className="mono-label text-kumkum">SRI MADAN MOHAN JI PRECEDENT</span>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.75rem', marginTop: '0.5rem' }}>
                <Link href="/architecture" className="arch-text-cta">
                  <span>ARCHITECTURE DOSSIER</span>
                  <span aria-hidden="true">↗</span>
                </Link>
                <Link href="/about" className="arch-text-cta is-secondary">
                  <span>INSTITUTIONAL STORY</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          04 / LIVING HERITAGE EXHIBITION — GERUA TERRACOTTA BAND
          ===================================================================== */}
      <section
        className="arch-section surface-gerua living-heritage-band"
        aria-labelledby="chapter-04-title"
      >
        <ArchitecturalGridRails tone="terracotta" />
        <div className="arch-container">
          <div className="heritage-exhibition-header" data-reveal>
            <div className="heritage-title-block">
              <span className="mono-label heritage-kicker">04 / LIVING HERITAGE</span>
              <p className="heritage-devanagari-banner" lang="hi">
                ब्रज की जीवंत परंपरा · यमुना और वन
              </p>
              <h2 id="chapter-04-title" className="heritage-display-title">
                HERITAGE IS NOT THE PAST.
                <br />
                IT IS A LIVING TRADITION.
              </h2>
            </div>

            <div className="heritage-intro-block">
              <p>
                Across centuries, Braj has endured in riverfront ghats, kadamba groves, devotional poetry, classical music, and living pilgrimage—never as a static relic.
              </p>
              <div>
                <Link href="/heritage" className="arch-text-cta is-inverse">
                  <span>ENCOUNTER BRAJ LIVING HERITAGE</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </div>

          <figure className="heritage-panorama-plate" data-reveal>
            <BrajRiverPanorama variant="alabaster" />
            <figcaption className="heritage-panorama-caption">
              <span className="mono-label">EXHIBITION PLATE · BRAJ RIVERFRONT PANORAMA</span>
              <span>Kadamba canopy, river ghats, chhatri pavilions, lotus blossoms, and peacock motif</span>
            </figcaption>
          </figure>

          <div className="heritage-jharokha-grid">
            <figure className="jharokha-card" data-reveal>
              <div className="arch-frame arch-frame--jharokha">
                <Image
                  src="/images/braj-water.webp"
                  alt="Temple architecture illuminated along still water at dusk"
                  fill
                  sizes="(max-width: 900px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="jharokha-caption">
                <span className="mono-label">FIG. 04A · YAMUNA &amp; GHATS</span>
                <span>Official cultural collection photograph</span>
              </figcaption>
            </figure>

            <figure className="jharokha-card" data-reveal>
              <div className="arch-frame arch-frame--stepped">
                <Image
                  src="/images/grove.webp"
                  alt="Sacred grove trees with woven weaver-bird nests"
                  fill
                  sizes="(max-width: 900px) 100vw, 35vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="jharokha-caption">
                <span className="mono-label">FIG. 04B · SACRED GROVES</span>
                <span>Natural habitat · Braj ecology</span>
              </figcaption>
            </figure>

            <figure className="jharokha-card" data-reveal>
              <div className="arch-frame arch-frame--pointed">
                <Image
                  src="/images/gita-books.webp"
                  alt="Published volumes of Bhagavad-gita and Srimad Bhagavatam"
                  fill
                  sizes="(max-width: 900px) 100vw, 30vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="jharokha-caption">
                <span className="mono-label">FIG. 04C · SCRIPTURAL LEGACY</span>
                <span>Published literature of Braj</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <ArchFriezeBoundary label="05 · CAMPUS MASTERPLAN & ECOLOGY" tone="peacock" />

      {/* =====================================================================
          05 / CAMPUS MASTERPLAN & BIODIVERSITY — SANDSTONE OCHRE
          ===================================================================== */}
      <section className="arch-section surface-ochre" aria-labelledby="chapter-05-title">
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container">
          <header className="chapter-header" data-reveal>
            <div className="chapter-meta-col">
              <span className="mono-label text-gerua">05 / CAMPUS &amp; MASTERPLAN</span>
              <span className="mono-label text-peacock">PRECINCT PROGRAMME</span>
            </div>
            <div className="chapter-title-col">
              <h2 id="chapter-05-title" className="chapter-heading">
                THE TOWER WITHIN ITS
                <br />
                SACRED LANDSCAPE.
              </h2>
              <p className="chapter-lead">
                Toggle between daylight and nocturnal campus visualisations and inspect the proposed cultural, hospitality, and biodiversity zones.
              </p>
            </div>
          </header>

          <CampusMasterplan compact />

          <div style={{ marginTop: '2.5rem', position: 'relative', zIndex: 2 }}>
            <Link href="/campus" className="arch-text-cta">
              <span>EXPLORE CAMPUS &amp; BIODIVERSITY PARK</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          06 / EXPERIENCES & EXHIBITIONS — BROADSHEET 3-TRACK GRID
          ===================================================================== */}
      <section className="arch-section surface-canvas" aria-labelledby="chapter-06-title">
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container">
          <header className="chapter-header" data-reveal>
            <div className="chapter-meta-col">
              <span className="mono-label text-gerua">06 / EXPERIENCES &amp; MUSEUMS</span>
              <span className="devanagari-accent text-kumkum" lang="hi">
                श्रीमद्भगवद्गीता एवं कला
              </span>
            </div>
            <div className="chapter-title-col">
              <h2 id="chapter-06-title" className="chapter-heading">
                DEVOTION, PERFORMANCE,
                <br />
                AND CONTEMPORARY DIALOGUE.
              </h2>
            </div>
          </header>

          <div className="broadsheet-grid">
            <article className="broadsheet-col broadsheet-col--tall" data-reveal>
              <div className="arch-frame arch-frame--pointed broadsheet-tall-media">
                <Image
                  src="/images/culture-dance.webp"
                  alt="Classical dancers performing on stage in traditional Braj attire"
                  fill
                  sizes="(max-width: 960px) 100vw, 35vw"
                  className="object-cover"
                />
              </div>
              <span className="mono-label text-gerua">06.1 / PERFORMING ARTS</span>
              <h3>Music, Dance &amp; Sacred Festivals</h3>
              <p className="text-muted">
                Active devotional festivals at Vrindavan Chandrodaya Mandir alongside proposed auditorium spaces for classical arts.
              </p>
              <Link href="/experiences" className="arch-text-cta">
                <span>EXPERIENCES</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </article>

            <article className="broadsheet-col broadsheet-col--center" data-reveal>
              <div className="broadsheet-wide-media">
                <Image
                  src="/images/gita-museum-concept.webp"
                  alt="Architectural concept visualisation for the proposed Bhagavad-gita Museum"
                  fill
                  sizes="(max-width: 960px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <span className="mono-label text-gerua">06.2 / PROPOSED MUSEUM</span>
              <h3>Bhagavad-gita Museum &amp; Exhibitions</h3>
              <p className="text-muted">
                Proposed interactive galleries and the Institute for Values and Ethics designed for cross-generational dialogue.
              </p>
              <Link href="/exhibitions" className="arch-text-cta">
                <span>EXHIBITIONS &amp; EDUCATION</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </article>

            <article className="broadsheet-col broadsheet-col--aside" data-reveal>
              <div className="broadsheet-study-box">
                <span className="mono-label text-peacock">ARCHITECTURAL STUDY · A131</span>
                <Image
                  src="/images/drawings/study-a131.webp"
                  alt="Isometric temple complex architectural drawing"
                  width={360}
                  height={280}
                  className="broadsheet-drawing-img"
                />
              </div>
              <div className="broadsheet-aside-photo">
                <Image
                  src="/images/culture-learning.webp"
                  alt="Children engaged in cultural learning activities"
                  fill
                  sizes="(max-width: 960px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>
              <span className="mono-label text-gerua">06.3 / COMMUNITY LEARNING</span>
              <p className="text-muted">
                Youth cultural education and scriptural study operating in Braj today.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* =====================================================================
          07 / ATITHI GRIHA HOSPITALITY — SUNLIT COURTYARD BAND
          ===================================================================== */}
      <section className="arch-section surface-sandstone" aria-labelledby="chapter-07-title">
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container">
          <div className="courtyard-grid">
            <div className="courtyard-copy" data-reveal>
              <span className="mono-label text-gerua">07 / ATITHI GRIHA HOSPITALITY</span>
              <p className="devanagari-accent text-kumkum" style={{ fontSize: '1.35rem' }} lang="hi">
                अतिथि गृह · ब्रज निधि
              </p>
              <h2 id="chapter-07-title" className="chapter-heading">
                SPACE TO PAUSE.
                <br />
                TIME TO REFLECT.
              </h2>
              <p className="text-muted">
                The Atithi Griha accommodation vision is planned in phases to host pilgrims and cultural visitors. Official project updates confirm the inauguration of the second phase of Braj Nidhi Guest House.
              </p>
              <p className="text-muted">
                Visiting access and stay arrangements are confirmed directly with the institutional desk; no booking engine or commercial rates appear on this site.
              </p>
              <div className="courtyard-inset-pair">
                <div className="courtyard-room-thumb">
                  <Image
                    src="/images/guest-room.webp"
                    alt="Guest room interior from the official accommodation archive"
                    fill
                    sizes="180px"
                    className="object-cover"
                  />
                </div>
                <div className="courtyard-lotus-box">
                  <div style={{ width: '58px', color: 'var(--gerua)' }} aria-hidden="true">
                    <LotusEngraving />
                  </div>
                  <Link href="/hospitality" className="arch-text-cta">
                    <span>HOSPITALITY OVERVIEW</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </div>
            </div>

            <div className="courtyard-media-stack" data-reveal>
              <figure className="courtyard-arch-photo">
                <div className="arch-frame arch-frame--pointed">
                  <Image
                    src="/images/guest-exterior.webp"
                    alt="Exterior photograph of guest-accommodation buildings"
                    fill
                    sizes="(max-width: 960px) 100vw, 45vw"
                    className="object-cover"
                  />
                </div>
              </figure>
              <figure className="courtyard-garden-photo">
                <div className="arch-frame arch-frame--stepped">
                  <Image
                    src="/images/guest-garden.webp"
                    alt="Guest pavilions and garden walkway"
                    fill
                    sizes="(max-width: 960px) 100vw, 35vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="plate-caption-strip">
                  <span className="mono-label text-gerua">FIG. 07 · GUEST COLLECTION</span>
                  <span className="text-muted">Confirm current access with team</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <ArchFriezeBoundary label="08 · DRAWINGS & PHOTOGRAPHIC ARCHIVE" tone="sandstone" />

      {/* =====================================================================
          08 / THE ARCHIVE — DRAWINGS & PHOTOGRAPHS WITH LIGHTBOX
          ===================================================================== */}
      <section className="arch-section surface-canvas" aria-labelledby="chapter-08-title">
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container">
          <header className="chapter-header" data-reveal>
            <div className="chapter-meta-col">
              <span className="mono-label text-gerua">08 / CURATED ARCHIVE</span>
              <span className="mono-label text-muted">DRAWINGS · RENDERS · PHOTOS</span>
            </div>
            <div className="chapter-title-col">
              <h2 id="chapter-08-title" className="chapter-heading">
                PLATES FROM THE
                <br />
                DESIGN &amp; HERITAGE ARCHIVE.
              </h2>
            </div>
          </header>

          <ArchiveGallery preview />

          <div style={{ marginTop: '3rem', position: 'relative', zIndex: 2 }}>
            <Link href="/gallery" className="arch-text-cta">
              <span>OPEN COMPLETE ARCHIVE (18 PLATES)</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          09 / DEVELOPMENT CHRONOLOGY — SANDSTONE OCHRE REVISION LEDGER
          ===================================================================== */}
      <section className="arch-section surface-ochre" aria-labelledby="chapter-09-title">
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container">
          <header className="chapter-header" data-reveal>
            <div className="chapter-meta-col">
              <span className="mono-label text-gerua">09 / VERIFIED CHRONOLOGY</span>
              <span className="mono-label text-muted">2006 — PRESENT</span>
            </div>
            <div className="chapter-title-col">
              <h2 id="chapter-09-title" className="chapter-heading">
                MILESTONES RECORDED
                <br />
                IN TIME.
              </h2>
            </div>
          </header>

          <ol className="timeline-list">
            {verifiedMilestones.map((ms) => (
              <li key={ms.code} className="timeline-row" data-reveal>
                <div className="timeline-date-col">
                  <span className="mono-label text-gerua">{ms.code} · {ms.date}</span>
                  <span className="timeline-year">{ms.year}</span>
                </div>
                <div className="timeline-copy-col">
                  <h3>{ms.title}</h3>
                  <p>{ms.text}</p>
                </div>
                <div className="timeline-media-col">
                  <div className="timeline-thumb">
                    <Image
                      src={`/images/${ms.image}.webp`}
                      alt={ms.imageAlt}
                      fill
                      sizes="(max-width: 900px) 100vw, 28vw"
                      className="object-cover"
                    />
                  </div>
                  <p className="timeline-caption mono-label">{ms.imageNote}</p>
                </div>
              </li>
            ))}
          </ol>

          <div style={{ marginTop: '2.5rem', position: 'relative', zIndex: 2 }}>
            <Link href="/development" className="arch-text-cta">
              <span>FOLLOW COMPLETE DEVELOPMENT JOURNEY</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <ClosingMonumentStatement />
    </>
  );
}
