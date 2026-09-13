import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDB } from './config/db.js';
import { Profile } from './models/Profile.js';
import { Article } from './models/Article.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function syncMongo() {
  console.log('[Sync] Connecting to MongoDB Atlas...');
  await connectDB();

  // 1. Update Profile lead
  const updatedProfile = await Profile.findOneAndUpdate(
    {},
    {
      $set: {
        'sections.writing.lead': 'Things I build, learn, think about, and occasionally mess up.'
      }
    },
    { new: true }
  );
  console.log('[Sync] Updated Profile writing lead:', updatedProfile?.sections?.writing?.lead);

  // 2. Read feed.json
  const feedPath = path.resolve(__dirname, '../../Blogs/public/feed.json');
  let items = [];

  if (fs.existsSync(feedPath)) {
    const raw = fs.readFileSync(feedPath, 'utf8');
    const parsed = JSON.parse(raw);
    items = parsed.items || [];
  } else {
    // Try remote fetch
    try {
      const res = await fetch('https://blog.karthikvana.me/feed.json');
      if (res.ok) {
        const json = await res.json();
        items = json.items || [];
      }
    } catch (e) {
      console.warn('[Sync] Could not fetch remote feed:', e.message);
    }
  }

  if (items.length > 0) {
    console.log(`[Sync] Found ${items.length} articles to synchronize into MongoDB...`);

    // Replace old placeholder articles with real blog articles
    await Article.deleteMany({});

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      await Article.create({
        slug: item.slug,
        number: String(i + 1).padStart(2, '0'),
        title: item.title,
        publication: item.category || 'Personal',
        date: item.date,
        readTime: item.readTime,
        excerpt: item.excerpt,
        topics: item.tags || [item.category],
        url: item.url,
        order: i + 1,
        status: 'published'
      });
    }

    const currentArticles = await Article.find().sort({ order: 1 });
    console.log('[Sync] Successfully synchronized MongoDB articles:');
    currentArticles.forEach(a => console.log(`  [${a.number}] ${a.title} (${a.url})`));
  } else {
    console.warn('[Sync] No articles found to synchronize.');
  }

  process.exit(0);
}

syncMongo().catch((err) => {
  console.error('[Sync Error]', err);
  process.exit(1);
});
