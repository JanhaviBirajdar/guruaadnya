import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client.js';
import { useTrust } from '../context/TrustContext.jsx';
import { SeoHead } from '../components/SeoHead.jsx';
import { PageBanner, SectionHeader } from '../components/SectionHeader.jsx';
import { ArchivalPlate } from '../components/ArchivalPlate.jsx';
import { FormResult } from '../components/FormResult.jsx';
import { CURATED_PHOTOS } from '../data/mediaAssets.js';

const IN_KIND_ITEMS = [
  {
    title: 'Nourishment & Rations',
    text: 'Rice, balanced dog and cat food, puppy milk replacer, and veterinary recovery diets.',
  },
  {
    title: 'Medical & Surgical Supplies',
    text: 'Prescribed medicines, sterile bandages, antiseptics, examination gloves, and syringes.',
  },
  {
    title: 'Bedding & Warmth',
    text: 'Clean blankets, mattresses, towels, newspapers, and recovery crates.',
  },
  {
    title: 'Sanitation & Hygiene',
    text: 'Pet-safe disinfectants, medicated shampoos, grooming brushes, mops, and disposal bags.',
  },
];

export function DonatePage() {
  const { trust } = useTrust();
  const bank = trust?.bank || {};
  const dropOffs = trust?.dropOffPoints || [];

  const [pledge, setPledge] = useState({
    donorName: '',
    contact: '',
    tier: 'General Medical & Shelter Fund',
    amount: '',
    referenceNote: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  async function handlePledgeSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await api.submitDonationPledge(pledge);
      const summary = [
        'PATRONAGE & DONATION ACKNOWLEDGEMENT — GURU AADNYA CHARITABLE TRUST',
        `Donor: ${pledge.donorName}`,
        `Contact: ${pledge.contact}`,
        `Designation: ${pledge.tier}`,
        pledge.amount ? `Amount: ₹ ${pledge.amount}` : '',
        pledge.referenceNote ? `Transfer Reference / Note: ${pledge.referenceNote}` : '',
      ]
        .filter(Boolean)
        .join('\n');
      setResult({ id: res.data?._id, summary });
      setPledge({
        donorName: '',
        contact: '',
        tier: 'General Medical & Shelter Fund',
        amount: '',
        referenceNote: '',
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <SeoHead
        title="Donate & Support"
        description="Support Guru Aadnya Charitable Trust with transparent monetary contributions, meal sponsorship, in-kind supplies, or CSR partnerships."
      />
      <PageBanner
        eyebrow="Your Kindness Can Save a Life"
        title="Donate to Guru Aadnya"
        lead="Every contribution directly sustains surgical care, daily nourishment, medicines, and the upkeep of the sanctuary."
        bgImage={CURATED_PHOTOS.feedingDrives.src}
      />

      <section className="band">
        <div className="wrap">
          <SectionHeader
            eyebrow="Direct Remittance"
            title="Monetary Contributions"
            lead="Official banking particulars for NEFT, RTGS, IMPS, and UPI transfers. Only administrator-confirmed particulars are published."
          />

          <div className="grid-3">
            <article className="card card-accent-top">
              <span className="eyebrow">Channel I</span>
              <h3>Bank Transfer</h3>
              <dl className="ledger-dl">
                <div className="ledger-dl-row">
                  <dt>Account Name</dt>
                  <dd>{bank.accountName || 'Guru Aadnya Charitable Trust'}</dd>
                </div>
                <div className="ledger-dl-row">
                  <dt>Bank &amp; Branch</dt>
                  <dd>{bank.bankName || 'Pending publication'}</dd>
                </div>
                <div className="ledger-dl-row">
                  <dt>Account No.</dt>
                  <dd>{bank.accountNumber || 'Pending publication'}</dd>
                </div>
                <div className="ledger-dl-row" style={{ borderBottom: 'none', paddingBottom: 0 }}>
                  <dt>IFSC Code</dt>
                  <dd>{bank.ifsc || 'Pending publication'}</dd>
                </div>
              </dl>
            </article>

            <article className="card card-accent-top">
              <span className="eyebrow">Channel II</span>
              <h3>UPI Remittance</h3>
              <dl className="ledger-dl" style={{ marginBottom: '16px' }}>
                <div className="ledger-dl-row">
                  <dt>UPI ID</dt>
                  <dd>{bank.upiId || 'Pending publication'}</dd>
                </div>
                <div className="ledger-dl-row" style={{ borderBottom: 'none', paddingBottom: 0 }}>
                  <dt>GPay / PhonePe</dt>
                  <dd>{bank.upiPhone || 'Pending publication'}</dd>
                </div>
              </dl>
              <ArchivalPlate plate="UPI QR" caption="QR Code Plate" variant="square" />
            </article>

            <article className="card card-accent-top">
              <span className="eyebrow">Channel III</span>
              <h3>Online Gateway</h3>
              <p className="muted">
                Cards, net banking, and UPI settlement via a verified payment gateway.
              </p>
              <p style={{ fontWeight: 500 }}>
                {bank.paymentUrl ? (
                  <a className="btn" href={bank.paymentUrl} target="_blank" rel="noopener noreferrer">
                    Proceed to Payment Portal
                  </a>
                ) : (
                  'Payment portal link pending activation.'
                )}
              </p>
              <p className="muted" style={{ fontSize: '0.9rem', marginBottom: 0 }}>
                After completing a remittance, kindly log your reference below so our trustees can
                issue formal acknowledgement and meal-day updates.
              </p>
            </article>
          </div>

          <p className="muted" style={{ marginTop: '20px', fontSize: '0.9rem' }}>
            <strong>Statutory &amp; Tax Exemption:</strong>{' '}
            {bank.regNo || '12A & 80G registration particulars pending confirmation.'}
          </p>
        </div>
      </section>

      <section className="band band-alt">
        <div className="wrap">
          <SectionHeader
            eyebrow="Remittance Ledger"
            title="Log a Contribution or Meal Sponsorship"
            lead="Submit your transfer reference or pledge details for receipt verification."
          />

          <div className="form-panel">
            <form className="heritage-form" onSubmit={handlePledgeSubmit}>
              <div className="form-row-2">
                <div className="field">
                  <label htmlFor="don-name">Donor / Organisation Name</label>
                  <input
                    id="don-name"
                    type="text"
                    required
                    value={pledge.donorName}
                    onChange={(e) => setPledge({ ...pledge, donorName: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label htmlFor="don-contact">Telephone or Email</label>
                  <input
                    id="don-contact"
                    type="text"
                    required
                    value={pledge.contact}
                    onChange={(e) => setPledge({ ...pledge, contact: e.target.value })}
                  />
                </div>
              </div>
              <div className="form-row-2">
                <div className="field">
                  <label htmlFor="don-tier">Purpose / Designation</label>
                  <select
                    id="don-tier"
                    value={pledge.tier}
                    onChange={(e) => setPledge({ ...pledge, tier: e.target.value })}
                  >
                    <option value="General Medical & Shelter Fund">
                      General Medical &amp; Shelter Fund
                    </option>
                    <option value="Sponsor One Dog or Cat (One Day)">
                      Sponsor One Dog or Cat (One Day)
                    </option>
                    <option value="Sponsor One Cow (One Day)">Sponsor One Cow (One Day)</option>
                    <option value="Sponsor Whole Shelter (One Day)">
                      Sponsor Whole Shelter (One Day)
                    </option>
                    <option value="CSR / Institutional Grant">CSR / Institutional Grant</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="don-amount">Amount (INR ₹)</label>
                  <input
                    id="don-amount"
                    type="text"
                    placeholder="Optional"
                    value={pledge.amount}
                    onChange={(e) => setPledge({ ...pledge, amount: e.target.value })}
                  />
                </div>
              </div>
              <div className="field">
                <label htmlFor="don-ref">UTR / Transaction Reference or Dedication</label>
                <textarea
                  id="don-ref"
                  rows={2}
                  value={pledge.referenceNote}
                  onChange={(e) => setPledge({ ...pledge, referenceNote: e.target.value })}
                />
              </div>
              <div>
                <button className="btn btn-accent" type="submit" disabled={submitting}>
                  {submitting ? 'Recording Entry…' : 'Record Contribution Notice'}
                </button>
              </div>
            </form>
            <FormResult result={result} error={error} />
          </div>
        </div>
      </section>

      <section className="band" id="in-kind">
        <div className="wrap">
          <SectionHeader eyebrow="Material Supplies" title="Donate in Kind" />
          <div className="grid-4" style={{ marginBottom: '20px' }}>
            {IN_KIND_ITEMS.map((item) => (
              <article className="card" key={item.title}>
                <h3>{item.title}</h3>
                <p className="muted" style={{ marginBottom: 0 }}>
                  {item.text}
                </p>
              </article>
            ))}
          </div>
          <p className="muted">
            <strong>Online Supply Wishlist:</strong>{' '}
            {trust?.socials?.wishlistUrl ? (
              <a href={trust.socials.wishlistUrl} target="_blank" rel="noopener noreferrer">
                Open Supply Wishlist
              </a>
            ) : (
              'Wishlist link pending publication.'
            )}
          </p>
        </div>
      </section>

      <section className="band band-alt">
        <div className="wrap">
          <SectionHeader eyebrow="Collection Registry" title="Drop-off Points" />
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Area / Ward</th>
                  <th>Coordinating Contact</th>
                  <th>Telephone</th>
                </tr>
              </thead>
              <tbody>
                {dropOffs.map((row) => (
                  <tr key={row.area}>
                    <td>{row.area}</td>
                    <td>{row.contactPerson}</td>
                    <td>{row.phone}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHeader
            eyebrow="Corporate Stewardship"
            title="CSR Partnerships"
            lead="Organisations may sponsor surgical wards, sterilisation campaigns, sanctuary infrastructure, or a field ambulance."
            action={
              <Link className="btn" to="/contact">
                Initiate CSR Discussion
              </Link>
            }
          />
          <p className="muted" style={{ marginBottom: 0 }}>
            Direct correspondence:{' '}
            <a href={`mailto:${trust?.contact?.email || 'guruadnya4wellbeing@gmail.com'}`}>
              {trust?.contact?.email || 'guruadnya4wellbeing@gmail.com'}
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
