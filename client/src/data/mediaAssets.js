// Auto-loads all images and videos from client/src/images and client/src/video via Vite
const imageModules = import.meta.glob('../images/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
});

const videoModules = import.meta.glob('../video/*.mp4', {
  eager: true,
  import: 'default',
});

function buildLookup(modules) {
  const map = {};
  for (const [fullPath, url] of Object.entries(modules)) {
    const filename = fullPath.split('/').pop();
    map[filename] = url;
  }
  return map;
}

export const IMAGES = buildLookup(imageModules);
export const VIDEOS = buildLookup(videoModules);

export function img(name) {
  return IMAGES[name] || '';
}

export function vid(name) {
  return VIDEOS[name] || '';
}

export const TRUST_LOGO = img('guru-aadnya-logo.jpg') || '/logo.jpg';

// Curated unique photographs mapped by context (duplicates d(5)/d(29) and d(27) excluded)
export const CURATED_PHOTOS = {
  heroFeature: {
    src: img('d (5).jpeg'),
    plate: 'PLATE I',
    caption: 'Sanctuary residents resting peacefully indoors',
  },
  founderPortrait: {
    src: img('d (2).jpeg'),
    plate: 'PORTRAIT',
    caption: 'Founder & Caretaker tending a rescued dog',
  },
  founderDevotion: {
    src: img('d (22).jpeg'),
    plate: 'HERITAGE',
    caption: 'Morning prayer alongside sanctuary residents',
  },
  // Core Divisions of Care
  rescueOps: {
    src: img('d (39).jpeg'),
    plate: 'DIVISION I',
    caption: 'Street rescue & immediate field intake',
  },
  surgeryCare: {
    src: img('d (30).jpeg'),
    plate: 'DIVISION II',
    caption: 'Orthopaedic splint & post-operative recovery',
  },
  diagnosticsCare: {
    src: img('d (41).jpeg'),
    plate: 'DIVISION III',
    caption: 'Clinical X-ray & diagnostic evaluation',
  },
  feedingDrives: {
    src: img('d (37).jpeg'),
    plate: 'DIVISION IV',
    caption: 'Nourishment & daily feeding care',
  },
  adoptionDrives: {
    src: img('d (24).jpeg'),
    plate: 'DIVISION V',
    caption: 'Rehabilitated companions ready for loving homes',
  },
  communityOutreach: {
    src: img('d (14).jpeg'),
    plate: 'DIVISION VI',
    caption: 'Gentle coexistence across dogs and cats',
  },
  // Treatment Units
  traumaWard: {
    src: img('d (30).jpeg'),
    plate: 'WARD A',
    caption: 'Orthopaedic stabilisation & fracture convalescence',
  },
  woundUnit: {
    src: img('d (21).jpeg'),
    plate: 'WARD B',
    caption: 'Protected wound recovery with e-collar care',
  },
  skinUnit: {
    src: img('d (16).jpeg'),
    plate: 'WARD C',
    caption: 'Clean indoor coat & skin recovery ward',
  },
  tvtUnit: {
    src: img('d (32).jpeg'),
    plate: 'WARD D',
    caption: 'Segregated clinical crate & monitored rest',
  },
  abcUnit: {
    src: img('d (18).jpeg'),
    plate: 'WARD E',
    caption: 'Post-sterilisation convalescence & care',
  },
  surgicalUnit: {
    src: img('d (38).jpeg'),
    plate: 'WARD F',
    caption: 'Diagnostic imaging & surgical referral',
  },
  abcFeature: {
    src: img('d (42).jpeg'),
    plate: 'ABC PROGRAMME',
    caption: 'Safe transport & supervised recovery',
  },
  // Sanctuary Wings
  sanctuaryMain: {
    src: img('d (1).jpeg'),
    plate: 'REFUGE I',
    caption: 'Main sanctuary bed shared by rescued dogs',
  },
  specialNeeds: {
    src: img('d (10).jpeg'),
    plate: 'REFUGE II',
    caption: 'Gentle indoor rest for convalescing residents',
  },
  companionWing: {
    src: img('d (26).jpeg'),
    plate: 'REFUGE III',
    caption: 'Shared sanctuary living for dogs and rescued cats',
  },
};

export const STORY_PHOTOS = {
  'highway-trauma-recovery': img('d (30).jpeg'),
  'mange-rehabilitation': img('d (16).jpeg'),
  'special-needs-sanctuary': img('d (1).jpeg'),
};

export const FIELD_GALLERY = [
  { src: img('d (39).jpeg'), plate: 'PLATE I', caption: 'Street Rescue Intake' },
  { src: img('d (42).jpeg'), plate: 'PLATE II', caption: 'Safe Field Transport' },
  { src: img('d (41).jpeg'), plate: 'PLATE III', caption: 'Diagnostic & X-Ray Check' },
  { src: img('d (30).jpeg'), plate: 'PLATE IV', caption: 'Orthopaedic Splint Recovery' },
  { src: img('d (21).jpeg'), plate: 'PLATE V', caption: 'Post-Operative Supervision' },
  { src: img('d (32).jpeg'), plate: 'PLATE VI', caption: 'Puppy Quarantine & Care' },
  { src: img('d (37).jpeg'), plate: 'PLATE VII', caption: 'Daily Meals & Hydration' },
  { src: img('d (14).jpeg'), plate: 'PLATE VIII', caption: 'Feline & Canine Harmony' },
  { src: img('d (1).jpeg'), plate: 'PLATE IX', caption: 'Sanctuary Courtyard Rest' },
  { src: img('d (5).jpeg'), plate: 'PLATE X', caption: 'Afternoon Window Light' },
  { src: img('d (17).jpeg'), plate: 'PLATE XI', caption: 'Play & Socialisation' },
  { src: img('d (23).jpeg'), plate: 'PLATE XII', caption: 'Caretaker Comfort' },
  { src: img('d (22).jpeg'), plate: 'PLATE XIII', caption: 'Morning Prayer & Stillness' },
  { src: img('d (26).jpeg'), plate: 'PLATE XIV', caption: 'Shared Sanctuary Quarters' },
  { src: img('d (11).jpeg'), plate: 'PLATE XV', caption: 'Convalescent Ward' },
  { src: img('dogssleeping.jpeg'), plate: 'PLATE XVI', caption: 'Peaceful Evening Slumber' },
].filter((item) => Boolean(item.src));

