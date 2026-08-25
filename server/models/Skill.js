import mongoose from 'mongoose';

const SkillSchema = new mongoose.Schema({
  keyId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  category: { type: String, required: true },
  tag: { type: String, default: "SPECIMEN" },
  variant: { type: String, enum: ['bone', 'charcoal', 'ivory'], default: 'bone' },
  rotation: { type: Number, default: 0 },
  top: { type: String, default: "10%" },
  left: { type: String, default: "10%" },
  width: { type: String, default: "215px" },
  annotation: { type: String, default: "" },
  summary: { type: String, required: true },
  projects: { type: String, default: "" },
  order: { type: Number, default: 0 },
  status: { type: String, enum: ['draft', 'published'], default: 'published' }
}, { timestamps: true });

export const Skill = mongoose.model('Skill', SkillSchema);
