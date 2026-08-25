import mongoose from 'mongoose';

const TenetSchema = new mongoose.Schema({
  number: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true }
}, { _id: false });

const SocialSchema = new mongoose.Schema({
  label: { type: String, required: true },
  handle: { type: String, required: true },
  url: { type: String, required: true }
}, { _id: false });

const ProfileSchema = new mongoose.Schema({
  name: { type: String, required: true },
  title: { type: String, default: "" },
  location: { type: String, default: "" },
  availability: { type: String, default: "" },
  
  hero: {
    tagline: { type: String, default: "" },
    statementTop: { type: String, default: "" },
    statementMid: { type: String, default: "" },
    statementAlt: { type: String, default: "" },
    statementBot: { type: String, default: "" },
    subtext: { type: String, default: "" },
    portrait: {
      url: { type: String, default: "" },
      alt: { type: String, default: "" },
      caption: { type: String, default: "" }
    }
  },

  about: {
    index: { type: String, default: "02" },
    sectionTitle: { type: String, default: "About & Perspective" },
    heading: { type: String, default: "" },
    lead: { type: String, default: "" },
    paragraphs: [{ type: String }],
    tenets: [TenetSchema]
  },

  contact: {
    index: { type: String, default: "08" },
    sectionTitle: { type: String, default: "Contact" },
    heading: { type: String, default: "" },
    subtext: { type: String, default: "" },
    email: { type: String, required: true },
    socials: [SocialSchema],
    colophon: { type: String, default: "" }
  }
}, { timestamps: true });

export const Profile = mongoose.model('Profile', ProfileSchema);
