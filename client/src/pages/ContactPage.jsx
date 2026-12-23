import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTrust } from '../context/TrustContext.jsx';
import { SeoHead } from '../components/SeoHead.jsx';
import { PageBanner, SectionHeader } from '../components/SectionHeader.jsx';
import { ContactForm, RescueReportForm, VolunteerForm } from '../components/Forms.jsx';
import {
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from '../components/Icons.jsx';
import { CURATED_PHOTOS } from '../data/mediaAssets.js';

export function ContactPage() {
  const { trust } = useTrust();
  const [tab, setTab] = useState('enquiry');
  const contact = trust?.contact || {};
  const socials = trust?.socials || {};
  const waHref = contact.whatsapp
    ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
        'Hello Guru Aadnya Charitable Trust, I would like to get in touch.'
      )}`
    : null;

  return (
    <div>
      <SeoHead
        title="Contact Us"
        description="Contact Guru Aadnya Charitable Trust for rescue reports, volunteering, CSR partnerships, shelter visits, and general enquiries."
      />
      <PageBanner
        eyebrow="Trust Office"
        title="Contact &amp; Correspondence"
        lead="For CSR partnerships, shelter visits, volunteer enquiries, animal rescue alerts, and general correspondence."
        bgImage={CURATED_PHOTOS.heroFeature.src}
      />

      <section className="band">
        <div className="wrap">
          <SectionHeader eyebrow="Particulars" title="Office &amp; Sanctuary Coordinates" />
          <div className="contact-grid">
            <aside className="contact-info-card">
              <span className="eyebrow eyebrow-light">Direct Details</span>
              <h3>Guru Aadnya Charitable Trust</h3>
              <p className="muted" style={{ fontSize: '0.92rem' }}>
                President: {trust?.founder?.name || 'Mr. Ritesh Ghodke'}
              </p>

              <ul className="contact-detail-list">
                <li>
                  <span className="contact-icon-badge"><MapPinIcon /></span>
                  <div>
                    <span className="contact-detail-label">Sanctuary Address</span>
                    <span className="contact-detail-value">
                      {contact.address || '107, Godambewadi 1, Hinjewadi, Tal. Mulshi, Pune - 412115'}
                    </span>
                  </div>
                </li>
                <li>
                  <span className="contact-icon-badge"><PhoneIcon /></span>
                  <div>
                    <span className="contact-detail-label">Telephone / WhatsApp</span>
                    <span className="contact-detail-value">
                      {contact.phone ? (
                        <a href={`tel:${contact.phone.replace(/\s+/g, '')}`}>{contact.phone}</a>
                      ) : (
                        '+91 91305 96695'
                      )}
                    </span>
                  </div>
                </li>
                <li>
                  <span className="contact-icon-badge"><MailIcon /></span>
                  <div>
                    <span className="contact-detail-label">Electronic Mail</span>
                    <span className="contact-detail-value">
                      <a href={`mailto:${contact.email || 'guruadnya4wellbeing@gmail.com'}`}>
                        {contact.email || 'guruadnya4wellbeing@gmail.com'}
                      </a>
                    </span>
                  </div>
                </li>
              </ul>

              <div className="btn-row" style={{ marginBottom: '12px' }}>
                {waHref ? (
                  <a className="btn btn-whatsapp btn-sm" href={waHref} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon /> WhatsApp Chat
                  </a>
                ) : (
                  <Link className="btn btn-accent btn-sm" to="/report">
                    Rescue Dispatch Form
                  </Link>
                )}
                {contact.mapUrl ? (
                  <a className="btn btn-light-outline btn-sm" href={contact.mapUrl} target="_blank" rel="noopener noreferrer">
                    Google Maps
                  </a>
                ) : (
                  <span className="social-pill is-pending">Map link pending</span>
                )}
              </div>

              <div className="social-row">
                {socials.instagram ? (
                  <a className="social-pill" href={socials.instagram} target="_blank" rel="noopener noreferrer">
                    <InstagramIcon /> Instagram
                  </a>
                ) : (
                  <span className="social-pill is-pending"><InstagramIcon /> Instagram pending</span>
                )}
                {socials.youtube ? (
                  <a className="social-pill" href={socials.youtube} target="_blank" rel="noopener noreferrer">
                    <YouTubeIcon /> YouTube
                  </a>
                ) : (
                  <span className="social-pill is-pending"><YouTubeIcon /> YouTube pending</span>
                )}
              </div>
            </aside>

            <div>
              <div className="filter-tabs" role="tablist" aria-label="Select enquiry type">
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === 'enquiry'}
                  className={`filter-tab ${tab === 'enquiry' ? 'active' : ''}`}
                  onClick={() => setTab('enquiry')}
                >
                  General / CSR Enquiry
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === 'volunteer'}
                  className={`filter-tab ${tab === 'volunteer' ? 'active' : ''}`}
                  onClick={() => setTab('volunteer')}
                >
                  Volunteer Enquiry
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === 'report'}
                  className={`filter-tab ${tab === 'report' ? 'active' : ''}`}
                  onClick={() => setTab('report')}
                >
                  Report Injured Animal
                </button>
              </div>

              {tab === 'enquiry' && <ContactForm idPrefix="contact-page-con" />}
              {tab === 'volunteer' && <VolunteerForm idPrefix="contact-page-vol" />}
              {tab === 'report' && <RescueReportForm idPrefix="contact-page-rep" />}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
