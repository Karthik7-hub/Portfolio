import mongoose from 'mongoose';

const ExperienceSchema = new mongoose.Schema({
  period: { type: String, required: true },
  year: { type: String, required: true },
  role: { type: String, required: true },
  company: { type: String, required: true },
  location: { type: String, default: "" },
  description: { type: String, required: true },
  highlights: [{ type: String }],
  tech: [{ type: String }],
  order: { type: Number, default: 0 },
  status: { type: String, enum: ['draft', 'published'], default: 'published' }
}, { timestamps: true });

export const Experience = mongoose.model('Experience', ExperienceSchema);
