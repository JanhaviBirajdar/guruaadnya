import express from 'express';
import { isMongoReady } from '../config/db.js';
import { DEFAULT_TRUST_DATA } from '../data/defaults.js';
import { getLocalTrust } from '../data/localStore.js';
import { TrustProfile } from '../models/TrustProfile.js';

const router = express.Router();

router.get('/', async (_req, res, next) => {
  try {
    if (isMongoReady()) {
      let profile = await TrustProfile.findOne({ slug: 'primary' }).lean();
      if (!profile) {
        profile = await TrustProfile.create(DEFAULT_TRUST_DATA);
      }
      return res.json({ data: profile, storage: 'mongodb' });
    }
    const local = await getLocalTrust();
    return res.json({ data: local, storage: 'local-fallback' });
  } catch (err) {
    return next(err);
  }
});

export default router;
