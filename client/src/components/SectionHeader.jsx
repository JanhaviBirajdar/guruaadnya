import React from 'react';

export function SectionHeader({ eyebrow, title, lead, action, centered = false, light = false }) {
  return (
    <div className={`section-header ${centered ? 'centered' : ''}`}>
      <div>
        {eyebrow && (
          <span className={`eyebrow ${light ? 'eyebrow-light' : ''}`}>{eyebrow}</span>
        )}
        <h2>{title}</h2>
        {lead && <p className="lead">{lead}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}

export function PageBanner({ eyebrow, title, lead, bgImage, quote }) {
  return (
    <section className="page-banner">
      {bgImage && <img className="page-banner-bg" src={bgImage} alt="" aria-hidden="true" />}
      <div className="wrap">
        {eyebrow && <span className="eyebrow eyebrow-light">{eyebrow}</span>}
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {quote && <p className="banner-quote">&ldquo;{quote}&rdquo;</p>}
      </div>
    </section>
  );
}
