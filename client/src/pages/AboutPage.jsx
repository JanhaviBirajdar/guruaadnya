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
  const milestones = trust?.milestones || [];
  const team = trust?.team || [];

  return (
    <div>
      <SeoHead
        title="About Us"
        description="Discover the heart of Guru Aadnya Charitable Trust — born from feeding 1,000+ hungry street dogs during lockdown, now a lifelong sanctuary of rescue, healing, and love."
      />
      <PageBanner
        eyebrow="Our Heart &amp; Purpose"
        title="About Guru Aadnya"
        lead="Born from a moment of shared hunger, built into a lifelong promise of mercy for animals who have no one else."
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
                Who We Are
              </span>
              <h3>Guru Aadnya Charitable Trust</h3>
              <p>
                Built on a simple, unshakeable belief: when an animal is hurt, starving, or alone,
                love must show up immediately. Guru Aadnya is more than a shelter—it is a family
                for the forgotten, where healing begins with patience and stays for a lifetime.
              </p>
            </div>
            <div className="grid-2">
              <article className="card card-accent-top">
                <span className="eyebrow">Our Beginning</span>
                <h3>Born From a Silence That Broke Our Hearts</h3>
                <p className="card-subtitle">Lockdown Feeding &amp; Street Mercy</p>
                <p className="muted" style={{ marginBottom: 0 }}>
                  When the world locked its doors and every roadside stall went dark for three
                  continuous days, thousands of street dogs waited silently in hunger. Listening to
                  that silence changed our lives forever—turning grief into 2.5 years of
                  uninterrupted meals for over 1,000 dogs and the birth of Guru Aadnya.
                </p>
              </article>
              <article className="card card-accent-top">
                <span className="eyebrow">Our Sanctuary</span>
                <h3>A Home Where Scars Turn Into Trust</h3>
                <p className="card-subtitle">Healing, Dignity &amp; Lifelong Care</p>
                <p className="muted" style={{ marginBottom: 0 }}>
                  Many rescues arrive broken by traffic, illness, or abandonment—their eyes wide
                  with fear. At Guru Aadnya, they find warm hands, dedicated veterinary treatment,
                  clean beds, and a gentle haven where even the blind, elderly, and differently
                  abled are cherished unconditionally.
                </p>
              </article>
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
