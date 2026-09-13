import jwt from 'jsonwebtoken';
import { Profile } from '../models/Profile.js';
import { Project } from '../models/Project.js';
import { Experience } from '../models/Experience.js';
import { Skill } from '../models/Skill.js';
import { Lab } from '../models/Lab.js';
import { Article } from '../models/Article.js';
import { Asset } from '../models/Asset.js';
import { imagekit, getImageKitAuth } from '../config/imagekit.js';

// --- AUTHENTICATION (Stateless JWT for Vercel Serverless Hosting) ---
const getJwtSecret = () => {
  return process.env.JWT_SECRET || process.env.ADMIN_PASSWORD || process.env.ADMIN_KEY || 'monograph_stateless_secret_key_2026';
};

export const loginAdmin = async (req, res) => {
  try {
    const { password } = req.body;
    const adminPass = process.env.ADMIN_PASSWORD || process.env.ADMIN_KEY;

    if (!adminPass) {
      return res.status(500).json({ 
        success: false, 
        error: 'ADMIN_PASSWORD or ADMIN_KEY environment variable is not defined in server/.env' 
      });
    }

    if (!password || password !== adminPass) {
      return res.status(401).json({ success: false, error: 'Invalid administrator credentials' });
    }

    // Generate stateless signed JWT (7 days validity)
    const token = jwt.sign(
      { role: 'Administrator', issuedAt: Date.now() },
      getJwtSecret(),
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      token,
      user: { role: 'Administrator' }
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const verifyAuthToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader?.replace('Bearer ', '') || req.query.token;

    if (!token) {
      return res.status(401).json({ success: false, error: 'Unauthorized: Valid admin token required' });
    }

    const decoded = jwt.verify(token, getJwtSecret());
    req.adminUser = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, error: 'Unauthorized: Token is invalid or expired' });
  }
};

export const checkAuthStatus = async (req, res) => {
  res.json({ success: true, authenticated: true });
};

