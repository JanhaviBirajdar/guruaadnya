import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client.js';
import { SeoHead } from '../components/SeoHead.jsx';
import { PageBanner, SectionHeader } from '../components/SectionHeader.jsx';
import { MediaLightbox, VideoPlate } from '../components/MediaViewer.jsx';
import { CURATED_PHOTOS, FIELD_GALLERY, FIELD_VIDEOS, STORY_PHOTOS } from '../data/mediaAssets.js';
import { DEFAULT_STORIES } from '../data/programContent.js';

const CATEGORIES = ['All', 'Rescue & Trauma', 'Dermatology Ward', 'Adoption & Sanctuary'];

function filterFallbackStories(cat) {
  if (!cat || cat === 'All') return DEFAULT_STORIES;
  return DEFAULT_STORIES.filter((s) => s.category === cat);
}

export function StoriesPage() {
  const [category, setCategory] = useState('All');
  const [stories, setStories] = useState(DEFAULT_STORIES);
  const [loading, setLoading] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    let active = true;
    setStories(filterFallbackStories(category));
    api
      .getStories(category)
      .then((res) => {
        if (active && Array.isArray(res.data) && res.data.length > 0) {
          setStories(res.data);
        }
      })
      .catch(() => {
        if (active) setStories(filterFallbackStories(category));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [category]);

  return (
    <div>
      <SeoHead
        title="Animal Rescue Stories"
        description="Read real rescue, treatment, recovery, and sanctuary placement stories from Guru Aadnya Charitable Trust."
      />
      <PageBanner
        eyebrow="Every Rescue Has a Story"
        title="Animal Stories &amp; Field Archive"
        lead="Behind every recorded statistic is an individual animal granted recovery, dignity, and a second chance."
        bgImage={CURATED_PHOTOS.traumaWard.src}
      />

      <section className="band">
        <div className="wrap">
          <SectionHeader eyebrow="Clinical Ledger" title="Recorded Recoveries &amp; Placements" />

          <div className="filter-tabs" role="tablist" aria-label="Filter stories by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                className={`filter-tab ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <p className="muted">Loading archival records…</p>
          ) : stories.length === 0 ? (
            <div className="testimonial-notice">
              <h3>No stories loaded for this view</h3>
              <p className="muted" style={{ marginBottom: 0 }}>
                Ensure the API server is running to load verified case records.
              </p>
            </div>
          ) : (
            <div className="grid-3">
              {stories.map((story) => (
                <article className="card activity-card card-accent-top" key={story.slug}>
                  <div className="activity-card-media">
                    <img
                      src={STORY_PHOTOS[story.slug] || CURATED_PHOTOS.traumaWard.src}
                      alt={story.title}
                      loading="lazy"
                    />
                    <span className="activity-tag">{story.plateNumber}</span>
                  </div>
                  <div className="activity-card-body">
                    <div className="story-meta">
                      <span className="eyebrow no-line" style={{ marginBottom: 0 }}>
                        {story.category}
                      </span>
                      <span className="badge-outcome">{story.outcome}</span>
                    </div>
                    <h3>{story.title}</h3>
                    <p className="muted">{story.summary}</p>
                    <div className="card-footer-link">
                      <Link className="btn btn-sm" to="/donate">
                        Support This Care
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="band band-alt">
        <div className="wrap">
          <SectionHeader
            eyebrow="Photographic Plates"
            title="Sanctuary &amp; Rescue Gallery"
            lead="Sixteen documented moments across street rescues, diagnostic clinics, recovery wards, and sanctuary rest. Click any plate to inspect."
          />
          <div className="gallery-grid">
            {FIELD_GALLERY.map((plate, idx) => (
              <button
                key={plate.plate}
                type="button"
                className="gallery-tile"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Inspect photo: ${plate.caption}`}
              >
                <img src={plate.src} alt={plate.caption} loading="lazy" decoding="async" />
                <span className="gallery-tile-overlay">
                  <span>{plate.plate}</span>
                  <strong>{plate.caption}</strong>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="band" id="video-archive">
        <div className="wrap">
          <SectionHeader
            eyebrow="Motion Archive"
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

      <MediaLightbox
        items={FIELD_GALLERY}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}
