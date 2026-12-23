import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDatabase, isMongoReady } from './config/db.js';
import { DEFAULT_STORIES, DEFAULT_TRUST_DATA } from './data/defaults.js';
import { TrustProfile } from './models/TrustProfile.js';
import { Story } from './models/Story.js';

async function seed() {
  await connectDatabase();
  if (!isMongoReady()) {
    console.log('[seed] MongoDB is not running; local fallback already uses defaults.');
    process.exit(0);
  }

  await TrustProfile.findOneAndUpdate(
    { slug: 'primary' },
    DEFAULT_TRUST_DATA,
    { upsert: true, new: true }
  );

  for (const story of DEFAULT_STORIES) {
    await Story.findOneAndUpdate({ slug: story.slug }, story, {
      upsert: true,
      new: true,
    });
  }

  console.log('[seed] Seeded TrustProfile and Story collections in MongoDB.');
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('[seed] Failed:', err);
  process.exit(1);
});
