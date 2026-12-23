import mongoose from 'mongoose';

const volunteerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    area: { type: String, required: true, trim: true },
    helpType: { type: String, required: true, trim: true },
    note: { type: String, default: '', trim: true },
  },
  { timestamps: true }
);

const animalReportSchema = new mongoose.Schema(
  {
    animal: {
      type: String,
      enum: ['Dog', 'Cat', 'Cow', 'Other'],
      required: true,
    },
    problem: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    reporterName: { type: String, required: true, trim: true },
    reporterPhone: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ['Received', 'Dispatched', 'Resolved'],
      default: 'Received',
    },
  },
  { timestamps: true }
);

const adoptionEnquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    homeType: {
      type: String,
      enum: ['Flat', 'House with compound', 'Farm'],
      required: true,
    },
    about: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const contactMessageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    contact: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const donationPledgeSchema = new mongoose.Schema(
  {
    donorName: { type: String, required: true, trim: true },
    contact: { type: String, required: true, trim: true },
    tier: { type: String, required: true, trim: true },
    amount: { type: String, default: '', trim: true },
    referenceNote: { type: String, default: '', trim: true },
  },
  { timestamps: true }
);

export const Volunteer =
  mongoose.models.Volunteer || mongoose.model('Volunteer', volunteerSchema);
export const AnimalReport =
  mongoose.models.AnimalReport || mongoose.model('AnimalReport', animalReportSchema);
export const AdoptionEnquiry =
  mongoose.models.AdoptionEnquiry || mongoose.model('AdoptionEnquiry', adoptionEnquirySchema);
export const ContactMessage =
  mongoose.models.ContactMessage || mongoose.model('ContactMessage', contactMessageSchema);
export const DonationPledge =
  mongoose.models.DonationPledge || mongoose.model('DonationPledge', donationPledgeSchema);
