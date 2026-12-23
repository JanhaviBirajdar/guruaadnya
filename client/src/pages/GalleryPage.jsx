import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead.jsx';
import { PageBanner, SectionHeader } from '../components/SectionHeader.jsx';
import { MediaLightbox, VideoPlate } from '../components/MediaViewer.jsx';
import { CURATED_PHOTOS, FIELD_GALLERY, FIELD_VIDEOS } from '../data/mediaAssets.js';

const GALLERY_FILTERS = [
  { key: 'all', label: 'All Photographs' },
  { key: 'rescue', label: 'Rescue & Clinical' },
  { key: 'feeding', label: 'Feeding & Care' },
  { key: 'sanctuary', label: 'Sanctuary Life' },
];

function classifyPlate(caption) {
  const text = caption.toLowerCase();
  if (
    text.includes('rescue') ||
    text.includes('transport') ||
    text.includes('diagnostic') ||
    text.includes('splint') ||
    text.includes('operative') ||
    text.includes('quarantine') ||
    text.includes('ward')
  ) {
    return 'rescue';
  }
  if (text.includes('meal') || text.includes('caretaker') || text.includes('play')) {
    return 'feeding';
  }
  return 'sanctuary';
}

export function GalleryPage() {
  const [filter, setFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredPhotos = useMemo(() => {
    if (filter === 'all') return FIELD_GALLERY;
    return FIELD_GALLERY.filter((item) => classifyPlate(item.caption) === filter);
  }, [filter]);

  return (
    <div>
      <SeoHead
        title="Photo & Video Gallery"
        description="Explore rescue operations, medical treatment, feeding drives, volunteers, and sanctuary moments from Guru Aadnya Charitable Trust."
      />
      <PageBanner
        eyebrow="Visual Archive"
        title="Photo &amp; Video Gallery"
        lead="Documented photographs and field dispatches from rescue operations, clinical wards, feeding drives, and sanctuary life."
        bgImage={CURATED_PHOTOS.heroFeature.src}
      />

      <section className="band">
        <div className="wrap">
          <SectionHeader
            eyebrow="Photographs"
            title="Sanctuary &amp; Rescue Moments"
            lead="Select any photograph to open the full-screen lightbox viewer. Use arrow keys or Escape to navigate."
          />

          <div className="filter-tabs" role="tablist" aria-label="Filter gallery photos">
            {GALLERY_FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={filter === f.key}
                className={`filter-tab ${filter === f.key ? 'active' : ''}`}
                onClick={() => {
                  setFilter(f.key);
                  setLightboxIndex(null);
                }}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {filteredPhotos.map((item, idx) => (
              <button
                key={item.plate}
                type="button"
                className="gallery-tile"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Inspect photo: ${item.caption}`}
              >
                <img src={item.src} alt={item.caption} loading="lazy" decoding="async" />
                <span className="gallery-tile-overlay">
                  <span>{item.plate}</span>
                  <strong>{item.caption}</strong>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-alt" id="videos">
        <div className="wrap">
          <SectionHeader
            eyebrow="Video Archive"
            title="Field &amp; Treatment Video Dispatches"
            lead="Complete set of fourteen recorded clips from veterinary treatments, ward care, and everyday shelter life."
          />
          <div className="grid-3">
            {FIELD_VIDEOS.map((video) => (
              <VideoPlate key={video.id} video={video} />
            ))}
          </div>
        </div>
      </section>

      <section className="band band-dark">
        <div className="wrap" style={{ textAlign: 'center' }}>
          <span className="eyebrow eyebrow-light" style={{ justifyContent: 'center' }}>
            Help Write the Next Chapter
          </span>
          <h2>Support Our Ongoing Rescue &amp; Care</h2>
          <p className="lead" style={{ margin: '0 auto 24px' }}>
            Your support keeps meals flowing, clinics stocked, and sanctuary doors open every day.
          </p>
          <div className="btn-row" style={{ justifyContent: 'center' }}>
            <Link className="btn btn-accent" to="/donate">
              Donate Now
            </Link>
            <Link className="btn btn-light-outline" to="/volunteer">
              Become a Volunteer
            </Link>
          </div>
        </div>
      </section>

      <MediaLightbox
        items={filteredPhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}
