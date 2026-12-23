import React from 'react';

export function ArchivalPlate({
  plate = 'PLATE',
  caption,
  src,
  alt,
  variant = 'standard',
  onOpen,
}) {
  const innerClass =
    variant === 'square'
      ? 'archival-plate-inner square'
      : variant === 'wide'
        ? 'archival-plate-inner wide'
        : 'archival-plate-inner';

  if (src) {
    const Wrapper = onOpen ? 'button' : 'figure';
    return (
      <Wrapper
        type={onOpen ? 'button' : undefined}
        className={`archival-plate archival-photo-frame ${onOpen ? 'is-interactive' : ''}`}
        onClick={onOpen ? () => onOpen({ src, plate, caption }) : undefined}
        aria-label={onOpen ? `Enlarge ${caption}` : undefined}
      >
        <div className="archival-photo-window">
          <img
            src={src}
            alt={alt || caption}
            loading="lazy"
            decoding="async"
          />
        </div>
        <figcaption className="archival-photo-meta">
          <span className="plate-code">{plate}</span>
          <span className="plate-caption">{caption}</span>
        </figcaption>
      </Wrapper>
    );
  }

  return (
    <div className="archival-plate" role="img" aria-label={caption}>
      <div className={innerClass}>
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#9A7A3A"
          strokeWidth="1.15"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="16" />
          <path d="M3 16l4.5-4.5 3.5 3.5 4.5-5L21 15.5" />
          <circle cx="8.5" cy="8.5" r="1.3" />
        </svg>
        <span className="plate-code">{plate}</span>
        <span className="plate-caption">{caption}</span>
      </div>
    </div>
  );
}
