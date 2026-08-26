import mongoose from 'mongoose';

const TenetSchema = new mongoose.Schema({
  number: { type: String, default: "" },
  title: { type: String, default: "" },
  description: { type: String, default: "" }
}, { _id: false });

const SocialSchema = new mongoose.Schema({
  label: { type: String, default: "" },
  handle: { type: String, default: "" },
  url: { type: String, default: "" }
}, { _id: false });

const NavItemSchema = new mongoose.Schema({
  index: { type: String, default: "" },
  label: { type: String, default: "" },
  target: { type: String, default: "" }
}, { _id: false });

const CallingCardSchema = new mongoose.Schema({
  tag: { type: String, default: "" },
  year: { type: String, default: "" },
  role: { type: String, default: "" },
  direct: { type: String, default: "" },
  buttonText: { type: String, default: "" }
}, { _id: false });

const SectionMetaSchema = new mongoose.Schema({
  index: { type: String, default: "" },
  header: { type: String, default: "" },
  category: { type: String, default: "" },
  title: { type: String, default: "" },
  lead: { type: String, default: "" },
  footer: { type: String, default: "" },
  hint: { type: String, default: "" },
  watermark: { type: String, default: "" },
  usedInTag: { type: String, default: "" },
  buttonText: { type: String, default: "" },
  articlePrefix: { type: String, default: "" }
}, { _id: false });

const FooterSchema = new mongoose.Schema({
  copyright: { type: String, default: "© 2026 Vana Karthik. All rights reserved." },
  colophon: { type: String, default: "Designed & Engineered with physical material metaphors." },
  edition: { type: String, default: "Vol. 2026 Monograph Edition" },
  credits: { type: String, default: "Crafted with React, GSAP & Node.js" },
  status: { type: String, default: "NIT Raipur // Available for Opportunities" },
  timezone: { type: String, default: "IST (UTC+5:30) • Srikakulam, India" },
  navLabel: { type: String, default: "Personal Monograph & Selected Works" }
}, { _id: false });

const ProfileSchema = new mongoose.Schema({
  name: { type: String, required: true },
  title: { type: String, default: "" },
  location: { type: String, default: "" },
  availability: { type: String, default: "" },
  brandYear: { type: String, default: "" },
  navigation: [NavItemSchema],
  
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
    index: { type: String, default: "" },
    sectionTitle: { type: String, default: "" },
    heading: { type: String, default: "" },
    lead: { type: String, default: "" },
    paragraphs: [{ type: String }],
    tenetsHeader: { type: String, default: "CORE PRINCIPLES" },
    tenets: [TenetSchema]
  },

  sections: {
    intro: SectionMetaSchema,
    about: SectionMetaSchema,
    work: SectionMetaSchema,
    experience: SectionMetaSchema,
    practice: SectionMetaSchema,
    lab: SectionMetaSchema,
    writing: SectionMetaSchema,
    contact: SectionMetaSchema
  },

  footer: FooterSchema,

  contact: {
    index: { type: String, default: "" },
    sectionTitle: { type: String, default: "" },
    heading: { type: String, default: "" },
    subtext: { type: String, default: "" },
    email: { type: String, default: "" },
    handwrittenNote: { type: String, default: "" },
    notesLog: { type: String, default: "" },
    notesTag: { type: String, default: "" },
    callingCard: CallingCardSchema,
    socials: [SocialSchema],
    colophon: { type: String, default: "" }
  }
}, { timestamps: true });

export const Profile = mongoose.model('Profile', ProfileSchema);

