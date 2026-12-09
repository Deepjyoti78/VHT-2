import Image from 'next/image';
import Link from 'next/link';
import { architecturalDrawings } from '@/content/archive';
import { pages } from '@/content/pages';
import { project, scaleSpecifications, verifiedMilestones } from '@/content/project';
import { ArchiveGallery } from './archive-gallery';
import { CampusMasterplan } from './campus-masterplan';
import { DrawingFolio } from './drawing-folio';
import {
  ArchDivider,
  ArchFriezeBoundary,
  ArchitecturalGridRails,
  BrajRiverPanorama,
  LotusEngraving,
  TowerElevationPlate,
} from './motifs';
import { ClosingMonumentStatement } from './site-footer';

function OpeningMeta({ slug }: { slug: string }) {
  const p = pages[slug];
  return (
    <>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem' }}>
        <span className="mono-label text-gerua">{p.chapter}</span>
        {p.devanagari && (
          <span className="devanagari-accent text-kumkum" lang="hi">
            {p.devanagari}
          </span>
        )}
      </div>
      <h1 className="internal-opening-title">
        {p.title.split('\n').map((line, idx) => (
          <span key={idx} className="block">
            {line}
          </span>
        ))}
      </h1>
      <p className="internal-opening-lead">{p.description}</p>
    </>
  );
}

function OfficialSourceStrip({ slug }: { slug: string }) {
  const p = pages[slug];
  if (!p.source) return null;

  return (
    <div className="arch-container">
      <aside className="source-banner">
        <p className="text-muted">
          Verified against official VHT institutional publications. Architectural drawings and visualisations illustrate proposed development.
        </p>
        <a
          href={`https://www.vhtofficial.com/${p.source}`}
          target="_blank"
          rel="noopener noreferrer"
          className="arch-text-cta"
        >
          <span>OFFICIAL SOURCE REFERENCE</span>
          <span aria-hidden="true">↗</span>
        </a>
      </aside>
    </div>
  );
}

/* ----------------------------------------------------------------------------
   /about
   ---------------------------------------------------------------------------- */
function AboutPage() {
  return (
    <>
      <header className="internal-opening surface-canvas">
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container internal-opening-grid">
          <div className="internal-opening-copy">
            <OpeningMeta slug="about" />
            <div style={{ width: '96px', color: 'var(--gerua)', marginTop: '0.5rem' }} aria-hidden="true">
              <LotusEngraving />
            </div>
          </div>
          <div className="internal-opening-aside">
            <div className="folio-plate-panel">
              <TowerElevationPlate
                variant="charcoal"
                priority
                className="folio-active-drawing"
                alt="Architectural elevation study of Vrindavan Heritage Tower"
              />
            </div>
          </div>
        </div>
      </header>

      <section className="arch-section surface-sandstone">
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container internal-two-col">
          <div className="col-span-6 editorial-prose" data-reveal>
            <span className="mono-label text-gerua">INSTITUTIONAL LINEAGE</span>
            <h2>
              Devotion. Culture.
              <br />
              Community.
            </h2>
            <p>
              Vrindavan Heritage Tower is an initiative of {project.institution}, rooted in Srila Prabhupada’s vision to share the spiritual depth and cultural inheritance of Vrindavan with visitors from across India and the world.
            </p>
            <p>
              Alongside the proposed tower architecture, the institutional work encompasses daily worship at Vrindavan Chandrodaya Mandir, cultural education, community nourishment, and care for cows.
            </p>
            <div>
              <Link href="/vision" className="arch-text-cta">
                <span>EXPLORE VISION &amp; PURPOSE</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
          <figure className="col-span-6" data-reveal>
            <div className="arch-frame arch-frame--pointed" style={{ aspectRatio: '4 / 5' }}>
              <Image
                src="/images/prabhupada.webp"
                alt="Srila Prabhupada seated outdoors in the official project collection"
                fill
                sizes="(max-width: 960px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
            <figcaption className="plate-caption-strip">
              <span className="mono-label text-gerua">ARCHIVE · FOUNDATIONAL INSPIRATION</span>
              <span className="text-muted">Srila Prabhupada · Official institutional collection</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="arch-section surface-canvas">
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container">
          <header className="chapter-header" data-reveal>
            <div className="chapter-meta-col">
              <span className="mono-label text-gerua">BEYOND THE MONUMENT</span>
            </div>
            <div className="chapter-title-col">
              <h2 className="chapter-heading">Education, Care &amp; Service in Braj.</h2>
            </div>
          </header>

          <div className="internal-two-col">
            <figure className="col-span-6" data-reveal>
              <div className="arch-frame arch-frame--stepped" style={{ aspectRatio: '16 / 10' }}>
                <Image
                  src="/images/culture-learning.webp"
                  alt="Children engaged in cultural learning programmes"
                  fill
                  sizes="(max-width: 960px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="plate-caption-strip">
                <span className="mono-label text-gerua">FIG. 02C · CULTURAL EDUCATION</span>
                <span className="text-muted">Learning through participation</span>
              </figcaption>
            </figure>
            <figure className="col-span-6" data-reveal>
              <div className="arch-frame arch-frame--stepped" style={{ aspectRatio: '16 / 10' }}>
                <Image
                  src="/images/cow-care.webp"
                  alt="Cows cared for within the project gaushala"
                  fill
                  sizes="(max-width: 960px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="plate-caption-strip">
                <span className="mono-label text-gerua">FIG. 02D · GAUSHALA CARE</span>
                <span className="text-muted">Official project photograph</span>
              </figcaption>
            </figure>
          </div>
        </div>
        <OfficialSourceStrip slug="about" />
      </section>
    </>
  );
}

