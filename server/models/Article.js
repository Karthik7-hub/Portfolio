import mongoose from 'mongoose';

const ArticleSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  number: { type: String, required: true },
  title: { type: String, required: true },
  publication: { type: String, default: "" },
  date: { type: String, default: "" },
  readTime: { type: String, default: "" },
  excerpt: { type: String, required: true },
  content: { type: String, default: "" },
  topics: [{ type: String }],
  url: { type: String, default: "" },
  order: { type: Number, default: 0 },
  pinned: { type: Boolean, default: false },
  status: { type: String, enum: ['draft', 'published'], default: 'published' }
}, { timestamps: true });

export const Article = mongoose.model('Article', ArticleSchema);
