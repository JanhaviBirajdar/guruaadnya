import React from 'react';
import { Link } from 'react-router-dom';
import { useTrust } from '../context/TrustContext.jsx';

export function MealSponsorshipGrid() {
  const { trust } = useTrust();
  const tiers = trust?.mealTiers || [
    {
      id: 'dog-cat',
      title: 'One Dog or Cat · Single Day',
      amount: 'To be confirmed',
      description: 'Provides two freshly prepared, nourishing meals.',
    },
    {
      id: 'cow',
      title: 'One Cow · Single Day',
      amount: 'To be confirmed',
      description: 'Provides green fodder, dry roughage, and clean water.',
    },
    {
      id: 'shelter',
      title: 'Entire Sanctuary · Single Day',
      amount: 'To be confirmed',
      description: 'Sustains every resident animal across all wards for a full day.',
    },
  ];

  return (
    <div className="grid-3">
      {tiers.map((tier, index) => (
        <article className="card card-accent-top" key={tier.id}>
          <span className="eyebrow">Provision Tier 0{index + 1}</span>
          <h3>{tier.title}</h3>
          <p className="tier-amount">₹ {tier.amount}</p>
          <p className="muted" style={{ flexGrow: 1 }}>{tier.description}</p>
          <div className="card-footer-link">
            <Link className="btn btn-sm" to="/donate">
              Sponsor Provision
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
