export const DEFAULT_TRUST_DATA = {
  slug: 'primary',
  name: 'Guru Aadnya Charitable Trust',
  tagline: 'Every street animal deserves a way home.',
  subtitle:
    'A registered charitable trust stewarding animal rescue, veterinary rehabilitation, sanctuary care, and civic compassion through DOG’G and HumBha.',
  initiatives: [
    {
      code: 'DOGG',
      name: "DOG'G",
      fullName: 'Door Open for Goodwork, GuruAadnya',
      summary:
        'An open door for animals in distress and for citizens who wish to aid them—encompassing emergency rescue, clinical treatment, daily feeding, and vetted rehoming.',
    },
    {
      code: 'HUMBHA',
      name: 'HumBha',
      fullName: 'Hum Bhartiya',
      summary:
        'A civic initiative uniting neighbourhoods around shared stewardship, humane coexistence, and dignified community responsibility.',
    },
  ],
  stats: [
    { key: 'operated', label: 'Animals Operated', value: '—' },
    { key: 'treated', label: 'Animals Treated', value: '—' },
    { key: 'meals', label: 'Dogs Fed (2.5-Yr Lockdown)', value: '1,000+' },
    { key: 'founded', label: 'Feeding Journey', value: '2.5+ Years' },
  ],
  mealTiers: [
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
  ],
  contact: {
    phone: '+91 91305 96695',
    whatsapp: '919130596695',
    email: 'guruadnya4wellbeing@gmail.com',
    address: '107, Godambewadi 1, Hinjewadi, Tal. Mulshi, Pune - 412115',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=107+Godambewadi+1+Hinjewadi+Tal+Mulshi+Pune+412115',
  },
  bank: {
    accountName: 'Guru Aadnya Charitable Trust',
    bankName: '',
    accountNumber: '',
    ifsc: '',
    upiId: '',
    upiPhone: '',
    paymentUrl: '',
    regNo: '12A & 80G registration particulars pending update',
  },
  socials: {
    instagram: '',
    linkedin: '',
    youtube: '',
    facebook: '',
    wishlistUrl: '',
    annualReportUrl: '',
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
  dropOffPoints: [
    { area: 'Hinjewadi Sanctuary Gate (Tal. Mulshi, Pune - 412115)', contactPerson: 'Mr. Ritesh Ghodke', phone: '+91 91305 96695' },
    { area: 'Central Pune Ward', contactPerson: 'Coordinating Volunteer', phone: '+91 91305 96695' },
    { area: 'Western Suburbs', contactPerson: 'Coordinating Volunteer', phone: '+91 91305 96695' },
  ],
};

export const DEFAULT_STORIES = [
  {
    slug: 'highway-trauma-recovery',
    category: 'Rescue & Trauma',
    plateNumber: 'PLATE I',
    title: 'Roadside Trauma & Orthopaedic Recovery',
    summary:
      'Rescued after a late-evening roadside collision, stabilised through emergency orthopaedic care, and rehabilitated over eight weeks until walking steadily again.',
    outcome: 'Recovered & Rehomed',
    featured: true,
  },
  {
    slug: 'mange-rehabilitation',
    category: 'Dermatology Ward',
    plateNumber: 'PLATE II',
    title: 'Long-Term Skin & Nutritional Rehabilitation',
    summary:
      'Admitted with severe mange and malnutrition into our isolated skin-care ward; treated with medicated baths, targeted nutrition, and patient daily care.',
    outcome: 'Full Coat Restoration',
    featured: true,
  },
  {
    slug: 'special-needs-sanctuary',
    category: 'Adoption & Sanctuary',
    plateNumber: 'PLATE III',
    title: 'Permanent Sanctuary & Home Placement',
    summary:
      'Following thorough home checks and family introductions, recovered residents transition into vetted households—while elderly and blind dogs remain cared for at our sanctuary.',
    outcome: 'Lifelong Stewardship',
    featured: true,
  },
];
