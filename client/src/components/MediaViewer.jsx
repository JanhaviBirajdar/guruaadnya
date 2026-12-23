import React, { useEffect } from 'react';

export function VideoPlate({ video }) {
  return (
    <article className="card video-card">
      <div className="video-frame">
        <video
          src={video.src}
          controls
          preload="metadata"
          playsInline
        >
          Your browser does not support embedded video playback.
        </video>
      </div>
      <div className="video-card-body">
        <span className="eyebrow" style={{ marginBottom: '4px' }}>
          {video.plate}
        </span>
        <h3>{video.title}</h3>
        <p className="muted" style={{ marginBottom: 0, fontSize: '0.92rem' }}>
          {video.description}
        </p>
      </div>
    </article>
  );
}

export function MediaLightbox({ items, activeIndex, onClose, onNavigate }) {
  const item = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (!item) return undefined;
    function handleKey(e) {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + items.length) % items.length);
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, activeIndex, items.length, onClose, onNavigate]);

  if (!item) return null;

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={item.caption}
      onClick={onClose}
    >
      <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-header">
          <span className="eyebrow" style={{ marginBottom: 0, color: '#C8A967' }}>
            {item.plate} · {activeIndex + 1} of {items.length}
          </span>
          <button type="button" className="lightbox-close" onClick={onClose}>
            Close ✕
          </button>
        </div>

        <div className="lightbox-stage">
          <img src={item.src} alt={item.caption} />
        </div>

        <div className="lightbox-footer">
          <p className="lightbox-caption">{item.caption}</p>
          <div className="btn-row">
            <button
              type="button"
              className="btn btn-light-outline"
              onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
            >
              Previous
            </button>
            <button
              type="button"
              className="btn btn-brass"
              onClick={() => onNavigate((activeIndex + 1) % items.length)}
            >
              Next Plate
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
