import React from 'react';
import { Link } from 'react-router-dom';
import { useTrust } from '../context/TrustContext.jsx';
import { SeoHead } from '../components/SeoHead.jsx';
import { PageBanner, SectionHeader } from '../components/SectionHeader.jsx';
import { ArchivalPlate } from '../components/ArchivalPlate.jsx';
import { CrestMark } from '../components/CrestMark.jsx';
import { Reveal } from '../components/Reveal.jsx';
import { VALUES_CHARTER } from '../data/programContent.js';
import { CURATED_PHOTOS, TEAM_PHOTOS } from '../data/mediaAssets.js';

export function AboutPage() {
  const { trust } = useTrust();
  const initiatives = trust?.initiatives || [];
  const milestones = trust?.milestones || [];
  const team = trust?.team || [];

  return (
    <div>
      <SeoHead
        title="About Us"
        description="Learn about Guru Aadnya Charitable Trust, parent institution of DOG'G and HumBha, our mission, vision, values, journey, and team."
      />
      <PageBanner
        eyebrow="Institutional Charter"
        title="About Guru Aadnya"
        lead="A registered charitable foundation dedicated to animal welfare and the citizens who stand beside them."
        bgImage={CURATED_PHOTOS.founderDevotion.src}
        quote="Animals cannot ask for help in words, but we can hear their silence."
      />

      <section className="band" id="initiatives">
        <div className="wrap">
          <Reveal>
            <div className="mother-charter">
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
                <CrestMark size={72} tone="light" />
              </div>
              <span className="eyebrow eyebrow-light" style={{ justifyContent: 'center' }}>
                Parent Institution
              </span>
              <h3>Guru Aadnya Charitable Trust</h3>
              <p>
                The mother organisation guiding governance, clinical standards, and long-term
                sanctuary operations across DOG&apos;G and HumBha.
              </p>
            </div>
            <div className="grid-2">
              {initiatives.map((item) => (
                <article className="card card-accent-top" key={item.code}>
                  <span className="eyebrow">Initiative</span>
                  <h3>{item.name}</h3>
                  <p className="card-subtitle">{item.fullName}</p>
                  <p className="muted" style={{ marginBottom: 0 }}>
                    {item.summary}
                  </p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="band band-alt">
        <div className="wrap">
          <SectionHeader eyebrow="Correspondence" title="A Note from Our Founder" />
          <div className="split-layout">
            <div className="about-media-stack">
              <div className="about-main-photo portrait">
                <img
                  src={CURATED_PHOTOS.founderPortrait.src}
                  alt={CURATED_PHOTOS.founderPortrait.caption}
                  loading="lazy"
                />
              </div>
              <div className="about-caption-pill">
                <span>{CURATED_PHOTOS.founderPortrait.caption}</span>
                <strong>Founder</strong>
              </div>
            </div>
            <div>
              <p
                style={{
                  fontFamily: 'var(--font-editorial)',
                  fontSize: '1.18rem',
                  lineHeight: 1.78,
                  color: 'var(--forest-deep)',
                }}
              >
                &ldquo;{trust?.founder?.note}&rdquo;
              </p>
              <p style={{ fontWeight: 700, marginBottom: '26px', color: 'var(--forest)' }}>
                — {trust?.founder?.name || 'Founder & Managing Trustee'}
              </p>
              <div className="btn-row">
                <Link className="btn" to="/volunteer">
                  Join Our Team
                </Link>
                <Link className="btn btn-outline" to="/contact">
                  Write to Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHeader eyebrow="Principles" title="Mission, Vision &amp; Values" />
          <div className="grid-3">
            {VALUES_CHARTER.map((val) => (
              <article className="card card-forest-top" key={val.title}>
                <span className="eyebrow">{val.eyebrow}</span>
                <h3>{val.title}</h3>
                <p className="muted" style={{ marginBottom: 0 }}>
                  {val.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-sage">
        <div className="wrap">
          <SectionHeader eyebrow="Chronicle" title="Our Journey" />
          <div className="split-layout">
            <ol className="chronicle">
              {milestones.map((m) => (
                <li key={m.period}>
                  <span className="chronicle-period">{m.period}</span>
                  <span>{m.detail}</span>
                </li>
              ))}
            </ol>
            <div className="about-media-stack">
              <div className="about-main-photo">
                <img
                  src={CURATED_PHOTOS.founderDevotion.src}
                  alt={CURATED_PHOTOS.founderDevotion.caption}
                  loading="lazy"
                />
              </div>
              <div className="about-caption-pill">
                <span>{CURATED_PHOTOS.founderDevotion.caption}</span>
                <strong>Heritage</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHeader eyebrow="Leadership &amp; Caretakers" title="In Service &amp; Stewardship" />
          <div className="grid-3">
            {team.map((member, idx) => (
              <article className="card" key={member.role}>
                <ArchivalPlate
                  src={TEAM_PHOTOS[idx % TEAM_PHOTOS.length]}
                  plate={`STAFF 0${idx + 1}`}
                  caption={member.role}
                />
                <h3>{member.name}</h3>
                <p className="muted" style={{ marginBottom: 0 }}>
                  {member.role}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
