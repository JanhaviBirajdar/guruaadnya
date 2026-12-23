import React, { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../api/client.js';

const FALLBACK_TRUST = {
  name: 'Guru Aadnya Charitable Trust',
  contact: {
    phone: '+91 91305 96695',
    whatsapp: '919130596695',
    email: 'guruadnya4wellbeing@gmail.com',
    address: '107, Godambewadi 1, Hinjewadi, Tal. Mulshi, Pune - 412115',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=107+Godambewadi+1+Hinjewadi+Tal+Mulshi+Pune+412115',
  },
  founder: {
    name: 'Mr. Ritesh Ghodke (Founder & President)',
    note:
      'Our feeding journey began during the lockdown when every shop, hotel, and roadside tapri suddenly shut for three continuous days—and we realised the true meaning of hunger. That moment led us to feed 1,000+ street dogs continuously for 2.5 years and build a sanctuary where every vulnerable life is met with patience, clinical care, and respect.',
  },
  milestones: [
    {
      period: 'Lockdown Origin · 2.5 Years',
      detail:
        'When all shops, hotels, and tapris suddenly closed for 3 continuous days, we realised the meaning of hunger and fed 1,000+ street dogs continuously for 2.5 years.',
    },
    { period: 'Phase I', detail: 'Guru Aadnya Charitable Trust formally established.' },
    { period: 'Phase II', detail: "DOG'G (Door Open for Goodwork, GuruAadnya) commenced rescue and medical outreach." },
    { period: 'Phase III', detail: 'HumBha (Hum Bhartiya) launched to organise neighbourhood stewardship.' },
    { period: 'Phase IV', detail: 'Dedicated sanctuary, special-needs ward, and Gaushala expansion.' },
  ],
  team: [
    { role: 'Founder & President', name: 'Mr. Ritesh Ghodke' },
    { role: 'Co-Founder', name: 'Managing Trustee' },
    { role: 'Chief Veterinarian', name: 'Veterinary Lead' },
    { role: 'Outreach Manager', name: 'Community Director' },
    { role: 'Veterinary Technician', name: 'Clinical Support' },
    { role: 'Senior Animal Caretaker', name: 'Sanctuary Warden' },
  ],
};

function mergeTrustData(apiData) {
  if (!apiData) return FALLBACK_TRUST;
  const apiContact = apiData.contact || {};
  return {
    ...FALLBACK_TRUST,
    ...apiData,
    contact: {
      phone: apiContact.phone || FALLBACK_TRUST.contact.phone,
      whatsapp: apiContact.whatsapp || FALLBACK_TRUST.contact.whatsapp,
      email: apiContact.email || FALLBACK_TRUST.contact.email,
      address: apiContact.address || FALLBACK_TRUST.contact.address,
      mapUrl: apiContact.mapUrl || FALLBACK_TRUST.contact.mapUrl,
    },
    founder: {
      ...FALLBACK_TRUST.founder,
      ...(apiData.founder || {}),
      name:
        apiData.founder?.name && apiData.founder.name !== 'Founder & Managing Trustee'
          ? apiData.founder.name
          : FALLBACK_TRUST.founder.name,
    },
  };
}

const TrustContext = createContext({
  trust: FALLBACK_TRUST,
  loading: true,
  storageMode: 'loading',
});

export function TrustProvider({ children }) {
  const [trust, setTrust] = useState(FALLBACK_TRUST);
  const [loading, setLoading] = useState(true);
  const [storageMode, setStorageMode] = useState('loading');

  useEffect(() => {
    let active = true;
    api
      .getTrust()
      .then((res) => {
        if (!active) return;
        setTrust(mergeTrustData(res.data));
        setStorageMode(res.storage || 'api');
      })
      .catch(() => {
        if (!active) return;
        setStorageMode('offline');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <TrustContext.Provider value={{ trust, loading, storageMode }}>
      {children}
    </TrustContext.Provider>
  );
}

export function useTrust() {
  return useContext(TrustContext);
}
