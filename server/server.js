import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

import { connectDB } from './config/db.js';
import apiRoutes from './routes/api.js';
import adminRoutes from './routes/admin.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB Atlas
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static uploads
const uploadsDir = path.resolve(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}
app.use('/uploads', express.static(uploadsDir));

// Serve Admin UI Static Assets
const adminPublicDir = path.resolve(__dirname, 'public/admin');
app.use('/admin/static', express.static(adminPublicDir));

// API Routes
app.use('/api', apiRoutes);
app.use('/admin/api', adminRoutes);

// Admin CMS Route — Directly delivers the CMS Control Panel UI
app.get(['/admin', '/admin/*'], (req, res) => {
  res.sendFile(path.resolve(adminPublicDir, 'index.html'));
});

// Root welcome/health route
app.get('/', (req, res) => {
  res.send(`
    <div style="font-family: 'Inter', system-ui, sans-serif; background: #ede7d5; color: #111114; height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;">
      <h1 style="font-size: 2rem; margin-bottom: 0.5rem; letter-spacing: -0.02em;">Archival Portfolio Studio API</h1>
      <p style="color: #5e5c54; margin-bottom: 1.5rem;">Status: <span style="color: #2e7d32; font-weight: bold;">Connected to MongoDB Atlas</span></p>
      <div style="display: flex; gap: 1rem;">
        <a href="/admin" style="background: #111114; color: #ede7d5; text-decoration: none; padding: 0.75rem 1.5rem; border-radius: 6px; font-weight: 600;">Open Admin CMS Panel</a>
        <a href="/api/portfolio" style="background: rgba(17,17,20,0.08); color: #111114; text-decoration: none; padding: 0.75rem 1.5rem; border-radius: 6px; font-weight: 600; border: 1px solid rgba(17,17,20,0.15);">View JSON API</a>
      </div>
    </div>
  `);
});

app.listen(PORT, () => {
  console.log(`\n======================================================`);
  console.log(`[Server] Portfolio backend running on http://localhost:${PORT}`);
  console.log(`[CMS] Admin CMS Control Panel:  http://localhost:${PORT}/admin`);
  console.log(`[API] Public API Endpoint:      http://localhost:${PORT}/api/portfolio`);
  console.log(`======================================================\n`);
});