export const TEAM_PHOTOS = [
  img('d (2).jpeg'),
  img('d (38).jpeg'),
  img('d (23).jpeg'),
  img('d (40).jpeg'),
  img('d (19).jpeg'),
  img('d (35).jpeg'),
];

export const FIELD_VIDEOS = [
  {
    id: 'treatment',
    src: vid('dog treatment.mp4'),
    plate: 'REEL I · 00:28',
    title: 'Clinical Wound Care & Treatment',
    description:
      'On-site veterinary dressing, cleaning, and gentle clinical handling during recovery.',
    featured: true,
  },
  {
    id: 'reel-01',
    src: vid('WhatsApp Video 2026-12-17 at 8.53.05 PM.mp4'),
    plate: 'REEL II · 00:42',
    title: 'Sanctuary Residents & Daily Routine',
    description:
      'An unhurried look inside the living quarters as rescued dogs settle into safety.',
    featured: true,
  },
  {
    id: 'reel-02',
    src: vid('WhatsApp Video 2026-12-17 at 8.52.29 PM.mp4'),
    plate: 'REEL III · 00:26',
    title: 'Field Care & Feeding Moments',
    description:
      'Daily nourishment and attentive check-ins with animals under trust stewardship.',
    featured: true,
  },
  {
    id: 'reel-03',
    src: vid('WhatsApp Video 2026-12-17 at 8.53.07 PM (1).mp4'),
    plate: 'REEL IV · 00:24',
    title: 'Rehabilitation & Mobility Progress',
    description:
      'Tracking steady recovery, comfort, and growing confidence after treatment.',
  },
  {
    id: 'reel-04',
    src: vid('WhatsApp Video 2026-12-17 at 8.53.07 PM.mp4'),
    plate: 'REEL V · 00:19',
    title: 'Indoor Shelter Companionship',
    description:
      'Rescued dogs resting together in calm, clean indoor sanctuary rooms.',
  },
  {
    id: 'reel-05',
    src: vid('WhatsApp Video 2026-12-17 at 8.52.32 PM.mp4'),
    plate: 'REEL VI · 00:16',
    title: 'Evening Ward Check',
    description:
      'Checking bandages, hydration, and comfort across the evening shift.',
  },
  {
    id: 'reel-06',
    src: vid('WhatsApp Video 2026-12-17 at 8.52.33 PM.mp4'),
    plate: 'REEL VII · 00:15',
    title: 'Gentle Handling & Trust Building',
    description:
      'Helping newly rescued animals grow comfortable with human touch.',
  },
  {
    id: 'reel-07',
    src: vid('WhatsApp Video 2026-12-17 at 8.53.08 PM.mp4'),
    plate: 'REEL VIII · 00:15',
    title: 'Feline & Canine Sanctuary Coexistence',
    description:
      'Rescued cats and dogs sharing quiet indoor quarters under supervision.',
  },
  {
    id: 'reel-08',
    src: vid('WhatsApp Video 2026-12-17 at 8.48.36 PM.mp4'),
    plate: 'REEL IX · 00:14',
    title: 'Morning Care Dispatch',
    description:
      'Morning preparation and resident check-up in the sanctuary ward.',
  },
  {
    id: 'reel-09',
    src: vid('WhatsApp Video 2026-12-17 at 8.52.36 PM.mp4'),
    plate: 'REEL X · 00:14',
    title: 'Recovery Ward Rest',
    description:
      'Post-treatment quiet time supporting steady healing.',
  },
  {
    id: 'reel-10',
    src: vid('WhatsApp Video 2026-12-17 at 8.53.06 PM.mp4'),
    plate: 'REEL XI · 00:11',
    title: 'Puppy Convalescence',
    description:
      'Close supervision of young rescues recovering indoors.',
  },
  {
    id: 'reel-11',
    src: vid('WhatsApp Video 2026-12-17 at 8.53.07 PM (2).mp4'),
    plate: 'REEL XII · 00:10',
    title: 'Sanctuary Courtyard Moments',
    description:
      'Short dispatch from daily life with our permanent and foster residents.',
  },
  {
    id: 'reel-12',
    src: vid('WhatsApp Video 2026-12-17 at 8.53.08 PM (1).mp4'),
    plate: 'REEL XIII · 00:07',
    title: 'Play & Recovery Signs',
    description:
      'Alertness and playful energy returning after veterinary care.',
  },
  {
    id: 'reel-13',
    src: vid('WhatsApp Video 2026-12-17 at 8.53.11 PM.mp4'),
    plate: 'REEL XIV · 00:04',
    title: 'Field Note Clip',
    description:
      'Brief glimpse from our shelter log.',
  },
].filter((item) => Boolean(item.src));
