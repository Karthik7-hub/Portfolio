import mongoose from 'mongoose';

const AssetSchema = new mongoose.Schema({
  name: { type: String, default: "" },
  filename: { type: String, default: "" },
  originalName: { type: String, default: "" },
  fileId: { type: String, default: "" },
  mimeType: { type: String, default: "" },
  size: { type: Number, default: 0 },
  url: { type: String, required: true },
  thumbnailUrl: { type: String, default: "" },
  category: { type: String, default: 'projects' }
}, { timestamps: true });

export const Asset = mongoose.model('Asset', AssetSchema);
