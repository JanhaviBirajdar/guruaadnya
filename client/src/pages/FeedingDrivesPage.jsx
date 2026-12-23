import React from 'react';
import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead.jsx';
import { PageBanner, SectionHeader } from '../components/SectionHeader.jsx';
import { MealSponsorshipGrid } from '../components/MealSponsorshipGrid.jsx';
import { VideoPlate } from '../components/MediaViewer.jsx';
import { Reveal } from '../components/Reveal.jsx';
import { CheckIcon } from '../components/Icons.jsx';
import { CURATED_PHOTOS, FIELD_VIDEOS } from '../data/mediaAssets.js';

export function FeedingDrivesPage() {
  const feedingVideos = FIELD_VIDEOS.filter((v) =>
    ['reel-02', 'reel-01', 'reel-08'].includes(v.id)
  );

  return (
    <div>
      <SeoHead
        title="Feeding Drives"
        description="Scheduled daily nourishment rounds sustaining street-dwelling and recovering animals across neighbourhoods at Guru Aadnya Charitable Trust."
      />
      <PageBanner
        eyebrow="Division IV · Daily Nourishment"
        title="Feeding Drives &amp; Nutrition"
        lead="Consistent, clean meals and fresh water build trust, aid medical recovery, and prevent hunger across our neighbourhoods."
        bgImage={CURATED_PHOTOS.feedingDrives.src}
      />

      <section className="band">
        <div className="wrap">
          <Reveal>
            <div className="split-layout">
              <div>
                <span className="eyebrow">Lockdown Origin · 2.5 Years · 1,000+ Dogs Fed</span>
                <h2>Where We Realised the Meaning of Hunger</h2>
                <p className="muted">
                  Our feeding journey began during the lockdown, when every shop, hotel, and
                  roadside tapri suddenly closed for three continuous days. Seeing street animals
                  left without a single source of food made us realise the true meaning of hunger.
                </p>
                <p className="muted">
                  From that day onward, we fed <strong>1,000+ street dogs continuously over 2.5 years</strong>,
                  and today our scheduled nourishment rounds continue across neighbourhoods alongside
                  specialised recovery diets in our sanctuary wards.
                </p>
                <ul className="donate-impact-list">
                  <li>
                    <span className="donate-impact-check"><CheckIcon /></span>
                    <span>Two freshly prepared, nourishing meals for dogs and cats in care.</span>
                  </li>
                  <li>
                    <span className="donate-impact-check"><CheckIcon /></span>
                    <span>Green fodder, dry roughage, and clean water for rescued cows.</span>
                  </li>
                  <li>
                    <span className="donate-impact-check"><CheckIcon /></span>
                    <span>High-protein recovery diets supporting skin, trauma, and post-operative healing.</span>
                  </li>
                  <li>
                    <span className="donate-impact-check"><CheckIcon /></span>
                    <span>Community participation welcomed alongside trained volunteers.</span>
                  </li>
                </ul>
                <div className="btn-row">
                  <Link className="btn btn-accent" to="/donate">
                    Sponsor a Day of Meals
                  </Link>
                  <Link className="btn btn-outline" to="/volunteer">
                    Join a Feeding Drive
                  </Link>
                </div>
              </div>
              <div className="about-media-stack">
                <div className="about-main-photo">
                  <img
                    src={CURATED_PHOTOS.feedingDrives.src}
                    alt={CURATED_PHOTOS.feedingDrives.caption}
                    loading="lazy"
                  />
                </div>
                <div className="about-caption-pill">
                  <span>{CURATED_PHOTOS.feedingDrives.caption}</span>
                  <strong>Daily Care</strong>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="band band-alt">
        <div className="wrap">
          <SectionHeader
            eyebrow="Sponsor Meals"
            title="Underwrite a Day of Nourishment"
            lead="Official sponsorship amounts are confirmed by the trust office before publication."
          />
          <MealSponsorshipGrid />
        </div>
      </section>

      {feedingVideos.length > 0 && (
        <section className="band">
          <div className="wrap">
            <SectionHeader
              eyebrow="Field Moments"
              title="Feeding &amp; Daily Sanctuary Care"
              lead="Real clips from daily nourishment and resident check-ins."
            />
            <div className="grid-3">
              {feedingVideos.map((video) => (
                <VideoPlate key={video.id} video={video} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
