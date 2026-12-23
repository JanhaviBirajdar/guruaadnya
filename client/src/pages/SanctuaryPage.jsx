import React, { useState } from 'react';
import { api } from '../api/client.js';
import { SeoHead } from '../components/SeoHead.jsx';
import { PageBanner, SectionHeader } from '../components/SectionHeader.jsx';
import { ArchivalPlate } from '../components/ArchivalPlate.jsx';
import { MealSponsorshipGrid } from '../components/MealSponsorshipGrid.jsx';
import { FormResult } from '../components/FormResult.jsx';
import { CURATED_PHOTOS } from '../data/mediaAssets.js';

export function SanctuaryPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    homeType: 'Flat',
    about: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await api.submitAdoption(form);
      const summary = [
        'ADOPTION ENQUIRY — GURU AADNYA CHARITABLE TRUST',
        `Applicant: ${form.name}`,
        `Telephone: ${form.phone}`,
        `Residence Type: ${form.homeType}`,
        `Household & Existing Pets: ${form.about}`,
      ].join('\n');
      setResult({ id: res.data?._id, summary });
      setForm({ name: '', phone: '', homeType: 'Flat', about: '' });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <SeoHead
        title="Sanctuary & Adoption"
        description="Lifelong sanctuary refuge for elderly, blind, and special-needs animals, plus responsible adoption enquiries at Guru Aadnya Charitable Trust."
      />
      <PageBanner
        eyebrow="Permanent Care & Adoption"
        title="Sanctuary &amp; Shelter"
        lead="A quiet, lifelong refuge for elderly, blind, paralysed, and convalescing residents."
        bgImage={CURATED_PHOTOS.sanctuaryMain.src}
      />

      <section className="band">
        <div className="wrap">
          <SectionHeader eyebrow="Residential Wards" title="Three Sanctuaries of Refuge" />
          <div className="grid-3">
            <article className="card">
              <ArchivalPlate
                src={CURATED_PHOTOS.sanctuaryMain.src}
                plate={CURATED_PHOTOS.sanctuaryMain.plate}
                caption={CURATED_PHOTOS.sanctuaryMain.caption}
              />
              <h3>The Sanctuary</h3>
              <p className="muted" style={{ marginBottom: 0 }}>
                A permanent, sheltered home for animals that cannot safely return to life on the
                street.
              </p>
            </article>
            <article className="card">
              <ArchivalPlate
                src={CURATED_PHOTOS.specialNeeds.src}
                plate={CURATED_PHOTOS.specialNeeds.plate}
                caption={CURATED_PHOTOS.specialNeeds.caption}
              />
              <h3>Blind &amp; Special-Needs Wing</h3>
              <p className="muted" style={{ marginBottom: 0 }}>
                Patient daily care, guided physiotherapy, and attentive companionship for old,
                blind, and paralysed dogs.
              </p>
            </article>
            <article className="card">
              <ArchivalPlate
                src={CURATED_PHOTOS.companionWing.src}
                plate={CURATED_PHOTOS.companionWing.plate}
                caption={CURATED_PHOTOS.companionWing.caption}
              />
              <h3>Companion &amp; Gaushala Care</h3>
              <p className="muted" style={{ marginBottom: 0 }}>
                Safe indoor quarters for rescued dogs and cats alongside Gaushala outreach for
                cows and domestic livestock in distress.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="band band-alt">
        <div className="wrap">
          <SectionHeader eyebrow="Daily Provision" title="Sponsor a Day of Meals" />
          <MealSponsorshipGrid />
        </div>
      </section>

      <section className="band" id="adoption">
        <div className="wrap">
          <SectionHeader
            eyebrow="Rehoming Registry"
            title="Adopt, Do Not Shop"
            lead="Please share particulars of your household below. Our team conducts a home visit prior to confirming every adoption."
          />

          <div className="form-panel">
            <form className="heritage-form" onSubmit={handleSubmit}>
              <div className="form-row-2">
                <div className="field">
                  <label htmlFor="ado-name">Full Name</label>
                  <input
                    id="ado-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label htmlFor="ado-phone">Telephone Number</label>
                  <input
                    id="ado-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>
              </div>
              <div className="field">
                <label htmlFor="ado-home">Type of Residence</label>
                <select
                  id="ado-home"
                  value={form.homeType}
                  onChange={(e) => setForm({ ...form, homeType: e.target.value })}
                >
                  <option value="Flat">Flat</option>
                  <option value="House with compound">House with compound</option>
                  <option value="Farm">Farm</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="ado-about">Household Members &amp; Existing Animals</label>
                <textarea
                  id="ado-about"
                  rows={3}
                  required
                  value={form.about}
                  onChange={(e) => setForm({ ...form, about: e.target.value })}
                />
              </div>
              <div>
                <button className="btn" type="submit" disabled={submitting}>
                  {submitting ? 'Recording Enquiry…' : 'Submit Adoption Enquiry'}
                </button>
              </div>
            </form>
            <FormResult result={result} error={error} />
          </div>
        </div>
      </section>
    </div>
  );
}
