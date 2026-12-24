import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTrust } from '../context/TrustContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { CrestMark } from './CrestMark.jsx';
import { ChevronDownIcon } from './Icons.jsx';

const ACTIVITY_LINKS = [
  { to: '/activities', label: 'Our Activities' },
  { to: '/animal-rescue', label: 'Animal Rescue' },
  { to: '/feeding-drives', label: 'Feeding Drives' },
  { to: '/sanctuary', label: 'Sanctuary & Adoption' },
];

export function Header() {
  const { trust } = useTrust();
  const { isMarathi, toggleLang } = useLanguage();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isActivitiesActive = ['/activities', '/work', '/animal-rescue', '/feeding-drives', '/sanctuary'].some(
    (p) => location.pathname === p
  );

  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="utility-bar">
        <div className="wrap">
          <span className="utility-bar-left">
            <span className="utility-dot" aria-hidden="true" />
            Guru Aadnya Charitable Trust · Voices for the Voiceless · Compassion in Action
          </span>
          <span>
            Injured Animal?{' '}
            <Link to="/report">Report a Rescue</Link>
            {trust?.contact?.phone ? (
              <>
                {' · '}
                <a href={`tel:${trust.contact.phone.replace(/\s+/g, '')}`}>
                  {trust.contact.phone}
                </a>
              </>
            ) : null}
          </span>
        </div>
      </div>

      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="wrap">
          <Link className="brand-lockup" to="/" onClick={() => setMenuOpen(false)}>
            <CrestMark size={44} tone="dark" />
            <div className="brand-text">
              <span className="brand-title">Guru Aadnya</span>
              <span className="brand-sub">Charitable Trust</span>
            </div>
          </Link>

          <nav
            id="primary-navigation"
            className={`primary-nav ${menuOpen ? 'open' : ''}`}
            aria-label="Primary Navigation"
          >
            <NavLink to="/" end>
              Home
            </NavLink>
            <NavLink to="/about">About Us</NavLink>

            <div className={`nav-dropdown ${dropdownOpen ? 'open' : ''}`}>
              <button
                type="button"
                className="nav-dropdown-trigger"
                aria-expanded={dropdownOpen}
                style={
                  isActivitiesActive
                    ? { color: 'var(--forest)', fontWeight: 600, background: 'var(--sage)' }
                    : undefined
                }
                onClick={() => setDropdownOpen((prev) => !prev)}
              >
                <span>Activities</span>
                <ChevronDownIcon size={14} />
              </button>
              <div className="nav-dropdown-menu" role="menu">
                {ACTIVITY_LINKS.map((item) => (
                  <NavLink key={item.to} to={item.to} role="menuitem">
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </div>

            <NavLink to="/stories">Stories</NavLink>
            <NavLink to="/gallery">Gallery</NavLink>
            <NavLink to="/volunteer">Volunteer</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            <NavLink to="/donate" className="nav-donate">
              Donate Now
            </NavLink>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className={`lang-toggle lang-toggle-header ${isMarathi ? 'is-marathi' : ''}`}
              onClick={toggleLang}
              data-no-translate="true"
              aria-label={isMarathi ? 'Switch page language to English' : 'संपूर्ण पृष्ठ मराठीमध्ये भाषांतरित करा'}
              title={isMarathi ? 'Switch to English' : 'मराठीमध्ये वाचा'}
            >
              <span className="lang-toggle-glyph" aria-hidden="true">
                {isMarathi ? 'EN' : 'अ'}
              </span>
              <span>{isMarathi ? 'English' : 'मराठी'}</span>
            </button>

            <button
              type="button"
              className="nav-toggle"
              aria-expanded={menuOpen}
              aria-controls="primary-navigation"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span className="hamburger-lines" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