// --- PROFILE ---
export const getProfileAdmin = async (req, res) => {
  try {
    let profile = await Profile.findOne();
    if (!profile) {
      profile = await Profile.create({ name: "Vana Karthik", email: "vkarthik4321@gmail.com" });
    }
    res.json({ success: true, data: profile });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const updateProfileAdmin = async (req, res) => {
  try {
    const profile = await Profile.findOneAndUpdate({}, req.body, { new: true, upsert: true });
    res.json({ success: true, data: profile });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// --- PROJECTS ---
export const getProjectsAdmin = async (req, res) => {
  try {
    const projects = await Project.find().sort({ order: 1, createdAt: -1 });
    res.json({ success: true, data: projects });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const createProjectAdmin = async (req, res) => {
  try {
    const count = await Project.countDocuments();
    const slug = req.body.slug || req.body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const project = await Project.create({
      ...req.body,
      slug,
      index: String(count + 1).padStart(2, '0'),
      order: req.body.order ?? count + 1
    });
    res.json({ success: true, data: project });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const updateProjectAdmin = async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, data: project });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const deleteProjectAdmin = async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// --- EXPERIENCE ---
export const getExperienceAdmin = async (req, res) => {
  try {
    const exp = await Experience.find().sort({ order: 1, createdAt: -1 });
    res.json({ success: true, data: exp });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const createExperienceAdmin = async (req, res) => {
  try {
    const exp = await Experience.create(req.body);
    res.json({ success: true, data: exp });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const updateExperienceAdmin = async (req, res) => {
  try {
    const exp = await Experience.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, data: exp });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const deleteExperienceAdmin = async (req, res) => {
  try {
    await Experience.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// --- SKILLS ---
export const getSkillsAdmin = async (req, res) => {
  try {
    const skills = await Skill.find().sort({ order: 1 });
    res.json({ success: true, data: skills });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const createSkillAdmin = async (req, res) => {
  try {
    const skill = await Skill.create(req.body);
    res.json({ success: true, data: skill });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const updateSkillAdmin = async (req, res) => {
  try {
    const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, data: skill });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const deleteSkillAdmin = async (req, res) => {
  try {
    await Skill.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// --- LAB ---
export const getLabAdmin = async (req, res) => {
  try {
    const lab = await Lab.find().sort({ order: 1 });
    res.json({ success: true, data: lab });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const createLabAdmin = async (req, res) => {
  try {
    const lab = await Lab.create(req.body);
    res.json({ success: true, data: lab });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const updateLabAdmin = async (req, res) => {
  try {
    const lab = await Lab.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, data: lab });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const deleteLabAdmin = async (req, res) => {
  try {
    await Lab.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// --- ARTICLES / WRITING ---
export const getArticlesAdmin = async (req, res) => {
  try {
    const articles = await Article.find().sort({ pinned: -1, order: 1, createdAt: -1 });
    res.json({ success: true, data: articles });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const createArticleAdmin = async (req, res) => {
  try {
    const count = await Article.countDocuments();
    const slug = req.body.slug || req.body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const article = await Article.create({
      ...req.body,
      slug,
      number: String(count + 1).padStart(2, '0'),
      order: req.body.order !== undefined ? Number(req.body.order) : count + 1,
      pinned: Boolean(req.body.pinned),
    });
    res.json({ success: true, data: article });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const updateArticleAdmin = async (req, res) => {
  try {
    const updateData = { ...req.body };
    if (updateData.order !== undefined) updateData.order = Number(updateData.order);
    if (updateData.pinned !== undefined) updateData.pinned = Boolean(updateData.pinned);

    const article = await Article.findByIdAndUpdate(req.params.id, updateData, { new: true });
    
    // Invalidate public feed cache
    const { blogFeedService } = await import('../services/blogFeedService.js');
    blogFeedService.cachedArticles = null;

    res.json({ success: true, data: article });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const togglePinArticleAdmin = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) return res.status(404).json({ success: false, error: 'Article not found' });

    article.pinned = !article.pinned;
    await article.save();

    // Invalidate public feed cache so portfolio updates immediately
    const { blogFeedService } = await import('../services/blogFeedService.js');
    blogFeedService.cachedArticles = null;

    res.json({ success: true, pinned: article.pinned, data: article });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const deleteArticleAdmin = async (req, res) => {
  try {
    await Article.findByIdAndDelete(req.params.id);
    const { blogFeedService } = await import('../services/blogFeedService.js');
    blogFeedService.cachedArticles = null;
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const syncBlogFeedAdmin = async (req, res) => {
  try {
    const { blogFeedService } = await import('../services/blogFeedService.js');
    blogFeedService.cachedArticles = null;
    blogFeedService.lastFetched = 0;
    const articles = await blogFeedService.getLatestArticles({ limit: 10 });
    res.json({ success: true, count: articles.length, data: articles });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};


// --- ASSETS ---
export const getAssetsAdmin = async (req, res) => {
  try {
    const assets = await Asset.find().sort({ createdAt: -1 });
    res.json({ success: true, data: assets });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const uploadAssetAdmin = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: "No file uploaded" });
    }

    // Upload directly to ImageKit cloud CDN
    const uploadResponse = await imagekit.upload({
      file: req.file.buffer.toString('base64'),
      fileName: req.file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_'),
      folder: '/portfolio_assets',
      useUniqueFileName: true
    });

    const asset = await Asset.create({
      name: req.body.name || req.file.originalname,
      filename: uploadResponse.name || req.file.originalname,
      originalName: req.file.originalname,
      category: req.body.category || 'projects',
      url: uploadResponse.url,
      fileId: uploadResponse.fileId,
      thumbnailUrl: uploadResponse.thumbnailUrl || uploadResponse.url,
      size: req.file.size,
      mimeType: req.file.mimetype
    });

    res.json({ success: true, data: asset });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const deleteAssetAdmin = async (req, res) => {
  try {
    const asset = await Asset.findById(req.params.id);
    if (asset && asset.fileId) {
      try {
        await imagekit.deleteFile(asset.fileId);
      } catch (e) {
        console.log('[ImageKit] File deletion notice:', e.message);
      }
    }
    await Asset.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const getImageKitAuthParameters = (req, res) => {
  try {
    const authParams = getImageKitAuth();
    res.json({ success: true, ...authParams });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
