import express from 'express';
import { getFullPortfolio } from '../controllers/portfolioController.js';
import { Profile } from '../models/Profile.js';
import { Project } from '../models/Project.js';
import { Experience } from '../models/Experience.js';
import { Skill } from '../models/Skill.js';
import { Lab } from '../models/Lab.js';
import { blogFeedService } from '../services/blogFeedService.js';

const router = express.Router();

// Composite full payload for public frontend
router.get('/portfolio', getFullPortfolio);

// Granular public endpoints
router.get('/profile', async (req, res) => {
  try {
    const profile = await Profile.findOne().lean();
    res.json({ success: true, data: profile });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.get('/projects', async (req, res) => {
  try {
    const projects = await Project.find({ status: 'published' }).sort({ order: 1 }).lean();
    res.json({ success: true, data: projects });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.get('/experience', async (req, res) => {
  try {
    const exp = await Experience.find({ status: 'published' }).sort({ order: 1 }).lean();
    res.json({ success: true, data: exp });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.get('/skills', async (req, res) => {
  try {
    const skills = await Skill.find({ status: 'published' }).sort({ order: 1 }).lean();
    res.json({ success: true, data: skills });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.get('/lab', async (req, res) => {
  try {
    const lab = await Lab.find({ status: 'published' }).sort({ order: 1 }).lean();
    res.json({ success: true, data: lab });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.get('/writing', async (req, res) => {
  try {
    const articles = await blogFeedService.getLatestArticles({ limit: 5 });
    res.json({ success: true, data: articles });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
