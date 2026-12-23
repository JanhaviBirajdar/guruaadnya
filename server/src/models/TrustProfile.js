import mongoose from 'mongoose';

const trustProfileSchema = new mongoose.Schema(
  {
    slug: { type: String, unique: true, default: 'primary' },
    name: { type: String, required: true },
    tagline: { type: String, required: true },
    subtitle: { type: String, required: true },
    initiatives: [
      {
        code: String,
        name: String,
        fullName: String,
        summary: String,
      },
    ],
    stats: [
      {
        key: String,
        label: String,
        value: String,
      },
    ],
    mealTiers: [
      {
        id: String,
        title: String,
        amount: String,
        description: String,
      },
    ],
    contact: {
      phone: String,
      whatsapp: String,
      email: String,
      address: String,
      mapUrl: String,
    },
    bank: {
      accountName: String,
      bankName: String,
      accountNumber: String,
      ifsc: String,
      upiId: String,
      upiPhone: String,
      paymentUrl: String,
      regNo: String,
    },
    socials: {
      instagram: String,
      linkedin: String,
      youtube: String,
      facebook: String,
      wishlistUrl: String,
      annualReportUrl: String,
    },
    founder: {
      name: String,
      note: String,
    },
    milestones: [
      {
        period: String,
        detail: String,
      },
    ],
    team: [
      {
        role: String,
        name: String,
      },
    ],
    dropOffPoints: [
      {
        area: String,
        contactPerson: String,
        phone: String,
      },
    ],
  },
  { timestamps: true }
);

export const TrustProfile =
  mongoose.models.TrustProfile || mongoose.model('TrustProfile', trustProfileSchema);
