import express from 'express';
import { isMongoReady } from '../config/db.js';
import { DEFAULT_STORIES } from '../data/defaults.js';
import { getLocalStories } from '../data/localStore.js';
import { Story } from '../models/Story.js';

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const { category } = req.query;
    if (isMongoReady()) {
      const count = await Story.countDocuments();
      if (count === 0) {
        await Story.insertMany(DEFAULT_STORIES);
      }
      const query = category && category !== 'All' ? { category } : {};
      const stories = await Story.find(query).sort({ createdAt: 1 }).lean();
      return res.json({ data: stories, storage: 'mongodb' });
    }
    const stories = await getLocalStories(category);
    return res.json({ data: stories, storage: 'local-fallback' });
  } catch (err) {
    return next(err);
  }
});

export default router;
