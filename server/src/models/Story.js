import mongoose from 'mongoose';

const storySchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    plateNumber: { type: String, default: 'PLATE' },
    title: { type: String, required: true },
    summary: { type: String, required: true },
    outcome: { type: String, default: 'In Care' },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Story = mongoose.models.Story || mongoose.model('Story', storySchema);
