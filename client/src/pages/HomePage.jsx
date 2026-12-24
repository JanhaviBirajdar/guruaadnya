import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client.js';
import { useTrust } from '../context/TrustContext.jsx';
import { SeoHead } from '../components/SeoHead.jsx';
import { SectionHeader } from '../components/SectionHeader.jsx';
import { ArchivalPlate } from '../components/ArchivalPlate.jsx';
import { MealSponsorshipGrid } from '../components/MealSponsorshipGrid.jsx';
import { MediaLightbox } from '../components/MediaViewer.jsx';
import { AboutImageSlider } from '../components/AboutImageSlider.jsx';
import { AnimatedStat, Reveal } from '../components/Reveal.jsx';
import { RescueReportForm, VolunteerForm } from '../components/Forms.jsx';
import {
  AlertIcon,
  AmbulanceIcon,
  ArrowRightIcon,
  BowlIcon,
  CheckIcon,
  HeartHandIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PawIcon,
  PhoneIcon,
  ShieldIcon,
  StethoscopeIcon,
  UsersIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from '../components/Icons.jsx';
import { ACTIVITY_CARDS, DEFAULT_STORIES, VALUES_CHARTER } from '../data/programContent.js';
import { CURATED_PHOTOS, FIELD_GALLERY, STORY_PHOTOS, img } from '../data/mediaAssets.js';

const STAT_ICONS = [StethoscopeIcon, PawIcon, BowlIcon, UsersIcon];

export function HomePage() {
  const { trust } = useTrust();
  const [stories, setStories] = useState(DEFAULT_STORIES);
  const [storiesLoading, setStoriesLoading] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [activeFormTab, setActiveFormTab] = useState('report');

  useEffect(() => {
    let active = true;
    api
      .getStories('All')
      .then((res) => {
        if (active && Array.isArray(res.data) && res.data.length > 0) {
          setStories(res.data);
        }
      })
      .catch(() => {
        if (active) setStories(DEFAULT_STORIES);
      })
      .finally(() => {
        if (active) setStoriesLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const stats = trust?.stats || [
    { key: 'operated', label: 'Animals Operated', value: '1100+' },
    { key: 'treated', label: 'Animals Treated', value: '500+' },
    { key: 'meals', label: 'Meals Served', value: '1000' },
    { key: 'founded', label: 'Year Established', value: '2023' },
  ];
  const hasPlaceholderStats = stats.some((s) => !s.value || s.value === '—');

  const bank = trust?.bank || {};
  const contact = trust?.contact || {};
  const socials = trust?.socials || {};
  const featuredGallery = FIELD_GALLERY.slice(0, 8);
  const waHref = contact.whatsapp
    ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
      'Hello Guru Aadnya Charitable Trust, I would like to help or report an animal in need.'
    )}`
    : null;

  return (
    <div>
      <SeoHead
        title="Every Life Deserves Love, Care & Protection"
        description="Guru Aadnya Charitable Trust — a haven of mercy for injured, hungry, and abandoned street animals through rescue, veterinary care, daily feeding, and lifelong sanctuary."
      />

      {/* SECTION 1: Full-Width Hero */}
      <section className="hero-full" aria-label="Welcome to Guru Aadnya">
        <img
          src={CURATED_PHOTOS.heroFeature.src}
          alt="Rescued Indian street dogs resting safely inside the Guru Aadnya sanctuary"
          className="hero-bg-media"
        />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-content">
          <div className="wrap">
            <div className="hero-copy">
              <span className="hero-badge hero-animate">
                <span className="hero-badge-dot" aria-hidden="true" />
                <PawIcon size={14} /> Guru Aadnya Charitable Trust · Compassion Without Conditions
              </span>
              <h1 className="hero-animate hero-animate-delay-1">
                Every Life Deserves{' '}
                <span className="hero-title-accent">Love, Care &amp; Protection.</span>
              </h1>
              <p className="lead hero-animate hero-animate-delay-2">
                On quiet streets where no one hears their pain, we arrive with open hands and warm
                hearts. Because every scared, hungry, or wounded soul deserves someone who refuses
                to walk away.
              </p>
              <blockquote className="hero-whisper hero-animate hero-animate-delay-2">
                &ldquo;Animals cannot ask for help in words, but we can hear their silence.&rdquo;
              </blockquote>
              <div className="btn-row hero-animate hero-animate-delay-3">
                <Link className="btn btn-accent hero-cta-primary" to="/donate">
                  <HeartHandIcon size={18} /> Support Our Mission
                </Link>
                <Link className="btn btn-light-outline" to="/volunteer">
                  <UsersIcon size={18} /> Become a Volunteer
                </Link>
                <Link className="btn btn-ghost-gold" to="/report">
                  <AmbulanceIcon size={18} /> Report Injured Animal
                </Link>
              </div>
              {/** 
              <div className="hero-trust-row hero-animate hero-animate-delay-3">
                {stats.slice(0, 3).map((item) => (
                  <div className="hero-trust-pill" key={item.key}>
                    <strong>{item.value || '—'}</strong>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>**/}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: About Guru Aadnya */}
      <section className="band" id="about">
        <div className="wrap">
          <Reveal>
            <div className="split-layout">
              <AboutImageSlider />

              <div>
                <span className="eyebrow">About Guru Aadnya</span>
                <h2>Compassion in Action. Hope in Every Life.</h2>
                <p className="lead">
                  {trust?.subtitle ||
                    'Born from the pain of watching silent streets go hungry, Guru Aadnya Charitable Trust stands as a promise of shelter, healing, and unconditional love for animals who have no one else.'}
                </p>
                <p className="muted">
                  {trust?.founder?.note ||
                    'Our feeding journey began during the lockdown when every shop, hotel, and roadside tapri suddenly shut for three continuous days—and we realised the true meaning of hunger. That moment led us to feed 1,000+ street dogs continuously for 2.5 years and build a sanctuary where every vulnerable life is met with patience, clinical care, and respect.'}
                </p>
                <p style={{ fontWeight: 600, color: 'var(--forest)', marginBottom: '4px' }}>
                  President: {trust?.founder?.name || 'Mr. Ritesh Ghodke'}
                </p>

                <div className="values-mini-grid">
                  {VALUES_CHARTER.map((val) => (
                    <div className="value-mini" key={val.title}>
                      <h4>{val.title}</h4>
                      <p>{val.text}</p>
                    </div>
                  ))}
                  <div className="value-mini">
                    <h4>Our Promise</h4>
                    <p>
                      No injured animal left waiting on cold pavement, no hungry bowl left empty,
                      and every elderly or special-needs soul cherished with dignity for life.
                    </p>
                  </div>
                </div>

                <div className="btn-row" style={{ marginTop: '26px' }}>
                  <Link className="btn" to="/about">
                    Read Our Story <ArrowRightIcon />
                  </Link>
                  <Link className="btn btn-outline" to="/sanctuary">
                    Visit Our Sanctuary
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 4: Our Activities */}
      <section className="band band-alt" id="activities">
        <div className="wrap">
          <Reveal>
            <SectionHeader
              eyebrow="What We Do"
              title="Our Activities"
              lead="Structured field rescue, medical care, daily nourishment, and community awareness protecting animals every day."
              action={
                <Link className="btn btn-outline" to="/activities">
                  Explore All Activities <ArrowRightIcon />
                </Link>
              }
            />
          </Reveal>
          <div className="grid-3">
            {ACTIVITY_CARDS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 55}>
                <article className="card activity-card" style={{ height: '100%' }}>
                  <div className="activity-card-media">
                    <img src={item.image} alt={item.title} loading="lazy" decoding="async" />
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
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Ribbon */}
      <section className="quote-band" aria-label="Mission Message">
        <div className="wrap">
          <Reveal>
            <blockquote>
              &ldquo;Animals cannot ask for help in words, but we can hear their silence.&rdquo;
            </blockquote>
            <cite>Guru Aadnya Charitable Trust · Listening to Every Silent Heartbeat</cite>
          </Reveal>
        </div>
      </section>

      {/* Understanding Animal Hunger */}
      <section className="band band-alt" id="hunger">
        <div className="wrap">
          <Reveal>
            <SectionHeader
              eyebrow="Why We Feed"
              title="Hunger Speaks Without Words."
              lead="Hunger is not an ache reserved for humans alone—every street dog and cow feels that exact same emptiness."
            />
          </Reveal>

          <Reveal delay={80}>
            <div className="hunger-layout">
              <div className="hunger-essay">
                <p className="hunger-lead">
                  Think of how our own body feels after just a few hours without food—the hollow
                  ache in the stomach, the tiredness behind our eyes, the quiet restlessness when
                  a meal is delayed. Hunger is not something only humans feel. Dogs walking lonely
                  lanes and cows standing beside barren roadsides feel that exact same pain, the
                  same weakness, and the same longing for comfort.
                </p>
                <p>
                  When we are hungry, we can speak, knock on a door, or buy a meal. Animals
                  cannot. A hungry dog waits silently near a closed shutter hoping someone notices
                  him; a cow searches through dust for a single mouthful of green fodder. What we
                  feel inside when our stomach is empty, they feel with the very same intensity—only
                  without a voice to ask for help.
                </p>
                <p>
                  At Guru Aadnya Charitable Trust, every warm meal and bundle of fresh fodder is
                  our answer to that silent pain—a promise that a dog or cow does not have to
                  sleep hungry in a world full of plenty.
                </p>
                <div className="btn-row" style={{ marginTop: '24px' }}>
                  <Link className="btn btn-accent" to="/feeding-drives">
                    Our Feeding Drives <ArrowRightIcon />
                  </Link>
                  <Link className="btn btn-outline" to="/donate">
                    <BowlIcon size={18} /> Sponsor a Meal
                  </Link>
                </div>
              </div>

              <div className="hunger-collage" aria-label="Emotional photographs of rescued dogs">
                <figure className="hunger-photo hunger-photo-main">
                  <img
                    src={CURATED_PHOTOS.feedingDrives.src}
                    alt="Rescued puppy sitting tenderly beside a bowl of food at Guru Aadnya"
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>A full bowl brings relief words could never express.</figcaption>
                </figure>
                <figure className="hunger-photo">
                  <img
                    src={CURATED_PHOTOS.specialNeeds.src}
                    alt="Young rescued dog looking up with trusting eyes while companions rest behind"
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>Safe, fed, and resting without fear.</figcaption>
                </figure>
                <figure className="hunger-photo">
                  <img
                    src={img('d (23).jpeg')}
                    alt="Rescued dog resting safely in a caretaker's arms"
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>Warmth, reassurance, and gentle hands.</figcaption>
                </figure>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 5: Rescue Stories */}
      <section className="band" id="stories">
        <div className="wrap">
          <Reveal>
            <SectionHeader
              eyebrow="Rescue & Recovery"
              title="Every Rescue Has a Story."
              lead="Real cases documented across trauma stabilisation, dermatological recovery, and lifelong sanctuary stewardship."
              action={
                <Link className="btn btn-outline" to="/stories">
                  View All Stories <ArrowRightIcon />
                </Link>
              }
            />
          </Reveal>

          {storiesLoading ? (
            <p className="muted">Loading verified rescue stories…</p>
          ) : stories.length === 0 ? (
            <div className="testimonial-notice">
              <h3>Rescue stories will appear here</h3>
              <p className="muted" style={{ marginBottom: '18px' }}>
                Connect the API server to view documented recovery cases from Guru Aadnya Charitable Trust.
              </p>
              <Link className="btn btn-outline" to="/stories">
                Open Stories Page
              </Link>
            </div>
          ) : (
            <div className="grid-3">
              {stories.slice(0, 3).map((story, idx) => (
                <Reveal key={story.slug} delay={idx * 65}>
                  <article className="card activity-card card-accent-top" style={{ height: '100%' }}>
                    <div className="activity-card-media">
                      <img
                        src={STORY_PHOTOS[story.slug] || CURATED_PHOTOS.traumaWard.src}
                        alt={story.title}
                        loading="lazy"
                      />
                      <span className="activity-tag">{story.plateNumber}</span>
                    </div>
                    <div className="activity-card-body">
                      <div className="story-meta">
                        <span className="eyebrow no-line" style={{ marginBottom: 0 }}>
                          {story.category}
                        </span>
                        <span className="badge-outcome">{story.outcome}</span>
                      </div>
                      <h3>{story.title}</h3>
                      <p className="muted">{story.summary}</p>
                      <div className="card-footer-link" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                        <Link className="btn btn-sm" to="/donate">
                          Support Recovery
                        </Link>
                        <Link className="btn btn-outline btn-sm" to="/stories">
                          Read More
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 6: Photo Gallery */}
      <section className="band band-sage" id="gallery">
        <div className="wrap">
          <Reveal>
            <SectionHeader
              eyebrow="Photo Gallery"
              title="Moments of Care from the Field"
              lead="Rescue operations, clinical treatment, feeding care, and quiet sanctuary life. Click any photograph to inspect."
              action={
                <Link className="btn" to="/gallery">
                  Open Full Gallery &amp; Videos <ArrowRightIcon />
                </Link>
              }
            />
          </Reveal>
          <div className="gallery-grid">
            {featuredGallery.map((item, idx) => (
              <button
                key={item.plate}
                type="button"
                className="gallery-tile"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open photo: ${item.caption}`}
              >
                <img src={item.src} alt={item.caption} loading="lazy" decoding="async" />
                <span className="gallery-tile-overlay">
                  <span>{item.plate}</span>
                  <strong>{item.caption}</strong>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: Impact Statistics */}
      <section className="stats-section" aria-label="Impact Statistics">
        <div className="wrap">
          <div className="stats-card">
            <div className="ledger-grid">
              {stats.map((item, idx) => {
                const Icon = STAT_ICONS[idx % STAT_ICONS.length];
                return (
                  <div className="ledger-cell" key={item.key}>
                    <span className="ledger-icon" aria-hidden="true">
                      <Icon size={19} />
                    </span>
                    <AnimatedStat value={item.value || '—'} />
                    <span className="ledger-label">{item.label}</span>
                  </div>
                );
              })}
            </div>
            {hasPlaceholderStats && (
              <p className="stats-note">
                Verified NGO impact figures are editable by the trust administrator and are never estimated.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 7: Get Involved */}
      <section className="band" id="get-involved">
        <div className="wrap">
          <Reveal>
            <SectionHeader
              eyebrow="Get Involved"
              title="Be the Reason Someone Gets a Second Chance."
              lead="Whether you give time, resources, or a timely alert, your action directly saves lives."
              centered
            />
          </Reveal>
          <div className="grid-3">
            <Reveal delay={0}>
              <article className="involve-card" style={{ height: '100%' }}>
                <span className="involve-icon" aria-hidden="true">
                  <UsersIcon size={24} />
                </span>
                <h3>Volunteer With Us</h3>
                <p className="muted">
                  Support grooming, physiotherapy for special-needs dogs, feeding drives,
                  rescue transport, or awareness outreach alongside our care team.
                </p>
                <div className="card-footer-link">
                  <Link className="btn btn-outline" to="/volunteer">
                    Join as a Volunteer
                  </Link>
                </div>
              </article>
            </Reveal>

            <Reveal delay={80}>
              <article className="involve-card featured" style={{ height: '100%' }}>
                <span className="involve-icon" aria-hidden="true">
                  <HeartHandIcon size={24} />
                </span>
                <h3>Support Our Work</h3>
                <p>
                  Contribute towards daily nutritious meals, emergency veterinary surgery,
                  medicines, vaccination awareness, and safe sanctuary upkeep.
                </p>
                <div className="card-footer-link">
                  <Link className="btn btn-accent" to="/donate">
                    Donate Now
                  </Link>
                </div>
              </article>
            </Reveal>

            <Reveal delay={160}>
              <article className="involve-card" style={{ height: '100%' }}>
                <span className="involve-icon" aria-hidden="true">
                  <AmbulanceIcon size={24} />
                </span>
                <h3>Help an Injured Animal</h3>
                <p className="muted">
                  Spotted an injured, sick, or distressed animal? Log exact location details
                  immediately so our rescue desk can coordinate response.
                </p>
                <div className="card-footer-link">
                  <Link className="btn" to="/report">
                    Report an Animal
                  </Link>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 8: Donation Section 
      <section className="band band-alt" id="donate">
        <div className="wrap">
          <Reveal>
            <SectionHeader
              eyebrow="Make a Difference"
              title="Your Kindness Can Save a Life."
              lead="Every contribution is directed transparently toward food, medical treatment, rescue operations, and shelter needs."
            />
          </Reveal>

          <div className="donate-feature-grid" style={{ marginBottom: '32px' }}>
            <div className="card card-forest-top">
              <span className="eyebrow">Where Your Support Goes</span>
              <h3>Direct, Accountable Animal Care</h3>
              <ul className="donate-impact-list">
                <li>
                  <span className="donate-impact-check"><CheckIcon /></span>
                  <span><strong>Daily Food &amp; Hydration:</strong> Nutritious meals for street-dwelling and recovering dogs, cats, and cows.</span>
                </li>
                <li>
                  <span className="donate-impact-check"><CheckIcon /></span>
                  <span><strong>Medical Treatment:</strong> Surgeries, wound dressing, skin rehabilitation, medicines, and preventive vaccines.</span>
                </li>
                <li>
                  <span className="donate-impact-check"><CheckIcon /></span>
                  <span><strong>Rescue Operations:</strong> Safe field transport and rapid emergency stabilisation for injured animals.</span>
                </li>
                <li>
                  <span className="donate-impact-check"><CheckIcon /></span>
                  <span><strong>Shelter Needs:</strong> Clean bedding, hygiene supplies, and lifelong care for elderly and special-needs residents.</span>
                </li>
              </ul>
              <p className="muted" style={{ fontSize: '0.88rem' }}>
                <strong>Transparency Notice:</strong>{' '}
                {bank.regNo || '12A & 80G registration particulars pending update'}. Bank and UPI
                particulars are strictly administrator-configured.
              </p>
              <div className="btn-row" style={{ marginTop: 'auto' }}>
                <Link className="btn btn-accent" to="/donate">
                  <HeartHandIcon size={18} /> Donate Now
                </Link>
                <Link className="btn btn-outline" to="/donate#in-kind">
                  Donate Supplies
                </Link>
              </div>
            </div>

            <div className="card card-accent-top">
              <span className="eyebrow">Configurable Payment Options</span>
              <h3>UPI &amp; Bank Remittance</h3>
              <dl className="ledger-dl" style={{ marginBottom: '18px' }}>
                <div className="ledger-dl-row">
                  <dt>Account Name</dt>
                  <dd>{bank.accountName || 'Guru Aadnya Charitable Trust'}</dd>
                </div>
                <div className="ledger-dl-row">
                  <dt>Bank &amp; Branch</dt>
                  <dd>{bank.bankName || 'Pending update'}</dd>
                </div>
                <div className="ledger-dl-row">
                  <dt>Account No.</dt>
                  <dd>{bank.accountNumber || 'Pending update'}</dd>
                </div>
                <div className="ledger-dl-row">
                  <dt>IFSC Code</dt>
                  <dd>{bank.ifsc || 'Pending update'}</dd>
                </div>
                <div className="ledger-dl-row" style={{ borderBottom: 'none', paddingBottom: 0 }}>
                  <dt>UPI ID</dt>
                  <dd>{bank.upiId || 'Pending update'}</dd>
                </div>
              </dl>
              <ArchivalPlate plate="UPI QR CODE" caption="Official QR Code (Admin Configurable)" variant="square" />
            </div>
          </div>

          <MealSponsorshipGrid />
        </div>
      </section> */}

      {/* SECTION 9: Testimonials 
      <section className="band" id="testimonials">
        <div className="wrap">
          <Reveal>
            <SectionHeader
              eyebrow="Community Voices"
              title="Volunteers &amp; Supporters"
              lead="Verified reflections from volunteers, adopters, and supporters who stand beside Guru Aadnya."
              centered
            />
            <div className="testimonial-notice">
              <span className="ledger-icon" style={{ marginBottom: '14px' }}>
                <ShieldIcon size={20} />
              </span>
              <h3>Verified Testimonials Pending Publication</h3>
              <p className="muted" style={{ marginBottom: '20px' }}>
                We publish only genuine testimonials and photographs shared by volunteers,
                adopters, and supporters with their explicit permission. No placeholder reviews
                or fabricated quotes are displayed.
              </p>
              <Link className="btn btn-outline btn-sm" to="/contact">
                Share Your Experience With Us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>*/}

      {/* SECTION 10: Contact Section */}
      <section className="band band-alt" id="contact">
        <div className="wrap">
          <Reveal>
            <SectionHeader
              eyebrow="Reach Out"
              title="Contact &amp; Rescue Desk"
              lead="Connect with Guru Aadnya Charitable Trust, register as a volunteer, or log an injured animal report."
            />
          </Reveal>

          <div className="contact-grid">
            <aside className="contact-info-card">
              <span className="eyebrow eyebrow-light">Trust Office</span>
              <h3>Here When Animals Need Us Most</h3>
              <p className="muted" style={{ fontSize: '0.92rem' }}>
                Official contact particulars are configured by the trust administration.
              </p>

              <ul className="contact-detail-list">
                <li>
                  <span className="contact-icon-badge"><PhoneIcon /></span>
                  <div>
                    <span className="contact-detail-label">Phone / Helpline</span>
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
                    <span className="contact-detail-label">Email Address</span>
                    <span className="contact-detail-value">
                      {contact.email ? (
                        <a href={`mailto:${contact.email}`}>{contact.email}</a>
                      ) : (
                        'Email pending publication'
                      )}
                    </span>
                  </div>
                </li>
                <li>
                  <span className="contact-icon-badge"><MapPinIcon /></span>
                  <div>
                    <span className="contact-detail-label">Location &amp; Google Maps</span>
                    <span className="contact-detail-value">
                      {contact.address || 'Address pending publication'}
                      {contact.mapUrl && (
                        <>
                          {' · '}
                          <a href={contact.mapUrl} target="_blank" rel="noopener noreferrer">
                            Open Map
                          </a>
                        </>
                      )}
                    </span>
                  </div>
                </li>
              </ul>

              <div className="btn-row">
                {waHref ? (
                  <a className="btn btn-whatsapp btn-sm" href={waHref} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon /> Chat on WhatsApp
                  </a>
                ) : (
                  <Link className="btn btn-accent btn-sm" to="/report">
                    <AlertIcon size={16} /> Submit Rescue Report
                  </Link>
                )}
              </div>

              <div className="social-row">

                <a className="social-pill" href="https://www.instagram.com/guruadnya4wellbeing?cnvx=Z2NmdXVzb3F4Mm1q" target="_blank" rel="noopener noreferrer">
                  <InstagramIcon /> Instagram
                </a>


              </div>
            </aside>

            <div>
              <div className="filter-tabs" role="tablist" aria-label="Choose form">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeFormTab === 'report'}
                  className={`filter-tab ${activeFormTab === 'report' ? 'active' : ''}`}
                  onClick={() => setActiveFormTab('report')}
                >
                  Animal Rescue Report
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeFormTab === 'volunteer'}
                  className={`filter-tab ${activeFormTab === 'volunteer' ? 'active' : ''}`}
                  onClick={() => setActiveFormTab('volunteer')}
                >
                  Volunteer Enquiry
                </button>
              </div>

              {activeFormTab === 'report' ? (
                <RescueReportForm idPrefix="home-rep" />
              ) : (
                <VolunteerForm idPrefix="home-vol" />
              )}
            </div>
          </div>
        </div>
      </section>

      <MediaLightbox
        items={featuredGallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}
