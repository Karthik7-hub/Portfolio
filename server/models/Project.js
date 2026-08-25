import mongoose from 'mongoose';

const MetricSchema = new mongoose.Schema({
  label: { type: String, required: true },
  value: { type: String, required: true }
}, { _id: false });

const ProjectSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  index: { type: String, required: true },
  total: { type: String, default: "03" },
  title: { type: String, required: true },
  subtitle: { type: String, default: "" },
  category: { type: String, default: "Engineering" },
  year: { type: String, default: "2026" },
  role: { type: String, default: "Full-Stack Developer" },
  summary: { type: String, required: true },
  details: [{ type: String }],
  tech: [{ type: String }],
  media: {
    hero: { type: String, default: "" },
    alt: { type: String, default: "" },
    aspect: { type: String, default: "16/10" },
    caption: { type: String, default: "" }
  },
  metrics: [MetricSchema],
  links: {
    demo: { type: String, default: "" },
    source: { type: String, default: "" },
    caseStudy: { type: String, default: "" }
  },
  featured: { type: Boolean, default: true },
  status: { type: String, enum: ['draft', 'published'], default: 'published' },
  order: { type: Number, default: 0 }
}, { timestamps: true });

export const Project = mongoose.model('Project', ProjectSchema);
