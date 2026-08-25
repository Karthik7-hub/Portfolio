import mongoose from 'mongoose';

const LabSchema = new mongoose.Schema({
  keyId: { type: String, required: true, unique: true },
  number: { type: String, required: true },
  title: { type: String, required: true },
  spineTitle: { type: String, default: "" },
  category: { type: String, default: "STUDY" },
  year: { type: String, default: "2026" },
  spineWidth: { type: String, default: "82px" },
  openWidth: { type: String, default: "560px" },
  height: { type: String, default: "410px" },
  variant: { type: String, enum: ['charcoal', 'bone', 'ivory'], default: 'charcoal' },
  summary: { type: String, required: true },
  learned: { type: String, default: "" },
  tags: [{ type: String }],
  media: { type: String, default: "" },
  link: { type: String, default: "" },
  order: { type: Number, default: 0 },
  status: { type: String, enum: ['draft', 'published'], default: 'published' }
}, { timestamps: true });

export const Lab = mongoose.model('Lab', LabSchema);
