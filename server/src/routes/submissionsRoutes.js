import express from 'express';
import { isMongoReady } from '../config/db.js';
import { appendLocalSubmission, listLocalSubmissions } from '../data/localStore.js';
import {
  AdoptionEnquiry,
  AnimalReport,
  ContactMessage,
  DonationPledge,
  Volunteer,
} from '../models/Submissions.js';

const router = express.Router();

/**
 * Shared handler factory so all trust submission endpoints validate uniformly
 * and persist to MongoDB (or local fallback when MongoDB is offline).
 */
function createSubmissionRoute({ bucket, model, requiredFields, mapBody }) {
  return {
    create: async (req, res, next) => {
      try {
        const missing = requiredFields.filter(
          (field) => !String(req.body?.[field] ?? '').trim()
        );
        if (missing.length > 0) {
          return res.status(400).json({
            error: `Missing required field(s): ${missing.join(', ')}`,
          });
        }
        const payload = mapBody(req.body);
        if (isMongoReady()) {
          const doc = await model.create(payload);
          return res.status(201).json({ data: doc, storage: 'mongodb' });
        }
        const entry = await appendLocalSubmission(bucket, payload);
        return res.status(201).json({ data: entry, storage: 'local-fallback' });
      } catch (err) {
        if (err.name === 'ValidationError') {
          return res.status(400).json({ error: err.message });
        }
        return next(err);
      }
    },
    list: async (_req, res, next) => {
      try {
        if (isMongoReady()) {
          const items = await model.find().sort({ createdAt: -1 }).limit(25).lean();
          return res.json({ data: items, storage: 'mongodb' });
        }
        const items = await listLocalSubmissions(bucket);
        return res.json({ data: items.slice(0, 25), storage: 'local-fallback' });
      } catch (err) {
        return next(err);
      }
    },
  };
}

const volunteerHandlers = createSubmissionRoute({
  bucket: 'volunteers',
  model: Volunteer,
  requiredFields: ['name', 'phone', 'area', 'helpType'],
  mapBody: (b) => ({
    name: b.name.trim(),
    phone: b.phone.trim(),
    area: b.area.trim(),
    helpType: b.helpType.trim(),
    note: String(b.note || '').trim(),
  }),
});

const reportHandlers = createSubmissionRoute({
  bucket: 'reports',
  model: AnimalReport,
  requiredFields: ['animal', 'problem', 'location', 'reporterName', 'reporterPhone'],
  mapBody: (b) => ({
    animal: b.animal.trim(),
    problem: b.problem.trim(),
    location: b.location.trim(),
    reporterName: b.reporterName.trim(),
    reporterPhone: b.reporterPhone.trim(),
    status: 'Received',
  }),
});

const adoptionHandlers = createSubmissionRoute({
  bucket: 'adoptions',
  model: AdoptionEnquiry,
  requiredFields: ['name', 'phone', 'homeType', 'about'],
  mapBody: (b) => ({
    name: b.name.trim(),
    phone: b.phone.trim(),
    homeType: b.homeType.trim(),
    about: b.about.trim(),
  }),
});

const contactHandlers = createSubmissionRoute({
  bucket: 'contacts',
  model: ContactMessage,
  requiredFields: ['name', 'contact', 'message'],
  mapBody: (b) => ({
    name: b.name.trim(),
    contact: b.contact.trim(),
    message: b.message.trim(),
  }),
});

const donationHandlers = createSubmissionRoute({
  bucket: 'donations',
  model: DonationPledge,
  requiredFields: ['donorName', 'contact', 'tier'],
  mapBody: (b) => ({
    donorName: b.donorName.trim(),
    contact: b.contact.trim(),
    tier: b.tier.trim(),
    amount: String(b.amount || '').trim(),
    referenceNote: String(b.referenceNote || '').trim(),
  }),
});

router.post('/volunteers', volunteerHandlers.create);
router.get('/volunteers', volunteerHandlers.list);

router.post('/reports', reportHandlers.create);
router.get('/reports', reportHandlers.list);

router.post('/adoptions', adoptionHandlers.create);
router.get('/adoptions', adoptionHandlers.list);

router.post('/contact', contactHandlers.create);
router.get('/contact', contactHandlers.list);

router.post('/donations', donationHandlers.create);
router.get('/donations', donationHandlers.list);

export default router;
