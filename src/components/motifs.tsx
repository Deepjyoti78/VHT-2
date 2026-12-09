import Image from 'next/image';

/**
 * Subtle architectural 4-rail hairline drafting grid on light sandstone/alabaster.
 */
export function ArchitecturalGridRails({ tone = 'light' }: { tone?: 'light' | 'terracotta' }) {
  return (
    <div className={`arch-rails arch-rails--${tone}`} aria-hidden="true">
      <div className="arch-rails-inner">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

/**
 * Indian Lotus botanical engraving in fine ink linework.
 */
export function LotusEngraving({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`motif-lotus ${className}`}
      viewBox="0 0 220 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M110 108C85 90 84 48 110 16C136 48 135 90 110 108Z" stroke="currentColor" strokeWidth="1.25" />
      <path d="M110 102C95 85 96 55 110 30C124 55 125 85 110 102Z" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 3" />
      <path d="M108 108C74 104 54 75 56 40C84 48 101 74 108 108Z" stroke="currentColor" strokeWidth="1.15" />
      <path d="M106 109C62 114 32 95 22 62C54 60 85 78 106 109Z" stroke="currentColor" strokeWidth="1.05" />
      <path d="M104 111C64 126 24 120 8 96C38 89 72 95 104 111Z" stroke="currentColor" strokeWidth="0.95" />
      <path d="M112 108C146 104 166 75 164 40C136 48 119 74 112 108Z" stroke="currentColor" strokeWidth="1.15" />
      <path d="M114 109C158 114 188 95 198 62C166 60 135 78 114 109Z" stroke="currentColor" strokeWidth="1.05" />
      <path d="M116 111C156 126 196 120 212 96C182 89 148 95 116 111Z" stroke="currentColor" strokeWidth="0.95" />
      <path d="M110 108V134" stroke="currentColor" strokeWidth="1.1" />
      <path d="M58 122H162" stroke="currentColor" strokeWidth="0.8" opacity="0.75" />
      <path d="M78 129H142" stroke="currentColor" strokeWidth="0.75" opacity="0.5" />
      <circle cx="110" cy="64" r="2.4" fill="currentColor" />
    </svg>
  );
}

/**
 * Repeating Indian cusped-arch / mandapa boundary band separating major architectural chapters.
 */
export function ArchFriezeBoundary({
  label,
  tone = 'sandstone',
}: {
  label?: string;
  tone?: 'sandstone' | 'terracotta' | 'peacock';
}) {
  return (
    <div className={`arch-frieze-boundary arch-frieze--${tone}`} aria-hidden="true">
      <div className="arch-frieze-pattern" />
      {label && (
        <div className="arch-frieze-tag">
          <span className="mono-label">{label}</span>
        </div>
      )}
    </div>
  );
}

/**
 * Geometric Indian arch & jali divider rule.
 */
export function ArchDivider({
  label,
  tone = 'light',
}: {
  label?: string;
  tone?: 'light' | 'terracotta';
}) {
  return (
    <div className={`arch-divider arch-divider--${tone}`} aria-hidden="true">
      <div className="arch-divider-line" />
      <svg
        className="arch-divider-crest"
        viewBox="0 0 120 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M6 26H114M28 26C28 16 40 12 46 6C52 12 60 2 60 2C60 2 68 12 74 6C80 12 92 16 92 26"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <circle cx="60" cy="17" r="2.2" fill="currentColor" />
      </svg>
      {label && <span className="arch-divider-label">{label}</span>}
      <div className="arch-divider-line" />
    </div>
  );
}

/**
 * Stepped Indian Kalasha & Mandapa corner ornament for architectural frames.
 */
export function CornerMandapaOrnament({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`corner-mandapa-ornament ${className}`}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M2 62V2H62" stroke="currentColor" strokeWidth="1.2" />
      <path d="M8 52V8H52" stroke="currentColor" strokeWidth="0.85" />
      <path d="M14 40V14H40" stroke="currentColor" strokeWidth="0.7" />
      <path d="M2 26C13 26 26 13 26 2" stroke="currentColor" strokeWidth="0.9" />
      <circle cx="14" cy="14" r="2" fill="currentColor" />
    </svg>
  );
}

/**
 * Transparent prepared tower elevation study from holy-2.png.
 */
export function TowerElevationPlate({
  variant = 'charcoal',
  className = '',
  alt = 'Architectural elevation study of Vrindavan Heritage Tower from the official design collection',
  priority = false,
}: {
  variant?: 'charcoal' | 'terracotta' | 'alabaster';
  className?: string;
  alt?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={`/images/illustrations/tower-elevation-${variant}.webp`}
      alt={alt}
      width={1000}
      height={948}
      priority={priority}
      className={`elevation-plate ${className}`}
    />
  );
}

/**
 * Transparent prepared panoramic Braj riverfront engraving.
 */
export function BrajRiverPanorama({
  variant = 'sandstone',
  className = '',
}: {
  variant?: 'sandstone' | 'charcoal' | 'alabaster';
  className?: string;
}) {
  return (
    <Image
      src={`/images/illustrations/braj-river-${variant}.webp`}
      alt="Illustrated cultural panorama of Braj riverfront ghats, chhatri pavilions, kadamba tree, lotus flowers, and peacock"
      width={2200}
      height={734}
      sizes="100vw"
      className={`braj-panorama-img ${className}`}
    />
  );
}
