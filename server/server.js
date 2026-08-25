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

// --- CORS CONFIGURATION (Reads from your ALLOWED_ORIGINS or CLIENT_URL env) ---
const rawOrigins = process.env.ALLOWED_ORIGINS || process.env.CLIENT_URL || '*';
const allowedOrigins = rawOrigins.includes(',')
  ? rawOrigins.split(',').map(s => s.trim().replace(/\/$/, '')).filter(Boolean)
  : (rawOrigins === '*' ? '*' : [rawOrigins.trim().replace(/\/$/, '')]);

const corsOptions = {
  origin: allowedOrigins,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept', 'Origin']
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static uploads (safely guarded for serverless read-only filesystems)
try {
  const uploadsDir = path.resolve(__dirname, 'uploads');
  if (!fs.existsSync(uploadsDir) && !process.env.VERCEL && !process.env.AWS_LAMBDA_FUNCTION_NAME) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }
  if (fs.existsSync(uploadsDir)) {
    app.use('/uploads', express.static(uploadsDir));
  }
} catch (err) {
  // Silent fallback for serverless
}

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

// Root welcome / health check route
app.get('/', (req, res) => {
  res.send(`
    <div style="font-family: 'Plus Jakarta Sans', system-ui, sans-serif; background: #ede7d5; color: #1c1b18; height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 2rem;">
      <h1 style="font-size: 2rem; margin-bottom: 0.5rem; letter-spacing: -0.02em;">Archival Portfolio Studio API</h1>
      <p style="color: #524f46; margin-bottom: 1.5rem;">Status: <span style="color: #2e7d32; font-weight: bold;">Online & Synchronized with MongoDB Atlas</span></p>
      <div style="display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center;">
        <a href="/admin" style="background: #1c1b18; color: #ede7d5; text-decoration: none; padding: 0.75rem 1.5rem; border-radius: 6px; font-weight: 600;">Open Admin CMS Panel</a>
        <a href="/api/portfolio" style="background: rgba(28,27,24,0.08); color: #1c1b18; text-decoration: none; padding: 0.75rem 1.5rem; border-radius: 6px; font-weight: 600; border: 1px solid rgba(28,27,24,0.15);">View JSON API</a>
      </div>
    </div>
  `);
});

// Global Express Error Handler
app.use((err, req, res, next) => {
  console.error('[Server Error Handler]', err.message);
  return res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Internal Server Error'
  });
});

// Start listening if run directly in Node
if (process.env.NODE_ENV !== 'test' && !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`\n======================================================`);
    console.log(`[Server] Portfolio backend running on http://localhost:${PORT}`);
    console.log(`[CMS] Admin CMS Control Panel:  http://localhost:${PORT}/admin`);
    console.log(`[API] Public API Endpoint:      http://localhost:${PORT}/api/portfolio`);
    console.log(`======================================================\n`);
  });
}

export default app;
