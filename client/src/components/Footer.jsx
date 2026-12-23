import React from 'react';
import { Link } from 'react-router-dom';
import { useTrust } from '../context/TrustContext.jsx';
import { CrestMark } from './CrestMark.jsx';
import { InstagramIcon, YouTubeIcon } from './Icons.jsx';

export function Footer() {
  const { trust } = useTrust();
  const email = trust?.contact?.email || 'guruadnya4wellbeing@gmail.com';
  const phone = trust?.contact?.phone || '+91 91305 96695';
  const address =
    trust?.contact?.address || '107, Godambewadi 1, Hinjewadi, Tal. Mulshi, Pune - 412115';
  const president = trust?.founder?.name || 'Mr. Ritesh Ghodke (Founder & President)';
  const regNo =
    trust?.bank?.regNo || '12A & 80G registration particulars pending update';
  const socials = trust?.socials || {};

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <CrestMark size={48} tone="light" />
              <div>
                <h3 style={{ marginBottom: 0, fontSize: '1.5rem' }}>Guru Aadnya</h3>
                <span className="eyebrow eyebrow-light no-line" style={{ marginBottom: 0 }}>
                  Charitable Trust · DOG&apos;G &amp; HumBha
                </span>
              </div>
            </div>
            <p style={{ fontSize: '0.92rem', maxWidth: '38ch' }}>
              Mother organisation uniting DOG&apos;G (Door Open for Goodwork, GuruAadnya) and
              HumBha (Hum Bhartiya) in animal rescue, veterinary rehabilitation, daily feeding,
              and civic compassion.
            </p>
            <div className="social-row">

              <a className="social-pill" href="https://www.instagram.com/guruadnya4wellbeing?cnvx=Z2NmdXVzb3F4Mm1q" target="_blank" rel="noopener noreferrer">
                <InstagramIcon /> Instagram
              </a>

            </div>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/stories">Animal Stories</Link></li>
              <li><Link to="/gallery">Photo &amp; Video Gallery</Link></li>
              <li><Link to="/volunteer">Volunteer With Us</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4>Activities</h4>
            <ul className="footer-links">
              <li><Link to="/activities">Our Activities</Link></li>
              <li><Link to="/animal-rescue">Animal Rescue</Link></li>
              <li><Link to="/feeding-drives">Feeding Drives</Link></li>
              <li><Link to="/sanctuary">Sanctuary &amp; Adoption</Link></li>
              <li><Link to="/report">Report an Animal</Link></li>
              <li><Link to="/donate" style={{ color: 'var(--accent)', fontWeight: 600 }}>Donate &amp; Support</Link></li>
            </ul>
          </div>

          <div>
            <h4>Contact Details</h4>
            <ul className="footer-links" style={{ fontSize: '0.9rem' }}>
              <li><strong style={{ color: 'var(--on-dark)' }}>President:</strong> {president}</li>
              <li>
                <strong style={{ color: 'var(--on-dark)' }}>Phone / WhatsApp:</strong>{' '}
                <a href={`tel:${phone.replace(/\s+/g, '')}`}>{phone}</a>
              </li>
              <li>
                <strong style={{ color: 'var(--on-dark)' }}>Email:</strong>{' '}
                <a href={`mailto:${email}`}>{email}</a>
              </li>
              <li><strong style={{ color: 'var(--on-dark)' }}>Location:</strong> {address}</li>
            </ul>
            <div style={{ marginTop: '18px' }}>
              <Link className="btn btn-accent btn-sm" to="/donate">
                Support Our Mission
              </Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{regNo}</span>
          <span>© {new Date().getFullYear()} Guru Aadnya Charitable Trust. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