/* ----------------------------------------------------------------------------
   /vision
   ---------------------------------------------------------------------------- */
function VisionPage() {
  return (
    <>
      <header className="internal-opening surface-canvas">
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container">
          <div style={{ maxWidth: '820px', display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
            <OpeningMeta slug="vision" />
          </div>
          <figure style={{ marginTop: '3rem', borderTop: '1px solid var(--rule-sandstone)', paddingTop: '2rem' }}>
            <BrajRiverPanorama variant="sandstone" />
            <figcaption className="plate-caption-strip">
              <span className="mono-label text-gerua">CONCEPTUAL EXHIBITION FRIEZE</span>
              <span className="text-muted">Braj riverfront ghats, chhatri pavilions, kadamba canopy, lotus &amp; peacock</span>
            </figcaption>
          </figure>
        </div>
      </header>

      <section className="arch-section surface-ochre">
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container internal-two-col">
          <figure className="col-span-5" data-reveal>
            <div className="arch-frame arch-frame--mehrab" style={{ aspectRatio: '4 / 5' }}>
              <Image
                src="/images/landscape.webp"
                alt="Sunlight filtering over trees and greenery in Vrindavan"
                fill
                sizes="(max-width: 960px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <figcaption className="plate-caption-strip">
              <span className="mono-label text-gerua">FIG. 03A · SACRED LANDSCAPE</span>
              <span className="text-muted">The living ecology of Braj</span>
            </figcaption>
          </figure>

          <div className="col-span-7" data-reveal>
            <span className="mono-label text-gerua">THREE INSTITUTIONAL PILLARS</span>
            <h2 style={{ fontSize: 'clamp(2rem, 1.4rem + 1.8vw, 3.1rem)', margin: '0.75rem 0 2rem' }}>
              To preserve a cultural inheritance is to give it a future.
            </h2>

            <div className="principles-ledger">
              <article className="principles-ledger-row">
                <span className="mono-label text-gerua">01</span>
                <div>
                  <h3>Preserve</h3>
                  <p>
                    Honour the spiritual sites, ecological traditions, and classical architectural expressions of Braj within contemporary life.
                  </p>
                </div>
              </article>
              <article className="principles-ledger-row">
                <span className="mono-label text-gerua">02</span>
                <div>
                  <h3>Share</h3>
                  <p>
                    Bring scriptural philosophy, performing arts, and cultural dialogue to visitors and younger generations from around the world.
                  </p>
                </div>
              </article>
              <article className="principles-ledger-row">
                <span className="mono-label text-gerua">03</span>
                <div>
                  <h3>Serve</h3>
                  <p>
                    Anchor monumental architectural ambition in community welfare, youth education, and food distribution initiatives.
                  </p>
                </div>
              </article>
            </div>

            <div style={{ marginTop: '2rem' }}>
              <Link href="/architecture" className="arch-text-cta">
                <span>EXAMINE THE ARCHITECTURAL FOLIO</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>
        <OfficialSourceStrip slug="vision" />
      </section>
    </>
  );
}

/* ----------------------------------------------------------------------------
   /architecture
   ---------------------------------------------------------------------------- */
function ArchitecturePage() {
  return (
    <>
      <header className="internal-opening surface-canvas">
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container internal-opening-grid">
          <div className="internal-opening-copy">
            <OpeningMeta slug="architecture" />
            <Link href="/heritage" className="arch-text-cta">
              <span>THE HERITAGE BEHIND THE FORM</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="internal-opening-aside">
            <div className="arch-frame arch-frame--mehrab" style={{ aspectRatio: '4 / 5' }}>
              <Image
                src="/images/tower-day.webp"
                alt="Daytime architectural visualisation of the proposed Vrindavan Heritage Tower"
                fill
                priority
                sizes="(max-width: 960px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      <section className="arch-section surface-sandstone">
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container">
          <DrawingFolio />
        </div>
      </section>

      <section className="arch-section surface-canvas">
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container">
          <header className="chapter-header" data-reveal>
            <div className="chapter-meta-col">
              <span className="mono-label text-gerua">PRECEDENTS &amp; EVOLUTION</span>
            </div>
            <div className="chapter-title-col">
              <h2 className="chapter-heading">
                Informed by the Sandstone Temples of Vrindavan.
              </h2>
              <p className="chapter-lead">
                Official project descriptions cite Sri Madan Mohan Ji Temple and Sri Govind Ji Temple as primary inspirations alongside {architecturalDrawings.length} documented architectural studies.
              </p>
            </div>
          </header>

          <div className="internal-two-col">
            <div className="col-span-6" data-reveal>
              <div className="lineage-engraving-pair">
                <div className="lineage-engraving-card">
                  <Image
                    src="/images/illustrations/govindji-sandstone.webp"
                    alt="Line study of Sri Govind Ji Temple"
                    width={240}
                    height={310}
                    className="lineage-engraving-img"
                  />
                  <span className="mono-label text-kumkum">SRI GOVIND JI ELEVATION</span>
                </div>
                <div className="lineage-engraving-card">
                  <Image
                    src="/images/illustrations/madanmohan-sandstone.webp"
                    alt="Line study of Sri Madan Mohan Ji Temple"
                    width={240}
                    height={340}
                    className="lineage-engraving-img"
                  />
                  <span className="mono-label text-kumkum">SRI MADAN MOHAN JI SHIKHARA</span>
                </div>
              </div>
            </div>

            <figure className="col-span-6" data-reveal>
              <div className="arch-frame arch-frame--stepped" style={{ aspectRatio: '16 / 10' }}>
                <Image
                  src="/images/braj-temple-inspirations.webp"
                  alt="Photographs of Sri Madan Mohan Ji Temple and Sri Govind Ji Temple in Vrindavan"
                  fill
                  sizes="(max-width: 960px) 100vw, 45vw"
                  className="object-contain p-4"
                />
              </div>
              <figcaption className="plate-caption-strip">
                <span className="mono-label text-gerua">FIG. 04B · PRECEDENT PHOTOGRAPHS</span>
                <span className="text-muted">Official Vrindavan temple reference plate</span>
              </figcaption>
            </figure>
          </div>

          <div className="scale-summary-band" style={{ marginTop: '3rem' }}>
            {scaleSpecifications.map((spec) => (
              <div key={spec.code} className="scale-summary-cell">
                <span className="mono-label text-gerua">{spec.code}</span>
                <div className="folio-scale-num">
                  <span>{spec.value}</span>
                  <span className="mono-label text-gerua">{spec.unit}</span>
                </div>
                <p className="folio-scale-label">{spec.label}</p>
              </div>
            ))}
          </div>
        </div>
        <OfficialSourceStrip slug="architecture" />
      </section>
    </>
  );
}

/* ----------------------------------------------------------------------------
   /heritage
   ---------------------------------------------------------------------------- */
function HeritagePage() {
  return (
    <>
      <header className="internal-opening surface-canvas">
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container">
          <div style={{ maxWidth: '860px', display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
            <OpeningMeta slug="heritage" />
          </div>
          <figure style={{ marginTop: '3rem', borderTop: '1px solid var(--rule-sandstone)', paddingTop: '2rem' }}>
            <BrajRiverPanorama variant="sandstone" />
            <figcaption className="plate-caption-strip">
              <span className="mono-label text-gerua">EXHIBITION PLATE · BRAJ CULTURAL IMAGINATION</span>
              <span className="text-muted">Yamuna ghats, chhatri pavilions, kadamba canopy, lotus &amp; peacock</span>
            </figcaption>
          </figure>
        </div>
      </header>

      <section className="arch-section surface-gerua">
        <ArchitecturalGridRails tone="terracotta" />
        <div className="arch-container internal-two-col">
          <div className="col-span-5" data-reveal>
            <span className="mono-label">MEMORY · PLACE · DEVOTION</span>
            <h2 style={{ fontSize: 'clamp(2.1rem, 1.4rem + 2vw, 3.4rem)', marginTop: '0.75rem' }}>
              In Stories.
              <br />
              In Song.
              <br />
              In Living Landscape.
            </h2>
          </div>
          <div className="col-span-7" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }} data-reveal>
            <p>
              Within the traditions of Braj, sacred memory is inseparable from geography—rivers, kadamba groves, courtyards, and stone temples hold enduring significance across generations.
            </p>
            <p>
              Poetry, classical music, rasalila, and daily pilgrimage continue to animate Vrindavan. The heritage vision honours this living continuity rather than treating culture as static display.
            </p>
            <div>
              <Link href="/experiences" className="arch-text-cta is-inverse">
                <span>EXPERIENCE LIVING TRADITION</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="arch-section surface-sandstone">
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container internal-two-col">
          <figure className="col-span-7" data-reveal>
            <div className="arch-frame arch-frame--jharokha" style={{ aspectRatio: '16 / 10' }}>
              <Image
                src="/images/braj-water.webp"
                alt="Temple architecture reflected in water at dusk"
                fill
                sizes="(max-width: 960px) 100vw, 55vw"
                className="object-cover"
              />
            </div>
            <figcaption className="plate-caption-strip">
              <span className="mono-label text-gerua">FIG. 05.1 · YAMUNA &amp; GHATS</span>
              <span className="text-muted">Official cultural collection photograph</span>
            </figcaption>
          </figure>

          <figure className="col-span-5" data-reveal>
            <div className="arch-frame arch-frame--pointed" style={{ aspectRatio: '1 / 1' }}>
              <Image
                src="/images/gita-books.webp"
                alt="Volumes of Bhagavad-gita and Srimad Bhagavatam"
                fill
                sizes="(max-width: 960px) 100vw, 35vw"
                className="object-cover"
              />
            </div>
            <figcaption className="plate-caption-strip">
              <span className="mono-label text-gerua">FIG. 05.2 · SCRIPTURAL INHERITANCE</span>
              <span className="text-muted">Published Braj literature collection</span>
            </figcaption>
          </figure>
        </div>
        <OfficialSourceStrip slug="heritage" />
      </section>
    </>
  );
}

/* ----------------------------------------------------------------------------
   /campus
   ---------------------------------------------------------------------------- */
function CampusPage() {
  return (
    <>
      <header className="internal-opening surface-ochre">
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container">
          <div style={{ maxWidth: '820px', display: 'flex', flexDirection: 'column', gap: '1.15rem', marginBottom: '3rem' }}>
            <OpeningMeta slug="campus" />
          </div>
          <CampusMasterplan />
        </div>
      </header>

      <section className="arch-section surface-canvas">
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container">
          <header className="chapter-header" data-reveal>
            <div className="chapter-meta-col">
              <span className="mono-label text-gerua">ECOLOGICAL CONSERVATION</span>
            </div>
            <div className="chapter-title-col">
              <h2 className="chapter-heading">The Proposed Biodiversity Vision.</h2>
              <p className="chapter-lead">
                Official documentation describes a proposed biodiversity park conserving native trees, supporting avian and pollinator habitats, and fostering environmental awareness. Photographs document existing nature studies and do not claim completion of the planned park.
              </p>
            </div>
          </header>

          <div className="internal-two-col">
            <figure className="col-span-6" data-reveal>
              <div className="arch-frame arch-frame--stepped" style={{ aspectRatio: '16 / 10' }}>
                <Image
                  src="/images/forest.webp"
                  alt="Plantation and young tree canopy in Vrindavan"
                  fill
                  sizes="(max-width: 960px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="plate-caption-strip">
                <span className="mono-label text-gerua">FIG. 06A · NATIVE FLORA</span>
                <span className="text-muted">Reforestation and green cover documentation</span>
              </figcaption>
            </figure>

            <figure className="col-span-6" data-reveal>
              <div className="arch-frame arch-frame--stepped" style={{ aspectRatio: '16 / 10' }}>
                <Image
                  src="/images/butterfly.webp"
                  alt="Butterfly resting on flowering vegetation"
                  fill
                  sizes="(max-width: 960px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="plate-caption-strip">
                <span className="mono-label text-gerua">FIG. 06B · POLLINATOR HABITAT</span>
                <span className="text-muted">Biodiversity collection photograph</span>
              </figcaption>
            </figure>
          </div>
        </div>
        <OfficialSourceStrip slug="campus" />
      </section>
    </>
  );
}

/* ----------------------------------------------------------------------------
   /experiences
   ---------------------------------------------------------------------------- */
function ExperiencesPage() {
  return (
    <>
      <header className="internal-opening surface-sandstone">
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container internal-opening-grid">
          <div className="internal-opening-copy">
            <OpeningMeta slug="experiences" />
            <a
              href={project.mandirWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="arch-text-cta"
            >
              <span>CURRENT MANDIR SCHEDULES (VCM.ORG.IN)</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="internal-opening-aside">
            <div className="arch-frame arch-frame--pointed" style={{ aspectRatio: '4 / 3' }}>
              <Image
                src="/images/culture-ashtakala.webp"
                alt="Classical dancers performing during Ashtakala Aaradhana cultural programme"
                fill
                priority
                sizes="(max-width: 960px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      <section className="arch-section surface-canvas">
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container experiences-grid">
          <article className="experience-band" data-reveal>
            <div className="arch-frame arch-frame--stepped experience-media">
              <Image
                src="/images/culture-dance.webp"
                alt="Traditional classical dance stage presentation"
                fill
                sizes="(max-width: 860px) 100vw, 55vw"
                className="object-cover"
              />
            </div>
            <div className="experience-copy">
              <span className="mono-label text-gerua">01 / DEVOTIONAL &amp; CULTURAL ARTS</span>
              <h3>Current Worship &amp; Cultural Gatherings</h3>
              <p className="text-muted">
                Daily arati, darshan, and seasonal festivals take place at Vrindavan Chandrodaya Mandir. Visitors planning spiritual attendance should verify current timings directly through the mandir’s official portal.
              </p>
            </div>
          </article>

          <article className="experience-band is-reversed" data-reveal>
            <div className="arch-frame arch-frame--stepped experience-media">
              <Image
                src="/images/culture-group.webp"
                alt="Students gathered in front of temple architecture during an educational programme"
                fill
                sizes="(max-width: 860px) 100vw, 55vw"
                className="object-cover"
              />
            </div>
            <div className="experience-copy">
              <span className="mono-label text-gerua">02 / YOUTH &amp; COMMUNITY LEARNING</span>
              <h3>Intergenerational Participation</h3>
              <p className="text-muted">
                Cultural education initiatives connect students and families with music, ethics, and the literary heritage of Braj, laying groundwork for the proposed exhibition and learning wings.
              </p>
              <Link href="/exhibitions" className="arch-text-cta">
                <span>PROPOSED EXHIBITIONS &amp; MUSEUMS</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>
        </div>
        <OfficialSourceStrip slug="experiences" />
      </section>
    </>
  );
}

/* ----------------------------------------------------------------------------
   /exhibitions
   ---------------------------------------------------------------------------- */
function ExhibitionsPage() {
  const programmes = [
    [
      '01 / BHAGAVAD-GITA MUSEUM (PROPOSED)',
      'Proposed interactive galleries and audiovisual interpretation designed to introduce the philosophical dialogues of the Bhagavad-gita to contemporary audiences.',
    ],
    [
      '02 / PERFORMING ARTS AUDITORIUM (PROPOSED)',
      'Planned theatre and acoustic venue dedicated to classical Indian music, dance, and dramatic retellings of Braj’s cultural traditions.',
    ],
    [
      '03 / INSTITUTE FOR VALUES & ETHICS (PROPOSED)',
      'Educational vision offering structured, age-appropriate learning programmes grounded in timeless ethical enquiry.',
    ],
    [
      '04 / ONGOING CULTURAL EDUCATION',
      'Active youth workshops and community learning operate alongside campus development. Contact the team for currently scheduled sessions.',
    ],
  ];

  return (
    <>
      <header className="internal-opening surface-ochre">
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container internal-opening-grid">
          <div className="internal-opening-copy">
            <OpeningMeta slug="exhibitions" />
            <p className="mono-label text-kumkum">
              NOTE · CONCEPT VISUALISATIONS ILLUSTRATE PROPOSED INTERIOR PROGRAMMES, NOT COMPLETED FACILITIES.
            </p>
          </div>
          <div className="internal-opening-aside">
            <div className="arch-frame arch-frame--stepped" style={{ aspectRatio: '4 / 3' }}>
              <Image
                src="/images/gita-museum-concept.webp"
                alt="Architectural concept visualisation for the proposed Bhagavad-gita Museum"
                fill
                priority
                sizes="(max-width: 960px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      <section className="arch-section surface-canvas">
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container internal-two-col">
          <div className="col-span-5" data-reveal>
            <figure>
              <div className="arch-frame arch-frame--pointed" style={{ aspectRatio: '4 / 3' }}>
                <Image
                  src="/images/performing-arts.webp"
                  alt="Proposed performing arts auditorium concept visualisation"
                  fill
                  sizes="(max-width: 960px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="plate-caption-strip">
                <span className="mono-label text-gerua">CONCEPT PLATE · PERFORMING ARTS</span>
                <span className="text-muted">Proposed auditorium interior concept</span>
              </figcaption>
            </figure>
          </div>

          <div className="col-span-7" data-reveal>
            <span className="mono-label text-gerua">EXHIBITION DOSSIER</span>
            <h2 style={{ fontSize: 'clamp(1.9rem, 1.3rem + 1.6vw, 2.8rem)', margin: '0.75rem 0 2rem' }}>
              Spaces for Contemplation &amp; Dialogue
            </h2>

            <div className="accordion-list">
              {programmes.map(([title, body]) => (
                <details key={title} className="accordion-item" open>
                  <summary>
                    <span>{title}</span>
                    <span className="mono-label text-gerua">+</span>
                  </summary>
                  <p>{body}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
        <OfficialSourceStrip slug="exhibitions" />
      </section>
    </>
  );
}

/* ----------------------------------------------------------------------------
   /hospitality
   ---------------------------------------------------------------------------- */
function HospitalityPage() {
  return (
    <>
      <header className="internal-opening surface-sandstone">
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container internal-opening-grid">
          <div className="internal-opening-copy">
            <OpeningMeta slug="hospitality" />
            <Link href="/contact" className="arch-text-cta">
              <span>ENQUIRE ABOUT VISITING &amp; STAYS</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="internal-opening-aside">
            <div className="arch-frame arch-frame--pointed" style={{ aspectRatio: '4 / 3' }}>
              <Image
                src="/images/guest-exterior.webp"
                alt="Exterior photograph of guest-accommodation buildings in Vrindavan"
                fill
                priority
                sizes="(max-width: 960px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      <section className="arch-section surface-canvas">
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container internal-two-col">
          <div className="col-span-6 editorial-prose" data-reveal>
            <span className="mono-label text-gerua">PHASED DEVELOPMENT STATUS</span>
            <h2>
              Atithi Griha Vision &amp;
              <br />
              Braj Nidhi Guest House
            </h2>
            <p>
              Official project materials describe the Atithi Griha precinct as a phased accommodation development created to support pilgrims and cultural visitors spending reflective time in Vrindavan.
            </p>
            <p>
              A separate official announcement records the inauguration of the second phase of Braj Nidhi Guest House. Current availability, allocation, and visiting protocols must be confirmed directly with the institutional team; no online reservation engine or rate schedule is operated on this site.
            </p>
            <div>
              <a
                href="https://www.vhtofficial.com/news-and-events/guest-house-inaguration"
                target="_blank"
                rel="noopener noreferrer"
                className="arch-text-cta"
              >
                <span>READ OFFICIAL GUEST HOUSE UPDATE</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="col-span-6" data-reveal>
            <div className="arch-frame arch-frame--stepped" style={{ aspectRatio: '16 / 10' }}>
              <Image
                src="/images/guest-garden.webp"
                alt="Guest accommodation pavilions and pathways"
                fill
                sizes="(max-width: 960px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
            <p className="plate-caption-strip">
              <span className="mono-label text-gerua">FIG. 09B · PRECINCT EXTERIOR</span>
              <span className="text-muted">Official project accommodation archive</span>
            </p>
          </div>
        </div>
        <OfficialSourceStrip slug="hospitality" />
      </section>
    </>
  );
}

/* ----------------------------------------------------------------------------
   /gallery
   ---------------------------------------------------------------------------- */
function GalleryPage() {
  return (
    <>
      <header className="internal-opening surface-sandstone">
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container">
          <div style={{ maxWidth: '820px', display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
            <OpeningMeta slug="gallery" />
          </div>
        </div>
      </header>

      <section className="arch-section surface-canvas">
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container">
          <ArchiveGallery />
        </div>
      </section>
    </>
  );
}

/* ----------------------------------------------------------------------------
   /development
   ---------------------------------------------------------------------------- */
function DevelopmentPage() {
  return (
    <>
      <header className="internal-opening surface-ochre">
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container internal-opening-grid">
          <div className="internal-opening-copy">
            <OpeningMeta slug="development" />
            <a
              href="https://www.vhtofficial.com/news-and-events"
              target="_blank"
              rel="noopener noreferrer"
              className="arch-text-cta"
            >
              <span>OFFICIAL NEWS &amp; UPDATES</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="internal-opening-aside">
            <div className="arch-frame arch-frame--stepped" style={{ aspectRatio: '4 / 3' }}>
              <Image
                src="/images/old-temple.webp"
                alt="Original mandir building from the 2006 milestone collection"
                fill
                priority
                sizes="(max-width: 960px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      <section className="arch-section surface-canvas">
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container">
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
        </div>
        <OfficialSourceStrip slug="development" />
      </section>
    </>
  );
}

/* ----------------------------------------------------------------------------
   /contact
   ---------------------------------------------------------------------------- */
function ContactPage() {
  return (
    <>
      <header className="internal-opening surface-canvas">
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container internal-opening-grid">
          <div className="internal-opening-copy">
            <OpeningMeta slug="contact" />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginTop: '1rem', borderTop: '1px solid var(--rule-sandstone)', paddingTop: '1.5rem' }}>
              <span className="mono-label text-gerua">DIRECT CHANNELS · {project.institution.toUpperCase()}</span>
              <a
                href={`mailto:${project.email}`}
                style={{ fontSize: 'clamp(1.35rem, 1rem + 1.2vw, 2.1rem)', fontFamily: 'var(--font-display)', fontWeight: 600 }}
              >
                {project.email}
              </a>
              <a
                href={`tel:${project.telephoneHref}`}
                style={{ fontSize: 'clamp(1.25rem, 1rem + 0.9vw, 1.75rem)', fontFamily: 'var(--font-display)' }}
              >
                {project.telephone}
              </a>
              <p className="text-muted">{project.location}</p>
              <div style={{ marginTop: '0.75rem' }}>
                <a
                  href={project.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="arch-text-cta"
                >
                  <span>FIND VRINDAVAN CHANDRODAYA MANDIR ON MAPS</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>

          <div className="internal-opening-aside">
            <div className="folio-plate-panel">
              <TowerElevationPlate
                variant="terracotta"
                priority
                className="folio-active-drawing"
                alt="Architectural elevation study of Vrindavan Heritage Tower"
              />
            </div>
          </div>
        </div>
      </header>

      <section className="arch-section surface-sandstone">
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container internal-two-col">
          <div className="col-span-5" data-reveal>
            <span className="mono-label text-gerua">VISITOR GUIDANCE</span>
            <h2 style={{ fontSize: 'clamp(1.9rem, 1.3rem + 1.5vw, 2.75rem)', marginTop: '0.75rem' }}>
              Planning a Visit or Institutional Enquiry
            </h2>
            <p className="text-muted" style={{ marginTop: '1rem' }}>
              This preview does not submit contact forms or process reservations. Please reach the communications desk directly by email or telephone.
            </p>
          </div>

          <div className="col-span-7" data-reveal>
            <div className="accordion-list">
              <details className="accordion-item" open>
                <summary>
                  <span>Project &amp; Architectural Enquiries</span>
                  <span className="mono-label text-gerua">+</span>
                </summary>
                <p>
                  For institutional partnerships, cultural programming, and architectural information, email {project.email} or call {project.telephone}.
                </p>
              </details>
              <details className="accordion-item">
                <summary>
                  <span>Guest Accommodation Enquiries</span>
                  <span className="mono-label text-gerua">+</span>
                </summary>
                <p>
                  Confirm current availability, room arrangements, and stay guidelines directly with the project desk prior to travel.
                </p>
              </details>
              <details className="accordion-item">
                <summary>
                  <span>Daily Darshan &amp; Festivals</span>
                  <span className="mono-label text-gerua">+</span>
                </summary>
                <p>
                  Devotional schedules, arati timings, and festival notices are published at {project.mandirWebsite}.
                </p>
              </details>
            </div>
          </div>
        </div>
        <OfficialSourceStrip slug="contact" />
      </section>
    </>
  );
}

/* ----------------------------------------------------------------------------
   /site-information
   ---------------------------------------------------------------------------- */
function SiteInformationPage() {
  return (
    <>
      <header className="internal-opening surface-sandstone">
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container">
          <div style={{ maxWidth: '820px', display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
            <OpeningMeta slug="site-information" />
          </div>
        </div>
      </header>

      <section className="arch-section surface-canvas">
        <ArchitecturalGridRails tone="light" />
        <div className="arch-container">
          <div className="principles-ledger" style={{ maxWidth: '78ch' }}>
            <article className="principles-ledger-row">
              <span className="mono-label text-gerua">01</span>
              <div>
                <h3>Concept &amp; Architectural Visualisations</h3>
                <p>
                  Concept 02 (&ldquo;Monument of Living Heritage&rdquo;) presents an independent light-theme Indian architectural editorial frontend for Vrindavan Heritage Tower. All renders and architectural drawings depict proposed development and exploratory studies rather than completed construction.
                </p>
              </div>
            </article>
            <article className="principles-ledger-row">
              <span className="mono-label text-gerua">02</span>
              <div>
                <h3>Typography &amp; Cultural Script</h3>
                <p>
                  Display headings use Space Grotesk; body copy uses Manrope; technical indices use IBM Plex Mono; selective Devanagari terms are typeset in Tiro Devanagari Hindi.
                </p>
              </div>
            </article>
            <article className="principles-ledger-row">
              <span className="mono-label text-gerua">03</span>
              <div>
                <h3>Image Provenance &amp; Non-Transactional Preview</h3>
                <p>
                  All architectural drawings, renders, and documentary photographs derive from the official Vrindavan Heritage Tower asset archive and cultural illustration collection. No bookings, payments, or backend submissions occur on this preview.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}

export function ProjectPage({ slug }: { slug: string }) {
  return (
    <div className={`c2-internal-page c2-internal-page--${slug}`}>
      {slug === 'about' ? (
        <AboutPage />
      ) : slug === 'vision' ? (
        <VisionPage />
      ) : slug === 'architecture' ? (
        <ArchitecturePage />
      ) : slug === 'heritage' ? (
        <HeritagePage />
      ) : slug === 'campus' ? (
        <CampusPage />
      ) : slug === 'experiences' ? (
        <ExperiencesPage />
      ) : slug === 'exhibitions' ? (
        <ExhibitionsPage />
      ) : slug === 'hospitality' ? (
        <HospitalityPage />
      ) : slug === 'gallery' ? (
        <GalleryPage />
      ) : slug === 'development' ? (
        <DevelopmentPage />
      ) : slug === 'contact' ? (
        <ContactPage />
      ) : (
        <SiteInformationPage />
      )}

      <ArchDivider label="CONTINUE EXHIBITION" tone="light" />

      <nav className="arch-container" aria-label="Continue exploring" style={{ paddingBlock: '2rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1.25rem' }}>
        <Link href="/" className="arch-text-cta is-secondary">
          <span>← RETURN TO MONUMENT OVERVIEW</span>
        </Link>
        <Link href={slug === 'architecture' ? '/campus' : '/architecture'} className="arch-text-cta">
          <span>{slug === 'architecture' ? 'EXPLORE CAMPUS & MASTERPLAN' : 'EXPLORE ARCHITECTURE'}</span>
          <span aria-hidden="true">↗</span>
        </Link>
      </nav>

      {slug !== 'contact' && <ClosingMonumentStatement />}
      <ArchFriezeBoundary tone="sandstone" />
    </div>
  );
}
