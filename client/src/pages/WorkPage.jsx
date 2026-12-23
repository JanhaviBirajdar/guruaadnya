import React from 'react';
import { Link } from 'react-router-dom';
import { useTrust } from '../context/TrustContext.jsx';
import { SeoHead } from '../components/SeoHead.jsx';
import { PageBanner, SectionHeader } from '../components/SectionHeader.jsx';
import { ArchivalPlate } from '../components/ArchivalPlate.jsx';
import { VideoPlate } from '../components/MediaViewer.jsx';
import { ArrowRightIcon } from '../components/Icons.jsx';
import { ACTIVITY_CARDS, TREATMENT_UNITS } from '../data/programContent.js';
import { CURATED_PHOTOS, FIELD_VIDEOS } from '../data/mediaAssets.js';

export function WorkPage() {
  const { trust } = useTrust();
  const reportUrl = trust?.socials?.annualReportUrl;
  const treatmentVideo = FIELD_VIDEOS.find((v) => v.id === 'treatment') || FIELD_VIDEOS[0];
  const recoveryVideos = FIELD_VIDEOS.filter((v) => v.id !== treatmentVideo?.id).slice(0, 2);

  return (
    <div>
      <SeoHead
        title="Our Activities"
        description="Explore all animal rescue, feeding drives, medical treatment, vaccination awareness, adoption, and community outreach programmes at Guru Aadnya."
      />
      <PageBanner
        eyebrow="Field & Clinical Operations"
        title="Our Activities"
        lead="Round-the-clock stewardship—from the first distress call through surgical recovery and safe placement."
        bgImage={CURATED_PHOTOS.surgeryCare.src}
      />

      <section className="band">
        <div className="wrap">
          <SectionHeader eyebrow="Core Programmes" title="Six Pillars of Field Action" />
          <div className="grid-3">
            {ACTIVITY_CARDS.map((item) => (
              <article className="card activity-card" key={item.title}>
                <div className="activity-card-media">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <span className="activity-tag">{item.tag}</span>
                </div>
                <div className="activity-card-body">
                  <h3>{item.title}</h3>
                  <p className="muted" style={{ marginBottom: 0 }}>
                    {item.summary}
                  </p>
                  <Link className="activity-link" to={item.to}>
                    Learn More <ArrowRightIcon />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-alt" id="treatment-units">
        <div className="wrap">
          <SectionHeader
            eyebrow="Veterinary Infrastructure"
            title="Specialised Treatment Units"
            lead="Segregated medical wards structured for trauma, wound care, dermatology, oncology, and surgical recovery."
          />
          <div className="grid-3">
            {TREATMENT_UNITS.map((unit) => (
              <article className="card card-accent-top" key={unit.title}>
                <ArchivalPlate src={unit.image} plate={unit.plate} caption={unit.title} />
                <h3>{unit.title}</h3>
                <p className="muted" style={{ marginBottom: 0 }}>
                  {unit.summary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {treatmentVideo && (
        <section className="band">
          <div className="wrap">
            <SectionHeader
              eyebrow="Clinical Footage"
              title="Treatment &amp; Recovery in Practice"
              lead="Direct recordings from clinical wound dressing and rehabilitation wards."
            />
            <div className="grid-3">
              <VideoPlate video={treatmentVideo} />
              {recoveryVideos.map((v) => (
                <VideoPlate key={v.id} video={v} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="band band-sage" id="vaccination">
        <div className="wrap">
          <SectionHeader
            eyebrow="Preventive Public Health"
            title="Sterilisation &amp; Anti-Rabies Immunisation"
          />
          <div className="split-layout">
            <div className="about-media-stack">
              <div className="about-main-photo">
                <img
                  src={CURATED_PHOTOS.abcFeature.src}
                  alt={CURATED_PHOTOS.abcFeature.caption}
                  loading="lazy"
                />
              </div>
              <div className="about-caption-pill">
                <span>{CURATED_PHOTOS.abcFeature.caption}</span>
                <strong>ABC Drive</strong>
              </div>
            </div>
            <div>
              <p className="lead" style={{ color: 'var(--forest-deep)' }}>
                Humane population management and community immunity.
              </p>
              <p className="muted">
                Systematic sterilisation remains the most humane and scientifically grounded method
                to stabilise street dog populations and reduce human-animal conflict. Every dog
                sterilised under our programme receives anti-rabies vaccination and supervised
                post-operative convalescence prior to returning to its territory.
              </p>
              <div className="btn-row" style={{ marginTop: '20px' }}>
                <Link className="btn" to="/donate">
                  Fund a Vaccination Drive
                </Link>
                <Link className="btn btn-outline" to="/volunteer">
                  Help With Outreach
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHeader
            eyebrow="Annual Disclosure"
            title="Programmes, Milestones &amp; Annual Report"
          />
          <p className="muted" style={{ marginBottom: 0 }}>
            {reportUrl ? (
              <a className="btn" href={reportUrl} target="_blank" rel="noopener noreferrer">
                Download Annual Impact Report (PDF)
              </a>
            ) : (
              'Annual audited impact report link will be published here upon trustee ratification.'
            )}
          </p>
        </div>
      </section>
    </div>
  );
}
