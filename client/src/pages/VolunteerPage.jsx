import React from 'react';
import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead.jsx';
import { PageBanner, SectionHeader } from '../components/SectionHeader.jsx';
import { VOLUNTEER_ROLES, VolunteerForm } from '../components/Forms.jsx';
import { PawIcon } from '../components/Icons.jsx';
import { CURATED_PHOTOS } from '../data/mediaAssets.js';

export function VolunteerPage() {
  return (
    <div>
      <SeoHead
        title="Volunteer With Us"
        description="Join Guru Aadnya Charitable Trust as a volunteer in rescue, feeding drives, grooming, physiotherapy, and community awareness."
      />
      <PageBanner
        eyebrow="Civic Participation"
        title="Volunteer With Us"
        lead="If you hold care for animals and can dedicate regular hours, your steady presence strengthens our wards and field rounds."
        bgImage={CURATED_PHOTOS.founderPortrait.src}
      />

      <section className="band band-sage">
        <div className="wrap">
          <SectionHeader
            eyebrow="Ways to Help"
            title="Volunteer Roles"
            lead="Choose an area of service that matches your schedule and comfort level."
          />
          <div className="grid-3">
            {VOLUNTEER_ROLES.map((role, idx) => (
              <article className="card" key={role}>
                <span className="ledger-icon" aria-hidden="true">
                  <PawIcon size={18} />
                </span>
                <span className="eyebrow no-line" style={{ marginBottom: '4px' }}>
                  Role 0{idx + 1}
                </span>
                <h3 style={{ marginBottom: 0 }}>{role}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHeader
            eyebrow="Application"
            title="Apply to Serve"
            lead="Registrations are logged with our volunteer coordinator and matched to sanctuary or neighbourhood needs."
          />
          <div className="split-layout">
            <VolunteerForm idPrefix="vol-page" />
            <div className="card card-forest-top">
              <span className="eyebrow">Other Ways to Support</span>
              <h3>Can&apos;t Volunteer In Person?</h3>
              <p className="muted">
                You can still make a meaningful difference by sponsoring daily meals, sharing our
                rescue updates, donating essential supplies, or alerting us when an animal needs help.
              </p>
              <div className="btn-row">
                <Link className="btn btn-accent" to="/donate">
                  Donate Now
                </Link>
                <Link className="btn btn-outline" to="/report">
                  Report an Animal
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
