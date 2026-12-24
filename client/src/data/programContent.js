import { CURATED_PHOTOS } from './mediaAssets.js';

export const CORE_PILLARS = [
  {
    plate: 'DIVISION I',
    title: 'Rescue Operations',
    image: CURATED_PHOTOS.rescueOps.src,
    summary:
      'Coordinated field dispatch responding to injured, ill, trapped, and distressed street animals.',
  },
  {
    plate: 'DIVISION II',
    title: 'Surgery & Medical Care',
    image: CURATED_PHOTOS.surgeryCare.src,
    summary:
      'Veterinary surgery, wound management, deworming protocols, and structured post-operative convalescence.',
  },
  {
    plate: 'DIVISION III',
    title: 'Diagnostics & Immunisation',
    image: CURATED_PHOTOS.diagnosticsCare.src,
    summary:
      'Clinical diagnostics, X-ray screening, and preventive community drives against rabies, distemper, and parvovirus.',
  },
  {
    plate: 'DIVISION IV',
    title: 'Feeding Drives',
    image: CURATED_PHOTOS.feedingDrives.src,
    summary:
      'Born during the 3-day lockdown shutdown—feeding 1,000+ street dogs across 2.5 years and continuing daily nourishment rounds.',
  },
  {
    plate: 'DIVISION V',
    title: 'Adoption Drives',
    image: CURATED_PHOTOS.adoptionDrives.src,
    summary:
      'Thoroughly vetted placement matching recovered animals with prepared, compassionate households.',
  },
  {
    plate: 'DIVISION VI',
    title: 'Community & Coexistence',
    image: CURATED_PHOTOS.communityOutreach.src,
    summary:
      'Inspiring empathy through school talks, neighbourhood kindness drives, and compassionate coexistence led by Guru Aadnya.',
  },
];

export const TREATMENT_UNITS = [
  {
    plate: 'WARD A',
    title: 'Trauma & Rehabilitation',
    image: CURATED_PHOTOS.traumaWard.src,
    summary:
      'Intensive convalescence for accident victims, orthopaedic fractures, and spinal injuries until mobility and appetite return.',
  },
  {
    plate: 'WARD B',
    title: 'Wound Treatment Unit',
    image: CURATED_PHOTOS.woundUnit.src,
    summary:
      'Clinical debridement and care for deep and maggot-infested wounds, where prompt intervention decisively improves survival.',
  },
  {
    plate: 'WARD C',
    title: 'Dermatology & Skin Unit',
    image: CURATED_PHOTOS.skinUnit.src,
    summary:
      'Housed in an isolated ward with medicated baths, prescription regimens, and high-protein recovery diets.',
  },
  {
    plate: 'WARD D',
    title: 'Oncology & TVT Unit',
    image: CURATED_PHOTOS.tvtUnit.src,
    summary:
      'Structured chemotherapy protocols for transmissible venereal tumours with dedicated segregated housing.',
  },
  {
    plate: 'WARD E',
    title: 'Animal Birth Control',
    image: CURATED_PHOTOS.abcUnit.src,
    summary:
      'Humane sterilisation and anti-rabies immunisation accompanied by supervised post-operative recovery prior to release.',
  },
  {
    plate: 'WARD F',
    title: 'Surgical & Diagnostic Referral',
    image: CURATED_PHOTOS.surgicalUnit.src,
    summary:
      'Diagnostic radiography, soft-tissue procedures, tumour excisions, and elective sterilisation under sterile standards.',
  },
];

export const VALUES_CHARTER = [
  {
    eyebrow: 'Article I',
    title: 'Our Mission',
    text: 'To rescue animals in distress, nurse them back to health, and secure enduring homes—while working proactively to prevent suffering before it begins.',
  },
  {
    eyebrow: 'Article II',
    title: 'Our Vision',
    text: 'A civic community in which no animal is left hungry, injured, or abandoned without recourse.',
  },
  {
    eyebrow: 'Article III',
    title: 'Our Ethos',
    text: 'Every life carries equal claim to dignity. We extend identical care to a street dog, an abandoned companion, or a stranded cow.',
  },
];

// Additive navigation mapping linking existing divisions to dedicated pages
export const ACTIVITY_CARDS = [
  {
    tag: 'DIVISION I',
    title: 'Animal Rescue',
    image: CURATED_PHOTOS.rescueOps.src,
    summary:
      'Coordinated field dispatch responding to injured, ill, trapped, and distressed street animals.',
    to: '/animal-rescue',
  },
  {
    tag: 'DIVISION IV',
    title: 'Feeding Drives',
    image: CURATED_PHOTOS.feedingDrives.src,
    summary:
      'Started when shops, hotels, and tapris closed for 3 days in lockdown—feeding 1,000+ street dogs for 2.5 years and continuing daily rounds.',
    to: '/feeding-drives',
  },
  {
    tag: 'DIVISION II',
    title: 'Medical Treatment',
    image: CURATED_PHOTOS.surgeryCare.src,
    summary:
      'Veterinary surgery, wound management, deworming protocols, and structured post-operative convalescence.',
    to: '/activities#treatment-units',
  },
  {
    tag: 'DIVISION III',
    title: 'Vaccination Awareness',
    image: CURATED_PHOTOS.diagnosticsCare.src,
    summary:
      'Clinical diagnostics, X-ray screening, and preventive community drives against rabies, distemper, and parvovirus.',
    to: '/activities#vaccination',
  },
  {
    tag: 'DIVISION V',
    title: 'Animal Adoption',
    image: CURATED_PHOTOS.adoptionDrives.src,
    summary:
      'Thoroughly vetted placement matching recovered animals with prepared, compassionate households.',
    to: '/sanctuary#adoption',
  },
  {
    tag: 'DIVISION VI',
    title: 'Community Awareness',
    image: CURATED_PHOTOS.communityOutreach.src,
    summary:
      'Inspiring empathy through school talks, neighbourhood kindness drives, and compassionate coexistence led by Guru Aadnya.',
    to: '/about#initiatives',
  },
];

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
