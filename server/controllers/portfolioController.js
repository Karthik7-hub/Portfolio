import { Profile } from '../models/Profile.js';
import { Project } from '../models/Project.js';
import { Experience } from '../models/Experience.js';
import { Skill } from '../models/Skill.js';
import { Lab } from '../models/Lab.js';
import { Article } from '../models/Article.js';

export const getFullPortfolio = async (req, res) => {
  try {
    const profile = await Profile.findOne().lean();
    const projects = await Project.find({ status: 'published' }).sort({ order: 1, createdAt: 1 }).lean();
    const experienceRoles = await Experience.find({ status: 'published' }).sort({ order: 1, createdAt: 1 }).lean();
    const skills = await Skill.find({ status: 'published' }).sort({ order: 1, createdAt: 1 }).lean();
    const labVolumes = await Lab.find({ status: 'published' }).sort({ order: 1, createdAt: 1 }).lean();
    const articles = await Article.find({ status: 'published' }).sort({ order: 1, createdAt: 1 }).lean();

    return res.json({
      success: true,
      data: {
        profile: profile || null,
        projects: projects || [],
        experience: {
          sectionTitle: "Experience",
          index: "04",
          lead: "A chronological record of campus leadership, competitive problem solving, and engineering education.",
          roles: experienceRoles || []
        },
        skills: skills || [],
        lab: {
          sectionTitle: "Lab & Technical Studies",
          index: "06",
          lead: "Physical archive of architectural experiments, real-time prototypes, and technical notes from building software.",
          volumes: labVolumes || []
        },
        writing: {
          sectionTitle: "Writing & Thoughts",
          index: "07",
          lead: "Field notes, architectural retrospectives, and lessons learned from building software and solving problems.",
          articles: articles || []
        }
      }
    });
  } catch (error) {
    console.error('[Portfolio API Error]', error);
    return res.status(500).json({ success: false, error: error.message });
  }
};
