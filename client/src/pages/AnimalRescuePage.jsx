import React from 'react';
import { Link } from 'react-router-dom';
import { useTrust } from '../context/TrustContext.jsx';
import { SeoHead } from '../components/SeoHead.jsx';
import { PageBanner, SectionHeader } from '../components/SectionHeader.jsx';
import { ArchivalPlate } from '../components/ArchivalPlate.jsx';
import { VideoPlate } from '../components/MediaViewer.jsx';
import { RescueReportForm } from '../components/Forms.jsx';
import { Reveal } from '../components/Reveal.jsx';
import { TREATMENT_UNITS } from '../data/programContent.js';
import { CURATED_PHOTOS, FIELD_VIDEOS } from '../data/mediaAssets.js';

export function AnimalRescuePage() {
  const { trust } = useTrust();
  const rescueUnits = TREATMENT_UNITS.slice(0, 3);
  const rescueVideos = FIELD_VIDEOS.filter((v) =>
    ['treatment', 'reel-03', 'reel-05'].includes(v.id)
  );

  return (
    <div>
      <SeoHead
        title="Animal Rescue"
        description="Coordinated field dispatch, emergency stabilisation, trauma care, and rescue reporting at Guru Aadnya Charitable Trust."
      />
      <PageBanner
        eyebrow="Division I · Emergency Response"
        title="Animal Rescue Operations"
        lead="Responding to injured, ill, trapped, and distressed street animals with swift stabilisation, veterinary care, and patient recovery."
        bgImage={CURATED_PHOTOS.heroFeature.src}
        quote="Animals cannot ask for help in words, but we can hear their silence."
      />

      <section className="band">
        <div className="wrap">
          <Reveal>
            <div className="split-layout">
              <div className="about-media-stack">
                <div className="about-main-photo">
                  <img
                    src={CURATED_PHOTOS.rescueOps.src}
                    alt={CURATED_PHOTOS.rescueOps.caption}
                    loading="lazy"
                  />
                </div>
                <div className="about-caption-pill">
                  <span>{CURATED_PHOTOS.rescueOps.caption}</span>
                  <strong>Field Rescue</strong>
                </div>
              </div>
              <div>
                <span className="eyebrow">How Our Rescue Process Works</span>
                <h2>From Distress Call to Safe Recovery</h2>
                <p className="muted">
                  Every alert submitted through our rescue desk helps our field team assess the
                  animal&apos;s condition, prepare safe transport, and arrange immediate veterinary
                  attention upon arrival.
                </p>
                <ol className="chronicle" style={{ marginTop: '20px' }}>
                  <li>
                    <span className="chronicle-period">Step 01 · Alert &amp; Triage</span>
                    <span>Report exact location, landmark, and visible injuries using our dispatch form or helpline.</span>
                  </li>
                  <li>
                    <span className="chronicle-period">Step 02 · Safe Intake &amp; Stabilisation</span>
                    <span>Trained caretakers safely retrieve and transport the animal to clinical care.</span>
                  </li>
                  <li>
                    <span className="chronicle-period">Step 03 · Treatment &amp; Convalescence</span>
                    <span>Dedicated wound care, diagnostics, orthopaedic stabilisation, and recovery nutrition.</span>
                  </li>
                  <li>
                    <span className="chronicle-period">Step 04 · Safe Release or Placement</span>
                    <span>Recovered animals return safely to their territory, enter vetted homes, or remain in sanctuary.</span>
                  </li>
                </ol>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="band band-alt">
        <div className="wrap">
          <SectionHeader
            eyebrow="Clinical Wards"
            title="Trauma, Wound &amp; Recovery Care"
            lead="Segregated medical units dedicated to giving every rescued animal the best chance at full recovery."
            action={
              <Link className="btn btn-outline" to="/activities#treatment-units">
                View All Six Units
              </Link>
            }
          />
          <div className="grid-3">
            {rescueUnits.map((unit) => (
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

      {rescueVideos.length > 0 && (
        <section className="band">
          <div className="wrap">
            <SectionHeader
              eyebrow="Field Dispatches"
              title="Treatment &amp; Recovery in Action"
              lead="Documented recordings from wound care, rehabilitation, and evening ward checks."
            />
            <div className="grid-3">
              {rescueVideos.map((video) => (
                <VideoPlate key={video.id} video={video} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="band band-sage" id="report-form">
        <div className="wrap">
          <SectionHeader
            eyebrow="Urgent Dispatch"
            title="Report an Injured or Distressed Animal"
            lead="Share clear location details so our rescue desk can respond promptly."
          />
          <div className="split-layout">
            <RescueReportForm idPrefix="rescue-page-rep" />
            <div className="urgent-callout">
              <span className="eyebrow no-line" style={{ color: 'var(--oxblood)' }}>
                Critical Care Protocol
              </span>
              <h3>If the Case Is Life-Threatening</h3>
              <p>
                Do not await a delayed reply. If it is safe to transport the animal, convey it
                immediately to the nearest veterinary clinic, or contact an adjacent municipal or
                charitable animal helpline. We operate a compact field team and may already be
                attending an active emergency.
              </p>
              <p style={{ marginBottom: '18px', fontWeight: 600 }}>
                Rescue WhatsApp Desk: {trust?.contact?.phone || 'Number pending publication'}
              </p>
              <Link className="btn" to="/donate">
                Support Rescue Operations
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
