import express from 'express';
import multer from 'multer';
import * as adminCtrl from '../controllers/adminController.js';

// Multer memory storage for direct cloud upload to ImageKit
const storage = multer.memoryStorage();
const upload = multer({ storage, limits: { fileSize: 20 * 1024 * 1024 } }); // 20MB limit

const router = express.Router();

// --- PUBLIC AUTHENTICATION ROUTE ---
router.post('/auth/login', adminCtrl.loginAdmin);

// --- STRICT AUTHENTICATION GUARD FOR ALL ADMIN CMS ENDPOINTS ---
// Every single request below this line (GET, POST, PUT, DELETE) requires a valid Bearer token
router.use(adminCtrl.verifyAuthToken);

// Auth Status Check
router.get('/auth/check', adminCtrl.checkAuthStatus);

// Profile
router.get('/profile', adminCtrl.getProfileAdmin);
router.put('/profile', adminCtrl.updateProfileAdmin);

// Projects
router.get('/projects', adminCtrl.getProjectsAdmin);
router.post('/projects', adminCtrl.createProjectAdmin);
router.put('/projects/:id', adminCtrl.updateProjectAdmin);
router.delete('/projects/:id', adminCtrl.deleteProjectAdmin);

// Experience
router.get('/experience', adminCtrl.getExperienceAdmin);
router.post('/experience', adminCtrl.createExperienceAdmin);
router.put('/experience/:id', adminCtrl.updateExperienceAdmin);
router.delete('/experience/:id', adminCtrl.deleteExperienceAdmin);

// Skills
router.get('/skills', adminCtrl.getSkillsAdmin);
router.post('/skills', adminCtrl.createSkillAdmin);
router.put('/skills/:id', adminCtrl.updateSkillAdmin);
router.delete('/skills/:id', adminCtrl.deleteSkillAdmin);

// Lab
router.get('/lab', adminCtrl.getLabAdmin);
router.post('/lab', adminCtrl.createLabAdmin);
router.put('/lab/:id', adminCtrl.updateLabAdmin);
router.delete('/lab/:id', adminCtrl.deleteLabAdmin);

// Writing
router.get('/articles', adminCtrl.getArticlesAdmin);
router.post('/articles/sync-blog', adminCtrl.syncBlogFeedAdmin);
router.patch('/articles/:id/pin', adminCtrl.togglePinArticleAdmin);
router.post('/articles', adminCtrl.createArticleAdmin);
router.put('/articles/:id', adminCtrl.updateArticleAdmin);
router.delete('/articles/:id', adminCtrl.deleteArticleAdmin);


// Assets & ImageKit
router.get('/assets', adminCtrl.getAssetsAdmin);
router.post('/assets/upload', upload.single('file'), adminCtrl.uploadAssetAdmin);
router.delete('/assets/:id', adminCtrl.deleteAssetAdmin);
router.get('/imagekit-auth', adminCtrl.getImageKitAuthParameters);

export default router;
